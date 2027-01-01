// Keep the worked examples tied to the same calculation and field definitions as the form.
// New catalogue entries do not become eligible automatically. Each requires an editorial note.
import { toolDefinitions } from '../src/product/tool-definitions.js';
import { practicalNotes } from './lib/practical-notes.mjs';

const shortDescriptions = {
    'auto-rotate-image': 'Correct sideways JPEG photos using the EXIF orientation recorded by the camera. Check rotation before saving a new copy.',
    'compression-analysis': 'Compare estimated JPEG sizes and savings across quality settings before compressing your image.',
    'file-signature-viewer': 'Inspect the leading bytes of a file and compare its detected format with its extension, even when a file has been renamed.',
};

const percentageResults = new Set(['cagr-calculator', 'debt-to-income-calculator', 'dividend-yield-calculator', 'profit-margin-calculator', 'roi-calculator']);

function inputExample(input, value, lang) {
    const option = input.options?.find(item => item.value === value);
    const unit = input.unit?.[lang];
    return [input.label[lang], option?.label[lang] ?? String(value), unit].filter(Boolean).join(' · ');
}

function fieldHelp(input, lang) {
    const ar = lang === 'ar';
    const pieces = [input.label[lang], input.unit?.[lang]];
    if (input.type === 'file') {
        const extensions = (input.accept ?? '').split(',').map(x => x.trim()).filter(x => x.startsWith('.'));
        if (extensions.length) pieces.push(extensions.slice(0, 8).join(' / '));
        if (input.multiple) pieces.push(ar ? 'يدعم عدة ملفات' : 'Accepts multiple files');
    } else if (input.options?.length) {
        const list = input.options.slice(0, 5).map(x => x.label[lang]);
        if (input.options.length > list.length) list.push('…');
        pieces.push(list.join(ar ? '، ' : ', '));
    } else if (input.type === 'number') {
        if (input.min !== undefined && input.max !== undefined && input.max <= 100000) {
            pieces.push(ar ? `من ${input.min} إلى ${input.max}` : `${input.min} to ${input.max}`);
        } else if (input.placeholder) {
            pieces.push((ar ? 'مثال ' : 'Example ') + input.placeholder);
        }
    } else if (['text', 'textarea'].includes(input.type) && typeof input.placeholder === 'string'
        && input.placeholder.length <= 95 && !/secret|token|password|hash/i.test(input.id) && !/[\u0600-\u06ff]/.test(input.placeholder)) {
        pieces.push(input.placeholder);
    }
    return pieces.filter(Boolean).join(' · ');
}

function practicalGuide(tool, note, lang) {
    const ar = lang === 'ar';
    const name = tool.title[lang];
    const heading = ar ? 'نصيحة قبل الاستخدام' : 'Practical tip';
    const sections = [];
    const faq = [];
    const intro = [note[lang]];
    if (tool.category === 'health') intro.push(ar ? 'هذا مثال تعليمي. استشر مختصًا لتقييم حالتك قبل اتخاذ قرار صحي.' : 'This example is educational. Seek individual clinical advice before making health decisions.');
    if (tool.id.includes('zakat')) intro.push(ar ? 'الأرقام افتراضية لشرح الحساب فقط. راجع جهة إفتاء موثوقة لتحديد ما ينطبق على مالك.' : 'The figures illustrate the arithmetic only. Ask a qualified local authority which rules apply to your assets.');
    if (note.example) {
        const result = tool.calculate({ ...note.example }, lang);
        const suffix = percentageResults.has(tool.id) && !String(result.value).includes('%') ? '%' : '';
        const items = tool.inputs.map(input => inputExample(input, note.example[input.id], lang));
        sections.push({ heading: ar ? 'مثال عملي' : 'Worked example', items });
        sections.push({ heading: ar ? 'النتيجة المتوقعة' : 'Expected result', items: [result.label + ' · ' + result.value + suffix] });
    } else {
        if (tool.inputs.length) sections.push({
            heading: ar ? 'الملفات والإعدادات' : 'Inputs and settings',
            items: tool.inputs.map(input => fieldHelp(input, lang)),
        });
        if (note.exportType) {
            const source = note.sampleFiles?.join(' + ');
            const answer = ar
                ? `كانت صيغة التنزيل في تجربة المتصفح ${note.exportType}${source ? ' باستخدام ' + source : ''}.`
                : `The browser example produced a ${note.exportType} file${source ? ' using ' + source + ' input' : ''}.`;
            faq.push({ q: ar ? 'ما صيغة الملف الناتج في التجربة؟' : 'Which format did the sample export produce?', a: answer });
        }
    }
    return {
        title: name + (ar ? ' | أدواتي' : ' | Adawaty'),
        description: (!ar && shortDescriptions[tool.id]) || tool.description[lang],
        h1: name, introHeading: heading, intro, sections, faq, example: note.example,
    };
}

export const PRACTICAL_GUIDES = Object.fromEntries(Object.entries(practicalNotes).map(([id, note]) => {
    const tool = toolDefinitions[id];
    if (!tool || tool.interactive || !note.ar || !note.en) throw new Error('Check practical notes for ' + id);
    return [id, { ar: practicalGuide(tool, note, 'ar'), en: practicalGuide(tool, note, 'en') }];
}));
