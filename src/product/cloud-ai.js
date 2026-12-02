/**
 * Client for the site's optional cloud AI routes (/api/ai/*, Cloudflare Workers AI).
 *
 * Tools only call this after the visitor picks a cloud option. Every error has a
 * `code`; errors with `fallback === true` mean the tool should carry on with its
 * in-browser mode (for example when the day's free allowance is used up).
 */

export class CloudAiError extends Error {
    constructor(code, info = {}) {
        super(code);
        this.name = 'CloudAiError';
        this.code = code;
        this.info = info;
        this.fallback = info.fallback === true || ['network', 'rate_limited', 'daily_limit_reached', 'quota_exhausted', 'ai_unavailable', 'ai_busy', 'ai_failed', 'ai_bad_output', 'internal_error'].includes(code);
    }
}

export async function callCloudAi(task, payload, { signal } = {}) {
    let response;
    try {
        response = await fetch(`/api/ai/${task}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal,
        });
    } catch (error) {
        if (error?.name === 'AbortError') throw error;
        throw new CloudAiError('network');
    }
    let body = {};
    try {
        body = await response.json();
    } catch {
        body = {};
    }
    if (!response.ok) throw new CloudAiError(body.error ?? `http_${response.status}`, body);
    return body;
}

const CONSENT_KEY = 'adawaty-cloud-ai-consent';

/**
 * Asks once per visit (tab session) before a tool first sends content to the
 * cloud, like the summarizer and grammar checker do. Returns false if declined.
 */
export function confirmCloudUse(language) {
    try {
        if (sessionStorage.getItem(CONSENT_KEY) === 'yes') return true;
    } catch { /* storage blocked: ask every time */ }
    // eslint-disable-next-line no-alert -- explicit consent before content leaves the device
    const ok = window.confirm(language === 'ar'
        ? 'سيُرسل المحتوى إلى Cloudflare Workers AI عبر خادم الموقع لمعالجته، ولا نخزّنه. هل تريد المتابعة؟ (اختر «إلغاء» لتشغيل الأداة على جهازك.)'
        : 'The content will be sent through the site\'s server to Cloudflare Workers AI to be processed; we don\'t store it. Continue? (Choose Cancel to run the tool on your device.)');
    if (ok) {
        try { sessionStorage.setItem(CONSENT_KEY, 'yes'); } catch { /* ignore */ }
    }
    return ok;
}

/** The engine a tool should use: 'cloud' only when picked and confirmed. */
export function pickEngine(engine, language) {
    if (engine !== 'cloud') return { engine: 'browser', declined: false };
    return confirmCloudUse(language) ? { engine: 'cloud', declined: false } : { engine: 'browser', declined: true };
}

/** The note shown when a visitor declined the cloud prompt. */
export function cloudDeclinedNote(language) {
    return language === 'ar' ? 'لم تختر الإرسال إلى السحابة، لذلك عملت الأداة على جهازك.' : 'You chose not to send it to the cloud, so the tool ran on your device.';
}

function resetTime(resetsAt, language) {
    const date = resetsAt ? new Date(resetsAt) : null;
    if (!date || Number.isNaN(date.getTime())) return '';
    return date.toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
}

/** A short, plain explanation of a cloud AI error for the page. */
export function cloudAiMessage(error, language) {
    const ar = language === 'ar';
    const code = error?.code ?? 'network';
    const time = resetTime(error?.info?.resetsAt, language);
    switch (code) {
        case 'quota_exhausted':
            return ar
                ? `انتهت الحصة المجانية اليومية للذكاء الاصطناعي السحابي على الموقع${time ? `، وتتجدد الساعة ${time} بتوقيت جهازك` : ''}.`
                : `The site's free cloud AI allowance for today is used up${time ? `; it renews at ${time} your time` : ''}.`;
        case 'daily_limit_reached':
            return ar
                ? `وصلت إلى الحد اليومي للاستخدام السحابي من اتصالك${time ? `، ويتجدد الساعة ${time} بتوقيت جهازك` : ''}.`
                : `You've reached today's cloud AI limit for your connection${time ? `; it renews at ${time} your time` : ''}.`;
        case 'rate_limited':
            return ar ? 'طلبات سحابية كثيرة في وقت قصير. انتظر دقيقة ثم حاول مرة أخرى.' : 'Too many cloud requests in a short time. Wait a minute and try again.';
        case 'too_large':
        case 'text_too_long':
        case 'audio_too_long':
        case 'too_many_segments':
            return ar ? 'المحتوى أكبر من الحد المسموح به في الوضع السحابي.' : 'The content is larger than the cloud mode allows.';
        case 'network':
            return ar ? 'تعذّر الوصول إلى الخدمة السحابية. تأكد من اتصالك بالإنترنت.' : 'Could not reach the cloud service. Check your internet connection.';
        default:
            return ar ? 'الخدمة السحابية غير متاحة الآن.' : 'The cloud service is not available right now.';
    }
}

/** Downscale an image (File/Blob/canvas source) to a JPEG data URL for the OCR route. */
export async function imageToDataUrl(source, { maxSide = 1600, quality = 0.85 } = {}) {
    const bitmap = source instanceof HTMLCanvasElement ? source : await createImageBitmap(source);
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    return canvas.toDataURL('image/jpeg', quality);
}
