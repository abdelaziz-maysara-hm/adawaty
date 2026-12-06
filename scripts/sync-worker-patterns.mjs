/**
 * Rewrites `assets.run_worker_first` in wrangler.jsonc from
 * worker/tool-redirects.js, so adding a merged tool is: edit
 * tool-redirects.js, run `npm run sync:worker-patterns`, commit both.
 *
 *   node scripts/sync-worker-patterns.mjs          # rewrite wrangler.jsonc
 *   node scripts/sync-worker-patterns.mjs --check  # exit 1 if it is out of date
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { redirectRunWorkerFirstPatterns } from '../worker/tool-redirects.js';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const configPath = path.join(projectRoot, 'wrangler.jsonc');
const patterns = ['/api/*', ...redirectRunWorkerFirstPatterns()];

// Wrangler allows at most 100 rules and refuses a rule that ends in `*` when
// another rule starts with it.
if (patterns.length > 100) throw new Error(`run_worker_first has ${patterns.length} rules; wrangler allows at most 100.`);
for (const rule of patterns) {
    if (rule.endsWith('*')) {
        const redundant = patterns.find((other) => other !== rule && other.startsWith(rule.slice(0, -1)));
        if (redundant) throw new Error(`'${redundant}' is redundant next to '${rule}'; wrangler rejects that.`);
    }
}

const source = await readFile(configPath, 'utf8');
const block = `"run_worker_first": [\n${patterns.map((pattern) => `      ${JSON.stringify(pattern)}`).join(',\n')}\n    ]`;
const updated = source.replace(/"run_worker_first": \[[^\]]*\]/u, block);
if (updated === source) {
    console.log(`wrangler.jsonc run_worker_first is up to date (${patterns.length} rules).`);
} else if (process.argv.includes('--check')) {
    console.error('wrangler.jsonc run_worker_first is out of date; run: npm run sync:worker-patterns');
    process.exit(1);
} else {
    await writeFile(configPath, updated, 'utf8');
    console.log(`wrangler.jsonc run_worker_first updated (${patterns.length} rules).`);
}

// END OF FILE
