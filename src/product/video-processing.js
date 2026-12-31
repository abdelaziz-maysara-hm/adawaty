import { canvasToBlob } from './image-processing.js';
import { inspectVideoFile } from './ffmpeg-processing.js';

async function loadVideo(file) {
    await inspectVideoFile(file);
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const video = document.createElement('video');
        video.preload = 'auto';
        video.muted = true;
        video.playsInline = true;
        video.onloadedmetadata = () => {
            if (!video.videoWidth || !video.videoHeight || !Number.isFinite(video.duration)) {
                URL.revokeObjectURL(url);
                reject(new Error('This video has invalid dimensions or duration.'));
                return;
            }
            resolve({ video, url });
        };
        video.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error('This browser cannot decode the selected video.'));
        };
        video.src = url;
    });
}

// Metadata can arrive before the decoder has a drawable frame. Starting a
// seek during that window can yield a blank canvas even after 'seeked'.
function waitForVideoData(video, target) {
    return new Promise((resolve, reject) => {
        const cleanup = () => {
            clearTimeout(timer);
            video.removeEventListener('loadeddata', ready);
            video.removeEventListener('seeked', ready);
            video.removeEventListener('error', failed);
        };
        const ready = () => {
            if (video.readyState < 2 || video.seeking) return;
            cleanup();
            resolve();
        };
        const failed = () => {
            cleanup();
            reject(new Error('Unable to decode the selected video frame.'));
        };
        const timer = setTimeout(failed, 20000);
        video.addEventListener('error', failed, { once: true });
        if (target === undefined) {
            video.addEventListener('loadeddata', ready);
            video.addEventListener('seeked', ready);
            ready();
        } else {
            video.addEventListener('seeked', ready);
            video.currentTime = target;
        }
    });
}

async function seekVideo(video, time) {
    const target = Math.max(0, Math.min(Number(time) || 0, video.duration));
    if (video.readyState < 2 || video.seeking) await waitForVideoData(video);
    if (Math.abs(video.currentTime - target) < 0.001) return;

    // Register before moving the playhead. Paused videos may only submit
    // one frame, and background tabs can suspend presentation callbacks.
    let onFrame;
    const presented = new Promise(resolve => { onFrame = resolve; });
    const callback = video.requestVideoFrameCallback?.(onFrame);
    let timer;
    try {
        await waitForVideoData(video, target);
        if (callback !== undefined) {
            await Promise.race([presented, new Promise(resolve => { timer = setTimeout(resolve, 350); })]);
        } else {
            await new Promise(resolve => setTimeout(resolve, 35));
        }
    } finally {
        clearTimeout(timer);
        if (callback !== undefined) video.cancelVideoFrameCallback?.(callback);
    }
}

function drawVideoFrame(video, canvas, destination) {
    const context = canvas.getContext('2d');
    if (!context) {
        throw new Error('Video frame processing is unavailable.');
    }
    context.drawImage(
        video,
        destination.x,
        destination.y,
        destination.width,
        destination.height,
    );
}

async function captureVideoFrame(video, {
    width = video.videoWidth,
    type = 'image/jpeg',
    quality = 0.92,
} = {}) {
    if (!video.videoWidth || !video.videoHeight) throw new Error('Video metadata is not ready yet.');
    const targetWidth = Math.max(1, Math.round(width));
    const targetHeight = Math.max(
        1,
        Math.round(targetWidth * video.videoHeight / video.videoWidth),
    );
    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    drawVideoFrame(video, canvas, {
        x: 0,
        y: 0,
        width: targetWidth,
        height: targetHeight,
    });
    return {
        blob: await canvasToBlob(canvas, type, quality),
        width: targetWidth,
        height: targetHeight,
    };
}

export {
    captureVideoFrame,
    drawVideoFrame,
    loadVideo,
    seekVideo,
};

// END OF FILE
