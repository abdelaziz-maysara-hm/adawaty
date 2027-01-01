import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { listToolDefinitions } from '../../src/product/tool-definitions.js';
import { SEO_OVERRIDES } from '../../scripts/seo-overrides.mjs';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(currentDir, '../..');

/**
 * A real content-quality gap found while reviewing tool pages for
 * "thin content" (a documented contributing cause of Google Search
 * Console's "Discovered/Crawled -- currently not indexed" status,
 * alongside the missing-internal-links issue already fixed in
 * 0.5.146): all 628 tool pages shared the exact same 3 FAQ questions,
 * with only the tool's own name substituted in -- confirmed directly
 * by comparing two completely unrelated tools (xml-formatter,
 * binary-to-ip-address) and finding the second question's *answer*
 * was word-for-word identical between them.
 *
 * Fixed by adding a 4th, category-specific question (one of 19,
 * covering every category on the site) -- not attempting genuinely
 * unique per-tool questions for all 628 tools (unrealistic to write
 * with real care), but a meaningful step toward pages within
 * different categories no longer reading as interchangeable
 * boilerplate.
 */

{
    const allTools = listToolDefinitions();
    const interactiveToolIds = new Set(allTools.filter((tool) => tool.interactive).map((tool) => tool.id));
    const categories = [...new Set(allTools.map((tool) => tool.category))];
    assert.ok(categories.length >= 15, `expected at least 15 categories, found ${categories.length} -- the category extraction itself may be broken`);

    // One representative tool per category, checked against its own
    // generated page -- if a category's 4th question were ever
    // silently dropped (e.g. a typo in the category key), this would
    // only affect that category and could easily go unnoticed without
    // this check covering every single one.
    const missingFourthQuestion = [];
    for (const category of categories) {
        const sampleTool = allTools.find((tool) => tool.category === category && !interactiveToolIds.has(tool.id));
        if (!sampleTool) continue; // a category made up entirely of interactive tools (none currently exist, but stay safe)

        // eslint-disable-next-line no-await-in-loop
        const html = await readFile(path.join(projectRoot, 'tools', sampleTool.id, 'index.html'), 'utf8');
        const questionCount = (html.match(/<summary>/g) ?? []).length;
        if (questionCount < 4) {
            missingFourthQuestion.push(`${category} (via ${sampleTool.id}): only ${questionCount} FAQ question(s)`);
        }
    }
    assert.deepEqual(missingFourthQuestion, [], `${missingFourthQuestion.length} categor(y/ies) are missing their 4th, category-specific FAQ question: ${missingFourthQuestion.join('; ')}`);
}

// ---------------------------------------------------------------------------
// The 4th question must genuinely differ across categories, not just
// exist -- this is the actual point of the fix (breaking the
// near-identical-content pattern), not merely "a 4th <summary> tag
// exists somewhere"
// ---------------------------------------------------------------------------

// Category FAQs follow the editorial ones. Account for that offset and for
// privacy questions replaced by tool-specific disclosures. Every PDF now has copy.
const representatives = ['pdf-sign', 'xml-formatter'];
for (const lang of ['ar', 'en']) {
    const categoryQuestions = [];
    for (const id of representatives) {
        const html = await readFile(path.join(projectRoot, lang === 'en' ? 'en' : '', 'tools', id, 'index.html'), 'utf8');
        const questions = [...html.matchAll(/<summary><span data-copy="(?:ar|en)">([^<]+)<\/span><\/summary>/g)]
            .map(m => m[1].replaceAll('&#39;', "'").replaceAll('&amp;', '&').replaceAll('&quot;', '"'));
        const faq = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
            .map(m => JSON.parse(m[1])).find(d => d['@type'] === 'FAQPage');
        const editorial = SEO_OVERRIDES[id][lang].faq.length;
        assert.equal(questions.length, editorial + 4, id + ' should have the four standard questions after its editorial copy');
        assert.deepEqual(faq.mainEntity.map(q => q.name), questions, id + ' visible questions must match structured data');
        categoryQuestions.push(questions[editorial + 3]);
    }
    assert.notEqual(...categoryQuestions, 'The PDF and developer category questions must differ');
}
console.log('Category FAQ diversity and visible/structured question parity verified.');
