import './site-navigation.js?v=gc2';
import { correctGrammar, isWebGPUSupported } from './grammar-checker/engine.js?v=gc2';
import { quickCorrect } from './grammar-checker/quick-engine.js?v=gc4';
import { hasWebGPUAdapter } from './webgpu-check.js?v=gc4';
import { callCloudAi, cloudAiMessage } from './cloud-ai.js?v=ai1';

const copy = Object.freeze({
    ar: Object.freeze({
        placeholder: 'الصق النص اللي عايز تصحّحه هنا...',
        correct: 'صحّح', correcting: 'جارٍ التصحيح...',
        downloadingModel: 'جارٍ تحميل نموذج الذكاء الاصطناعي (مرة واحدة فقط، حوالي 950 ميجابايت)...',
        result: 'النص المُصحح', copy: 'نسخ', copied: 'تم النسخ!',
        emptyInput: 'الصق نصًا أولًا قبل التصحيح.',
        notSupportedTitle: 'متصفحك لا يدعم هذه الأداة',
        notSupportedBody: 'أداة التصحيح تحتاج متصفحًا يدعم WebGPU (مثل أحدث إصدارات Chrome أو Edge). جرّب تحديث متصفحك أو استخدام متصفح آخر.',
        correctFailed: 'تعذّر تشغيل نموذج الذكاء الاصطناعي على هذا الجهاز. يحتاج متصفحًا يدعم WebGPU فعليًا (Chrome أو Edge حديث على الكمبيوتر) وذاكرة كافية. جرّب مرة أخرى.',
        webgpuFailed: 'متصفحك لا يوفّر معالج رسوميات WebGPU صالحًا، لذلك لا يمكن تشغيل النموذج هنا. استخدم Chrome أو Edge حديثًا على الكمبيوتر.',
        networkFailed: 'تعذّر تحميل النموذج. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.',
        quickLoading: 'جارٍ تحميل المدقق السريع (مرة واحدة، حوالي 7.5 ميجابايت)...',
        quickNotEnglish: 'الفحص السريع يدعم الإنجليزية فقط. للنصوص العربية استخدم وضع الذكاء الاصطناعي على متصفح يدعم WebGPU.',
        quickNone: 'لم يجد الفحص السريع أخطاء في هذا النص.',
        quickFixed: (count) => `طُبِّق ${count} تصحيح. راجع التصحيحات قبل الاستخدام.`,
        quickFailed: 'تعذّر تشغيل المدقق السريع. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.',
        quickNotEnglishCloud: 'الفحص السريع يدعم الإنجليزية فقط. للنصوص العربية اختر الوضع السحابي، أو وضع الذكاء الاصطناعي المحلي على متصفح يدعم WebGPU.',
        cloudCorrecting: 'جارٍ التصحيح عبر Cloudflare Workers AI...',
        cloudConfirm: 'الوضع السحابي يرسل النص الذي تكتبه إلى Cloudflare Workers AI لتصحيحه، بدلًا من تصحيحه داخل متصفحك. لا نخزّن النص. متابعة؟',
        cloudNone: 'لم يجد التصحيح السحابي أخطاء في هذا النص.',
        cloudFixed: (count) => `${count} تصحيح. راجع التصحيحات قبل الاستخدام.`,
        cloudFellBackQuick: 'لذلك استُخدم الفحص السريع داخل متصفحك بدلًا منه.',
        cloudNoFallbackArabic: 'للنص العربي بدون الوضع السحابي استخدم وضع الذكاء الاصطناعي المحلي على متصفح يدعم WebGPU.',
        cloudTooLong: 'الوضع السحابي يقبل حتى 6000 حرف في المرة. قسّم النص وحاول مرة أخرى.',
    }),
    en: Object.freeze({
        placeholder: 'Paste the text you want to correct here...',
        correct: 'Correct', correcting: 'Correcting...',
        downloadingModel: 'Downloading AI model (one-time only, about 950 MB)...',
        result: 'Corrected text', copy: 'Copy', copied: 'Copied!',
        emptyInput: 'Paste some text before correcting.',
        notSupportedTitle: 'Your browser does not support this tool',
        notSupportedBody: 'The Grammar Checker needs a browser that supports WebGPU (such as a recent version of Chrome or Edge). Try updating your browser or using a different one.',
        correctFailed: 'Could not run the AI model on this device. It needs a browser with working WebGPU (recent Chrome or Edge on a computer) and enough memory. Try again.',
        webgpuFailed: 'Your browser does not provide a usable WebGPU graphics adapter, so the AI model cannot run here. Use a recent Chrome or Edge on a computer.',
        networkFailed: 'Could not download the model. Check your internet connection and try again.',
        quickLoading: 'Loading the quick checker (one-time, about 7.5 MB)...',
        quickNotEnglish: 'The quick check supports English only. For Arabic text, use the AI mode in a browser with WebGPU.',
        quickNone: 'The quick check found no problems in this text.',
        quickFixed: (count) => `${count} ${count === 1 ? 'fix' : 'fixes'} applied. Review them before using the text.`,
        quickFailed: 'Could not start the quick checker. Check your internet connection and try again.',
        quickNotEnglishCloud: 'The quick check supports English only. For Arabic text, choose the cloud mode, or the local AI mode in a browser with WebGPU.',
        cloudCorrecting: 'Correcting with Cloudflare Workers AI...',
        cloudConfirm: 'The cloud mode sends the text you type to Cloudflare Workers AI to be corrected, instead of correcting it in your browser. We do not store it. Continue?',
        cloudNone: 'The cloud check found no errors in this text.',
        cloudFixed: (count) => `${count} ${count === 1 ? 'correction' : 'corrections'}. Review them before using the text.`,
        cloudFellBackQuick: 'So the quick check ran in your browser instead.',
        cloudNoFallbackArabic: 'For Arabic text without the cloud mode, use the local AI mode in a browser with WebGPU.',
        cloudTooLong: 'The cloud mode accepts up to 6,000 characters at a time. Split the text and try again.',
    }),
});

