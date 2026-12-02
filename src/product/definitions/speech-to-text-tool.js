import { cloudAiMessage, cloudDeclinedNote, pickEngine } from '../cloud-ai.js?v=ai1';

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

function setProgressLabel(text) {
    const label = document.querySelector('#tool-progress-label');
    if (label) label.textContent = text;
}

function clock(seconds) {
    const total = Math.round(seconds);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

const MAX_FILE_BYTES = 200 * 1024 * 1024;

const speechToText = Object.freeze({
    id: 'speech-to-text',
    category: 'audio',
    icon: '🎙→Aa',
    action: Object.freeze({ ar: 'حوّل الكلام إلى نص', en: 'Transcribe' }),
    title: Object.freeze({ ar: 'تحويل الصوت إلى نص (عربي وإنجليزي)', en: 'Speech to Text (Arabic & English)' }),
    description: Object.freeze({
        ar: 'حوّل تسجيلًا صوتيًا أو مقطع فيديو إلى نص مكتوب أو ملف ترجمة SRT بنموذج Whisper، على جهازك أو بوضع سحابي مجاني اختياري.',
        en: 'Turn an audio recording or a video clip into written text or an SRT subtitle file with Whisper, on your device or with an optional free cloud mode.',
    }),
    note: Object.freeze({
        ar: 'الوضع الافتراضي يعمل على جهازك بنموذج Whisper base؛ في أول استخدام يُنزَّل النموذج مرة واحدة (نحو 77 ميجابايت) ويستغرق التحويل وقتًا قريبًا من طول التسجيل أو أطول، والملف لا يُرفع. الوضع السحابي اختياري: يرسل الصوت على مقاطع مدة كل منها 30 ثانية إلى نموذج Whisper large-v3-turbo على Cloudflare Workers AI دون أن نخزّنه، وهو أدق وأسرع، ويقبل حتى 15 دقيقة، وله حد مجاني يومي؛ عند الوصول إليه يكمل النموذج المحلي ما تبقى. النص آلي، فراجعه قبل الاعتماد عليه.',
        en: 'The default mode runs on your device with the Whisper base model; the first time, the model is downloaded once (about 77 MB), transcription takes about as long as the recording or longer, and the file is not uploaded. The cloud mode is optional: it sends the audio in 30-second pieces to Whisper large-v3-turbo on Cloudflare Workers AI without us storing it. It is more accurate and faster, takes up to 15 minutes, and has a free daily limit; when that is reached, the on-device model transcribes the rest. The text is machine-made, so review it before relying on it.',
    }),
    inputs: Object.freeze([
        Object.freeze({
            id: 'audio',
            type: 'file',
            accept: 'audio/*,video/mp4,video/webm,.mp3,.wav,.ogg,.m4a,.aac,.flac,.opus,.webm,.mp4',
            label: Object.freeze({ ar: 'اختر ملفًا صوتيًا أو فيديو', en: 'Choose an audio or video file' }),
            unit: Object.freeze({ ar: '', en: '' }),
        }),
        Object.freeze({
            id: 'language',
            type: 'select',
            label: Object.freeze({ ar: 'لغة الكلام', en: 'Spoken language' }),
            unit: Object.freeze({ ar: '', en: '' }),
            options: Object.freeze([
                Object.freeze({ value: 'auto', label: Object.freeze({ ar: 'تلقائي', en: 'Automatic' }) }),
                Object.freeze({ value: 'ar', label: Object.freeze({ ar: 'العربية', en: 'Arabic' }) }),
                Object.freeze({ value: 'en', label: Object.freeze({ ar: 'الإنجليزية', en: 'English' }) }),
            ]),
        }),
        Object.freeze({
            id: 'output',
            type: 'select',
            label: Object.freeze({ ar: 'الناتج', en: 'Output' }),
            unit: Object.freeze({ ar: '', en: '' }),
            options: Object.freeze([
                Object.freeze({ value: 'txt', label: Object.freeze({ ar: 'ملف نصي (TXT)', en: 'Text file (TXT)' }) }),
                Object.freeze({ value: 'srt', label: Object.freeze({ ar: 'ملف ترجمة بتوقيت (SRT)', en: 'Timed subtitles (SRT)' }) }),
            ]),
        }),
        Object.freeze({
            id: 'engine',
            type: 'select',
            label: Object.freeze({ ar: 'المحرك', en: 'Engine' }),
            unit: Object.freeze({ ar: '', en: '' }),
            value: 'browser',
            options: Object.freeze([
                Object.freeze({ value: 'browser', label: Object.freeze({ ar: 'على جهازك (Whisper base، لا يُرفع شيء)', en: 'On your device (Whisper base, nothing uploaded)' }) }),
                Object.freeze({ value: 'cloud', label: Object.freeze({ ar: 'ذكاء اصطناعي سحابي (أدق، يُرسل الصوت إلى Cloudflare)', en: 'Cloud AI (more accurate, audio sent to Cloudflare)' }) }),
            ]),
        }),
    ]),
    async process(values, language) {
        const file = values.audio;
        if (!file) throw new Error(localized(language, 'اختر ملفًا صوتيًا أولًا.', 'Choose an audio file first.'));
        if (file.size > MAX_FILE_BYTES) throw new Error(localized(language, 'الملف أكبر من 200 ميجابايت.', 'The file is larger than 200 MB.'));
        const { transcribe, toSrt, MAX_BROWSER_SECONDS, MAX_CLOUD_SECONDS } = await import('../speech-to-text/engine.js');
        const choice = pickEngine(values.engine, language);
        let result;
        try {
            result = await transcribe(file, {
                language: values.language,
                engine: choice.engine,
                onStatus: (status) => {
                    if (status.stage === 'decode') {
                        setProgressLabel(localized(language, 'جارٍ قراءة الصوت…', 'Reading the audio…'));
                    } else if (status.stage === 'download') {
                        const percent = Math.round((status.loaded / status.total) * 100);
                        setProgressLabel(localized(language, `جارٍ تنزيل نموذج الكلام (مرة واحدة)… ${percent}%`, `Downloading the speech model (one time)… ${percent}%`));
                    } else if (status.stage === 'wait') {
                        setProgressLabel(localized(language, 'طلبات كثيرة خلال دقيقة؛ ننتظر قليلًا ثم نكمل…', 'Too many requests in a minute; waiting a moment before continuing…'));
                    } else if (status.stage === 'transcribe' && status.engine === 'cloud') {
                        setProgressLabel(localized(language, `جارٍ التحويل السحابي… ${clock(status.done)} من ${clock(status.total)}`, `Transcribing in the cloud… ${clock(status.done)} of ${clock(status.total)}`));
                    } else if (status.stage === 'transcribe') {
                        setProgressLabel(localized(language, 'جارٍ التحويل على جهازك… قد يستغرق ذلك مدة التسجيل أو أكثر.', 'Transcribing on your device… this can take as long as the recording or longer.'));
                    }
                },
            });
        } catch (error) {
            if (error?.name === 'EncodingError' || /decode/i.test(error?.message ?? '')) {
                throw new Error(localized(language, 'تعذّرت قراءة الصوت من هذا الملف. جرّب ملف MP3 أو WAV أو M4A.', 'The audio in this file could not be read. Try an MP3, WAV or M4A file.'));
            }
            if (/speech engine|fetch|network|huggingface/i.test(error?.message ?? '')) {
                throw new Error(localized(language, 'تعذّر تنزيل نموذج الكلام. تحقق من الاتصال بالإنترنت ثم أعد المحاولة.', 'The speech model could not be downloaded. Check your internet connection and try again.'));
            }
            throw new Error(localized(language, 'تعذّر تحويل هذا الملف إلى نص.', 'This file could not be transcribed.'));
        }
        if (result.error === 'empty') throw new Error(localized(language, 'الملف لا يحتوي على صوت كافٍ.', 'The file has too little audio.'));
        if (result.error === 'too-long') {
            throw new Error(localized(language, `التسجيل أطول من ${MAX_BROWSER_SECONDS / 60} دقيقة.`, `The recording is longer than ${MAX_BROWSER_SECONDS / 60} minutes.`));
        }
        if (!result.text) throw new Error(localized(language, 'لم يُتعرّف على كلام في هذا الملف.', 'No speech was recognised in this file.'));

        const notes = choice.declined ? [cloudDeclinedNote(language)] : [];
        if (result.engine === 'cloud') notes.push(localized(language, 'حُوِّل بالذكاء الاصطناعي السحابي.', 'Transcribed with cloud AI.'));
        if (result.engine === 'mixed' && result.cloudSeconds > 0) {
            notes.push(localized(language, `أول ${clock(result.cloudSeconds)} بالسحابة، والباقي على جهازك.`, `The first ${clock(result.cloudSeconds)} in the cloud, the rest on your device.`));
        }
        if (result.fallback) {
            notes.push(`${cloudAiMessage(result.fallback, language)} ${localized(language, 'لذلك أكمل النموذج المحلي التحويل.', 'So the on-device model finished the transcription.')}`);
        }
        if (result.cloudSkipped) {
            notes.push(localized(language, `الوضع السحابي يقبل حتى ${MAX_CLOUD_SECONDS / 60} دقيقة، لذلك حُوِّل التسجيل على جهازك.`, `Cloud mode takes up to ${MAX_CLOUD_SECONDS / 60} minutes, so the recording was transcribed on your device.`));
        }
        const excerpt = result.text.length > 280 ? `${result.text.slice(0, 280)}…` : result.text;
        const base = file.name.replace(/\.[^.]+$/, '') || 'transcript';
        const srt = values.output === 'srt' && result.segments.length;
        const blob = srt
            ? new Blob([toSrt(result.segments)], { type: 'application/x-subrip;charset=utf-8' })
            : new Blob([result.text], { type: 'text/plain;charset=utf-8' });
        return {
            value: localized(language, `${result.text.split(/\s+/).filter(Boolean).length} كلمة`, `${result.text.split(/\s+/).filter(Boolean).length} words`),
            label: localized(language, `النص جاهز (${clock(result.seconds)} من الصوت)`, `The transcript is ready (${clock(result.seconds)} of audio)`),
            details: [`«${excerpt}»`, ...notes].join(' '),
            download: { blob, filename: `${base}.${srt ? 'srt' : 'txt'}` },
        };
    },
});

const speechToTextToolDefinitions = Object.freeze({
    [speechToText.id]: speechToText,
});

export { speechToTextToolDefinitions };

// END OF FILE
