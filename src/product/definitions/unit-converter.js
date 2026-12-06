/**
 * One unit converter for 21 measurement categories. It replaces the 21
 * single-category converter pages (length, weight, temperature, area,
 * volume, speed, data storage, time, angle, pressure, energy, acceleration,
 * force, power, torque, frequency, density, flow rate, cooking volume, data
 * transfer rate, illuminance), which now 301-redirect here with their old
 * category preselected (see worker/tool-redirects.js).
 *
 * Every unit keeps the factor the old pages used, except that speed no
 * longer uses a rounded km/h and knot factor (1/3.6 and 1852/3600 are exact).
 * Option values are `<category>:<unit>`, so a link can preselect a pair
 * (`?from=length:kilometre&to=length:mile`).
 *
 * Only tool objects may be exported as plain objects from a definitions file
 * (the page generator treats every exported object as a map of tool ids), so
 * the unit data is exported as arrays.
 */
const formatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 10 });

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

function unit(key, ar, en, symbol, factor) {
    return Object.freeze({ key, ar, en, symbol, factor });
}

function category(key, ar, en, units) {
    return Object.freeze({ key, label: Object.freeze({ ar, en }), units: Object.freeze(units) });
}

const UNIT_CATEGORIES = Object.freeze([
    category('length', 'الطول', 'Length', [
        unit('metre', 'متر', 'Metres', 'm', 1),
        unit('kilometre', 'كيلومتر', 'Kilometres', 'km', 1000),
        unit('centimetre', 'سنتيمتر', 'Centimetres', 'cm', 0.01),
        unit('millimetre', 'ملليمتر', 'Millimetres', 'mm', 0.001),
        unit('inch', 'بوصة', 'Inches', 'in', 0.0254),
        unit('foot', 'قدم', 'Feet', 'ft', 0.3048),
        unit('mile', 'ميل', 'Miles', 'mi', 1609.344),
    ]),
    category('mass', 'الوزن', 'Weight (mass)', [
        unit('kilogram', 'كيلوجرام', 'Kilograms', 'kg', 1),
        unit('gram', 'جرام', 'Grams', 'g', 0.001),
        unit('pound', 'رطل', 'Pounds', 'lb', 0.45359237),
        unit('ounce', 'أونصة', 'Ounces', 'oz', 0.028349523125),
        unit('tonne', 'طن متري', 'Metric tonnes', 't', 1000),
    ]),
    category('temperature', 'درجة الحرارة', 'Temperature', [
        unit('celsius', 'درجة مئوية', 'Celsius', '°C', 1),
        unit('fahrenheit', 'فهرنهايت', 'Fahrenheit', '°F', 1),
        unit('kelvin', 'كلفن', 'Kelvin', 'K', 1),
    ]),
    category('area', 'المساحة', 'Area', [
        unit('squareMetre', 'متر مربع', 'Square metres', 'm²', 1),
        unit('squareKilometre', 'كيلومتر مربع', 'Square kilometres', 'km²', 1_000_000),
        unit('squareFoot', 'قدم مربع', 'Square feet', 'ft²', 0.09290304),
        unit('acre', 'فدان', 'Acres', 'ac', 4046.8564224),
        unit('hectare', 'هكتار', 'Hectares', 'ha', 10_000),
    ]),
    category('volume', 'الحجم', 'Volume', [
        unit('litre', 'لتر', 'Litres', 'L', 1),
        unit('millilitre', 'ملليلتر', 'Millilitres', 'mL', 0.001),
        unit('cubicMetre', 'متر مكعب', 'Cubic metres', 'm³', 1000),
        unit('gallon', 'جالون أمريكي', 'US gallons', 'gal', 3.785411784),
    ]),
    category('speed', 'السرعة', 'Speed', [
        unit('metreSecond', 'متر/ثانية', 'Metres/second', 'm/s', 1),
        unit('kilometreHour', 'كيلومتر/ساعة', 'Kilometres/hour', 'km/h', 1000 / 3600),
        unit('mileHour', 'ميل/ساعة', 'Miles/hour', 'mph', 0.44704),
        unit('knot', 'عقدة', 'Knots', 'kn', 1852 / 3600),
    ]),
    category('dataStorage', 'سعة البيانات', 'Data storage', [
        unit('byte', 'بايت', 'Bytes', 'B', 1),
        unit('kilobyte', 'كيلوبايت', 'Kilobytes', 'KB', 1024),
        unit('megabyte', 'ميجابايت', 'Megabytes', 'MB', 1024 ** 2),
        unit('gigabyte', 'جيجابايت', 'Gigabytes', 'GB', 1024 ** 3),
        unit('terabyte', 'تيرابايت', 'Terabytes', 'TB', 1024 ** 4),
    ]),
    category('time', 'الوقت', 'Time', [
        unit('second', 'ثانية', 'Seconds', 's', 1),
        unit('minute', 'دقيقة', 'Minutes', 'min', 60),
        unit('hour', 'ساعة', 'Hours', 'h', 3600),
        unit('day', 'يوم', 'Days', 'd', 86400),
    ]),
    category('angle', 'الزوايا', 'Angle', [
        unit('degree', 'درجة', 'Degrees', '°', Math.PI / 180),
        unit('radian', 'راديان', 'Radians', 'rad', 1),
    ]),
    category('pressure', 'الضغط', 'Pressure', [
        unit('pascal', 'باسكال', 'Pascals', 'Pa', 1),
        unit('kilopascal', 'كيلوباسكال', 'Kilopascals', 'kPa', 1000),
        unit('bar', 'بار', 'Bar', 'bar', 100_000),
        unit('psi', 'رطل/بوصة²', 'PSI', 'psi', 6894.757293168),
    ]),
    category('energy', 'الطاقة', 'Energy', [
        unit('joule', 'جول', 'Joules', 'J', 1),
        unit('kilojoule', 'كيلوجول', 'Kilojoules', 'kJ', 1000),
        unit('kilowattHour', 'كيلوواط ساعة', 'Kilowatt-hours', 'kWh', 3_600_000),
        unit('kilocalorie', 'كيلوسعر حراري', 'Kilocalories', 'kcal', 4184),
    ]),
    category('acceleration', 'التسارع', 'Acceleration', [
        unit('metreSecondSquared', 'متر/ث²', 'Metres per second squared', 'm/s²', 1),
        unit('footSecondSquared', 'قدم/ث²', 'Feet per second squared', 'ft/s²', 0.3048),
        unit('standardGravity', 'جاذبية قياسية', 'Standard gravity', 'g', 9.80665),
        unit('gal', 'جال', 'Galileo', 'Gal', 0.01),
    ]),
    category('force', 'القوة', 'Force', [
        unit('newton', 'نيوتن', 'Newton', 'N', 1),
        unit('kilonewton', 'كيلونيوتن', 'Kilonewton', 'kN', 1000),
        unit('poundForce', 'رطل قوة', 'Pound-force', 'lbf', 4.4482216153),
        unit('kilogramForce', 'كيلوجرام قوة', 'Kilogram-force', 'kgf', 9.80665),
        unit('dyne', 'داين', 'Dyne', 'dyn', 0.00001),
    ]),
    category('power', 'القدرة', 'Power', [
        unit('watt', 'واط', 'Watt', 'W', 1),
        unit('kilowatt', 'كيلوواط', 'Kilowatt', 'kW', 1000),
        unit('megawatt', 'ميجاواط', 'Megawatt', 'MW', 1_000_000),
        unit('horsepower', 'حصان ميكانيكي', 'Mechanical horsepower', 'hp', 745.699872),
        unit('btuHour', 'وحدة حرارية/ساعة', 'BTU per hour', 'BTU/h', 0.29307107),
    ]),
    category('torque', 'عزم الدوران', 'Torque', [
        unit('newtonMetre', 'نيوتن متر', 'Newton-metre', 'N·m', 1),
        unit('kilonewtonMetre', 'كيلونيوتن متر', 'Kilonewton-metre', 'kN·m', 1000),
        unit('poundFoot', 'رطل قوة قدم', 'Pound-foot', 'lbf·ft', 1.3558179483),
        unit('poundInch', 'رطل قوة بوصة', 'Pound-inch', 'lbf·in', 0.112984829),
        unit('kilogramForceMetre', 'كيلوجرام قوة متر', 'Kilogram-force metre', 'kgf·m', 9.80665),
    ]),
    category('frequency', 'التردد', 'Frequency', [
        unit('hertz', 'هرتز', 'Hertz', 'Hz', 1),
        unit('kilohertz', 'كيلوهرتز', 'Kilohertz', 'kHz', 1000),
        unit('megahertz', 'ميجاهرتز', 'Megahertz', 'MHz', 1_000_000),
        unit('gigahertz', 'جيجاهرتز', 'Gigahertz', 'GHz', 1_000_000_000),
        unit('rpm', 'دورة/دقيقة', 'Revolutions per minute', 'rpm', 1 / 60),
    ]),
    category('density', 'الكثافة', 'Density', [
        unit('kilogramCubicMetre', 'كجم/م³', 'Kilograms per cubic metre', 'kg/m³', 1),
        unit('gramCubicCentimetre', 'جرام/سم³', 'Grams per cubic centimetre', 'g/cm³', 1000),
        unit('gramLitre', 'جرام/لتر', 'Grams per litre', 'g/L', 1),
        unit('poundCubicFoot', 'رطل/قدم³', 'Pounds per cubic foot', 'lb/ft³', 16.018463),
        unit('poundGallon', 'رطل/جالون أمريكي', 'Pounds per US gallon', 'lb/US gal', 119.826427),
    ]),
    category('flowRate', 'معدل التدفق', 'Flow rate', [
        unit('litreSecond', 'لتر/ثانية', 'Litres per second', 'L/s', 1),
        unit('litreMinute', 'لتر/دقيقة', 'Litres per minute', 'L/min', 1 / 60),
        unit('cubicMetreSecond', 'م³/ثانية', 'Cubic metres per second', 'm³/s', 1000),
        unit('cubicMetreHour', 'م³/ساعة', 'Cubic metres per hour', 'm³/h', 1000 / 3600),
        unit('gallonMinute', 'جالون أمريكي/دقيقة', 'US gallons per minute', 'US gpm', 0.0630901964),
        unit('cubicFootSecond', 'قدم³/ثانية', 'Cubic feet per second', 'ft³/s', 28.3168466),
    ]),
    category('cooking', 'مقاييس الطبخ', 'Cooking volume', [
        unit('millilitre', 'ملليلتر', 'Millilitre', 'mL', 1),
        unit('litre', 'لتر', 'Litre', 'L', 1000),
        unit('teaspoon', 'ملعقة صغيرة', 'US teaspoon', 'tsp', 4.92892159),
        unit('tablespoon', 'ملعقة كبيرة', 'US tablespoon', 'tbsp', 14.7867648),
        unit('cup', 'كوب أمريكي', 'US cup', 'cup', 236.5882365),
        unit('pint', 'باينت أمريكي', 'US pint', 'pt', 473.176473),
        unit('quart', 'كوارت أمريكي', 'US quart', 'qt', 946.352946),
    ]),
    category('dataRate', 'سرعة نقل البيانات', 'Data transfer rate', [
        unit('bitSecond', 'بت/ث', 'Bits per second', 'bps', 1),
        unit('kilobitSecond', 'كيلوبت/ث', 'Kilobits per second', 'kbps', 1000),
        unit('megabitSecond', 'ميجابت/ث', 'Megabits per second', 'Mbps', 1_000_000),
        unit('gigabitSecond', 'جيجابت/ث', 'Gigabits per second', 'Gbps', 1_000_000_000),
        unit('byteSecond', 'بايت/ث', 'Bytes per second', 'B/s', 8),
        unit('megabyteSecond', 'ميجابايت/ث', 'Megabytes per second', 'MB/s', 8_000_000),
        unit('gigabyteSecond', 'جيجابايت/ث', 'Gigabytes per second', 'GB/s', 8_000_000_000),
    ]),
    category('illuminance', 'شدة الاستضاءة', 'Illuminance', [
        unit('lux', 'لوكس', 'Lux', 'lx', 1),
        unit('footCandle', 'قدم-شمعة', 'Foot-candle', 'fc', 10.7639104),
        unit('phot', 'فوت', 'Phot', 'ph', 10_000),
        unit('nox', 'نوكس', 'Nox', 'nx', 0.001),
    ]),
]);

