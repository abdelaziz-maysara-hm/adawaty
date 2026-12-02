import './site-navigation.js?v=ts2';
import { summarizeText, isWebGPUSupported } from './text-summarizer/engine.js?v=ts2';
import { summarizeViaCloud } from './text-summarizer/cloud-engine.js?v=ts3';
import { cloudAiMessage } from './cloud-ai.js?v=ai1';
import { summarizeExtractive } from './text-summarizer/extractive-engine.js?v=ts3';
import { hasWebGPUAdapter } from './webgpu-check.js?v=ts4';

const copy = Object.freeze({
    ar: Object.freeze({
        placeholder: 'الصق النص اللي عايز تلخّصه هنا...',
        summarize: 'لخّص', summarizing: 'جارٍ التلخيص...',
        downloadingModel: 'جارٍ تحميل نموذج الذكاء الاصطناعي (مرة واحدة فقط، حوالي 950 ميجابايت)...',
        cloudSummarizing: 'جارٍ التلخيص عبر الخدمة السحابية...',
        result: 'الملخص', copy: 'نسخ', copied: 'تم النسخ!',
        emptyInput: 'الصق نصًا أولًا قبل التلخيص.',
        summarizeFailed: 'تعذّر تشغيل نموذج الذكاء الاصطناعي على هذا الجهاز. الوضع المحلي يحتاج متصفحًا يدعم WebGPU فعليًا (Chrome أو Edge حديث على الكمبيوتر) وذاكرة كافية لنموذج حجمه حوالي 950 ميجابايت. جرّب مرة أخرى أو استخدم الوضع السحابي.',
        webgpuFailed: 'متصفحك لا يوفّر معالج رسوميات WebGPU صالحًا، لذلك لا يمكن تشغيل النموذج المحلي هنا. استخدم الوضع السحابي، أو Chrome/Edge حديثًا على الكمبيوتر.',
        networkFailed: 'تعذّر تحميل النموذج أو الوصول للخدمة. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.',
        cloudSummarizeFailed: 'خدمة التلخيص السحابية غير متاحة مؤقتًا. حاول مرة أخرى بعد قليل.',
        quickNote: (picked, total) => `ملخص سريع: ${picked} من ${total} جمل منقولة كما هي من نصك.`,
        quickTooShort: 'النص قصير جدًا للتلخيص. الصق فقرة أطول (ثلاث جمل على الأقل).',
        cloudFellBack: 'لذلك أُنشئ ملخص سريع داخل متصفحك بدلًا من الوضع السحابي.',
        cloudConfirm: 'النسخة السحابية هتبعت النص اللي كتبته لخدمة ذكاء اصطناعي سحابية (Cloudflare Workers AI) عشان تتلخّص، بدل ما تتلخّص جوّه متصفحك. متابعة؟',
    }),
    en: Object.freeze({
        placeholder: 'Paste the text you want to summarize here...',
        summarize: 'Summarize', summarizing: 'Summarizing...',
        downloadingModel: 'Downloading AI model (one-time only, about 950 MB)...',
        cloudSummarizing: 'Summarizing via the cloud service...',
        result: 'Summary', copy: 'Copy', copied: 'Copied!',
        emptyInput: 'Paste some text before summarizing.',
        summarizeFailed: 'Could not run the AI model on this device. Local mode needs a browser with working WebGPU (recent Chrome or Edge on a computer) and enough memory for a ~950 MB model. Try again, or switch to the cloud mode.',
        webgpuFailed: 'Your browser does not provide a usable WebGPU graphics adapter, so the local AI model cannot run here. Switch to the cloud mode, or use a recent Chrome/Edge on a computer.',
        networkFailed: 'Could not download the model or reach the service. Check your internet connection and try again.',
        cloudSummarizeFailed: 'The cloud summarizer is temporarily unavailable. Please try again in a few minutes.',
        quickNote: (picked, total) => `Quick summary: ${picked} of ${total} sentences, copied as-is from your text.`,
        quickTooShort: 'The text is too short to summarize. Paste a longer passage (at least three sentences).',
        cloudFellBack: 'So a quick summary was made in your browser instead.',
        cloudConfirm: 'The cloud version sends the text you typed to a cloud AI service (Cloudflare Workers AI) to be summarized, instead of summarizing it inside your browser. Continue?',
    }),
});

