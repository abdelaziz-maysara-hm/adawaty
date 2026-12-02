import { CLOUD_PDF_PAGE_LIMIT, recognizeImageWith, recognizePdfWith } from '../ocr-processing.js';
import { cloudAiMessage, cloudDeclinedNote, pickEngine } from '../cloud-ai.js?v=ai1';
import { createDocx } from './pdf-content-tools.js';

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

function languageInput() {
    return Object.freeze({
        id: 'ocrLanguage',
        type: 'select',
        label: Object.freeze({ ar: 'لغة المستند', en: 'Document language' }),
        unit: Object.freeze({ ar: '', en: '' }),
        defaultByLanguage: Object.freeze({ ar: 'ara', en: 'eng' }),
        options: Object.freeze([
            Object.freeze({ value: 'ara', label: Object.freeze({ ar: 'العربية', en: 'Arabic' }) }),
            Object.freeze({ value: 'eng', label: Object.freeze({ ar: 'الإنجليزية', en: 'English' }) }),
            Object.freeze({ value: 'ara+eng', label: Object.freeze({ ar: 'العربية والإنجليزية', en: 'Arabic and English' }) }),
        ]),
    });
}

function engineInput() {
    return Object.freeze({
        id: 'engine',
        type: 'select',
        label: Object.freeze({ ar: 'طريقة التعرّف', en: 'Recognition engine' }),
        unit: Object.freeze({ ar: '', en: '' }),
        value: 'browser',
        options: Object.freeze([
            Object.freeze({ value: 'browser', label: Object.freeze({ ar: 'على جهازك (Tesseract، لا يُرفع شيء)', en: 'On your device (Tesseract, nothing uploaded)' }) }),
            Object.freeze({ value: 'cloud', label: Object.freeze({ ar: 'ذكاء اصطناعي سحابي (أدق، تُرسل الصورة إلى Cloudflare)', en: 'Cloud AI (more accurate, image sent to Cloudflare)' }) }),
        ]),
    });
}

// Explains which engine produced the text, and why the browser engine took over.
function engineNote(language, { cloudPages = 0, totalPages = 1, fallback = null, engine, declined = false }) {
    const parts = [];
    if (declined) parts.push(cloudDeclinedNote(language));
    if (engine === 'cloud' || cloudPages > 0) {
        parts.push(totalPages > 1
            ? localized(language, `${cloudPages} من ${totalPages} صفحة بالذكاء الاصطناعي السحابي`, `${cloudPages} of ${totalPages} pages with cloud AI`)
            : localized(language, 'بالذكاء الاصطناعي السحابي', 'Read with cloud AI'));
        if (totalPages > CLOUD_PDF_PAGE_LIMIT && !fallback) {
            parts.push(localized(language, `الوضع السحابي يغطي أول ${CLOUD_PDF_PAGE_LIMIT} صفحات، والباقي على جهازك`, `Cloud mode covers the first ${CLOUD_PDF_PAGE_LIMIT} pages; the rest ran on your device`));
        }
    }
    if (fallback) {
        parts.push(`${cloudAiMessage(fallback, language)} ${localized(language, 'لذلك أكمل Tesseract على جهازك.', 'So Tesseract finished the job on your device.')}`);
    }
    return parts.join(' · ');
}

function pdfInput() {
    return Object.freeze({
        id: 'pdf',
        type: 'file',
        accept: 'application/pdf,.pdf',
        label: Object.freeze({ ar: 'اختر ملف PDF مصورًا', en: 'Choose a scanned PDF' }),
        unit: Object.freeze({ ar: '', en: '' }),
    });
}

function textResult(text, filename, language, ar, en, note = '') {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    return {
        value: localized(language, `${text.length} حرف`, `${text.length} characters`),
        label: localized(language, ar, en),
        details: [`${(blob.size / 1024).toFixed(1)} KB`, note].filter(Boolean).join(' · '),
        download: { blob, filename },
    };
}

function joinedPages(pages, language) {
    return pages.map((page, index) => (
        `--- ${localized(language, 'صفحة', 'Page')} ${index + 1} ---\n${page}`
    )).join('\n\n');
}

const scannedPdfOcr = Object.freeze({
    id: 'scanned-pdf-ocr',
    category: 'pdf',
    icon: 'OCR PDF',
    action: Object.freeze({ ar: 'تعرّف على النص', en: 'Run OCR' }),
    title: Object.freeze({ ar: 'استخراج النص من PDF مصور OCR', en: 'Scanned PDF OCR' }),
    description: Object.freeze({
        ar: 'حوّل صفحات PDF الممسوحة ضوئيًا إلى نص قابل للبحث والنسخ باستخدام التعرف الضوئي على الحروف.',
        en: 'Turn scanned PDF pages into searchable, copyable text using optical character recognition.',
    }),
    note: Object.freeze({
        ar: 'تعمل المعالجة على جهازك افتراضيًا وقد تستغرق عدة دقائق للمستندات الكبيرة. الوضع السحابي اختياري: يرسل صور أول 10 صفحات إلى Cloudflare Workers AI دون تخزينها، وله حد مجاني يومي.',
        en: 'Processing runs on your device by default and large documents may take several minutes. The optional cloud mode sends images of the first 10 pages to Cloudflare Workers AI without storing them, and has a free daily limit.',
    }),
    inputs: Object.freeze([pdfInput(), languageInput(), engineInput()]),
    async process(values, language) {
        const choice = pickEngine(values.engine, language);
        const { pages, cloudPages, fallback } = await recognizePdfWith(values.pdf, values.ocrLanguage, choice.engine);
        const text = joinedPages(pages, language);
        const base = values.pdf.name.replace(/\.pdf$/i, '') || 'scanned-document';
        return textResult(
            text,
            `${base}-ocr.txt`,
            language,
            'تم التعرف على نص المستند',
            'Scanned PDF text recognized',
            engineNote(language, { cloudPages, totalPages: pages.length, fallback, engine: cloudPages ? 'cloud' : 'browser', declined: choice.declined }),
        );
    },
});

