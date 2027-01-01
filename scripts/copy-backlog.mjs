/**
 * Prints the list of tools that still have no hand-written copy, in priority order, as the
 * Markdown that docs/COPY-BACKLOG.md holds.
 *
 *   node scripts/copy-backlog.mjs [--gsc=docs/data/gsc-by-tool-2026-12-06.json]
 *
 * The Search Console file maps a tool id to [clicks, impressions, average position] over the
 * whole history of the property (both languages added together). To refresh it, query
 * `query_search_analytics` with the `page` dimension for `https://adawaty.tools/` (the
 * domain property returned no rows on 6 Dec 2026), keep the rows under /tools/<id>/ and
 * /en/tools/<id>/, add the two languages and write the file in this shape.
 *
 * Order: clicks, then impressions. After that comes a hand-picked list of tools people are
 * known to search for in general (EVERGREEN below), then everything else by category.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEO_OVERRIDES } from './seo-overrides.mjs';
import { toolDefinitions } from '../src/product/tool-definitions.js';
import { KEEP_INDEXED_WITHOUT_COPY } from './lib/index-policy.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const gscArg = process.argv.find((argument) => argument.startsWith('--gsc='));
const gsc = JSON.parse(readFileSync(path.resolve(root, gscArg ? gscArg.slice(6) : 'docs/data/gsc-by-tool-2026-12-06.json'), 'utf8'));

// Not in Search Console yet, but broad everyday searches. A judgement call, not data.
const EVERGREEN = [
    'json-formatter', 'base64-encoder-decoder', 'jwt-decoder', 'uuid-generator', 'unix-timestamp-converter',
    'csv-to-json-converter', 'json-to-csv-converter', 'qr-code-generator', 'image-resizer', 'heic-to-jpg-converter',
    'pdf-splitter', 'pdf-protect', 'pdf-to-excel-converter', 'text-case-converter', 'lorem-ipsum-generator',
    'bmi-calculator', 'loan-calculator', 'mortgage-calculator', 'age-calculator', 'date-difference-calculator',
    'gpa-calculator', 'tip-calculator', 'currency-converter', 'hex-to-rgb-converter', 'css-box-shadow-generator',
    'wcag-contrast-checker', 'video-trimmer', 'video-to-gif-converter', 'audio-trimmer', 'audio-merger',
    'favicon-generator', 'svg-to-png-converter', 'ipv4-subnet-calculator', 'password-strength-checker',
    'robots-txt-generator', 'open-graph-generator',
];
// Need a person to check the rules or the formulas before any copy is written.
const CAREFUL = {
    islamic: 'rulings and amounts: check with a qualified source before writing anything',
    health: 'formulas and medical wording: state the formula, its source and that it is not advice',
};

const withoutOverride = Object.entries(toolDefinitions).filter(([id]) => !SEO_OVERRIDES[id]);
const indexableWithoutOverride = withoutOverride.filter(([id, tool]) => tool.interactive || KEEP_INDEXED_WITHOUT_COPY.includes(id));
const pending = withoutOverride
    .filter(([id, tool]) => !tool.interactive && !KEEP_INDEXED_WITHOUT_COPY.includes(id))
    .map(([id, tool]) => ({ id, category: tool.category, clicks: gsc[id]?.[0] ?? 0, impressions: gsc[id]?.[1] ?? 0, position: gsc[id]?.[2] }))
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions || a.id.localeCompare(b.id));

const seen = pending.filter((tool) => tool.impressions > 0);
const evergreen = pending.filter((tool) => tool.impressions === 0 && EVERGREEN.includes(tool.id));
const rest = pending.filter((tool) => tool.impressions === 0 && !EVERGREEN.includes(tool.id));

const lines = [];
lines.push(`Tools intentionally noindex and awaiting copy: ${pending.length} of ${Object.keys(toolDefinitions).length}.`, '',
    `${Object.keys(SEO_OVERRIDES).length} have overrides; ${indexableWithoutOverride.length} are already indexable without an override. Only noindex tools are listed below.`, '');
if (pending.length === 0) {
    console.log(lines.slice(0, 3).join('\n'));
    process.exit(0);
}
lines.push(`### A. Seen in Search Console (${seen.length} tools), by clicks then impressions`, '', '| # | Tool | Category | Clicks | Impressions | Avg position |', '|---|---|---|---|---|---|');
seen.forEach((tool, index) => lines.push(`| ${index + 1} | \`${tool.id}\` | ${tool.category}${CAREFUL[tool.category] ? ' (review first)' : ''} | ${tool.clicks} | ${tool.impressions} | ${tool.position ?? ''} |`));
lines.push('', `### B. Everyday searches, no impressions yet (${evergreen.length} tools, judgement)`, '');
lines.push(evergreen.map((tool) => `\`${tool.id}\``).join(', '));
lines.push('', `### C. Everything else (${rest.length} tools), by category`, '');
const byCategory = new Map();
rest.forEach((tool) => byCategory.set(tool.category, [...(byCategory.get(tool.category) ?? []), tool.id]));
for (const [category, ids] of [...byCategory].sort((a, b) => b[1].length - a[1].length)) {
    lines.push(`- **${category}** (${ids.length})${CAREFUL[category] ? ` - ${CAREFUL[category]}` : ''}: ${ids.map((id) => `\`${id}\``).join(', ')}`);
}
console.log(lines.join('\n'));

// END OF FILE