function getUiLanguage() {
    return document.documentElement.dataset.language === 'en' ? 'en' : 'ar';
}

function t(key) {
    return copy[getUiLanguage()][key] ?? key;
}

const el = Object.freeze({
    unsupportedNotice: document.querySelector('#gc-unsupported'),
    workspace: document.querySelector('#gc-workspace'),
    input: document.querySelector('#gc-input'),
    correctButton: document.querySelector('#gc-correct'),
    progressWrap: document.querySelector('#gc-progress-wrap'),
    progressMessage: document.querySelector('#gc-progress-message'),
    resultWrap: document.querySelector('#gc-result-wrap'),
    resultText: document.querySelector('#gc-result-text'),
    copyButton: document.querySelector('#gc-copy'),
    statusMessage: document.querySelector('#gc-status'),
    modeInputs: document.querySelectorAll('input[name="gc-mode"]'),
    issues: document.querySelector('#gc-issues'),
});

function getSelectedMode() {
    for (const input of el.modeInputs) {
        if (input.checked) return input.value;
    }
    return 'ai';
}

function setSelectedMode(mode) {
    for (const input of el.modeInputs) {
        input.checked = input.value === mode;
    }
}

function renderIssues(issues) {
    if (!el.issues) return;
    el.issues.replaceChildren(...issues.map((issue) => {
        const item = document.createElement('li');
        const from = document.createElement('del');
        from.textContent = issue.original.trim() || '␣';
        const to = document.createElement('ins');
        to.textContent = issue.replacement || '—';
        item.append(from, ' → ', to, ` · ${issue.message}`);
        return item;
    }));
    el.issues.hidden = issues.length === 0;
}

async function handleQuickCorrect(text, prefix = '') {
    const withPrefix = (message) => (prefix ? `${prefix} ${message}` : message);
    setBusy(true);
    el.resultWrap.hidden = true;
    el.progressWrap.hidden = false;
    el.progressMessage.textContent = t('quickLoading');
    setStatus(prefix);
    try {
        const { corrected, issues, notEnglish } = await quickCorrect(text);
        if (notEnglish) {
            setStatus(withPrefix(t('quickNotEnglishCloud')));
            return;
        }
        el.resultText.textContent = corrected;
        renderIssues(issues);
        el.resultWrap.hidden = false;
        setStatus(withPrefix(issues.length ? copy[getUiLanguage()].quickFixed(issues.length) : t('quickNone')));
    } catch (error) {
        console.error('Quick grammar check failed:', error);
        setStatus(t('quickFailed'));
    } finally {
        el.progressWrap.hidden = true;
        setBusy(false);
    }
}

const ARABIC_LETTERS = /[\u0600-\u06FF]/g;

function looksArabic(text) {
    const letters = text.match(/\p{L}/gu)?.length ?? 0;
    return letters > 0 && (text.match(ARABIC_LETTERS)?.length ?? 0) / letters > 0.3;
}

// The opt-in cloud mode (Cloudflare Workers AI through /api/ai/grammar). When
// it is unavailable or today's free allowance is used up, English text falls
// back to the in-browser quick check; Arabic text gets a clear explanation.
async function handleCloudCorrect(text) {
    if (text.length > 6000) {
        setStatus(t('cloudTooLong'));
        return;
    }
    setBusy(true);
    el.resultWrap.hidden = true;
    renderIssues([]);
    el.progressWrap.hidden = false;
    el.progressMessage.textContent = t('cloudCorrecting');
    setStatus('');
    let fallbackReason = '';
    try {
        const { corrected, changes } = await callCloudAi('grammar', { text, uiLanguage: getUiLanguage() });
        el.resultText.textContent = corrected;
        renderIssues(changes.map((change) => ({ original: change.from, replacement: change.to, message: change.reason })));
        el.resultWrap.hidden = false;
        setStatus(changes.length ? copy[getUiLanguage()].cloudFixed(changes.length) : t('cloudNone'));
    } catch (error) {
        console.error('Cloud grammar check failed:', error);
        const reason = cloudAiMessage(error, getUiLanguage());
        if (error?.fallback && !looksArabic(text)) fallbackReason = `${reason} ${t('cloudFellBackQuick')}`;
        else setStatus(error?.fallback ? `${reason} ${t('cloudNoFallbackArabic')}` : reason);
    } finally {
        el.progressWrap.hidden = true;
        setBusy(false);
    }
    if (fallbackReason) await handleQuickCorrect(text, fallbackReason);
}

