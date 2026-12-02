/**
 * Scenarios for the tools that have their own UI instead of the generic
 * #tool-form. Each one drives the real controls and checks a real output.
 */
import path from 'node:path';

async function saveDownload(page, trigger, { downloads, record, checkOutput }, id) {
    const [download] = await Promise.all([page.waitForEvent('download', { timeout: 120000 }), trigger()]);
    const name = download.suggestedFilename() || 'output.bin';
    const saved = path.join(downloads, `${id}__${name}`);
    await download.saveAs(saved);
    const check = checkOutput(saved);
    record.download = { name, ...check };
    return check;
}

function finish(record, check) {
    if (check.problems.length) {
        record.status = 'FAIL';
        record.reason = check.problems.join('; ');
    } else {
        record.status = 'PASS';
    }
}

const isLocal = (base) => /^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(base);

/**
 * Drives a page's optional cloud mode (accepting its consent dialog) and returns
 * the status line and result text. With the local AI mock (server.mjs),
 * `exhausted` opens the page with ?ai=exhausted so the daily allowance looks
 * used up and the in-browser fallback must take over.
 */
async function runCloudMode(page, base, { tool, mode, input, button, status, result, text, exhausted = false }) {
    await page.goto(`${base}/en/tools/${tool}/${exhausted ? '?ai=exhausted' : ''}`, { waitUntil: 'load' });
    await page.waitForTimeout(1000);
    const handler = (dialog) => dialog.accept().catch(() => {});
    page.on('dialog', handler);
    await page.check(mode);
    await page.waitForTimeout(200);
    page.off('dialog', handler);
    if (!(await page.isChecked(mode))) return { error: 'cloud mode did not stay selected after the consent dialog' };
    await page.fill(input, text);
    await page.click(button);
    await page.waitForFunction(([statusSelector, buttonSelector]) => {
        const statusText = (document.querySelector(statusSelector)?.textContent ?? '').trim();
        return statusText && !document.querySelector(buttonSelector)?.disabled;
    }, [status, button], { timeout: 120000 });
    await page.waitForTimeout(300);
    return {
        status: ((await page.textContent(status)) ?? '').trim(),
        result: ((await page.textContent(result)) ?? '').trim(),
    };
}

async function webgpuAvailable(page) {
    return page.evaluate(async () => {
        if (!navigator.gpu) return false;
        try { return Boolean(await navigator.gpu.requestAdapter()); } catch { return false; }
    });
}

