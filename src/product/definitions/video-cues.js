export function cueParts(seconds) {
    const tenths = Math.floor((seconds + 1e-7) * 10);
    return [Math.floor(tenths / 600), tenths % 600 / 10];
}

export function videoCues(mode) {
    return ({ form, language }) => {
        const ar = language === 'ar';
        const field = name => form.elements.namedItem(name);
        const input = field('video');
        const box = document.createElement('div');
        box.className = 'video-cues';
        box.hidden = true;
        input.closest('label').after(box);
        let url;
        function setTime(prefix, seconds) {
            const [minutes, rest] = cueParts(seconds);
            if (prefix === 'timestamp') {
                field(prefix).value = (minutes * 60 + rest).toFixed(1);
            } else {
                field(prefix + 'Minutes').value = minutes;
                field(prefix + 'Seconds').value = rest;
            }
        }
        input.addEventListener('change', () => {
            box.querySelector('video')?.pause();
            if (url) URL.revokeObjectURL(url);
            box.replaceChildren();
            box.hidden = true;
            const file = input.files[0];
            if (!file) return;
            const video = document.createElement('video');
            url = URL.createObjectURL(file);
            video.controls = true;
            video.muted = true;
            video.playsInline = true;
            video.preload = 'metadata';
            video.addEventListener('loadedmetadata', () => {
                if (file !== input.files[0] || !Number.isFinite(video.duration) || !video.videoWidth) return;
                const info = document.createElement('small');
                info.textContent = video.videoWidth + ' × ' + video.videoHeight + ' · ' + video.duration.toFixed(2) + (ar ? ' ثانية' : ' seconds');
                box.hidden = false;
                box.append(video, info);
                function button(label, prefix) {
                    const cue = document.createElement('button');
                    cue.type = 'button';
                    cue.textContent = label;
                    cue.addEventListener('click', () => {
                        video.pause();
                        const time = prefix === 'end' ? video.currentTime : Math.min(video.currentTime, Math.max(0, video.duration - 0.001));
                        setTime(prefix, time);
                        info.textContent = label + ' · ' + (Math.floor(time * 10) / 10) + (ar ? ' ثانية' : ' seconds');
                    });
                    box.append(cue);
                }
                if (mode === 'trim') {
                    button(ar ? 'حدّد البداية هنا' : 'Set start here', 'start');
                    button(ar ? 'حدّد النهاية هنا' : 'Set end here', 'end');
                    if (video.duration < 10 && field('endMinutes').value === '0' && field('endSeconds').value === '10') {
                        setTime('end', video.duration);
                    }
                } else if (mode === 'still') {
                    button(ar ? 'اختر هذه اللحظة' : 'Use this moment', 'timestamp');
                    if (Number(field('timestamp').value) >= video.duration) setTime('timestamp', 0);
                }
            }, { once: true });
            video.src = url;
        });
    };
}
