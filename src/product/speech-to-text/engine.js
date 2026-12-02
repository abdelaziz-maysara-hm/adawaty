// Speech to text. Two engines:
//  - 'browser' (default): Whisper base (onnx-community/whisper-base, 8-bit, about
//    77 MB downloaded once from Hugging Face) run by Transformers.js on the CPU.
//    The audio never leaves the device.
//  - 'cloud' (opt-in): Whisper large-v3-turbo on Cloudflare Workers AI through
//    /api/ai/transcribe, sent in 30-second 16 kHz WAV chunks. When the cloud is
//    unavailable or the day's free allowance runs out, the browser engine
//    transcribes the rest of the audio.
import { audioToWavBytes, bytesToBase64, pickCut, toSrt } from './audio-utils.js';

const TRANSFORMERS_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';
export const BROWSER_MODEL = 'onnx-community/whisper-base';
export const SAMPLE_RATE = 16000;
export const MAX_BROWSER_SECONDS = 60 * 60;
export const MAX_CLOUD_SECONDS = 15 * 60;
const CLOUD_CHUNK_SECONDS = 30;

let transformersPromise;
let transcriberPromise;

function loadTranscriber(onStatus) {
    transformersPromise ??= import(TRANSFORMERS_URL).catch((error) => {
        transformersPromise = undefined;
        throw new Error(`Unable to load the speech engine: ${error.message}`);
    });
    transcriberPromise ??= transformersPromise.then(({ pipeline, env }) => {
        env.allowLocalModels = false;
        const files = new Map();
        return pipeline('automatic-speech-recognition', BROWSER_MODEL, {
            dtype: 'q8',
            device: 'wasm',
            progress_callback: (event) => {
                if (event.status === 'progress' && event.total) {
                    files.set(event.file, { loaded: event.loaded, total: event.total });
                    const loaded = [...files.values()].reduce((sum, f) => sum + f.loaded, 0);
                    const total = [...files.values()].reduce((sum, f) => sum + f.total, 0);
                    onStatus?.({ stage: 'download', loaded, total });
                }
            },
        });
    }).catch((error) => {
        transcriberPromise = undefined;
        throw error;
    });
    return transcriberPromise;
}

/** Decode any audio or video file the browser can play into 16 kHz mono samples. */
export async function decodeAudio(file) {
    const buffer = await file.arrayBuffer();
    const Context = globalThis.AudioContext ?? globalThis.webkitAudioContext;
    const context = new Context({ sampleRate: SAMPLE_RATE });
    try {
        const audio = await context.decodeAudioData(buffer);
        if (audio.numberOfChannels === 1) return audio.getChannelData(0).slice();
        const mono = new Float32Array(audio.length);
        for (let channel = 0; channel < audio.numberOfChannels; channel += 1) {
            const data = audio.getChannelData(channel);
            for (let i = 0; i < data.length; i += 1) mono[i] += data[i] / audio.numberOfChannels;
        }
        return mono;
    } finally {
        await context.close?.();
    }
}

async function transcribeInBrowser(samples, offsetSeconds, language, onStatus) {
    const transcriber = await loadTranscriber(onStatus);
    onStatus?.({ stage: 'transcribe', engine: 'browser' });
    const options = { chunk_length_s: 30, stride_length_s: 5, return_timestamps: true, task: 'transcribe' };
    if (language === 'ar') options.language = 'arabic';
    if (language === 'en') options.language = 'english';
    const output = await transcriber(samples, options);
    const segments = (output.chunks ?? []).map((chunk) => ({
        start: offsetSeconds + (chunk.timestamp?.[0] ?? 0),
        end: offsetSeconds + (chunk.timestamp?.[1] ?? chunk.timestamp?.[0] ?? 0),
        text: String(chunk.text ?? '').trim(),
    })).filter((segment) => segment.text);
    return { text: String(output.text ?? '').trim(), segments };
}

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

async function transcribeInCloud(samples, language, onStatus) {
    const { callCloudAi } = await import('../cloud-ai.js?v=ai1');
    const total = samples.length / SAMPLE_RATE;
    const segments = [];
    const texts = [];
    let start = 0;
    while (start < samples.length) {
        const end = pickCut(samples, start, CLOUD_CHUNK_SECONDS * SAMPLE_RATE, SAMPLE_RATE);
        const audio = bytesToBase64(audioToWavBytes(samples.subarray(start, end), SAMPLE_RATE));
        let result = null;
        for (let attempt = 0; ; attempt += 1) {
            try {
                // eslint-disable-next-line no-await-in-loop -- chunks go one at a time, in order
                result = await callCloudAi('transcribe', { audio, language: language === 'auto' ? undefined : language });
                break;
            } catch (error) {
                if (error?.code === 'rate_limited' && attempt < 3) {
                    onStatus?.({ stage: 'wait', engine: 'cloud' });
                    // eslint-disable-next-line no-await-in-loop
                    await sleep(15000);
                    continue;
                }
                if (error?.fallback) return { text: texts.join(' ').trim(), segments, stoppedAt: start, fallback: error };
                throw error;
            }
        }
        const offset = start / SAMPLE_RATE;
        for (const segment of result.segments ?? []) {
            if (segment.text) segments.push({ start: offset + segment.start, end: offset + segment.end, text: segment.text });
        }
        if (result.text) texts.push(result.text);
        start = end;
        onStatus?.({ stage: 'transcribe', engine: 'cloud', done: Math.min(total, start / SAMPLE_RATE), total });
    }
    return { text: texts.join(' ').trim(), segments, stoppedAt: null, fallback: null };
}

/**
 * @param {File} file
 * @param {{ language?: 'auto'|'ar'|'en', engine?: 'browser'|'cloud', onStatus?: Function }} options
 */
export async function transcribe(file, { language = 'auto', engine = 'browser', onStatus } = {}) {
    onStatus?.({ stage: 'decode' });
    const samples = await decodeAudio(file);
    const seconds = samples.length / SAMPLE_RATE;
    if (seconds < 0.3) return { error: 'empty' };
    if (seconds > MAX_BROWSER_SECONDS) return { error: 'too-long', seconds };

    let cloud = null;
    if (engine === 'cloud' && seconds <= MAX_CLOUD_SECONDS) {
        cloud = await transcribeInCloud(samples, language, onStatus);
        if (!cloud.fallback) return { ...cloud, seconds, engine: 'cloud', cloudSeconds: seconds };
    }
    const from = cloud?.stoppedAt ?? 0;
    const rest = await transcribeInBrowser(samples.subarray(from), from / SAMPLE_RATE, language, onStatus);
    return {
        text: [cloud?.text, rest.text].filter(Boolean).join(' ').trim(),
        segments: [...(cloud?.segments ?? []), ...rest.segments],
        seconds,
        engine: cloud ? 'mixed' : 'browser',
        cloudSeconds: from / SAMPLE_RATE,
        fallback: cloud?.fallback ?? null,
        cloudSkipped: engine === 'cloud' && !cloud,
    };
}

export { toSrt };