export const customScenarios = {
    async 'background-remover'(ctx) {
        const { page, base, fixtures, record } = ctx;
        await page.goto(`${base}/en/tools/background-remover/`, { waitUntil: 'domcontentloaded' });
        await page.setInputFiles('#bgr-file-input', path.join(fixtures, 'photo2.jpg'));
        await page.waitForSelector('#bgr-download:visible', { timeout: 240000 });
        finish(record, await saveDownload(page, () => page.click('#bgr-download'), ctx, 'background-remover'));
    },
    async 'replace-background'(ctx) {
        const { page, base, fixtures, record } = ctx;
        await page.goto(`${base}/en/tools/replace-background/`, { waitUntil: 'domcontentloaded' });
        await page.setInputFiles('#rb-file-input', path.join(fixtures, 'photo2.jpg'));
        await page.waitForSelector('#rb-generate:visible', { timeout: 60000 });
        await page.click('#rb-generate');
        await page.waitForSelector('#rb-download:visible', { timeout: 240000 });
        finish(record, await saveDownload(page, () => page.click('#rb-download'), ctx, 'replace-background'));
    },
    async 'photo-editor'(ctx) {
        const { page, base, fixtures, record } = ctx;
        await page.goto(`${base}/en/tools/photo-editor/`, { waitUntil: 'domcontentloaded' });
        await page.setInputFiles('#editor-file-input', path.join(fixtures, 'photo.jpg'));
        await page.waitForSelector('#editor-workspace:visible', { timeout: 60000 });
        await page.click('#editor-rotate');
        await page.click('#editor-grayscale').catch(() => {});
        const check = await saveDownload(page, () => page.click('#editor-download'), ctx, 'photo-editor');
        finish(record, check);
    },
    async 'website-builder'(ctx) {
        const { page, base, record } = ctx;
        await page.goto(`${base}/en/tools/website-builder/`, { waitUntil: 'load' });
        // The app module wires the template cards after load; retry the click until the workspace opens.
        const workspace = page.locator('#builder-workspace');
        for (let attempt = 0; attempt < 20 && !(await workspace.isVisible()); attempt += 1) {
            await page.locator('#builder-templates [data-template="business"]').click();
            await page.waitForTimeout(500);
        }
        await page.waitForSelector('#builder-workspace', { state: 'visible', timeout: 15000 });
        await page.fill('#field-site-name', 'Smoke Test Cafe');
        const check = await saveDownload(page, () => page.click('#builder-export'), ctx, 'website-builder');
        finish(record, check);
    },
    async 'mic-test'(ctx) {
        const { page, base, record } = ctx;
        await page.goto(`${base}/en/tools/mic-test/`, { waitUntil: 'domcontentloaded' });
        await page.click('#mic-start');
        await page.waitForTimeout(2500);
        const readout = (await page.textContent('#mic-db-readout')) ?? '';
        const status = (await page.textContent('#mic-status')) ?? '';
        record.value = readout.trim();
        record.details = status.trim();
        // Chromium's fake microphone produces a beep, so a live level must appear.
        if (/-?\d/.test(readout)) record.status = 'PASS';
        else { record.status = 'FAIL'; record.reason = `no live level shown (readout "${readout}", status "${status}")`; }
        await page.click('#mic-stop').catch(() => {});
    },
    async 'text-summarizer'(ctx) {
        const { page, base, record } = ctx;
        await page.goto(`${base}/en/tools/text-summarizer/`, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(1500);
        const local = page.locator('#ts-mode-extractive');
        if (await local.count()) {
            await local.check();
            const text = ('Remote work has changed how companies hire. Many firms now recruit across borders. '
                + 'This widens the talent pool but complicates payroll and taxes. Managers report that clear written communication matters more than ever. '
                + 'Teams that document decisions move faster. However, some employees feel isolated, and companies are experimenting with in-person retreats. '
                + 'Productivity data is mixed but generally positive. ').repeat(2);
            await page.fill('#ts-input', text);
            await page.click('#ts-summarize');
            await page.waitForFunction(() => (document.querySelector('#ts-result-text')?.textContent ?? '').trim().length > 20, null, { timeout: 30000 });
            record.value = (await page.textContent('#ts-result-text')).slice(0, 300);
            const problems = [];
            const cloudArgs = { tool: 'text-summarizer', mode: '#ts-mode-cloud', input: '#ts-input', button: '#ts-summarize', status: '#ts-status', result: '#ts-result-text', text };
            if (await page.locator('#ts-mode-cloud').count()) {
                // The summarizer only sets a status line for the quick summary or an error, so wait on the result instead.
                await page.goto(`${base}/en/tools/text-summarizer/`, { waitUntil: 'load' });
                await page.waitForTimeout(1000);
                const accept = (dialog) => dialog.accept().catch(() => {});
                page.on('dialog', accept);
                await page.check('#ts-mode-cloud');
                await page.waitForTimeout(200);
                page.off('dialog', accept);
                await page.fill('#ts-input', text);
                await page.click('#ts-summarize');
                await page.waitForFunction(() => !document.querySelector('#ts-summarize')?.disabled
                    && ((document.querySelector('#ts-result-text')?.textContent ?? '').trim() || (document.querySelector('#ts-status')?.textContent ?? '').trim()), null, { timeout: 120000 });
                const cloudSummary = ((await page.textContent('#ts-result-text')) ?? '').trim();
                const cloudStatus = ((await page.textContent('#ts-status')) ?? '').trim();
                record.cloud = { result: cloudSummary.slice(0, 200), status: cloudStatus.slice(0, 200) };
                if (isLocal(base) ? !/Mock cloud summary/.test(cloudSummary) : (cloudSummary.length < 20 || /used up|not available/i.test(cloudStatus))) {
                    problems.push(`cloud mode gave no summary (status "${cloudStatus.slice(0, 120)}")`);
                }
                if (isLocal(base)) {
                    const fallback = await runCloudMode(page, base, { ...cloudArgs, exhausted: true });
                    record.cloudFallback = fallback;
                    if (fallback.error || !/allowance for today is used up/.test(fallback.status) || !/quick summary was made in your browser/.test(fallback.status) || fallback.result.length < 20) {
                        problems.push(`no in-browser fallback when the cloud allowance is used up (status "${(fallback.error ?? fallback.status).slice(0, 160)}")`);
                    }
                }
            }
            record.status = problems.length ? 'FAIL' : 'PASS';
            record.reason = problems.length
                ? problems.join('; ')
                : `quick in-browser mode and the cloud mode${isLocal(base) ? ' (mocked Workers AI, plus its fallback when the allowance is used up)' : ' (live Workers AI)'} tested; AI (WebGPU) mode needs a GPU and was not exercised headless`;
            return;
        }
        record.status = (await webgpuAvailable(page)) ? 'FAIL' : 'UNTESTED';
        record.reason = 'only AI modes exist: local needs WebGPU + ~950 MB model, cloud needs the /api/summarize Worker';
    },
    async 'grammar-checker'(ctx) {
        const { page, base, record } = ctx;
        await page.goto(`${base}/en/tools/grammar-checker/`, { waitUntil: 'load' });
        const quick = page.locator('#gc-mode-quick');
        if (await quick.count()) {
            await quick.check();
            await page.fill('#gc-input', 'This is an test of the the grammar checker, and i think their going to recieve it tomorow.');
            await page.click('#gc-correct');
            await page.waitForFunction(() => !document.querySelector('#gc-result-wrap')?.hidden || (document.querySelector('#gc-status')?.textContent ?? '').trim(), null, { timeout: 120000 });
            const corrected = ((await page.textContent('#gc-result-text')) ?? '').trim();
            record.value = corrected.slice(0, 300);
            record.details = ((await page.textContent('#gc-status')) ?? '').trim();
            const expected = ['a test', 'the grammar', 'I think', 'receive', 'tomorrow'];
            const missing = expected.filter((part) => !corrected.includes(part));
            const problems = missing.length ? [`quick check missed: ${missing.join(', ')}`] : [];
            if (await page.locator('#gc-mode-cloud').count()) {
                const cloudArgs = { tool: 'grammar-checker', mode: '#gc-mode-cloud', input: '#gc-input', button: '#gc-correct', status: '#gc-status', result: '#gc-result-text' };
                const arabic = await runCloudMode(page, base, { ...cloudArgs, text: 'الطلاب ذهبو الى المدرسة مبكرا.' });
                record.cloud = arabic;
                if (arabic.error || !/correction/.test(arabic.status) || !/ذهبوا/.test(arabic.result)) {
                    problems.push(`cloud mode did not correct Arabic text (status "${(arabic.error ?? arabic.status).slice(0, 120)}", result "${(arabic.result ?? '').slice(0, 80)}")`);
                }
                if (isLocal(base)) {
                    const fallback = await runCloudMode(page, base, { ...cloudArgs, text: 'This is an test of the the grammar checker.', exhausted: true });
                    record.cloudFallback = fallback;
                    if (fallback.error || !/allowance for today is used up/.test(fallback.status) || !/quick check ran in your browser/.test(fallback.status) || !fallback.result.includes('a test')) {
                        problems.push(`no in-browser fallback when the cloud allowance is used up (status "${(fallback.error ?? fallback.status).slice(0, 160)}")`);
                    }
                }
            }
            record.status = problems.some((p) => p.startsWith('cloud') || p.startsWith('no in-browser')) ? 'FAIL' : (problems.length ? 'PARTIAL' : 'PASS');
            record.reason = problems.length
                ? problems.join('; ')
                : `quick (Harper, no GPU) mode and the cloud mode${isLocal(base) ? ' (mocked Workers AI, plus its fallback when the allowance is used up)' : ' (live Workers AI, Arabic)'} tested; AI (WebGPU) mode needs a GPU and was not exercised headless`;
            return;
        }
        record.status = 'UNTESTED';
        record.reason = (await webgpuAvailable(page))
            ? 'WebGPU present but the AI model download was not exercised'
            : 'needs WebGPU and an in-browser AI model download; headless Chromium has no GPU';
    },
};