const scannedPdfToWord = Object.freeze({
    id: 'scanned-pdf-to-word-ocr',
    category: 'pdf',
    icon: 'OCR→DOCX',
    action: Object.freeze({ ar: 'حوّل إلى Word', en: 'Convert to Word' }),
    title: Object.freeze({ ar: 'تحويل PDF مصور إلى Word باستخدام OCR', en: 'Scanned PDF to Word with OCR' }),
    description: Object.freeze({
        ar: 'تعرّف على النص داخل صفحات PDF المصورة وأنشئ مستند Word قابلًا للتعديل مع فصل الصفحات.',
        en: 'Recognize text in scanned PDF pages and create an editable Word document with page separation.',
    }),
    note: Object.freeze({
        ar: 'ينقل النص إلى Word ولا يعيد بناء التصميم الأصلي المعقد أو الصور والجداول تلقائيًا. تعمل المعالجة على جهازك افتراضيًا؛ الوضع السحابي اختياري: يرسل صور أول 10 صفحات إلى Cloudflare Workers AI دون تخزينها، وله حد مجاني يومي.',
        en: 'This transfers recognized text to Word; it does not recreate complex layouts, images or tables. Processing runs on your device by default; the optional cloud mode sends images of the first 10 pages to Cloudflare Workers AI without storing them, and has a free daily limit.',
    }),
    inputs: Object.freeze([pdfInput(), languageInput(), engineInput()]),
    async process(values, language) {
        const choice = pickEngine(values.engine, language);
        const { pages, cloudPages, fallback } = await recognizePdfWith(values.pdf, values.ocrLanguage, choice.engine);
        const blob = await createDocx(pages);
        const base = values.pdf.name.replace(/\.pdf$/i, '') || 'scanned-document';
        const note = engineNote(language, { cloudPages, totalPages: pages.length, fallback, engine: cloudPages ? 'cloud' : 'browser', declined: choice.declined });
        return {
            value: localized(language, `${pages.length} صفحة`, `${pages.length} pages`),
            label: localized(language, 'مستند Word جاهز', 'OCR Word document is ready'),
            details: [`${(blob.size / 1024).toFixed(1)} KB`, note].filter(Boolean).join(' · '),
            download: { blob, filename: `${base}-ocr.docx` },
        };
    },
});

const imageOcr = Object.freeze({
    id: 'image-to-text-ocr',
    category: 'image',
    icon: 'IMG→TXT',
    action: Object.freeze({ ar: 'استخرج النص', en: 'Extract text' }),
    title: Object.freeze({ ar: 'تحويل الصورة إلى نص OCR', en: 'Image to Text OCR' }),
    description: Object.freeze({
        ar: 'استخرج النص العربي أو الإنجليزي من صورة فاتورة أو مستند أو لقطة شاشة ونزّله كملف نصي.',
        en: 'Extract Arabic or English text from a receipt, document image or screenshot and download it as text.',
    }),
    note: Object.freeze({
        ar: 'استخدم صورة واضحة ومستقيمة للحصول على أفضل نتيجة. افتراضيًا لا تُرفع الصورة. الوضع السحابي اختياري وأدق عادةً مع العربية: يرسل الصورة إلى Cloudflare Workers AI دون تخزينها، وله حد مجاني يومي.',
        en: 'Use a clear, straight image for best results. By default the image is not uploaded. The optional cloud mode is usually more accurate for Arabic: it sends the image to Cloudflare Workers AI without storing it, and has a free daily limit.',
    }),
    inputs: Object.freeze([
        Object.freeze({
            id: 'image',
            type: 'file',
            accept: 'image/png,image/jpeg,image/webp,image/bmp,.png,.jpg,.jpeg,.webp,.bmp',
            label: Object.freeze({ ar: 'اختر صورة', en: 'Choose an image' }),
            unit: Object.freeze({ ar: '', en: '' }),
        }),
        languageInput(),
        engineInput(),
    ]),
    async process(values, language) {
        const choice = pickEngine(values.engine, language);
        const { text, engine, fallback } = await recognizeImageWith(values.image, values.ocrLanguage, choice.engine);
        const base = values.image.name.replace(/\.[^.]+$/, '') || 'image';
        return textResult(
            text,
            `${base}-ocr.txt`,
            language,
            'تم استخراج النص من الصورة',
            'Image text extracted',
            engineNote(language, { engine, fallback, declined: choice.declined }),
        );
    },
});

const ocrToolDefinitions = Object.freeze({
    [scannedPdfOcr.id]: scannedPdfOcr,
    [scannedPdfToWord.id]: scannedPdfToWord,
    [imageOcr.id]: imageOcr,
});

export { ocrToolDefinitions };

// END OF FILE
