import { assertPdfFile, createPdfBlob } from '../pdf-processing.js';

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

function fileInput(id, ar, en) {
    return Object.freeze({
        id,
        type: 'file',
        accept: 'application/pdf,.pdf',
        label: Object.freeze({ ar, en }),
        unit: Object.freeze({ ar: '', en: '' }),
    });
}

const pdfCompare = Object.freeze({
    id: 'pdf-compare',
    category: 'pdf',
    icon: 'PDF⇄',
    action: Object.freeze({ ar: 'قارن الملفين', en: 'Compare PDFs' }),
    title: Object.freeze({ ar: 'مقارنة ملفي PDF وإظهار الاختلافات', en: 'Compare Two PDFs' }),
    description: Object.freeze({
        ar: 'قارن نسختين من ملف PDF: قائمة بكل كلمة حُذفت أو أُضيفت، وكل صفحتين متقابلتين جنبًا إلى جنب مع تحديد المناطق المختلفة بالأحمر، في تقرير PDF واحد.',
        en: 'Compare two versions of a PDF: a list of every word that was removed or added, plus each pair of pages side by side with the areas that differ outlined in red, in one PDF report.',
    }),
    note: Object.freeze({
        ar: 'مقارنة النص تعمل على الكلمات في طبقة النص للملف كله، فالنص الذي انتقل إلى صفحة أخرى لا يُحسب تغييرًا. المقارنة البصرية تقارن الصفحة رقم 1 بالصفحة رقم 1 وهكذا، لذلك إضافة صفحة في المنتصف تجعل كل الصفحات التالية تظهر مختلفة. الملفات الممسوحة ضوئيًا بلا طبقة نص تُقارن بصريًا فقط.',
        en: 'The text comparison works on the words in each file\u2019s text layer across the whole document, so text that only moved to another page is not counted as a change. The visual comparison pairs page 1 with page 1 and so on, so a page inserted in the middle makes every later page look different. Scanned files without a text layer are compared visually only.',
    }),
    inputs: Object.freeze([
        fileInput('pdfA', 'الملف الأول (النسخة الأصلية)', 'First file (original version)'),
        fileInput('pdfB', 'الملف الثاني (النسخة المعدّلة)', 'Second file (changed version)'),
    ]),
    async process(values, language) {
        assertPdfFile(values.pdfA);
        assertPdfFile(values.pdfB);
        const { comparePdfs } = await import('../pdf-advanced/compare-engine.js');
        let result;
        try {
            result = await comparePdfs(
                new Uint8Array(await values.pdfA.arrayBuffer()),
                new Uint8Array(await values.pdfB.arrayBuffer()),
                { language, nameA: values.pdfA.name, nameB: values.pdfB.name },
            );
        } catch (error) {
            if (/password/i.test(error.message)) {
                throw new Error(localized(language, 'أحد الملفين محمي بكلمة مرور. افتحه أولًا بأداة «فك حماية PDF».', 'One of the files is password-protected. Unlock it with the Unlock PDF tool first.'));
            }
            throw new Error(localized(language, 'تعذّرت قراءة أحد الملفين كـ PDF.', 'One of the files could not be read as a PDF.'));
        }
        const blob = createPdfBlob(result.bytes);
        const first = result.entries.slice(0, 3).map((entry) => [
            entry.removed ? `− ${entry.removed}` : '',
            entry.added ? `+ ${entry.added}` : '',
        ].filter(Boolean).join(' ')).join(' | ');
        const identical = result.textChanges === 0 && result.changedPages.length === 0;
        return {
            value: identical
                ? localized(language, 'متطابقان', 'Identical')
                : localized(language, `${result.textChanges} اختلاف نصي`, `${result.textChanges} text ${result.textChanges === 1 ? 'change' : 'changes'}`),
            label: identical
                ? localized(language, 'لم يُعثر على أي اختلاف في النص أو الشكل', 'No differences were found in the text or the appearance')
                : localized(language, 'تقرير المقارنة جاهز للتنزيل', 'The comparison report is ready'),
            details: localized(
                language,
                `الصفحات المختلفة بصريًا: ${result.changedPages.length ? result.changedPages.join('، ') : 'لا يوجد'} (الأول ${result.pagesA} صفحة، الثاني ${result.pagesB} صفحة).${first ? ` أول الاختلافات: ${first}` : ''}`,
                `Pages that look different: ${result.changedPages.length ? result.changedPages.join(', ') : 'none'} (first file ${result.pagesA} pages, second ${result.pagesB}).${first ? ` First changes: ${first}` : ''}`,
            ),
            download: { blob, filename: 'pdf-comparison-report.pdf' },
        };
    },
});

const pdfCompareToolDefinitions = Object.freeze({
    [pdfCompare.id]: pdfCompare,
});

export { pdfCompareToolDefinitions };

// END OF FILE