const UNIT_OPTIONS = Object.freeze(UNIT_CATEGORIES.flatMap((entry) => entry.units.map((item) => Object.freeze({
    value: `${entry.key}:${item.key}`,
    group: entry.label,
    label: Object.freeze({ ar: `${item.ar} (${item.symbol})`, en: `${item.en} (${item.symbol})` }),
}))));

const UNIT_LOOKUP = new Map(UNIT_CATEGORIES.flatMap((entry) => entry.units.map((item) => [
    `${entry.key}:${item.key}`,
    Object.freeze({ category: entry, unit: item }),
])));

function toCelsius(value, from) {
    if (from === 'fahrenheit') return (value - 32) * (5 / 9);
    if (from === 'kelvin') return value - 273.15;
    return value;
}

function fromCelsius(celsius, to) {
    if (to === 'fahrenheit') return (celsius * (9 / 5)) + 32;
    if (to === 'kelvin') return celsius + 273.15;
    return celsius;
}

/**
 * Converts `value` between two `<category>:<unit>` options. Throws a
 * localized Error for unknown units or units from different categories.
 */
function convertUnits(value, fromValue, toValue, language = 'en') {
    const source = UNIT_LOOKUP.get(fromValue);
    const target = UNIT_LOOKUP.get(toValue);
    if (!source || !target) {
        throw new Error(localized(language, 'اختر وحدتين صالحتين.', 'Select valid units.'));
    }
    if (source.category.key !== target.category.key) {
        throw new Error(localized(
            language,
            `لا يمكن التحويل بين ${source.category.label.ar} و${target.category.label.ar}؛ اختر وحدتين من الفئة نفسها.`,
            `Cannot convert ${source.category.label.en.toLowerCase()} to ${target.category.label.en.toLowerCase()}; choose two units from the same category.`,
        ));
    }
    if (source.category.key === 'temperature') {
        return fromCelsius(toCelsius(value, source.unit.key), target.unit.key);
    }
    return (value * source.unit.factor) / target.unit.factor;
}

