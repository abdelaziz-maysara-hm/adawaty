import {
    assertPdfFile,
    createPdfBlob,
    loadPdfJs,
    loadPdfLib,
    outputName,
} from '../pdf-processing.js';
import { runQpdf } from '../pdf-advanced/qpdf-runner.js';

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

function pdfInput() {
    return Object.freeze({
        id: 'pdf',
        type: 'file',
        accept: 'application/pdf,.pdf',
        label: Object.freeze({ ar: 'اختر ملف PDF', en: 'Choose a PDF file' }),
        unit: Object.freeze({ ar: '', en: '' }),
    });
}

function sizeLabel(bytes) {
    return `${(bytes / 1024).toFixed(1)} KB`;
}

// qpdf --show-encryption prints lines such as "print high resolution: not allowed".
const RESTRICTION_LABELS = [
    ['print', 'الطباعة', 'printing'],
    ['extract', 'نسخ النص والصور', 'copying text and images'],
    ['modify', 'التعديل', 'editing'],
];

function describeRestrictions(lines, language) {
    const blocked = RESTRICTION_LABELS.filter(([key]) => lines.some((line) => line.startsWith(key) && /not allowed/.test(line)));
    return blocked.map(([, ar, en]) => localized(language, ar, en));
}

async function pageCountOf(bytes) {
    const pdfjs = await loadPdfJs();
    const task = pdfjs.getDocument({ data: bytes.slice(0), isEvalSupported: false });
    try {
        const document = await task.promise;
        return document.numPages;
    } finally {
        await task.destroy();
    }
}

