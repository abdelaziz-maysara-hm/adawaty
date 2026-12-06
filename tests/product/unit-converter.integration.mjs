import assert from 'node:assert/strict';

import { REDIRECT_PRESETS, TOOL_REDIRECTS } from '../../worker/tool-redirects.js';
import { UNIT_CATEGORIES, convertUnits, unitConverterDefinitions } from '../../src/product/definitions/unit-converter.js';

/**
 * unit-converter replaced 21 single-category converters (0.5.166). Every
 * category and unit those pages offered must still be here with the same
 * conversion, so the expected numbers below are written out from the standard
 * definitions (not read from the module). The real-browser pass is
 * scripts/tool-smoke/merged-families-smoke.mjs.
 */
const tool = unitConverterDefinitions['unit-converter'];
assert.ok(tool && typeof tool.calculate === 'function');
assert.equal(typeof tool.enhanceForm, 'function');
assert.deepEqual(tool.inputs.map(({ id }) => id), ['value', 'from', 'to']);

// Units offered by each of the old pages, in their old order.
const OLD_UNITS = {
    length: ['metre', 'kilometre', 'centimetre', 'millimetre', 'inch', 'foot', 'mile'],
    mass: ['kilogram', 'gram', 'pound', 'ounce', 'tonne'],
    temperature: ['celsius', 'fahrenheit', 'kelvin'],
    area: ['squareMetre', 'squareKilometre', 'squareFoot', 'acre', 'hectare'],
    volume: ['litre', 'millilitre', 'cubicMetre', 'gallon'],
    speed: ['metreSecond', 'kilometreHour', 'mileHour', 'knot'],
    dataStorage: ['byte', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte'],
    time: ['second', 'minute', 'hour', 'day'],
    angle: ['degree', 'radian'],
    pressure: ['pascal', 'kilopascal', 'bar', 'psi'],
    energy: ['joule', 'kilojoule', 'kilowattHour', 'kilocalorie'],
    acceleration: ['metreSecondSquared', 'footSecondSquared', 'standardGravity', 'gal'],
    force: ['newton', 'kilonewton', 'poundForce', 'kilogramForce', 'dyne'],
    power: ['watt', 'kilowatt', 'megawatt', 'horsepower', 'btuHour'],
    torque: ['newtonMetre', 'kilonewtonMetre', 'poundFoot', 'poundInch', 'kilogramForceMetre'],
    frequency: ['hertz', 'kilohertz', 'megahertz', 'gigahertz', 'rpm'],
    density: ['kilogramCubicMetre', 'gramCubicCentimetre', 'gramLitre', 'poundCubicFoot', 'poundGallon'],
    flowRate: ['litreSecond', 'litreMinute', 'cubicMetreSecond', 'cubicMetreHour', 'gallonMinute', 'cubicFootSecond'],
    cooking: ['millilitre', 'litre', 'teaspoon', 'tablespoon', 'cup', 'pint', 'quart'],
    dataRate: ['bitSecond', 'kilobitSecond', 'megabitSecond', 'gigabitSecond', 'byteSecond', 'megabyteSecond', 'gigabyteSecond'],
    illuminance: ['lux', 'footCandle', 'phot', 'nox'],
};
assert.deepEqual(UNIT_CATEGORIES.map((entry) => entry.key), Object.keys(OLD_UNITS));
for (const entry of UNIT_CATEGORIES) {
    assert.deepEqual(entry.units.map((unit) => unit.key), OLD_UNITS[entry.key], `${entry.key} units`);
    assert.ok(entry.label.ar && entry.label.en);
    for (const unit of entry.units) assert.ok(unit.ar && unit.en && unit.symbol, `${entry.key}:${unit.key} needs labels and a symbol`);
}

// Option values are unique, grouped by category, and every option has both labels.
const values = tool.inputs[1].options.map((option) => option.value);
assert.equal(new Set(values).size, values.length);
assert.equal(values.length, Object.values(OLD_UNITS).flat().length);
for (const option of tool.inputs[1].options) {
    assert.ok(option.group?.ar && option.group?.en && option.label.ar && option.label.en);
    assert.ok(!/[\u0600-\u06FF]/.test(option.label.en) && !/[\u0600-\u06FF]/.test(option.group.en), `${option.value}: English labels must not contain Arabic`);
}
assert.deepEqual(tool.inputs[1].options, tool.inputs[2].options);

// Expected values from the standard definitions: 1 <from> in <to>.
const EXPECTED = {
    'length:mile>length:kilometre': 1.609344,
    'length:inch>length:centimetre': 2.54,
    'length:foot>length:inch': 12,
    'mass:pound>mass:kilogram': 0.45359237,
    'mass:ounce>mass:gram': 28.349523125,
    'mass:tonne>mass:kilogram': 1000,
    'area:acre>area:squareMetre': 4046.8564224,
    'area:hectare>area:squareMetre': 10000,
    'volume:gallon>volume:litre': 3.785411784,
    'volume:cubicMetre>volume:litre': 1000,
    'speed:kilometreHour>speed:metreSecond': 1 / 3.6,
    'speed:knot>speed:kilometreHour': 1.852,
    'speed:mileHour>speed:kilometreHour': 1.609344,
    'dataStorage:gigabyte>dataStorage:megabyte': 1024,
    'time:day>time:hour': 24,
    'angle:degree>angle:radian': Math.PI / 180,
    'pressure:bar>pressure:kilopascal': 100,
    'pressure:psi>pressure:pascal': 6894.757293168,
    'energy:kilowattHour>energy:kilojoule': 3600,
    'energy:kilocalorie>energy:joule': 4184,
    'acceleration:standardGravity>acceleration:metreSecondSquared': 9.80665,
    'force:kilogramForce>force:newton': 9.80665,
    'power:horsepower>power:watt': 745.699872,
    'torque:poundFoot>torque:newtonMetre': 1.3558179483,
    'frequency:rpm>frequency:hertz': 1 / 60,
    'frequency:gigahertz>frequency:megahertz': 1000,
    'density:gramCubicCentimetre>density:kilogramCubicMetre': 1000,
    'flowRate:cubicMetreHour>flowRate:litreSecond': 1000 / 3600,
    'cooking:cup>cooking:millilitre': 236.5882365,
    'cooking:tablespoon>cooking:teaspoon': 14.7867648 / 4.92892159,
    'dataRate:byteSecond>dataRate:bitSecond': 8,
    'dataRate:megabitSecond>dataRate:megabyteSecond': 1 / 8,
    'illuminance:footCandle>illuminance:lux': 10.7639104,
    'illuminance:phot>illuminance:lux': 10000,
};
for (const [pair, expected] of Object.entries(EXPECTED)) {
    const [from, to] = pair.split('>');
    const actual = convertUnits(1, from, to);
    assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * 1e-12, `1 ${from} = ${expected} ${to}, got ${actual}`);
}

