import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';

// Shallow boundary commits have no visible parents. Git reports every file
// as added there, which would make an entire sitemap look freshly updated.
export function readGitFileDates(cwd) {
    const dates = new Map();
    const git = (args) => execFileSync('git', args, {
        cwd, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'ignore'],
    });
    try {
        const isShallow = git(['rev-parse', '--is-shallow-repository']).trim() === 'true';
        const boundary = isShallow
            ? new Set(readFileSync(path.resolve(cwd, git(['rev-parse', '--git-path', 'shallow']).trim()), 'utf8').split(/\s+/))
            : new Set();
        const output = git(['log', '--no-renames', '--name-only', '--format=@@%H %cs', '--', '.']);
        let currentDate = '';
        for (const line of output.split('\n')) {
            if (line.startsWith('@@')) {
                const [sha, date] = line.slice(2).trim().split(' ');
                currentDate = boundary.has(sha) ? '' : date;
            } else if (line && currentDate && !dates.has(line)) {
                dates.set(line, currentDate);
            }
        }
    } catch {
        // No reliable history is available. Sitemap lastmod is optional.
    }
    return dates;
}
