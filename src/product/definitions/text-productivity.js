function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

function output(value, label, details = '') {
    return { value: String(value), label, details };
}

function textInput(id, label, placeholder, rows = 9) {
    return Object.freeze({
        id,
        type: 'textarea',
        rows,
        label: Object.freeze(label),
        unit: Object.freeze({ ar: '', en: '' }),
        placeholder,
    });
}

function numberInput(id, label, placeholder, options = {}) {
    return Object.freeze({
        id,
        type: 'number',
        min: options.min ?? 1,
        max: options.max ?? 1000,
        step: options.step ?? 1,
        label: Object.freeze(label),
        unit: Object.freeze(options.unit ?? { ar: '', en: '' }),
        placeholder: String(placeholder),
    });
}

function selectInput(id, label, options) {
    return Object.freeze({
        id,
        type: 'select',
        label: Object.freeze(label),
        unit: Object.freeze({ ar: '', en: '' }),
        options: Object.freeze(options.map((item) => Object.freeze({
            value: item.value,
            label: Object.freeze(item.label),
        }))),
    });
}

function words(value) {
    return String(value).match(/[\p{L}\p{N}]+(?:['’_-][\p{L}\p{N}]+)*/gu) ?? [];
}

function lines(value) {
    return String(value).replace(/\r\n?/g, '\n').split('\n');
}

const readingTime = Object.freeze({
    id: 'reading-time-calculator',
    category: 'text',
    icon: 'min',
    title: Object.freeze({ ar: 'حاسبة وقت القراءة', en: 'Reading Time Calculator' }),
    description: Object.freeze({ ar: 'قدّر مدة قراءة النص حسب سرعة القراءة بالدقيقة.', en: 'Estimate text reading time from a chosen words-per-minute speed.' }),
    note: Object.freeze({ ar: 'السرعة الافتراضية 200 كلمة في الدقيقة.', en: 'The default speed is 200 words per minute.' }),
    inputs: Object.freeze([
        textInput('text', { ar: 'النص', en: 'Text' }, 'Paste your article here.'),
        numberInput('speed', { ar: 'سرعة القراءة', en: 'Reading speed' }, 200, { min: 50, max: 1000, unit: { ar: 'كلمة/دقيقة', en: 'wpm' } }),
    ]),
    calculate(values, language) {
        const count = words(values.text).length;
        const minutes = count / values.speed;
        return output(
            `${minutes.toFixed(2)} min`,
            localized(language, 'وقت القراءة التقديري', 'Estimated reading time'),
            `${count} words`,
        );
    },
});

const blankLines = selectInput('blanks', { ar: 'الأسطر الفارغة', en: 'Blank lines' }, [
    { value: 'drop', label: { ar: 'تجاهل', en: 'Skip' } },
    { value: 'keep', label: { ar: 'تضمين', en: 'Include' } },
]);

function inputLines(values) {
    return lines(values.text).filter(line => values.blanks === 'keep' || line.trim());
}

function exportLines(rows, label, filename, details = '') {
    const text = rows.join('\n');
    return { ...output(rows.length, label, details), extractedText: text,
        download: { filename, blob: new Blob([text], { type: 'text/plain;charset=utf-8' }) } };
}

const duplicateLines = Object.freeze({
    id: 'duplicate-line-remover',
    category: 'text',
    icon: '≠',
    title: Object.freeze({ ar: 'حذف الأسطر المكررة', en: 'Duplicate Line Remover' }),
    description: Object.freeze({ ar: 'احذف الأسطر المتكررة مع الحفاظ على أول ظهور وترتيبه.', en: 'Remove repeated lines while preserving first appearance and order.' }),
    note: Object.freeze({ ar: 'اختر طريقة المقارنة. يحتفظ الناتج بنص أول سطر كما كتبته.', en: 'Choose how to compare lines. The first matching line keeps its spelling and spaces.' }),
    inputs: Object.freeze([
        textInput('text', { ar: 'الأسطر', en: 'Lines' }, 'apple\nbanana\napple\norange'),
        selectInput('match', { ar: 'طريقة المقارنة', en: 'Compare lines' }, [
            { value: 'trim', label: { ar: 'تجاهل مسافات الطرفين', en: 'Trim edges' } },
            { value: 'fold', label: { ar: 'تجاهل مسافات الطرفين وحالة الأحرف', en: 'Trim edges and ignore case' } },
            { value: 'exact', label: { ar: 'تطابق حرفي', en: 'Exact match' } },
        ]), blankLines,
    ]),
    calculate(values, language) {
        const unique = [];
        const seen = new Set();
        const source = inputLines(values);
        for (const line of source) {
            let key = values.match === 'exact' ? line : line.trim();
            if (values.match === 'fold') key = key.toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);
            unique.push(line);
        }
        const removed = source.length - unique.length;
        return exportLines(unique, localized(language, 'الأسطر الفريدة', 'Unique lines'), 'unique-lines.txt',
            localized(language, `عدد التكرارات المحذوفة ${removed}`, `Duplicates removed ${removed}`));
    },
});

const lineSorter = Object.freeze({
    id: 'line-sorter',
    category: 'text',
    icon: 'A↕Z',
    title: Object.freeze({ ar: 'ترتيب الأسطر', en: 'Line Sorter' }),
    description: Object.freeze({ ar: 'رتّب أسطر النص تصاعديًا أو تنازليًا مع دعم العربية.', en: 'Sort text lines ascending or descending with Arabic support.' }),
    note: Object.freeze({ ar: 'يستخدم الترتيب اللغوي للغة المختارة.', en: 'Uses locale-aware alphabetical ordering.' }),
    inputs: Object.freeze([
        textInput('text', { ar: 'الأسطر', en: 'Lines' }, 'banana\napple\norange'),
        selectInput('direction', { ar: 'اتجاه الترتيب', en: 'Sort direction' }, [
            { value: 'ascending', label: { ar: 'تصاعدي', en: 'Ascending' } },
            { value: 'descending', label: { ar: 'تنازلي', en: 'Descending' } },
        ]),
        selectInput('ordering', { ar: 'ترتيب الأرقام', en: 'Number ordering' }, [
            { value: 'natural', label: { ar: 'حسب القيمة العددية', en: 'Natural' } },
            { value: 'text', label: { ar: 'كأحرف نصية', en: 'As text' } },
        ]), blankLines,
    ]),
    calculate(values, language) {
        const collator = new Intl.Collator(language === 'ar' ? 'ar' : 'en', { numeric: values.ordering !== 'text' });
        const sign = values.direction === 'descending' ? -1 : 1;
        const sorted = inputLines(values).sort((a, b) => sign * collator.compare(a, b));
        return exportLines(sorted, localized(language, 'الأسطر المرتبة', 'Sorted lines'), 'sorted-lines.txt');
    },
});

const textReverser = Object.freeze({
    id: 'text-reverser',
    category: 'text',
    icon: '↔',
    title: Object.freeze({ ar: 'عكس النص', en: 'Text Reverser' }),
    description: Object.freeze({ ar: 'اعكس ترتيب رموز النص مع الحفاظ على رموز Unicode المركبة.', en: 'Reverse text while preserving composed Unicode characters.' }),
    note: Object.freeze({ ar: 'تُعكس الرموز المرئية وليس وحدات UTF-16.', en: 'Visible graphemes are reversed instead of UTF-16 units.' }),
    inputs: Object.freeze([textInput('text', { ar: 'النص', en: 'Text' }, 'Adawaty')]),
    calculate(values, language) {
        const segments = [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(values.text)]
            .map((segment) => segment.segment);
        return output(segments.reverse().join(''), localized(language, 'النص المعكوس', 'Reversed text'));
    },
});

const whitespaceCleaner = Object.freeze({
    id: 'whitespace-cleaner',
    category: 'text',
    icon: '␠',
    title: Object.freeze({ ar: 'منظف المسافات', en: 'Whitespace Cleaner' }),
    description: Object.freeze({ ar: 'أزل المسافات الزائدة ونظف الأسطر الفارغة المتكررة.', en: 'Remove extra spaces and collapse repeated blank lines.' }),
    note: Object.freeze({ ar: 'يحافظ على فواصل الفقرات المفردة.', en: 'Single paragraph breaks are preserved.' }),
    inputs: Object.freeze([textInput('text', { ar: 'النص', en: 'Text' }, '  Too   many spaces. \n\n\n Next paragraph.  ')]),
    calculate(values, language) {
        const cleaned = values.text
            .replace(/[^\S\r\n]+/g, ' ')
            .replace(/ *\n */g, '\n')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
        return output(cleaned, localized(language, 'النص المنظف', 'Cleaned text'));
    },
});

const findReplace = Object.freeze({
    id: 'find-and-replace-tool',
    category: 'text',
    icon: '↻',
    title: Object.freeze({ ar: 'بحث واستبدال النص', en: 'Find and Replace Tool' }),
    description: Object.freeze({ ar: 'استبدل كل ظهور لعبارة محددة داخل النص.', en: 'Replace every occurrence of a chosen phrase in text.' }),
    note: Object.freeze({ ar: 'العملية حساسة لحالة الأحرف في الإنجليزية.', en: 'Matching is case-sensitive.' }),
    inputs: Object.freeze([
        textInput('text', { ar: 'النص', en: 'Text' }, 'Adawaty has useful tools. Adawaty is bilingual.'),
        textInput('find', { ar: 'ابحث عن', en: 'Find' }, 'Adawaty', 2),
        // Optional: leave it empty to delete every match.
        Object.freeze({ ...textInput('replacement', { ar: 'استبدل بـ', en: 'Replace with' }, 'The platform', 2), required: false }),
    ]),
    calculate(values, language) {
        if (!values.find) {
            throw new Error(localized(language, 'أدخل عبارة للبحث.', 'Enter text to find.'));
        }
        const occurrences = values.text.split(values.find).length - 1;
        return output(
            // A function keeps "$&", "$1" or "$$" in the replacement as typed.
            values.text.replaceAll(values.find, () => values.replacement),
            localized(language, 'النص بعد الاستبدال', 'Replaced text'),
            localized(language, `عدد الاستبدالات: ${occurrences}`, `${occurrences} ${occurrences === 1 ? 'replacement' : 'replacements'}`),
        );
    },
});

const loremWords = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua'.split(' ');

const loremGenerator = Object.freeze({
    id: 'lorem-ipsum-generator',
    category: 'text',
    icon: 'Lorem',
    title: Object.freeze({ ar: 'مولد Lorem Ipsum', en: 'Lorem Ipsum Generator' }),
    description: Object.freeze({ ar: 'أنشئ فقرات نص تجريبي للتصميم والنماذج الأولية.', en: 'Generate sample paragraphs for design and prototyping.' }),
    note: Object.freeze({ ar: 'النص الناتج للاستخدام التجريبي وليس للنشر النهائي.', en: 'Generated copy is for mockups, not final publication.' }),
    inputs: Object.freeze([
        numberInput('paragraphs', { ar: 'عدد الفقرات', en: 'Paragraphs' }, 3, { min: 1, max: 20, step: 1 }),
        numberInput('wordsPerParagraph', { ar: 'كلمات كل فقرة', en: 'Words per paragraph' }, 50, { min: 5, max: 300, step: 1 }),
    ]),
    calculate(values, language) {
        const paragraphs = Array.from({ length: values.paragraphs }, (_, paragraphIndex) => {
            const generated = Array.from({ length: values.wordsPerParagraph }, (_, wordIndex) => (
                loremWords[(paragraphIndex + wordIndex) % loremWords.length]
            )).join(' ');
            return `${generated[0].toUpperCase()}${generated.slice(1)}.`;
        });
        return output(paragraphs.join('\n\n'), localized(language, 'النص التجريبي', 'Generated sample text'), `${values.paragraphs} paragraphs`);
    },
});

const textProductivityDefinitions = Object.freeze({
    [readingTime.id]: readingTime,
    [duplicateLines.id]: duplicateLines,
    [lineSorter.id]: lineSorter,
    [textReverser.id]: textReverser,
    [whitespaceCleaner.id]: whitespaceCleaner,
    [findReplace.id]: findReplace,
    [loremGenerator.id]: loremGenerator,
});

export { textProductivityDefinitions };

// END OF FILE
