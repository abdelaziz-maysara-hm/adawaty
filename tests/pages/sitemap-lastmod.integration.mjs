import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { readGitFileDates } from '../../scripts/lib/sitemap-lastmod.mjs';

const tmp = await mkdtemp(path.join(os.tmpdir(), 'adawaty-lastmod-'));
const origin = path.join(tmp, 'origin');
function git(cwd, args, date) {
    return execFileSync('git', args, {
        cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
        env: date
            ? { ...process.env, GIT_AUTHOR_DATE: `${date}T12:00:00Z`, GIT_COMMITTER_DATE: `${date}T12:00:00Z` }
            : process.env,
    });
}
try {
    await mkdir(origin);
    git(origin, ['init']);
    git(origin, ['config', 'user.name', 'Test']);
    git(origin, ['config', 'user.email', 'test@example.invalid']);
    await writeFile(path.join(origin, 'unchanged.html'), 'original');
    await writeFile(path.join(origin, 'updated.html'), 'original');
    git(origin, ['add', '.']);
    git(origin, ['commit', '-m', 'Initial pages'], '2020-01-02');
    await writeFile(path.join(origin, 'updated.html'), 'updated');
    git(origin, ['add', '.']);
    git(origin, ['commit', '-m', 'Update one page'], '2020-02-03');
    await writeFile(path.join(origin, 'README'), 'no page change');
    git(origin, ['add', '.']);
    git(origin, ['commit', '-m', 'Unrelated change'], '2020-03-04');
    const dates = readGitFileDates(origin);
    assert.equal(dates.get('unchanged.html'), '2020-01-02');
    assert.equal(dates.get('updated.html'), '2020-02-03');

    for (const depth of [1, 2, 3]) {
        const clone = path.join(tmp, `shallow-${depth}`);
        git(tmp, ['clone', '--depth', String(depth), pathToFileURL(origin).href, clone]);
        const dates = readGitFileDates(clone);
        assert.equal(dates.get('unchanged.html'), undefined, 'boundary commits do not prove a file changed');
        assert.equal(dates.get('updated.html'), depth < 3 ? undefined : '2020-02-03');
        assert.equal(dates.get('README'), depth === 1 ? undefined : '2020-03-04');
    }
    assert.equal(readGitFileDates(tmp).size, 0, 'no Git history means no lastmod guesses');
} finally {
    await rm(tmp, { recursive: true, force: true });
}
console.log('Sitemap lastmod: full history, three shallow depths, and no Git history verified.');