const pdfUnlock = Object.freeze({
    id: 'pdf-unlock',
    category: 'pdf',
    icon: 'PDF🔓',
    action: Object.freeze({ ar: 'افتح القفل', en: 'Unlock PDF' }),
    title: Object.freeze({ ar: 'فك حماية PDF وإزالة كلمة المرور', en: 'Unlock PDF (Remove Password)' }),
    description: Object.freeze({
        ar: 'أزل كلمة مرور فتح ملف PDF تعرفها، أو قيود الطباعة والنسخ والتعديل، واحصل على نسخة تفتح بدون كلمة مرور.',
        en: 'Remove the open password from a PDF you know the password for, or lift its print, copy and edit restrictions, and save a copy that opens freely.',
    }),
    note: Object.freeze({
        ar: 'الأداة لا تخمّن كلمات المرور ولا تكسرها: لإزالة كلمة مرور الفتح يجب أن تكتبها. أما الملفات المقيّدة فقط (تفتح بدون كلمة مرور لكن تمنع الطباعة أو النسخ) فتُفتح بدون إدخال شيء. استخدمها فقط مع ملفات تملك حق فتحها.',
        en: 'This tool does not guess or crack passwords: to remove an open password you must type it. Files that only carry restrictions (they open without a password but block printing or copying) are unlocked without entering anything. Only use it on files you have the right to open.',
    }),
    inputs: Object.freeze([
        pdfInput(),
        Object.freeze({
            id: 'password',
            type: 'password',
            required: false,
            label: Object.freeze({ ar: 'كلمة مرور الفتح (اتركها فارغة إن لم يطلب الملف كلمة مرور)', en: 'Open password (leave empty if the file opens without one)' }),
            unit: Object.freeze({ ar: '', en: '' }),
            placeholder: Object.freeze({ ar: '', en: '' }),
        }),
    ]),
    async process(values, language) {
        assertPdfFile(values.pdf);
        const input = new Uint8Array(await values.pdf.arrayBuffer());
        const password = String(values.password ?? '');

        // Without a password, --show-encryption either lists the encryption
        // (restrictions only), says the file is not encrypted, or fails with
        // "invalid password" when a password is needed to open it.
        const probe = await runQpdf(['--show-encryption', '/in.pdf'], { '/in.pdf': input });
        const probeText = [...probe.stdout, ...probe.stderr].join('\n');
        if (probe.code === 0 && /not encrypted/i.test(probeText)) {
            throw new Error(localized(language, 'هذا الملف غير محمي: لا يحتوي على كلمة مرور ولا على قيود، فلا يوجد ما يُزال.', 'This file is not protected: it has no password and no restrictions, so there is nothing to remove.'));
        }
        const needsPassword = probe.code !== 0 && /invalid password/i.test(probeText);
        if (probe.code !== 0 && !needsPassword) {
            throw new Error(localized(language, 'تعذّرت قراءة الملف كـ PDF. إن كان تالفًا جرّب أداة إصلاح PDF أولًا.', 'The file could not be read as a PDF. If it is damaged, try the Repair PDF tool first.'));
        }
        if (needsPassword && !password) {
            throw new Error(localized(language, 'هذا الملف يطلب كلمة مرور للفتح. اكتبها في الحقل ثم أعد المحاولة.', 'This file needs a password to open. Type it in the password field and try again.'));
        }

        const passwordArgs = password ? [`--password=${password}`] : [];
        const info = needsPassword ? await runQpdf(['--show-encryption', ...passwordArgs, '/in.pdf'], { '/in.pdf': input }) : probe;
        const run = await runQpdf(['--decrypt', ...passwordArgs, '/in.pdf', '/out.pdf'], { '/in.pdf': input }, ['/out.pdf']);
        const output = run.outputs['/out.pdf'];
        if (run.code === 2 || !output?.length) {
            if (/invalid password/i.test([...run.stderr, ...run.stdout].join(' ')) || needsPassword) {
                throw new Error(localized(language, 'كلمة المرور غير صحيحة. تأكد من الأحرف الكبيرة والصغيرة ولغة لوحة المفاتيح.', 'The password is incorrect. Check upper/lower case and the keyboard language.'));
            }
            throw new Error(localized(language, 'تعذّر فك حماية هذا الملف.', 'This file could not be unlocked.'));
        }

        const pages = await pageCountOf(output);
        const blocked = describeRestrictions(info.stdout, language);
        const removed = [];
        if (needsPassword) removed.push(localized(language, 'كلمة مرور الفتح', 'the open password'));
        if (blocked.length) removed.push(localized(language, `قيود ${blocked.join('، ')}`, `restrictions on ${blocked.join(', ')}`));
        if (!removed.length) removed.push(localized(language, 'التشفير', 'the encryption'));

        const blob = createPdfBlob(output);
        return {
            value: localized(language, `${pages} صفحة`, `${pages} pages`),
            label: localized(language, 'الملف المفتوح جاهز للتنزيل', 'The unlocked file is ready'),
            details: localized(
                language,
                `أُزيلت: ${removed.join('، ')}. يفتح الملف الآن بدون كلمة مرور ويمكن طباعته ونسخه وتعديله. الحجم: ${sizeLabel(blob.size)}.`,
                `Removed: ${removed.join(' and ')}. The file now opens without a password and can be printed, copied and edited. Size: ${sizeLabel(blob.size)}.`,
            ),
            download: { blob, filename: outputName(values.pdf, 'unlocked') },
        };
    },
});

/**
 * Repair: first let qpdf rewrite the file (it fixes many structural problems and
 * reports what it fixed). If qpdf cannot open it, pdf-lib parses every object in
 * the file from start to end without relying on the cross-reference table and
 * writes a new file with a freshly built table. The result is checked by opening
 * it again with pdf.js.
 */
async function repairBytes(input) {
    const notes = [];
    const viaQpdf = await runQpdf(['--warning-exit-0', '/in.pdf', '/out.pdf'], { '/in.pdf': input }, ['/out.pdf']);
    const qpdfOutput = viaQpdf.outputs['/out.pdf'];
    if (viaQpdf.code === 0 && qpdfOutput?.length) {
        const warnings = viaQpdf.stderr.filter((line) => /WARNING/i.test(line));
        return { bytes: qpdfOutput, engine: 'qpdf', warnings: warnings.length, notes };
    }
    notes.push(viaQpdf.stderr.join(' ').slice(0, 200));
    const { PDFDocument } = await loadPdfLib();
    const document = await PDFDocument.load(input, { ignoreEncryption: true, throwOnInvalidObject: false, updateMetadata: false });
    if (document.isEncrypted) {
        const error = new Error('encrypted');
        error.code = 'ENCRYPTED';
        throw error;
    }
    if (document.getPageCount() === 0) throw new Error('no pages');
    const rebuilt = await document.save({ useObjectStreams: false });
    return { bytes: rebuilt, engine: 'rebuild', warnings: 0, notes };
}