// Temperature is not linear.
assert.equal(convertUnits(100, 'temperature:celsius', 'temperature:fahrenheit'), 212);
assert.equal(convertUnits(32, 'temperature:fahrenheit', 'temperature:celsius'), 0);
assert.equal(convertUnits(0, 'temperature:celsius', 'temperature:kelvin'), 273.15);
assert.ok(Math.abs(convertUnits(-40, 'temperature:celsius', 'temperature:fahrenheit') + 40) < 1e-12);
assert.ok(Math.abs(convertUnits(300, 'temperature:kelvin', 'temperature:fahrenheit') - 80.33) < 1e-9);

// Every pair inside a category converts back to where it started.
for (const entry of UNIT_CATEGORIES) {
    for (const a of entry.units) {
        for (const b of entry.units) {
            const there = convertUnits(123.456, `${entry.key}:${a.key}`, `${entry.key}:${b.key}`);
            const back = convertUnits(there, `${entry.key}:${b.key}`, `${entry.key}:${a.key}`);
            assert.ok(Math.abs(back - 123.456) <= 123.456 * 1e-9, `${entry.key}: ${a.key} -> ${b.key} -> ${a.key} gave ${back}`);
        }
    }
}

// Different categories and unknown units are refused with a message in the page language.
assert.throws(() => convertUnits(1, 'length:metre', 'mass:kilogram', 'en'), /same category/);
assert.throws(() => convertUnits(1, 'length:metre', 'mass:kilogram', 'ar'), /الفئة نفسها/);
assert.throws(() => convertUnits(1, 'length:metre', 'length:parsec', 'en'), /valid units/);
assert.throws(() => tool.calculate({ value: 1, from: 'time:hour', to: 'angle:degree' }, 'en'), /same category/);

// calculate(): text shown on the page.
{
    const result = tool.calculate({ value: 100, from: 'speed:kilometreHour', to: 'speed:mileHour' }, 'en');
    assert.equal(result.value, '62.1371192237');
    assert.equal(result.details, '100 km/h = 62.1371192237 mph');
    assert.equal(result.label, 'Miles/hour');
    assert.equal(tool.calculate({ value: 100, from: 'speed:kilometreHour', to: 'speed:mileHour' }, 'ar').label, 'ميل/ساعة');
    assert.equal(tool.calculate({ value: 1000000, from: 'dataStorage:byte', to: 'dataStorage:megabyte' }, 'en').value, '0.9536743164');
}

// Every 301 from an old converter page lands on a same-category pair.
const unitRedirects = Object.keys(TOOL_REDIRECTS).filter((id) => TOOL_REDIRECTS[id] === 'unit-converter');
assert.equal(unitRedirects.length, 21);
assert.deepEqual(
    unitRedirects.map((id) => REDIRECT_PRESETS[id].from.split(':')[0]).sort(),
    Object.keys(OLD_UNITS).sort(),
    'each old converter maps to a different category',
);
for (const id of unitRedirects) {
    const { from, to } = REDIRECT_PRESETS[id];
    assert.notEqual(from, to);
    assert.ok(Number.isFinite(convertUnits(1, from, to)), `${id}: preset pair converts`);
}

console.log('unit-converter: 21 categories, every old unit kept, expected values, temperature, round trips and redirect presets verified.');

// END OF FILE
