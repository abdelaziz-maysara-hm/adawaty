import assert from 'node:assert/strict';
import { getToolDefinition } from '../../src/product/tool-definitions.js';
import { spreadsheetRows, rowsToHtmlTable } from '../../src/product/definitions/data-document-converters.js';
import { readSheets } from '../../src/product/definitions/sheet-options.js';

for (const lang of ['ar', 'en']) {
    const run = async (id, values) => {
        const tool = getToolDefinition(id);
        const output = await (tool.process ?? tool.calculate)(values, lang);
        if (output.download) assert.equal(await output.download.blob.text(), output.extractedText);
        return output.extractedText;
    };
    const jsonl = csv => run('csv-to-json-lines', { csv });
    assert.equal(await jsonl('\uFEFFname,code\r\n"Ali, A",0012'), '{"name":"Ali, A","code":"0012"}');
    assert.equal(await jsonl('id,note\n1,"a\nb"\n2,'), '{"id":"1","note":"a\\nb"}\n{"id":"2","note":""}');
    for (const csv of ['a,a\n1,2', 'a,\n1,2', 'a,b\n1', 'a,b\n1,2,3', 'a,b']) await assert.rejects(jsonl(csv));
    const html = await run('csv-to-html-table', { csv: 'name,note\nSara,"A, B\n<b>"' });
    assert.ok(html.includes('A, B<br>&lt;b&gt;') && html.includes('scope="col"'));
    assert.match(await run('csv-to-html-table', { csv: 'item|price\nA&B|25', delimiter: 'pipe' }), /A&amp;B/);
    await assert.rejects(run('csv-to-html-table', { csv: 'a,b\n1' }));
    const csv = 'name,id\nنور,01\nNoor,01\nAli,\nSam,';
    assert.equal(await run('csv-deduplicator', { csv, column: '٢' }), 'name,id\nنور,01\nAli,\nSam,');
    assert.equal(await run('csv-deduplicator', { csv: csv + '\nSam,' }), csv);
    await assert.rejects(run('csv-deduplicator', { csv, column: '3' }));
    const text = ' Apple \napple\n\nنور\nنور';
    assert.equal(await run('duplicate-line-remover', { text, match: 'fold' }), ' Apple \nنور');
    assert.equal(await run('duplicate-line-remover', { text, match: 'exact', blanks: 'keep' }), ' Apple \napple\n\nنور');
    assert.equal(await run('line-sorter', { text: 'file 10\nfile 2' }), 'file 2\nfile 10');
    assert.equal(await run('line-sorter', { text: 'file 2\nfile 10', ordering: 'text' }), 'file 10\nfile 2');
    assert.equal(await run('line-sorter', { text: 'تفاح\nبرتقال', direction: 'descending' }), 'تفاح\nبرتقال');
    const mail = 'test+shop@Example.com، test+shop@example.com.';
    assert.equal(await run('email-address-extractor', { text: mail }), 'test+shop@Example.com');
    assert.equal(await run('email-address-extractor', { text: mail, repeats: 'keep' }), 'test+shop@Example.com\ntest+shop@example.com');
    const link = 'https://example.org/A_(B)';
    assert.equal(await run('url-extractor', { text: '(' + link + ')، ' + link + '؟' }), link);
    const query = 'https://example.org/?a=1&b=2#top';
    assert.equal(await run('url-extractor', { text: query + '. ' + query, repeats: 'keep' }), query + '\n' + query);
    assert.equal(await run('url-extractor', { text: 'example.org' }), undefined);
    assert.deepEqual(spreadsheetRows([{ a: { f: '1+1' } }, { b: [1, 2] }]), [['a', 'b'], ['{"f":"1+1"}', null], [null, '[1,2]']]);
    assert.deepEqual(spreadsheetRows(['0012', 25]), [['value'], ['0012'], [25]]);
    assert.throws(() => spreadsheetRows([1, {}], lang));
    assert.ok(rowsToHtmlTable([['note'], ['<b>']], 'A&B', lang).includes('&lt;b&gt;'));
    const file = new Blob();
    let count = 0;
    const load = () => ({ read() {
        count++;
        return { SheetNames: ['secret', 'A', 'B'], Sheets: { secret: {}, A: {}, B: {} }, Workbook: { Sheets: [{ Hidden: 2 }] } };
    } });
    for (const [selection, names] of [['first', ['A']], ['1', ['B']], ['all', ['A', 'B']]]) {
        assert.deepEqual((await readSheets(file, load, lang, selection)).names, names);
    }
    await assert.rejects(readSheets(file, load, lang, '2'));
    assert.equal(count, 1);
}
console.log('Spreadsheet selection, safe table output and bilingual list checks passed.');
