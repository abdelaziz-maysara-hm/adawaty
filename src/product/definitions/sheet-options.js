const books = new WeakMap();

export function sheetInput(all = false) {
    return {
        id: 'sheet', type: 'select', label: { ar: 'ورقة العمل', en: 'Worksheet' }, unit: { ar: '', en: '' },
        options: [all
            ? { value: 'all', label: { ar: 'كل الأوراق الظاهرة', en: 'All visible sheets' } }
            : { value: 'first', label: { ar: 'أول ورقة ظاهرة', en: 'First visible sheet' } }],
    };
}

export async function readSheets(file, load, language, selection = 'first') {
    if (!books.has(file)) {
        const reading = Promise.all([load(), file.arrayBuffer()]).then(([XLSX, buffer]) => {
            const book = XLSX.read(buffer, { type: 'array' });
            const names = book.SheetNames.filter((name, i) => !book.Workbook?.Sheets?.[i]?.Hidden && Object.hasOwn(book.Sheets, name));
            return { XLSX, book, names };
        }).catch(error => {
            books.delete(file);
            throw error;
        });
        books.set(file, reading);
    }
    const { XLSX, book, names } = await books.get(file);
    const chosen = selection === 'all' ? names : [names[selection === 'first' ? 0 : Number(selection)]];
    if (!chosen.length || !chosen[0]) throw new Error(language === 'ar' ? 'لم نجد ورقة ظاهرة بالاختيار الحالي.' : 'No visible worksheet matches the selection.');
    return { XLSX, book, names: chosen };
}

export function sheetPicker(id, load, all = false) {
    return ({ form, language }) => {
        const file = form.elements.namedItem(id);
        const picker = form.elements.namedItem('sheet');
        const submit = form.querySelector('[type="submit"]');
        const initial = picker.options[0].cloneNode(true);
        let revision = 0;
        file.addEventListener('change', async () => {
            const current = ++revision;
            picker.replaceChildren(initial.cloneNode(true));
            const source = file.files[0];
            picker.disabled = submit.disabled = Boolean(source);
            if (!source) return;
            picker.options[0].textContent = language === 'ar' ? 'جارٍ قراءة الأوراق…' : 'Reading sheets…';
            try {
                const { names } = await readSheets(source, load, language, 'all');
                if (revision !== current) return;
                picker.replaceChildren(...(all ? [initial.cloneNode(true)] : []));
                names.forEach((name, index) => picker.add(new Option(name, String(index))));
            } catch {
                // Allow retry on submit, where the page displays the processing error.
                if (revision === current) picker.replaceChildren(initial.cloneNode(true));
            } finally {
                if (revision === current) picker.disabled = submit.disabled = false;
            }
        });
    };
}