function getUiLanguage() {
    return document.documentElement.dataset.language === 'en' ? 'en' : 'ar';
}

function t(key) {
    return copy[getUiLanguage()][key] ?? key;
}

const el = Object.freeze({
    unsupportedNotice: document.querySelector('#ts-unsupported'),
    useCloudFallbackButton: document.querySelector('#ts-use-cloud-fallback'),
    workspace: document.querySelector('#ts-workspace'),
    modeInputs: document.querySelectorAll('input[name="ts-mode"]'),
    input: document.querySelector('#ts-input'),
    summarizeButton: document.querySelector('#ts-summarize'),
    progressWrap: document.querySelector('#ts-progress-wrap'),
    progressMessage: document.querySelector('#ts-progress-message'),
    resultWrap: document.querySelector('#ts-result-wrap'),
    resultText: document.querySelector('#ts-result-text'),
    copyButton: document.querySelector('#ts-copy'),
    statusMessage: document.querySelector('#ts-status'),
});

// Tracks whether the visitor has already confirmed the cloud-mode
// disclosure once in this page visit, so they aren't re-prompted for
// every single summarization -- the confirmation happens once when
// they first switch to cloud mode, not once per use.
let cloudDisclosureConfirmed = false;

function setStatus(message) {
    el.statusMessage.textContent = message;
}

function setBusy(isBusy) {
    el.summarizeButton.disabled = isBusy;
    el.input.disabled = isBusy;
}

function getSelectedMode() {
    for (const input of el.modeInputs) {
        if (input.checked) return input.value;
    }
    return 'local';
}

function setSelectedMode(mode) {
    for (const input of el.modeInputs) {
        input.checked = input.value === mode;
    }
}

// Pick an honest error message: only blame the network for real network errors,
// and say so plainly when WebGPU (not the internet) is what is missing.
function failureMessageKey(error, fallbackKey) {
    const message = String(error?.message ?? error ?? '');
    if (/failed to fetch|networkerror|network error|load failed/i.test(message)) return 'networkFailed';
    if (fallbackKey !== 'cloudSummarizeFailed' && /webgpu|gpu adapter|adapter|requestAdapter|navigator\.gpu/i.test(message)) return 'webgpuFailed';
    return fallbackKey;
}

async function handleSummarize() {
    const text = el.input.value.trim();
    if (!text) {
        setStatus(t('emptyInput'));
        return;
    }

    const mode = getSelectedMode();

    if (mode === 'extractive') {
        runExtractive(text);
        return;
    }

    setBusy(true);
    el.resultWrap.hidden = true;
    el.progressWrap.hidden = false;
    el.progressMessage.textContent = mode === 'cloud' ? t('cloudSummarizing') : t('summarizing');
    setStatus('');

    try {
        const summary = mode === 'cloud'
            ? await summarizeViaCloud(text, getUiLanguage())
            : await summarizeText(text, getUiLanguage(), (progressInfo) => {
                if (progressInfo?.text) {
                    el.progressMessage.textContent = progressInfo.progress < 1
                        ? t('downloadingModel')
                        : t('summarizing');
                }
            });
        el.resultText.textContent = summary;
        el.resultWrap.hidden = false;
    } catch (error) {
        console.error('Summarization failed:', error);
        if (mode === 'cloud' && error?.name === 'CloudAiError') {
            // The cloud allowance is used up or the service is busy: never a dead end,
            // the quick in-browser summary runs instead and the page says why.
            const reason = cloudAiMessage(error, getUiLanguage());
            if (error.fallback && runExtractive(text, `${reason} ${t('cloudFellBack')}`)) return;
            setStatus(reason);
            return;
        }
        const key = failureMessageKey(error, mode === 'cloud' ? 'cloudSummarizeFailed' : 'summarizeFailed');
        if (key === 'webgpuFailed') disableLocalMode();
        setStatus(t(key));
    } finally {
        el.progressWrap.hidden = true;
        setBusy(false);
    }
}

