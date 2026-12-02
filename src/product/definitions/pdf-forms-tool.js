import { assertPdfFile, createPdfBlob, outputName } from '../pdf-processing.js';
import { formatFormSpec, parseFormSpec } from '../pdf-advanced/forms-spec.js';

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

/** When a PDF is chosen, its fields and current values are listed in the values box. */
function enhanceFormsForm({ form, language }) {
    const fileInput = form.elements.namedItem('pdf');
    const valuesInput = form.elements.namedItem('fields');
    if (!fileInput || !valuesInput) return;
    const status = document.createElement('p');
    status.className = 'pdf-forms-status';
    status.style.cssText = 'margin:6px 0 0;font-size:.9em;opacity:.85;';
    status.setAttribute('aria-live', 'polite');
    valuesInput.closest('label')?.append(status);
    let readToken = 0;
    let readKey = '';
    fileInput.addEventListener('change', async () => {
        const file = fileInput.files?.[0];
        const key = file ? `${file.name}|${file.size}|${file.lastModified}` : '';
        // The page can report the same choice more than once; keep what is already listed (and any edits).
        if (key && key === readKey) return;
        readKey = key;
        const token = ++readToken;
        status.textContent = '';
        if (!file) return;
        // The list belongs to the previous file; clear it until this file's fields are read.
        valuesInput.value = '';
        status.textContent = localized(language, 'جارٍ قراءة حقول النموذج…', 'Reading the form fields…');
        try {
            const { readFormFields } = await import('../pdf-advanced/forms-engine.js');
            const fields = await readFormFields(new Uint8Array(await file.arrayBuffer()));
            if (token !== readToken) return;
            valuesInput.value = formatFormSpec(fields, language);
            status.textContent = fields.length
                ? localized(language, `وُجد ${fields.length} حقلًا. عدّل القيم في المربع أعلاه.`, `Found ${fields.length} field(s). Edit the values in the box above.`)
                : localized(language, 'لا يحتوي الملف على حقول نماذج؛ يمكنك إضافة حقول كما في المثال.', 'The file has no form fields; you can add fields as shown in the example.');
            valuesInput.dispatchEvent(new Event('input', { bubbles: true }));
        } catch (error) {
            if (token !== readToken) return;
            status.textContent = /encrypt/i.test(error.message)
                ? localized(language, 'الملف محمي بكلمة مرور. افتحه أولًا بأداة «فك حماية PDF».', 'The file is password-protected. Unlock it with the Unlock PDF tool first.')
                : localized(language, 'تعذّرت قراءة حقول هذا الملف.', 'The fields of this file could not be read.');
        }
    });
}

const PROBLEM_TEXT = {
    missing: ['لا يوجد حقل بهذا الاسم', 'no field with this name'],
    check: ['القيمة يجب أن تكون yes أو no', 'the value must be yes or no'],
    option: ['القيمة ليست من الاختيارات المتاحة', 'the value is not one of the choices'],
    'too-long': ['النص أطول من الحد المسموح للحقل', 'the text is longer than the field allows'],
    exists: ['يوجد حقل بالاسم نفسه', 'a field with this name already exists'],
    page: ['رقم الصفحة غير موجود', 'that page does not exist'],
    unsupported: ['هذا النوع من الحقول لا يُملأ', 'this kind of field cannot be filled'],
    failed: ['تعذّر ملء الحقل', 'the field could not be filled'],
};

