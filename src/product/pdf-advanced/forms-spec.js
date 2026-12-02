// The PDF Forms tool reads and writes form values as plain text, one field per line:
//   Full name = Mona Ali
//   Agree = yes
//   # lines starting with # are notes and are ignored
// New fields are added with:
//   + text Phone @ 1: 10 20 40 4        (page 1, x y width height in % of the page)
//   + checkbox Subscribed @ 2: 10 30 3 3

const DIGITS = (value) => String(value)
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06F0))
    .replace(/\u066B/g, '.');

const TRUE_WORDS = new Set(['yes', 'y', 'true', '1', 'on', 'x', '✓', '✔', 'checked', 'نعم', 'صح']);
const FALSE_WORDS = new Set(['no', 'n', 'false', '0', 'off', '', 'unchecked', 'لا', 'خطأ']);

export function parseCheckValue(value) {
    const key = String(value ?? '').trim().toLowerCase();
    if (TRUE_WORDS.has(key)) return true;
    if (FALSE_WORDS.has(key)) return false;
    return null;
}

/**
 * @returns {{values: Array<{name:string, value:string, line:number}>, adds: Array<{kind:'text'|'checkbox', name:string, page:number, x:number, y:number, w:number, h:number, line:number}>, errors: number[]}}
 */
export function parseFormSpec(text) {
    const values = [];
    const adds = [];
    const errors = [];
    String(text ?? '').split(/\r?\n/).forEach((raw, index) => {
        const line = raw.trim();
        if (!line || line.startsWith('#')) return;
        if (line.startsWith('+')) {
            const match = DIGITS(line).match(/^\+\s*(text|checkbox|نص|مربع)\s+(.+?)\s*@\s*(\d+)\s*:\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*$/i);
            if (!match) {
                errors.push(index + 1);
                return;
            }
            const kind = /^(text|نص)$/i.test(match[1]) ? 'text' : 'checkbox';
            const [x, y, w, h] = match.slice(4).map(Number);
            if (![x, y, w, h].every(Number.isFinite) || w <= 0 || h <= 0 || x < 0 || y < 0 || x + w > 100.01 || y + h > 100.01) {
                errors.push(index + 1);
                return;
            }
            adds.push({ kind, name: match[2].trim(), page: Number(match[3]), x: x / 100, y: y / 100, w: w / 100, h: h / 100, line: index + 1 });
            return;
        }
        const separator = raw.indexOf('=');
        if (separator <= 0) {
            errors.push(index + 1);
            return;
        }
        values.push({ name: raw.slice(0, separator).trim(), value: raw.slice(separator + 1).trim(), line: index + 1 });
    });
    return { values, adds, errors };
}

/**
 * @param {Array<{name:string, type:string, value:string, options?:string[]}>} fields
 * @param {'ar'|'en'} language
 */
export function formatFormSpec(fields, language) {
    const t = (ar, en) => (language === 'ar' ? ar : en);
    if (!fields.length) {
        return [
            t('# لا يحتوي هذا الملف على حقول نماذج. يمكنك إضافة حقول بسطور مثل:', '# This file has no form fields. You can add fields with lines like:'),
            t('# + text الاسم @ 1: 10 20 40 4', '# + text Name @ 1: 10 20 40 4'),
            t('# + checkbox موافق @ 1: 10 30 3 3', '# + checkbox Agree @ 1: 10 30 3 3'),
        ].join('\n');
    }
    const lines = [t('# عدّل القيم بعد علامة = ثم اضغط الزر. السطور التي تبدأ بـ # ملاحظات.', '# Edit the values after = and press the button. Lines starting with # are notes.')];
    for (const field of fields) {
        if (field.type === 'checkbox') lines.push(t(`# ${field.name}: مربع اختيار (yes / no)`, `# ${field.name}: checkbox (yes / no)`));
        else if (field.options?.length) lines.push(t(`# ${field.name}: اختر من: ${field.options.join(' | ')}`, `# ${field.name}: choose from: ${field.options.join(' | ')}`));
        lines.push(`${field.name} = ${field.value ?? ''}`);
    }
    return lines.join('\n');
}

// END OF FILE
