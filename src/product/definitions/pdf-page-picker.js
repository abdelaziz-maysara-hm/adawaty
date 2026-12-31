import { loadPdfLib } from '../pdf-processing.js';
import { pageIndices, normalizePageText } from './pdf-page-choices.js';

// Read the count locally and discard the parsed PDF. A newer file selection
// always wins even when a previous file finishes reading later.
export function pagePicker(mode) {
    return ({ form, language }) => {
        const ar = language === 'ar';
        const file = form.elements.namedItem('pdf');
        const field = form.elements.namedItem(mode === 'reorder' ? 'order' : 'pages');
        const panel = document.createElement('div');
        panel.className = 'pdf-picker';
        panel.hidden = true;
        const summary = document.createElement('strong');
        const actions = document.createElement('div');
        const status = document.createElement('span');
        status.setAttribute('role', 'status');
        panel.append(summary, actions, status);
        file.closest('label').after(panel);
        if (field) field.dir = 'ltr';
        let count = 0;
        function update() {
            if (!count) return;
            if (mode === 'reverse') {
                status.textContent = ar ? 'ستبدأ النسخة بالصفحة ' + count : 'First output page comes from page ' + count;
                return;
            }
            if (!field.value.trim()) {
                status.textContent = '';
                return;
            }
            try {
                const indices = pageIndices(field.value, count, language, mode === 'reorder');
                const total = mode === 'remove' ? count - indices.length : indices.length;
                if (!total) throw new Error(ar ? 'اترك صفحة واحدة على الأقل.' : 'Keep at least one page.');
                const label = mode === 'rotate' ? (ar ? 'صفحات للتدوير' : 'Pages to rotate') : (ar ? 'صفحات الناتج' : 'Output pages');
                status.textContent = label + ' · ' + total;
            } catch (error) {
                status.textContent = error.message;
            }
        }
        field?.addEventListener('input', event => {
            if (event.isComposing) return;
            const normalized = normalizePageText(field.value);
            if (field.value !== normalized) {
                const { selectionStart, selectionEnd } = field;
                field.value = normalized;
                field.setSelectionRange(selectionStart, selectionEnd);
            }
            update();
        });
        function shortcut(label, value) {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = label;
            button.addEventListener('click', () => {
                field.value = value;
                field.dispatchEvent(new Event('input', { bubbles: true }));
            });
            actions.append(button);
        }
        file.addEventListener('change', async () => {
            const selected = file.files[0];
            count = 0;
            panel.hidden = !selected;
            actions.replaceChildren();
            status.textContent = '';
            if (!selected) return;
            summary.textContent = ar ? 'جارٍ قراءة الملف…' : 'Reading PDF…';
            try {
                const { PDFDocument } = await loadPdfLib();
                const doc = await PDFDocument.load(await selected.arrayBuffer());
                if (selected !== file.files[0]) return;
                count = doc.getPageCount();
                summary.textContent = (ar ? 'عدد صفحات الملف' : 'Source pages') + ' · ' + count;
                if (field) {
                    if (mode !== 'remove') shortcut(ar ? 'الكل' : 'All', '1-' + count);
                    if (mode === 'reorder') shortcut(ar ? 'عكس الترتيب' : 'Reverse', count + '-1');
                    if (count > 1) {
                        const numbers = Array.from({ length: count }, (_, i) => i + 1);
                        shortcut(ar ? 'الفردية' : 'Odd', numbers.filter(n => n % 2).join(','));
                        shortcut(ar ? 'الزوجية' : 'Even', numbers.filter(n => !(n % 2)).join(','));
                        shortcut(ar ? 'الأخيرة' : 'Last', String(count));
                    }
                }
                update();
            } catch {
                if (selected === file.files[0]) summary.textContent = ar ? 'تعذّرت قراءة الصفحات. تحقق من الملف والحماية.' : 'Could not read pages. Check the file and its protection.';
            }
        });
    };
}
