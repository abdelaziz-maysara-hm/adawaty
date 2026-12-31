// A semester weights course points. A transcript weights each semester's GPA.
const limit = 12;
function select(id, ar, en, choices, initial) {
    return {
        id, type: 'select', label: { ar, en }, defaultValue: String(initial),
        options: choices.map(n => ({ value: String(n), label: { ar: String(n), en: String(n) } })),
    };
}

export function gpaFields(semester) {
    const prefix = semester ? 'gpa' : 'grade';
    const rows = Array.from({ length: limit }, (_, i) => i + 1);
    const noun = semester ? 'الفصل' : 'المادة';
    const item = semester ? 'Semester' : 'Course';
    const maxCredits = semester ? 250 : 20;
    const inputs = [
        select('scale', 'مقياس المعدل', 'GPA scale', [4, 5], 4),
        select('count', semester ? 'عدد الفصول' : 'عدد المواد', semester ? 'Semesters' : 'Courses', rows, 2),
    ];
    for (const n of rows) {
        inputs.push({
            id: prefix + n, type: 'number', min: 0, max: 5, step: 0.01,
            label: { ar: semester ? 'معدل الفصل ' + n : 'نقاط المادة ' + n, en: item + ' ' + n + (semester ? ' GPA' : ' points') },
        }, {
            id: 'credits' + n, type: 'number', min: 0.5, max: maxCredits, step: 0.5,
            label: { ar: 'ساعات ' + noun + ' ' + n, en: item + ' ' + n + ' credits' },
        });
    }
    return {
        inputs: Object.freeze(inputs),
        enhanceForm({ form }) {
            const field = id => form.elements.namedItem(id);
            const groups = [];
            for (let i = 0; i < inputs.length; i += 2) {
                const pair = document.createElement('div');
                pair.className = 'gpa-pair';
                const a = field(inputs[i].id).closest('label');
                const b = field(inputs[i + 1].id).closest('label');
                a.before(pair);
                pair.append(a, b);
                groups.push(pair);
            }
            const update = () => {
                for (const n of rows) {
                    const hide = n > Number(field('count').value);
                    groups[n].hidden = hide;
                    field(prefix + n).max = field('scale').value;
                    field(prefix + n).disabled = field('credits' + n).disabled = hide;
                }
            };
            field('scale').addEventListener('change', update);
            field('count').addEventListener('change', update);
            update();
        },
        calculate(values, language) {
            const ar = language === 'ar';
            const scale = Number(values.scale ?? 4);
            const count = Number(values.count ?? 4);
            if (![4, 5].includes(scale) || !rows.includes(count)) {
                throw new Error(ar ? 'تحقق من المقياس والعدد.' : 'Check the scale and row count.');
            }
            // Sum hundredths of a point times half-credits as integers before rounding once.
            let points = 0;
            let units = 0;
            for (let n = 1; n <= count; n++) {
                const grade = values[prefix + n];
                const credits = values['credits' + n];
                if (!Number.isFinite(grade) || grade < 0 || grade > scale ||
                    !Number.isInteger(credits * 2) || credits < 0.5 || credits > maxCredits) {
                    throw new Error(ar ? 'راجع النقاط والساعات في الصف ' + n : 'Check points and credits in row ' + n);
                }
                units += credits * 2;
                points += Math.round(grade * 100) * credits * 2;
            }
            const name = semester ? (ar ? 'المعدل التراكمي' : 'Cumulative GPA') : (ar ? 'المعدل الفصلي' : 'Semester GPA');
            return {
                value: (Math.round(points / units) / 100).toFixed(2),
                label: name + (ar ? ' من ' : ' out of ') + scale,
                details: ar ? 'النقاط الموزونة ' + points / 200 + ' ÷ إجمالي الساعات ' + units / 2
                    : points / 200 + ' quality points ÷ ' + units / 2 + ' credits',
            };
        },
    };
}