const pdfRepair = Object.freeze({
    id: 'pdf-repair',
    category: 'pdf',
    icon: 'PDF🛠',
    action: Object.freeze({ ar: 'أصلح الملف', en: 'Repair PDF' }),
    title: Object.freeze({ ar: 'إصلاح ملف PDF التالف', en: 'Repair a Damaged PDF' }),
    description: Object.freeze({
        ar: 'أعد بناء جدول المراجع الداخلي لملف PDF تالف أو مقطوع لا يفتح، واحفظ نسخة سليمة البنية تفتح في برامج القراءة.',
        en: 'Rebuild the internal cross-reference table of a damaged or broken PDF that won\u2019t open, and save a structurally clean copy that PDF readers can open.',
    }),
    note: Object.freeze({
        ar: 'الإصلاح يعيد بناء بنية الملف من الكائنات الموجودة فيه. لا يمكنه استرجاع محتوى غير موجود أصلًا في الملف (مثل صفحات مقطوعة من نهاية ملف لم يكتمل تنزيله). الملفات المحمية بكلمة مرور افتحها أولًا بأداة فك حماية PDF.',
        en: 'Repair rebuilds the file\u2019s structure from the objects it still contains. It cannot bring back content that is missing from the file (for example pages cut off the end of an incomplete download). Unlock password-protected files with the Unlock PDF tool first.',
    }),
    inputs: Object.freeze([pdfInput()]),
    async process(values, language) {
        assertPdfFile(values.pdf);
        const input = new Uint8Array(await values.pdf.arrayBuffer());
        if (!new TextDecoder('latin1').decode(input.slice(0, 1024)).includes('%PDF-')) {
            throw new Error(localized(language, 'هذا الملف لا يحتوي على بيانات PDF (لا توجد علامة %PDF في بدايته)، فلا يمكن إصلاحه كملف PDF.', 'This file has no PDF data (no %PDF marker at its start), so it cannot be repaired as a PDF.'));
        }
        let repaired;
        try {
            repaired = await repairBytes(input);
        } catch (error) {
            if (error.code === 'ENCRYPTED') {
                throw new Error(localized(language, 'هذا الملف محمي بكلمة مرور. افتحه أولًا بأداة «فك حماية PDF» ثم أصلحه.', 'This file is password-protected. Unlock it with the Unlock PDF tool first, then repair it.'));
            }
            throw new Error(localized(language, 'تعذّر إصلاح هذا الملف: لم يُعثر فيه على صفحات قابلة للاستعادة.', 'This file could not be repaired: no recoverable pages were found in it.'));
        }
        let pages;
        try {
            pages = await pageCountOf(repaired.bytes);
        } catch {
            throw new Error(localized(language, 'تعذّر إصلاح هذا الملف: النسخة المعاد بناؤها لا تفتح أيضًا.', 'This file could not be repaired: the rebuilt copy does not open either.'));
        }
        const blob = createPdfBlob(repaired.bytes);
        const how = repaired.engine === 'qpdf'
            ? localized(language, `أعاد qpdf كتابة الملف${repaired.warnings ? ` وصحّح ${repaired.warnings} مشكلة في بنيته` : ' ولم يجد أخطاء في بنيته'}.`, `qpdf rewrote the file${repaired.warnings ? ` and fixed ${repaired.warnings} structural problem(s)` : ' and found no structural errors'}.`)
            : localized(language, 'جدول المراجع كان تالفًا، فأُعيد بناؤه بقراءة كل كائنات الملف من جديد.', 'The cross-reference table was damaged, so it was rebuilt by reading every object in the file again.');
        return {
            value: localized(language, `${pages} صفحة`, `${pages} pages`),
            label: localized(language, 'الملف المُصلح جاهز للتنزيل', 'The repaired file is ready'),
            details: `${how} ${localized(language, 'الحجم', 'Size')}: ${sizeLabel(blob.size)}.`,
            download: { blob, filename: outputName(values.pdf, 'repaired') },
        };
    },
});

const pdfUnlockRepairToolDefinitions = Object.freeze({
    [pdfUnlock.id]: pdfUnlock,
    [pdfRepair.id]: pdfRepair,
});

export { pdfUnlockRepairToolDefinitions };

// END OF FILE