// The quick summary: no model and no network, runs instantly on any device.
function runExtractive(text, prefix = '') {
    const quick = summarizeExtractive(text);
    if (quick.total < 3) {
        el.resultWrap.hidden = true;
        setStatus(prefix ? `${prefix} ${t('quickTooShort')}` : t('quickTooShort'));
        return false;
    }
    el.resultText.textContent = quick.summary;
    el.resultWrap.hidden = false;
    const note = copy[getUiLanguage()].quickNote(quick.picked, quick.total);
    setStatus(prefix ? `${prefix} ${note}` : note);
    return true;
}

function handleModeChange(event) {
    if (event.target.value !== 'cloud' || cloudDisclosureConfirmed) return;

    // eslint-disable-next-line no-alert -- a deliberate, explicit
    // consent prompt for the one action on this site that sends user
    // text to a server; not a generic dialog to avoid.
    const confirmed = window.confirm(t('cloudConfirm'));
    if (confirmed) {
        cloudDisclosureConfirmed = true;
    } else {
        setSelectedMode('local');
    }
}

function wireWorkspace() {
    el.summarizeButton.addEventListener('click', handleSummarize);
    for (const input of el.modeInputs) {
        input.addEventListener('change', handleModeChange);
    }
    el.copyButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(el.resultText.textContent);
            const original = el.copyButton.textContent;
            el.copyButton.textContent = t('copied');
            setTimeout(() => { el.copyButton.textContent = original; }, 1500);
        } catch {
            // Clipboard access can fail (permissions, insecure context);
            // the summary text remains visible and manually selectable either way.
        }
    });
}

function showWorkspace(initialMode) {
    el.workspace.hidden = false;
    el.unsupportedNotice.hidden = true;
    setSelectedMode(initialMode);
    if (initialMode === 'cloud') cloudDisclosureConfirmed = true; // already disclosed via the fallback button's own copy
    wireWorkspace();
}

function disableLocalMode() {
    // No usable WebGPU adapter: the local AI model cannot run here. The quick
    // (no-model) summary is selected instead; cloud stays an explicit choice.
    const localOption = document.querySelector('#ts-mode-local');
    if (localOption) localOption.disabled = true;
    if (getSelectedMode() === 'local') setSelectedMode('extractive');
}

function checkSupport() {
    if (isWebGPUSupported()) {
        showWorkspace('local');
        hasWebGPUAdapter().then((ok) => {
            if (!ok) disableLocalMode();
        });
    } else {
        // Without WebGPU the quick (no-model) summary still works right away,
        // so the workspace opens in that mode; the local AI option is disabled.
        // The notice stays visible and its button still offers the cloud version.
        // Unlike the old behavior (a dead end for the ~15-18% of
        // visitors without WebGPU), the cloud version remains a real,
        // explicitly-chosen fallback -- the unsupported notice's own
        // button leads here, its copy already disclosing that this
        // sends text to a cloud service.
        el.workspace.hidden = false;
        el.unsupportedNotice.hidden = false;
        const localOption = document.querySelector('#ts-mode-local');
        if (localOption) localOption.disabled = true;
        setSelectedMode('extractive');
        wireWorkspace();
        el.useCloudFallbackButton.addEventListener('click', () => {
            setSelectedMode('cloud');
            cloudDisclosureConfirmed = true; // already disclosed via the fallback button's own copy
        });
    }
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
