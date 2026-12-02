import { assertPdfFile, createPdfBlob } from '../pdf-processing.js';

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

function setProgressLabel(text) {
    const label = document.querySelector('#tool-progress-label');
    if (label) label.textContent = text;
}

const pdfTranslate = Object.freeze({
    id: 'pdf-translate',
    category: 'pdf',
    icon: 'PDF文A',
    action: Object.freeze({ ar: 'ترجم الملف', en: 'Translate PDF' }),
    title: Object.freeze({ ar: 'ترجمة ملف PDF بين العربية والإنجليزية', en: 'Translate PDF (English ⇄ Arabic)' }),
    description: Object.freeze({
        ar: 'ترجم نص ملف PDF من الإنجليزية إلى العربية أو من العربية إلى الإنجليزية داخل متصفحك، مع وضع الترجمة مكان النص الأصلي في كل صفحة، أو احصل على الترجمة كملف نصي.',
        en: 'Translate the text of a PDF from English to Arabic or from Arabic to English inside your browser, with the translation placed where the original text was on each page, or get it as a plain text file.',
    }),
    note: Object.freeze({
        ar: 'الترجمة آلية بنموذج OPUS-MT (من جامعة هلسنكي) يعمل على جهازك؛ في أول استخدام يُنزَّل النموذج مرة واحدة (نحو 110 ميجابايت لكل اتجاه) ثم يُحفظ في المتصفح. جودتها جيدة للجمل الواضحة لكنها قد تخطئ في المصطلحات والأسماء، فراجعها قبل الاعتماد عليها. الصفحات في الملف الناتج صور عليها الترجمة مع نص مخفي للبحث والنسخ. يُترجم أول 30 صفحة فقط، والصفحات الممسوحة ضوئيًا بلا طبقة نص لا تُترجم.',
        en: 'This is machine translation with an OPUS-MT model (from the University of Helsinki) running on your device; the first time, the model is downloaded once (about 110 MB per direction) and then kept by your browser. It is good on clear sentences but can get terms and names wrong, so review it before relying on it. Pages in the result are images with the translation on them plus an invisible text layer for search and copy. Only the first 30 pages are translated, and scanned pages without a text layer are not translated.',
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
            id: 'direction',
            type: 'select',
            label: Object.freeze({ ar: 'اتجاه الترجمة', en: 'Translation direction' }),
            unit: Object.freeze({ ar: '', en: '' }),
            options: Object.freeze([
                Object.freeze({ value: 'auto', label: Object.freeze({ ar: 'تلقائي (حسب لغة الملف)', en: 'Automatic (from the file\u2019s language)' }) }),
                Object.freeze({ value: 'en-ar', label: Object.freeze({ ar: 'من الإنجليزية إلى العربية', en: 'English to Arabic' }) }),
                Object.freeze({ value: 'ar-en', label: Object.freeze({ ar: 'من العربية إلى الإنجليزية', en: 'Arabic to English' }) }),
            ]),
        }),
        Object.freeze({
            id: 'output',
            type: 'select',
            label: Object.freeze({ ar: 'الناتج', en: 'Output' }),
            unit: Object.freeze({ ar: '', en: '' }),
            options: Object.freeze([
                Object.freeze({ value: 'pdf', label: Object.freeze({ ar: 'ملف PDF بنفس تخطيط الصفحات', en: 'PDF with the same page layout' }) }),
                Object.freeze({ value: 'txt', label: Object.freeze({ ar: 'ملف نصي (TXT) بالترجمة فقط', en: 'Text file (TXT) with the translation only' }) }),
            ]),
        }),
    ]),
    async process(values, language) {
        assertPdfFile(values.pdf);
        const { translatePdf } = await import('../pdf-advanced/translate-engine.js');
        let result;
        try {
            result = await translatePdf(new Uint8Array(await values.pdf.arrayBuffer()), {
                direction: values.direction,
                output: values.output,
                onStatus: (status) => {
                    if (status.stage === 'download') {
                        const percent = Math.round((status.loaded / status.total) * 100);
                        setProgressLabel(localized(language, `تنزيل نموذج الترجمة (مرة واحدة فقط)… ${percent}%`, `Downloading the translation model (first time only)… ${percent}%`));
                    } else if (status.stage === 'translate') {
                        setProgressLabel(localized(language, `جارٍ الترجمة… فقرة ${status.done} من ${status.total}`, `Translating… paragraph ${status.done} of ${status.total}`));
                    }
                },
            });
        } catch (error) {
            if (/password/i.test(error.message)) {
                throw new Error(localized(language, 'الملف محمي بكلمة مرور. افتحه أولًا بأداة «فك حماية PDF».', 'The file is password-protected. Unlock it with the Unlock PDF tool first.'));
            }
            if (/translation engine|fetch|network|Failed to fetch|huggingface/i.test(error.message)) {
                throw new Error(localized(language, 'تعذّر تنزيل نموذج الترجمة. تحقق من الاتصال بالإنترنت ثم أعد المحاولة.', 'The translation model could not be downloaded. Check your internet connection and try again.'));
            }
            throw new Error(localized(language, 'تعذّرت ترجمة هذا الملف.', 'This file could not be translated.'));
        }
        if (result.error === 'no-text') {
            throw new Error(localized(language, 'لا يحتوي الملف على نص عربي أو إنجليزي قابل للقراءة (قد يكون ممسوحًا ضوئيًا). حوّله أولًا بأداة OCR ثم ترجمه.', 'The file has no readable English or Arabic text (it may be scanned). Run it through the OCR tool first, then translate it.'));
        }
        const directionLabel = result.direction === 'en-ar'
            ? localized(language, 'من الإنجليزية إلى العربية', 'English to Arabic')
            : localized(language, 'من العربية إلى الإنجليزية', 'Arabic to English');
        const limitNote = result.totalPages > result.pages
            ? localized(language, ` تُرجمت أول ${result.pages} صفحة من ${result.totalPages}.`, ` The first ${result.pages} of ${result.totalPages} pages were translated.`)
            : '';
        const base = values.pdf.name.replace(/\.pdf$/i, '') || 'document';
        const suffix = result.direction === 'en-ar' ? 'ar' : 'en';
        if (values.output === 'txt') {
            const blob = new Blob([result.text], { type: 'text/plain;charset=utf-8' });
            return {
                value: localized(language, `${result.blocks} فقرة`, `${result.blocks} paragraphs`),
                label: localized(language, `الترجمة ${directionLabel} جاهزة`, `The ${directionLabel} translation is ready`),
                details: localized(language, `ترجمة آلية، راجعها قبل الاعتماد عليها.${limitNote}`, `Machine translation; review it before relying on it.${limitNote}`),
                download: { blob, filename: `${base}-${suffix}.txt` },
            };
        }
        const blob = createPdfBlob(result.bytes);
        return {
            value: localized(language, `${result.pages} صفحة`, `${result.pages} pages`),
            label: localized(language, `الملف المترجم ${directionLabel} جاهز`, `The ${directionLabel} translated PDF is ready`),
            details: localized(
                language,
                `تُرجمت ${result.blocks} فقرة ووُضعت مكان النص الأصلي. ترجمة آلية، راجعها قبل الاعتماد عليها.${limitNote}`,
                `${result.blocks} paragraphs were translated and placed where the original text was. Machine translation; review it before relying on it.${limitNote}`,
            ),
            download: { blob, filename: `${base}-${suffix}.pdf` },
        };
    },
});

const pdfTranslateToolDefinitions = Object.freeze({
    [pdfTranslate.id]: pdfTranslate,
});

export { pdfTranslateToolDefinitions };

// END OF FILE
