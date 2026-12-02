import { assertPdfFile, createPdfBlob, loadPdfJs, outputName } from '../pdf-processing.js';
import { formatArea, parseAreas, parseTerms } from '../pdf-advanced/redact-areas.js';
import { SENSITIVE_PATTERNS } from '../pdf-advanced/text-geometry.js';

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

const PATTERN_CHOICES = Object.freeze({
    none: [],
    email: ['email'],
    phone: ['phone'],
    both: ['email', 'phone'],
});

/**
 * Page preview under the form: pick a page, drag rectangles on it and each one
 * is written as a line in the "areas" box (the processing reads only that box).
 */
function enhanceRedactForm({ form, language }) {
    const fileInput = form.elements.namedItem('pdf');
    const areasInput = form.elements.namedItem('areas');
    if (!fileInput || !areasInput) return;
    const t = (ar, en) => localized(language, ar, en);

    const panel = document.createElement('div');
    panel.className = 'pdf-redact-preview';
    panel.hidden = true;
    panel.style.cssText = 'margin:12px 0;display:grid;gap:8px;';
    const help = document.createElement('p');
    help.style.cssText = 'margin:0;font-size:.92em;opacity:.85;';
    help.textContent = t('اسحب بالماوس أو بإصبعك على الصفحة لتحديد منطقة تُغطّى بالأسود. تُضاف كل منطقة كسطر في خانة «مناطق يدوية».', 'Drag on the page with the mouse or your finger to mark an area to black out. Each area is added as a line in the "Manual areas" box.');
    const bar = document.createElement('div');
    bar.style.cssText = 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;';
    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'button';
    prev.textContent = t('الصفحة السابقة', 'Previous page');
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'button';
    next.textContent = t('الصفحة التالية', 'Next page');
    const label = document.createElement('span');
    const undo = document.createElement('button');
    undo.type = 'button';
    undo.className = 'button';
    undo.textContent = t('تراجع عن آخر منطقة', 'Undo last area');
    bar.append(prev, label, next, undo);
    const stage = document.createElement('div');
    stage.style.cssText = 'position:relative;max-width:min(100%, 560px);width:fit-content;touch-action:none;cursor:crosshair;user-select:none;';
    const canvas = document.createElement('canvas');
    canvas.className = 'pdf-redact-canvas';
    canvas.style.cssText = 'display:block;width:100%;height:auto;background:#fff;border-radius:8px;';
    const overlay = document.createElement('canvas');
    overlay.className = 'pdf-redact-overlay';
    overlay.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';
    stage.append(canvas, overlay);
    panel.append(help, bar, stage);
    areasInput.closest('label, .product-field, div')?.after(panel);

    let pdf = null;
    let pageIndex = 0;
    let drag = null;
    let renderToken = 0;

    const drawOverlay = () => {
        const ctx = overlay.getContext('2d');
        ctx.clearRect(0, 0, overlay.width, overlay.height);
        if (!pdf) return;
        const { areas } = parseAreas(areasInput.value, pdf.numPages);
        ctx.fillStyle = 'rgba(0,0,0,0.75)';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        for (const area of areas.filter((a) => a.page === pageIndex)) {
            ctx.fillRect(area.x * overlay.width, area.y * overlay.height, area.w * overlay.width, area.h * overlay.height);
        }
        if (drag) {
            ctx.strokeRect(Math.min(drag.x0, drag.x1), Math.min(drag.y0, drag.y1), Math.abs(drag.x1 - drag.x0), Math.abs(drag.y1 - drag.y0));
        }
    };

    const renderPage = async () => {
        const token = ++renderToken;
        const page = await pdf.getPage(pageIndex + 1);
        const base = page.getViewport({ scale: 1 });
        const scale = Math.min(1.5, 900 / base.width);
        const viewport = page.getViewport({ scale });
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        overlay.width = canvas.width;
        overlay.height = canvas.height;
        await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        if (token !== renderToken) return;
        label.textContent = t(`صفحة ${pageIndex + 1} من ${pdf.numPages}`, `Page ${pageIndex + 1} of ${pdf.numPages}`);
        prev.disabled = pageIndex === 0;
        next.disabled = pageIndex >= pdf.numPages - 1;
        drawOverlay();
    };

    const point = (event) => {
        const rect = overlay.getBoundingClientRect();
        return [
            Math.max(0, Math.min(overlay.width, ((event.clientX - rect.left) / rect.width) * overlay.width)),
            Math.max(0, Math.min(overlay.height, ((event.clientY - rect.top) / rect.height) * overlay.height)),
        ];
    };
    overlay.addEventListener('pointerdown', (event) => {
        if (!pdf) return;
        overlay.setPointerCapture(event.pointerId);
        const [x, y] = point(event);
        drag = { x0: x, y0: y, x1: x, y1: y };
    });
    overlay.addEventListener('pointermove', (event) => {
        if (!drag) return;
        [drag.x1, drag.y1] = point(event);
        drawOverlay();
    });
    overlay.addEventListener('pointerup', () => {
        if (!drag) return;
        const x = Math.min(drag.x0, drag.x1) / overlay.width * 100;
        const y = Math.min(drag.y0, drag.y1) / overlay.height * 100;
        const w = Math.abs(drag.x1 - drag.x0) / overlay.width * 100;
        const h = Math.abs(drag.y1 - drag.y0) / overlay.height * 100;
        drag = null;
        if (w > 0.5 && h > 0.5) {
            const text = areasInput.value.trim();
            areasInput.value = `${text ? `${text}\n` : ''}${formatArea(pageIndex + 1, x, y, w, h)}`;
        }
        drawOverlay();
    });
    prev.addEventListener('click', () => { if (pageIndex > 0) { pageIndex -= 1; renderPage(); } });
    next.addEventListener('click', () => { if (pdf && pageIndex < pdf.numPages - 1) { pageIndex += 1; renderPage(); } });
    undo.addEventListener('click', () => {
        const lines = areasInput.value.split(/\r?\n/);
        while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
        lines.pop();
        areasInput.value = lines.join('\n');
        drawOverlay();
    });
    areasInput.addEventListener('input', drawOverlay);
    fileInput.addEventListener('change', async () => {
        const file = fileInput.files?.[0];
        pdf?.destroy?.();
        pdf = null;
        panel.hidden = true;
        if (!file) return;
        try {
            const pdfjs = await loadPdfJs();
            pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
            pageIndex = 0;
            panel.hidden = false;
            await renderPage();
        } catch {
            panel.hidden = true;
        }
    });
}