/**
 * Keeps the "To" list to the category chosen in "From", keeps the current
 * choice when it still fits and adds a swap button.
 */
function enhanceUnitForm({ form, language }) {
    const fromSelect = form.elements.namedItem('from');
    const toSelect = form.elements.namedItem('to');
    if (!fromSelect || !toSelect) return;

    function categoryOf(value) {
        return value.split(':')[0];
    }

    function fitToList() {
        const wanted = toSelect.value;
        const categoryKey = categoryOf(fromSelect.value);
        const entry = UNIT_CATEGORIES.find((item) => item.key === categoryKey);
        if (!entry) return;
        toSelect.replaceChildren(...entry.units.map((item) => {
            const option = document.createElement('option');
            option.value = `${entry.key}:${item.key}`;
            option.textContent = localized(language, `${item.ar} (${item.symbol})`, `${item.en} (${item.symbol})`);
            return option;
        }));
        const stillThere = Array.from(toSelect.options).some((option) => option.value === wanted);
        if (stillThere && wanted !== fromSelect.value) {
            toSelect.value = wanted;
        } else {
            const other = Array.from(toSelect.options).find((option) => option.value !== fromSelect.value);
            toSelect.value = other ? other.value : fromSelect.value;
        }
    }

    fromSelect.addEventListener('change', fitToList);
    fitToList();

    const swap = document.createElement('button');
    swap.type = 'button';
    swap.className = 'button button-secondary unit-swap';
    swap.textContent = localized(language, '⇄ بدّل الوحدتين', '⇄ Swap units');
    swap.addEventListener('click', () => {
        const previousFrom = fromSelect.value;
        const previousTo = toSelect.value;
        fromSelect.value = previousTo;
        fitToList();
        toSelect.value = previousFrom;
    });
    toSelect.closest('label')?.after(swap);
}