const pdfForms = Object.freeze({
    id: 'pdf-forms',
    category: 'pdf',
    icon: 'PDF☑',
    action: Object.freeze({ ar: 'املأ النموذج', en: 'Fill form' }),
    title: Object.freeze({ ar: 'ملء نماذج PDF وتثبيتها', en: 'Fill PDF Forms' }),
    description: Object.freeze({
        ar: 'املأ حقول نموذج PDF (نصوص ومربعات اختيار وقوائم وأزرار اختيار) بالعربي أو الإنجليزي، وثبّتها اختياريًا حتى لا تُعدَّل، أو أضف حقول نص ومربعات اختيار بسيطة.',
        en: 'Fill in the fields of a PDF form (text boxes, checkboxes, dropdowns and radio buttons) in English or Arabic, optionally flatten them so they can no longer be edited, or add simple text fields and checkboxes.',
    }),
    note: Object.freeze({
        ar: 'تعمل الأداة مع نماذج AcroForm المعتادة. نماذج XFA (من Adobe LiveCycle) وحقول التوقيع الرقمي غير مدعومة. النص الذي لا يدعمه خط Helvetica القياسي (مثل العربية) يُعرض في الحقل كصورة يرسمها المتصفح، مع حفظ النص نفسه كقيمة للحقل.',
        en: 'Works with regular AcroForm forms. XFA forms (from Adobe LiveCycle) and digital-signature fields are not supported. Text that the standard Helvetica font cannot show (such as Arabic) is displayed in the field as an image drawn by your browser, while the text itself is saved as the field value.',
    }),
    inputs: Object.freeze([
        Object.freeze({
            id: 'pdf',
            type: 'file',
            accept: 'application/pdf,.pdf',
            label: Object.freeze({ ar: 'اختر نموذج PDF', en: 'Choose a PDF form' }),
            unit: Object.freeze({ ar: '', en: '' }),
        }),
        Object.freeze({
            id: 'fields',
            type: 'textarea',
            rows: 10,
            required: false,
            label: Object.freeze({ ar: 'قيم الحقول (تظهر تلقائيًا بعد اختيار الملف: اسم الحقل = القيمة)', en: 'Field values (listed automatically once you choose the file: field name = value)' }),
            unit: Object.freeze({ ar: '', en: '' }),
            placeholder: Object.freeze({ ar: 'الاسم = منى علي\nموافق = yes\n+ text الهاتف @ 1: 10 20 40 4', en: 'Full name = Mona Ali\nAgree = yes\n+ text Phone @ 1: 10 20 40 4' }),
        }),
        Object.freeze({
            id: 'flatten',
            type: 'select',
            label: Object.freeze({ ar: 'بعد الملء', en: 'After filling' }),
            unit: Object.freeze({ ar: '', en: '' }),
            options: Object.freeze([
                Object.freeze({ value: 'keep', label: Object.freeze({ ar: 'اترك الحقول قابلة للتعديل', en: 'Keep the fields editable' }) }),
                Object.freeze({ value: 'flatten', label: Object.freeze({ ar: 'ثبّت القيم في الصفحة (لا يمكن تعديلها)', en: 'Flatten the values into the page (no longer editable)' }) }),
            ]),
        }),
    ]),
    enhanceForm: enhanceFormsForm,
    async process(values, language) {
        assertPdfFile(values.pdf);
        const spec = parseFormSpec(values.fields);
        if (spec.errors.length) {
            throw new Error(localized(
                language,
                `تعذّر فهم السطر رقم ${spec.errors.join('، ')}. اكتب «اسم الحقل = القيمة»، أو لإضافة حقل: + text الاسم @ 1: 10 20 40 4.`,
                `Could not read line ${spec.errors.join(', ')}. Write "field name = value", or to add a field: + text Name @ 1: 10 20 40 4.`,
            ));
        }
        if (!spec.values.length && !spec.adds.length && values.flatten !== 'flatten') {
            throw new Error(localized(language, 'لا توجد قيم لملئها. اكتب «اسم الحقل = القيمة» لكل حقل.', 'There are no values to fill. Write "field name = value" for each field.'));
        }
        const { fillForm } = await import('../pdf-advanced/forms-engine.js');
        let result;
        try {
            result = await fillForm(new Uint8Array(await values.pdf.arrayBuffer()), spec, { flatten: values.flatten === 'flatten' });
        } catch (error) {
            if (/encrypt/i.test(error.message)) {
                throw new Error(localized(language, 'الملف محمي بكلمة مرور. افتحه أولًا بأداة «فك حماية PDF».', 'The file is password-protected. Unlock it with the Unlock PDF tool first.'));
            }
            throw new Error(localized(language, 'تعذّرت معالجة النموذج في هذا الملف.', 'The form in this file could not be processed.'));
        }
        if (result.problems.length) {
            const list = result.problems.slice(0, 4).map((problem) => {
                const [ar, en] = PROBLEM_TEXT[problem.kind] ?? PROBLEM_TEXT.failed;
                return localized(language, `السطر ${problem.line} («${problem.name}»): ${ar}`, `line ${problem.line} ("${problem.name}"): ${en}`);
            }).join(localized(language, '؛ ', '; '));
            throw new Error(localized(language, `لم يُحفظ الملف لأن بعض السطور تحتاج تصحيحًا: ${list}.`, `The file was not saved because some lines need fixing: ${list}.`));
        }
        const blob = createPdfBlob(result.bytes);
        const parts = [];
        if (result.filled.length) parts.push(localized(language, `مُلئ ${result.filled.length} حقلًا`, `${result.filled.length} field(s) filled`));
        if (result.added) parts.push(localized(language, `أُضيف ${result.added} حقلًا جديدًا`, `${result.added} new field(s) added`));
        parts.push(result.flattened
            ? localized(language, 'وثُبّتت القيم في الصفحات فلم تعد قابلة للتعديل', 'and the values were flattened into the pages so they can no longer be edited')
            : localized(language, 'والحقول ما زالت قابلة للتعديل', 'and the fields are still editable'));
        return {
            value: localized(language, `${result.filled.length} حقل`, `${result.filled.length} ${result.filled.length === 1 ? 'field' : 'fields'}`),
            label: localized(language, 'النموذج المملوء جاهز للتنزيل', 'The filled form is ready'),
            details: `${parts.join(localized(language, '، ', ', '))}.`,
            download: { blob, filename: outputName(values.pdf, result.flattened ? 'filled-flattened' : 'filled') },
        };
    },
});

const pdfFormsToolDefinitions = Object.freeze({
    [pdfForms.id]: pdfForms,
});

export { pdfFormsToolDefinitions };

// END OF FILE