const pdfRedact = Object.freeze({
    id: 'pdf-redact',
    category: 'pdf',
    icon: 'PDF■',
    action: Object.freeze({ ar: 'نفّذ الحجب', en: 'Redact PDF' }),
    title: Object.freeze({ ar: 'حجب نصوص ومناطق في PDF نهائيًا', en: 'Redact PDF (Permanent)' }),
    description: Object.freeze({
        ar: 'احجب كلمات أو أرقام أو بريدًا إلكترونيًا أو هواتف أو مناطق تحددها على الصفحة، بحيث يُحذف ما تحت المربع الأسود من الملف فعلًا ولا يمكن نسخه أو استرجاعه.',
        en: 'Black out words, numbers, email addresses, phone numbers or areas you mark on the page, so what is under each black box is actually removed from the file and cannot be copied or recovered.',
    }),
    note: Object.freeze({
        ar: 'كل صفحة فيها حجب تُعاد كصورة جديدة عليها المربعات السوداء، فلا يبقى تحتها أي نص أو صورة أصلية، ويُضاف فوقها نص مخفي لباقي الكلمات للبحث والنسخ. التعليقات وحقول النماذج في هذه الصفحات تُحذف، وتُحذف بيانات الملف الوصفية والفهرس. الصفحات بلا حجب تبقى كما هي. البحث يعتمد على طبقة النص، فالصفحات الممسوحة ضوئيًا تحتاج تحديد المناطق يدويًا. راجع الملف الناتج قبل مشاركته.',
        en: 'Every page with a redaction is rebuilt as a new image with the black boxes on it, so no original text or image remains underneath, and an invisible text layer is added for the remaining words so they can still be searched and copied. Comments and form fields on those pages are removed, as are the file\u2019s metadata and bookmarks. Pages without redactions are kept as they are. Search uses the text layer, so scanned pages need areas marked by hand. Check the result before you share it.',
    }),
    inputs: Object.freeze([
        Object.freeze({
            id: 'pdf',
            type: 'file',
            accept: 'application/pdf,.pdf',
            label: Object.freeze({ ar: 'اختر ملف PDF', en: 'Choose a PDF file' }),
            unit: Object.freeze({ ar: '', en: '' }),
        }),
        Object.freeze({
            id: 'terms',
            type: 'textarea',
            rows: 3,
            required: false,
            label: Object.freeze({ ar: 'كلمات أو عبارات تُحجب أينما وردت (سطر لكل عبارة أو افصل بفواصل)', en: 'Words or phrases to black out everywhere (one per line or comma-separated)' }),
            unit: Object.freeze({ ar: '', en: '' }),
            placeholder: Object.freeze({ ar: 'مثال: أحمد محمد\n4111-2222', en: 'e.g. John Smith\n4111-2222' }),
        }),
        Object.freeze({
            id: 'patterns',
            type: 'select',
            label: Object.freeze({ ar: 'ابحث أيضًا تلقائيًا عن', en: 'Also find automatically' }),
            unit: Object.freeze({ ar: '', en: '' }),
            options: Object.freeze([
                Object.freeze({ value: 'none', label: Object.freeze({ ar: 'لا شيء', en: 'Nothing else' }) }),
                Object.freeze({ value: 'email', label: Object.freeze({ ar: 'عناوين البريد الإلكتروني', en: 'Email addresses' }) }),
                Object.freeze({ value: 'phone', label: Object.freeze({ ar: 'أرقام الهواتف', en: 'Phone numbers' }) }),
                Object.freeze({ value: 'both', label: Object.freeze({ ar: 'البريد الإلكتروني وأرقام الهواتف', en: 'Email addresses and phone numbers' }) }),
            ]),
        }),
        Object.freeze({
            id: 'areas',
            type: 'textarea',
            rows: 3,
            required: false,
            label: Object.freeze({ ar: 'مناطق يدوية (ارسمها على المعاينة أو اكتبها: الصفحات: س ص العرض الارتفاع بالنسبة المئوية)', en: 'Manual areas (draw them on the preview or type pages: x y width height, in percent)' }),
            unit: Object.freeze({ ar: '', en: '' }),
            placeholder: Object.freeze({ ar: '1: 10 20 40 5\nall: 0 0 100 8', en: '1: 10 20 40 5\nall: 0 0 100 8' }),
        }),
    ]),
    enhanceForm: enhanceRedactForm,
    async process(values, language) {
        assertPdfFile(values.pdf);
        const bytes = new Uint8Array(await values.pdf.arrayBuffer());
        const terms = parseTerms(values.terms);
        const patterns = (PATTERN_CHOICES[values.patterns] ?? []).map((key) => SENSITIVE_PATTERNS[key]);

        const { loadPdfLib } = await import('../pdf-processing.js');
        const { PDFDocument } = await loadPdfLib();
        let pageCount;
        try {
            pageCount = (await PDFDocument.load(bytes, { updateMetadata: false })).getPageCount();
        } catch (error) {
            if (/encrypt/i.test(error.message)) {
                throw new Error(localized(language, 'هذا الملف محمي بكلمة مرور. افتحه أولًا بأداة «فك حماية PDF».', 'This file is password-protected. Unlock it with the Unlock PDF tool first.'));
            }
            throw new Error(localized(language, 'تعذّرت قراءة الملف. إن كان تالفًا جرّب أداة «إصلاح PDF» أولًا.', 'The file could not be read. If it is damaged, try the Repair PDF tool first.'));
        }
        const { areas, errors } = parseAreas(values.areas, pageCount);
        if (errors.length) {
            throw new Error(localized(
                language,
                `تعذّر فهم سطر المناطق رقم ${errors.join('، ')}. اكتب كل منطقة هكذا: 1: 10 20 40 5 (الصفحة ثم س ص العرض الارتفاع بالنسبة المئوية)، والصفحات بين 1 و${pageCount}.`,
                `Could not read manual-area line ${errors.join(', ')}. Write each area like 1: 10 20 40 5 (page, then x y width height in percent), with pages between 1 and ${pageCount}.`,
            ));
        }
        if (!terms.length && !patterns.length && !areas.length) {
            throw new Error(localized(language, 'اكتب كلمة أو عبارة للحجب، أو اختر البحث عن البريد أو الهواتف، أو حدّد منطقة على الصفحة.', 'Enter a word or phrase to redact, choose emails or phone numbers, or mark an area on the page.'));
        }

        const { redactPdf } = await import('../pdf-advanced/redact-engine.js');
        const result = await redactPdf(bytes, { terms, patterns, areas });
        if (!result.bytes) {
            throw new Error(localized(language, 'لم يُعثر على أي نص مطابق في الملف، فلم يُحجب شيء. إن كانت الصفحات ممسوحة ضوئيًا فحدّد المناطق يدويًا.', 'No matching text was found in the file, so nothing was redacted. If the pages are scanned images, mark the areas by hand.'));
        }
        const blob = createPdfBlob(result.bytes);
        const pagesText = result.redactedPages.join(', ');
        return {
            value: localized(language, `${result.boxes} منطقة`, `${result.boxes} ${result.boxes === 1 ? 'area' : 'areas'}`),
            label: localized(language, 'الملف المحجوب جاهز للتنزيل', 'The redacted file is ready'),
            details: (() => {
                const what = [];
                if (result.textMatches) what.push(localized(language, `${result.textMatches} تطابقًا نصيًا`, `${result.textMatches} text ${result.textMatches === 1 ? 'match' : 'matches'}`));
                if (areas.length) what.push(localized(language, `${areas.length} منطقة يدوية`, `${areas.length} manual ${areas.length === 1 ? 'area' : 'areas'}`));
                if (!what.length) what.push(localized(language, 'تعليقات أو حقول نماذج تحتوي على النص', 'comments or form fields containing the text'));
                return localized(
                    language,
                    `حُجب ${what.join(' و')} في الصفحات: ${pagesText} من ${result.pageCount}. أُعيد بناء هذه الصفحات كصور${result.textLayer ? ' مع نص مخفي لباقي الكلمات' : ''}، ولم يُنسخ منها أي نص أصلي.`,
                    `Redacted ${what.join(' and ')} on page(s) ${pagesText} of ${result.pageCount}. Those pages were rebuilt as images${result.textLayer ? ' with an invisible text layer for the remaining words' : ''}; none of their original text was copied.`,
                );
            })(),
            download: { blob, filename: outputName(values.pdf, 'redacted') },
        };
    },
});

const pdfRedactToolDefinitions = Object.freeze({
    [pdfRedact.id]: pdfRedact,
});

export { pdfRedactToolDefinitions };

// END OF FILE