function setStatus(message) {
    el.statusMessage.textContent = message;
}

function setBusy(isBusy) {
    el.correctButton.disabled = isBusy;
    el.input.disabled = isBusy;
}

async function handleCorrect() {
    const text = el.input.value.trim();
    if (!text) {
        setStatus(t('emptyInput'));
        return;
    }

    if (getSelectedMode() === 'quick') {
        await handleQuickCorrect(text);
        return;
    }

    if (getSelectedMode() === 'cloud') {
        await handleCloudCorrect(text);
        return;
    }

    setBusy(true);
    el.resultWrap.hidden = true;
    renderIssues([]);
    el.progressWrap.hidden = false;
    el.progressMessage.textContent = t('correcting');
    setStatus('');

    try {
        const corrected = await correctGrammar(text, getUiLanguage(), (progressInfo) => {
            if (progressInfo?.text) {
                el.progressMessage.textContent = progressInfo.progress < 1
                    ? t('downloadingModel')
                    : t('correcting');
            }
        });
        el.resultText.textContent = corrected;
        el.resultWrap.hidden = false;
    } catch (error) {
        console.error('Grammar correction failed:', error);
        const message = String(error?.message ?? error ?? '');
        const key = /failed to fetch|networkerror|network error|load failed/i.test(message) ? 'networkFailed'
            : /webgpu|adapter|navigator\.gpu/i.test(message) ? 'webgpuFailed' : 'correctFailed';
        if (key === 'webgpuFailed') useQuickModeOnly();
        setStatus(t(key));
    } finally {
        el.progressWrap.hidden = true;
        setBusy(false);
    }
}

// Asked once per page visit, the first time the visitor picks the cloud mode.
let cloudDisclosureConfirmed = false;
let previousMode = null;

function handleModeChange(event) {
    if (event.target.value !== 'cloud') {
        previousMode = event.target.value;
        return;
    }
    if (cloudDisclosureConfirmed) return;
    // eslint-disable-next-line no-alert -- explicit consent before text leaves the browser
    if (window.confirm(t('cloudConfirm'))) cloudDisclosureConfirmed = true;
    else setSelectedMode(previousMode ?? (document.querySelector('#gc-mode-ai')?.disabled ? 'quick' : 'ai'));
}

function wireWorkspace() {
    el.correctButton.addEventListener('click', handleCorrect);
    for (const input of el.modeInputs) input.addEventListener('change', handleModeChange);
    el.copyButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(el.resultText.textContent);
            const original = el.copyButton.textContent;
            el.copyButton.textContent = t('copied');
            setTimeout(() => { el.copyButton.textContent = original; }, 1500);
        } catch {
            // Clipboard access can fail (permissions, insecure context);
            // the corrected text remains visible and manually selectable either way.
        }
    });
}

function useQuickModeOnly() {
    // Without a usable WebGPU adapter the AI model cannot run, but the quick
    // English check (no GPU needed) still works, so the page switches to it.
    el.unsupportedNotice.hidden = false;
    const aiOption = document.querySelector('#gc-mode-ai');
    if (aiOption) aiOption.disabled = true;
    setSelectedMode('quick');
}

function checkSupport() {
    el.workspace.hidden = false;
    wireWorkspace();
    if (!isWebGPUSupported()) {
        useQuickModeOnly();
        return;
    }
    el.unsupportedNotice.hidden = true;
    setSelectedMode('ai');
    hasWebGPUAdapter().then((ok) => {
        if (!ok) useQuickModeOnly();
    });
}

function applyUiLanguage(language) {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    root.dataset.language = language;
    const toggle = document.querySelector('#tool-language-toggle');
    if (toggle) toggle.textContent = language === 'ar' ? 'English' : 'العربية';
    try {
        localStorage.setItem('adawaty-language', language);
    } catch {
        // Language switching remains available without persistence.
    }
    el.input.placeholder = t('placeholder');
}

function wireLanguageToggle() {
    const toggle = document.querySelector('#tool-language-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', () => {
        applyUiLanguage(getUiLanguage() === 'ar' ? 'en' : 'ar');
    });

    let initialLanguage = navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en';
    try {
        initialLanguage = localStorage.getItem('adawaty-language') ?? initialLanguage;
    } catch {
        // Browser language remains the fallback.
    }
    applyUiLanguage(initialLanguage === 'en' ? 'en' : 'ar');
}

function init() {
    wireLanguageToggle();

    const currentYear = document.querySelector('#current-year');
    if (currentYear) currentYear.textContent = String(new Date().getFullYear());

    checkSupport();
}

init();

// END OF FILE