const unitConverter = Object.freeze({
    id: 'unit-converter',
    category: 'converter',
    icon: '↔',
    title: Object.freeze({ ar: 'محول الوحدات', en: 'Unit Converter' }),
    description: Object.freeze({
        ar: 'حوّل بين وحدات الطول والوزن والحرارة والمساحة والحجم والسرعة والبيانات والوقت والضغط والطاقة وغيرها.',
        en: 'Convert length, weight, temperature, area, volume, speed, data, time, pressure, energy and more.',
    }),
    note: Object.freeze({
        ar: 'اختر الفئة من قائمة «من»، فتقتصر قائمة «إلى» على وحدات الفئة نفسها. المعاملات ثابتة ومأخوذة من التعريفات القياسية.',
        en: 'Pick the category in the "From" list and the "To" list shows units of the same category. Factors are fixed from the standard definitions.',
    }),
    tags: Object.freeze(['unit converter', 'length', 'weight', 'temperature', 'area', 'volume', 'speed', 'converter']),
    inputs: Object.freeze([
        Object.freeze({
            id: 'value',
            type: 'number',
            min: -1_000_000_000_000,
            max: 1_000_000_000_000,
            step: 'any',
            value: 1,
            label: Object.freeze({ ar: 'القيمة', en: 'Value' }),
            unit: Object.freeze({ ar: '', en: '' }),
            placeholder: '1',
        }),
        Object.freeze({
            id: 'from',
            type: 'select',
            defaultValue: 'length:kilometre',
            label: Object.freeze({ ar: 'من', en: 'From' }),
            unit: Object.freeze({ ar: '', en: '' }),
            options: UNIT_OPTIONS,
        }),
        Object.freeze({
            id: 'to',
            type: 'select',
            defaultValue: 'length:mile',
            label: Object.freeze({ ar: 'إلى', en: 'To' }),
            unit: Object.freeze({ ar: '', en: '' }),
            options: UNIT_OPTIONS,
        }),
    ]),
    enhanceForm: enhanceUnitForm,
    calculate(values, language) {
        const converted = convertUnits(values.value, values.from, values.to, language);
        const source = UNIT_LOOKUP.get(values.from);
        const target = UNIT_LOOKUP.get(values.to);
        return {
            value: formatter.format(converted),
            label: localized(language, target.unit.ar, target.unit.en),
            details: `${formatter.format(values.value)} ${source.unit.symbol} = ${formatter.format(converted)} ${target.unit.symbol}`,
        };
    },
});

const unitConverterDefinitions = Object.freeze({ [unitConverter.id]: unitConverter });

export { UNIT_CATEGORIES, convertUnits, unitConverterDefinitions };

// END OF FILE
