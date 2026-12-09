import assert from 'node:assert/strict';
import { getToolDefinition } from '../../src/product/tool-definitions.js';

process.env.TZ = 'UTC';
export const exact = {
    'json-array-deduplicator': [
        [{ json: '[{"a":1,"b":2},{"b":2,"a":1},[1,2],[2,1]]' }, [{ a: 1, b: 2 }, [1, 2], [2, 1]]],
        [{ json: '[1,"1",1,null,null]' }, [1, '1', null]],
    ],
    'csv-column-remover': [
        [{ delimiter: 'comma', column: 2, csv: 'name,email,city\nAhmed,a@example.test,Cairo' }, 'name,city\nAhmed,Cairo'],
        [{ delimiter: 'semicolon', column: 3, csv: 'name;label;extra\nMona;"North;West";x' }, 'name;label\nMona;"North;West"'],
    ],
    'list-reverser': [
        [{ items: 'First\n\nSecond\nThird' }, 'Third\nSecond\nFirst'],
        [{ items: ' one \n two \n one ' }, 'one\ntwo\none'],
    ],
    'list-numberer': [
        [{ items: 'Plan\n\nBuild\nLaunch', start: 7 }, '7. Plan\n8. Build\n9. Launch'],
        [{ items: 'One\nTwo', start: 0 }, '0. One\n1. Two'],
    ],
    'unix-timestamp-converter': [
        [{ dateTime: '1970-01-01T00:00' }, '0'],
        [{ dateTime: '2000-01-01T00:00' }, '946684800'],
    ],
    'text-reverser': [
        [{ text: 'abc😀' }, '😀cba'],
        [{ text: 'A👩‍💻B' }, 'B👩‍💻A'],
    ],
    'initials-generator': [
        [{ text: 'Adawaty Free Tools Platform' }, 'AFTP'],
        [{ text: 'Ali-Samir 2026' }, 'AS2'],
    ],
    'slug-generator': [
        [{ text: 'Café & Useful Tools!' }, 'cafe-useful-tools'],
        [{ text: 'أدوات رقمية ٢' }, 'ادوات-رقمية-٢'],
    ],
};
for (const language of ['ar', 'en']) {
    for (const [id, examples] of Object.entries(exact)) {
        const tool = getToolDefinition(id);
        for (const [input, expected] of examples) {
            const out = await (tool.calculate ?? tool.process)(input, language);
            const text = out.download ? await out.download.blob.text() : out.value;
            assert.deepEqual(Array.isArray(expected) ? JSON.parse(text) : text, expected, id);
        }
    }
    await assert.rejects(() => getToolDefinition('json-array-deduplicator').process({ json: '{}' }, language));
    const { process: shuffle } = getToolDefinition('list-randomizer');
    const mixed = await shuffle({ items: 'red\nblue\nred\n  \ngreen' }, language);
    assert.deepEqual((await mixed.download.blob.text()).split('\n').sort(), ['blue', 'green', 'red', 'red']);
    const single = await shuffle({ items: ' one ' }, language);
    assert.equal(await single.download.blob.text(), 'one');
    for (const count of [2, 3]) {
        const ids = getToolDefinition('uuid-generator').calculate({ count }, language).value.split('\n');
        assert.equal(ids.length, count);
        for (const id of ids) assert.match(id, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    }
}
console.log('list, CSV, JSON and text guide examples passed in both locales; RNG tested only for structure and preserved members');
