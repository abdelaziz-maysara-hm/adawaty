import { probeMediaFiles, processMediaFiles } from '../ffmpeg-processing.js';

function localized(language, ar, en) {
    return language === 'ar' ? ar : en;
}

function videoInput(id = 'video', ar = 'اختر فيديو', en = 'Choose a video') {
    return Object.freeze({
        id,
        type: 'file',
        accept: 'video/mp4,video/webm,video/quicktime,video/x-msvideo,video/x-matroska,.mp4,.webm,.mov,.avi,.mkv',
        label: Object.freeze({ ar, en }),
        unit: Object.freeze({ ar: '', en: '' }),
    });
}

function imageInput(id, ar, en) {
    return Object.freeze({
        id,
        type: 'file',
        accept: 'image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp',
        label: Object.freeze({ ar, en }),
        unit: Object.freeze({ ar: '', en: '' }),
    });
}

function numberInput(id, ar, en, placeholder, min, max, unit = '') {
    return Object.freeze({
        id,
        type: 'number',
        min,
        max,
        step: 1,
        placeholder: String(placeholder),
        label: Object.freeze({ ar, en }),
        unit: Object.freeze({ ar: unit, en: unit }),
    });
}

function selectInput(id, ar, en, options) {
    return Object.freeze({
        id,
        type: 'select',
        label: Object.freeze({ ar, en }),
        unit: Object.freeze({ ar: '', en: '' }),
        options: Object.freeze(options.map(([value, optAr, optEn]) => Object.freeze({
            value,
            label: Object.freeze({ ar: optAr, en: optEn }),
        }))),
    });
}

function output(blob, filename, language, ar, en, details) {
    return {
        value: `${(blob.size / 1024 / 1024).toFixed(1)} MB`,
        label: localized(language, ar, en),
        details: details ?? '',
        download: { blob, filename },
    };
}

function videoTool(config) {
    return Object.freeze({
        category: 'video',
        ...config,
    });
}

const ROTATION_FILTERS = Object.freeze({
    cw90: 'transpose=1',
    ccw90: 'transpose=2',
    deg180: 'hflip,vflip',
});

const videoRotator = videoTool({
    id: 'video-rotate',
    icon: 'ROT',
    action: Object.freeze({ ar: 'دوّر الفيديو', en: 'Rotate video' }),
    title: Object.freeze({ ar: 'تدوير الفيديو', en: 'Video Rotator' }),
    description: Object.freeze({
        ar: 'دوّر فيديو بزاوية 90 درجة (يمين أو يسار) أو 180 درجة، مفيد لتصحيح فيديو مسجّل بالاتجاه الخاطئ.',
        en: 'Rotate a video 90 degrees (clockwise or counter-clockwise) or 180 degrees, useful for fixing footage recorded in the wrong orientation.',
    }),
    note: Object.freeze({
        ar: 'المعالجة لا ترفع الفيديو، وقد يستغرق تحميل محرك الفيديو أول مرة بعض الوقت.',
        en: 'The video is not uploaded. Loading the video engine for the first time may take a moment.',
    }),
    inputs: Object.freeze([
        videoInput(),
        selectInput('direction', 'اتجاه التدوير', 'Rotation', [
            ['cw90', '90° يمين', '90° clockwise'],
            ['ccw90', '90° يسار', '90° counter-clockwise'],
            ['deg180', '180°', '180°'],
        ]),
    ]),
    async process(values, language) {
        const filter = ROTATION_FILTERS[values.direction] ?? ROTATION_FILTERS.cw90;
        const blob = await processMediaFiles([values.video], ([video]) => [
            '-i', video,
            '-vf', filter,
            '-c:a', 'copy',
            '-movflags', '+faststart',
        ], 'rotated.mp4', 'video/mp4');

        return output(
            blob,
            'adawaty-rotated-video.mp4',
            language,
            'الفيديو المُدوَّر جاهز',
            'The rotated video is ready',
        );
    },
});

const videoCropper = videoTool({
    id: 'video-crop',
    icon: 'CROP',
    action: Object.freeze({ ar: 'قصّ إطار الفيديو', en: 'Crop video' }),
    title: Object.freeze({ ar: 'قص إطار الفيديو (Crop)', en: 'Video Cropper' }),
    description: Object.freeze({
        ar: 'اقتطع منطقة مستطيلة محددة من إطار الفيديو بتحديد العرض والارتفاع ونقطة البداية، لإزالة حواف غير مرغوبة أو التركيز على جزء معيّن.',
        en: 'Cut a specific rectangular region out of the video frame by width, height, and a starting point, to remove unwanted edges or focus on a specific part.',
    }),
    note: Object.freeze({
        ar: 'إذا تجاوزت منطقة القص حدود الفيديو الأصلي، تُقلَّص تلقائيًا لتناسب الإطار.',
        en: 'If the crop region goes past the original video\u2019s edges, it is trimmed to fit the frame.',
    }),
    inputs: Object.freeze([
        videoInput(),
        numberInput('width', 'عرض المنطقة', 'Crop width', 640, 2, 7680, 'px'),
        numberInput('height', 'ارتفاع المنطقة', 'Crop height', 480, 2, 4320, 'px'),
        numberInput('x', 'الإزاحة الأفقية (من اليسار)', 'Horizontal offset (from left)', 0, 0, 7680, 'px'),
        numberInput('y', 'الإزاحة الرأسية (من الأعلى)', 'Vertical offset (from top)', 0, 0, 4320, 'px'),
    ]),
    async process(values, language) {
        // Keep the region inside the frame: a crop larger than the video (e.g. the
        // default 640x480 on a 640x360 clip) used to fail with a generic codec error.
        // Width/height are trimmed to fit and rounded down to even numbers for H.264.
        const width = Math.max(2, Math.round(Number(values.width) || 2));
        const height = Math.max(2, Math.round(Number(values.height) || 2));
        const x = Math.max(0, Math.round(Number(values.x) || 0));
        const y = Math.max(0, Math.round(Number(values.y) || 0));
        const filter = `crop=w='trunc(min(${width},iw-min(${x},iw-2))/2)*2'`
            + `:h='trunc(min(${height},ih-min(${y},ih-2))/2)*2'`
            + `:x='min(${x},iw-2)':y='min(${y},ih-2)'`;
        const blob = await processMediaFiles([values.video], ([video]) => [
            '-i', video,
            '-vf', filter,
            '-c:a', 'copy',
            '-movflags', '+faststart',
        ], 'cropped.mp4', 'video/mp4');

        return output(
            blob,
            'adawaty-cropped-video.mp4',
            language,
            'الفيديو المقصوص جاهز',
            'The cropped video is ready',
        );
    },
});

const videoMerger = videoTool({
    id: 'video-merge',
    icon: 'MERGE',
    action: Object.freeze({ ar: 'ادمج الفيديوهات', en: 'Merge videos' }),
    title: Object.freeze({ ar: 'دمج مقطعي فيديو في ملف واحد', en: 'Video Merger' }),
    description: Object.freeze({
        ar: 'اربط مقطعي فيديو بالترتيب في ملف واحد متصل.',
        en: 'Join two video clips in order into one continuous file.',
    }),
    note: Object.freeze({
        ar: 'الناتج بدون صوت حتى لو كان المقطعان يحتويان على صوت، لتجنب مشاكل التوافق بين مسارات صوت مختلفة أو غير موجودة. لإضافة صوت للناتج، استخدم أداة إضافة صوت إلى فيديو بعد الدمج.',
        en: 'The output has no audio even if both clips have sound, to avoid mismatches between different or missing audio tracks. To add sound afterward, use the Add Audio to Video tool on the merged result.',
    }),
    inputs: Object.freeze([
        videoInput('videoFirst', 'الفيديو الأول', 'First video'),
        videoInput('videoSecond', 'الفيديو الثاني', 'Second video'),
    ]),
    async process(values, language) {
        const blob = await processMediaFiles(
            [values.videoFirst, values.videoSecond],
            ([first, second]) => [
                '-i', first,
                '-i', second,
                '-filter_complex', '[0:v][1:v]concat=n=2:v=1:a=0[outv]',
                '-map', '[outv]',
                '-an',
                '-movflags', '+faststart',
            ],
            'merged.mp4',
            'video/mp4',
        );

        return output(
            blob,
            'adawaty-merged-video.mp4',
            language,
            'الفيديو المدموج جاهز',
            'The merged video is ready',
        );
    },
});

const WATERMARK_POSITION_FILTERS = Object.freeze({
    topLeft: '10:10',
    topRight: 'W-w-10:10',
    bottomLeft: '10:H-h-10',
    bottomRight: 'W-w-10:H-h-10',
    center: '(W-w)/2:(H-h)/2',
});

const videoWatermark = videoTool({
    id: 'video-watermark',
    icon: 'WM',
    action: Object.freeze({ ar: 'أضف علامة مائية', en: 'Add watermark' }),
    title: Object.freeze({ ar: 'إضافة علامة مائية للفيديو', en: 'Video Watermark' }),
    description: Object.freeze({
        ar: 'أضف صورة (شعار أو علامة مائية) فوق الفيديو في أحد الأركان أو المنتصف.',
        en: 'Overlay an image (a logo or watermark) on top of the video in a corner or the center.',
    }),
    note: Object.freeze({
        ar: 'يُفضّل استخدام صورة PNG بخلفية شفافة للحصول على أفضل نتيجة.',
        en: 'A PNG image with a transparent background gives the best result.',
    }),
    inputs: Object.freeze([
        videoInput(),
        imageInput('watermarkImage', 'صورة العلامة المائية', 'Watermark image'),
        selectInput('position', 'الموضع', 'Position', [
            ['bottomRight', 'أسفل اليمين', 'Bottom-right'],
            ['bottomLeft', 'أسفل اليسار', 'Bottom-left'],
            ['topRight', 'أعلى اليمين', 'Top-right'],
            ['topLeft', 'أعلى اليسار', 'Top-left'],
            ['center', 'المنتصف', 'Center'],
        ]),
    ]),
    async process(values, language) {
        const position = WATERMARK_POSITION_FILTERS[values.position] ?? WATERMARK_POSITION_FILTERS.bottomRight;
        const blob = await processMediaFiles(
            [values.video, values.watermarkImage],
            ([video, watermark]) => [
                '-i', video,
                '-i', watermark,
                '-filter_complex', `overlay=${position}`,
                '-c:a', 'copy',
                '-movflags', '+faststart',
            ],
            'watermarked.mp4',
            'video/mp4',
        );

        return output(
            blob,
            'adawaty-watermarked-video.mp4',
            language,
            'الفيديو مع العلامة المائية جاهز',
            'The watermarked video is ready',
        );
    },
});

const videoReverser = videoTool({
    id: 'video-reverse',
    icon: 'REV',
    action: Object.freeze({ ar: 'اعكس الفيديو', en: 'Reverse video' }),
    title: Object.freeze({ ar: 'تشغيل الفيديو بالعكس', en: 'Video Reverser' }),
    description: Object.freeze({
        ar: 'اعكس ترتيب فريمات الفيديو والصوت بالكامل، من النهاية للبداية، لإنشاء تأثير تشغيل عكسي.',
        en: 'Reverse a video\u2019s frames and audio entirely, from end to start, for a play-in-reverse effect.',
    }),
    note: Object.freeze({
        ar: 'الفيديوهات الطويلة جدًا قد تحتاج وقت معالجة أطول ومساحة ذاكرة أكبر، لأن الانعكاس يحتاج تحميل الفيديو كاملًا في الذاكرة أولًا.',
        en: 'Very long videos may take longer to process and use more memory, since reversing requires loading the whole video into memory first.',
    }),
    inputs: Object.freeze([videoInput()]),
    async process(values, language) {
        const blob = await processMediaFiles([values.video], ([video]) => [
            '-i', video,
            '-vf', 'reverse',
            '-af', 'areverse',
            '-movflags', '+faststart',
        ], 'reversed.mp4', 'video/mp4');

        return output(
            blob,
            'adawaty-reversed-video.mp4',
            language,
            'الفيديو المعكوس جاهز',
            'The reversed video is ready',
        );
    },
});

const videoLooper = videoTool({
    id: 'video-loop',
    icon: 'LOOP',
    action: Object.freeze({ ar: 'كرّر الفيديو', en: 'Loop video' }),
    title: Object.freeze({ ar: 'تكرار الفيديو عدة مرات', en: 'Video Looper' }),
    description: Object.freeze({
        ar: 'كرّر فيديو عددًا من المرات لإنشاء نسخة أطول تُشغَّل في حلقة متصلة، مفيد لخلفيات الفيديو أو مقاطع السوشيال ميديا القصيرة.',
        en: 'Repeat a video a chosen number of times to create a longer, continuously-looping version, useful for video backgrounds or short social clips.',
    }),
    note: Object.freeze({
        ar: 'الصوت (إن وُجد) يتكرر مع الفيديو بنفس العدد من المرات.',
        en: 'Audio (if present) repeats along with the video the same number of times.',
    }),
    inputs: Object.freeze([
        videoInput(),
        numberInput('times', 'عدد مرات التكرار', 'Number of repeats', 3, 2, 20, ''),
    ]),
    async process(values, language) {
        const extraLoops = Math.round(values.times) - 1;
        const blob = await processMediaFiles([values.video], ([video]) => [
            '-stream_loop', String(extraLoops),
            '-i', video,
            '-c', 'copy',
            '-movflags', '+faststart',
        ], 'looped.mp4', 'video/mp4');

        return output(
            blob,
            'adawaty-looped-video.mp4',
            language,
            'الفيديو المكرر جاهز',
            'The looped video is ready',
        );
    },
});

const videoMergerWithAudio = videoTool({
    id: 'video-merge-with-audio',
    icon: 'MERGE+AUDIO',
    action: Object.freeze({ ar: 'ادمج مع الصوت', en: 'Merge with audio' }),
    title: Object.freeze({ ar: 'دمج فيديوهين مع الحفاظ على الصوت', en: 'Video Merger (Keep Audio)' }),
    description: Object.freeze({
        ar: 'اربط مقطعي فيديو بالترتيب في ملف واحد متصل، مع الحفاظ على الصوت من الاثنين.',
        en: 'Join two video clips in order into one continuous file, keeping the audio from both.',
    }),
    note: Object.freeze({
        ar: 'يتطلب أن يحتوي المقطعان على مسار صوت وأن تتطابق دقتهما. لو فشل الدمج تُخبرك الرسالة بالسبب (غياب الصوت أو اختلاف الدقة أو ترميز غير متوافق)، وللمقاطع الصامتة استخدم أداة "دمج مقطعي فيديو" العادية.',
        en: 'Both clips must have an audio track and the same size. If the merge fails, the message says why (no audio, different sizes or an incompatible codec); for silent clips use the regular "Video Merger" tool.',
    }),
    inputs: Object.freeze([
        videoInput('videoFirst', 'الفيديو الأول', 'First video'),
        videoInput('videoSecond', 'الفيديو الثاني', 'Second video'),
    ]),
    async process(values, language) {
        // Find out why a merge cannot work before blaming anything: each clip
        // needs a picture and a sound track, and both must be the same size
        // (the concat filter does not resize).
        let probes = null;
        try {
            probes = await probeMediaFiles([values.videoFirst, values.videoSecond]);
        } catch {
            probes = null;
        }
        if (probes) {
            const names = [
                localized(language, 'الأول', 'first'),
                localized(language, 'الثاني', 'second'),
            ];
            probes.forEach((probe, index) => {
                if (!probe.hasVideo) {
                    throw new Error(localized(
                        language,
                        `الملف ${names[index]} لا يحتوي على مسار فيديو يمكن قراءته.`,
                        `The ${names[index]} file has no readable video track.`,
                    ));
                }
                if (!probe.hasAudio) {
                    throw new Error(localized(
                        language,
                        `المقطع ${names[index]} لا يحتوي على مسار صوت. هذه الأداة تتطلب صوتًا في المقطعين؛ استخدم أداة "دمج مقطعي فيديو" العادية للمقاطع الصامتة.`,
                        `The ${names[index]} clip has no audio track. This tool needs sound in both clips; use the regular "Video Merger" for silent clips.`,
                    ));
                }
            });
            const [first, second] = probes;
            if (first.width && second.width && (first.width !== second.width || first.height !== second.height)) {
                throw new Error(localized(
                    language,
                    `دقة المقطعين مختلفة (${first.width}×${first.height} و${second.width}×${second.height}). الأداة لا تغيّر المقاس، فغيّر مقاس أحد المقطعين ليطابق الآخر ثم أعد المحاولة.`,
                    `The two clips have different sizes (${first.width}x${first.height} and ${second.width}x${second.height}). The tool does not resize, so resize one clip to match the other and try again.`,
                ));
            }
        }

        let blob;
        try {
            blob = await processMediaFiles(
                [values.videoFirst, values.videoSecond],
                ([first, second]) => [
                    '-i', first,
                    '-i', second,
                    '-filter_complex', '[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[outv][outa]',
                    '-map', '[outv]',
                    '-map', '[outa]',
                    '-movflags', '+faststart',
                ],
                'merged-with-audio.mp4',
                'video/mp4',
            );
        } catch {
            throw new Error(localized(
                language,
                'تعذّر الدمج مع الصوت. المقطعان فيهما صوت وبالدقة نفسها، فالسبب غالبًا ترميز أو إعدادات صوت غير متوافقة بينهما. جرّب إعادة ترميز أحدهما أو استخدم أداة "دمج مقطعي فيديو" العادية.',
                'Could not merge with audio. Both clips have sound and the same size, so the cause is most likely an incompatible codec or audio setup between them. Try re-encoding one of them, or use the regular "Video Merger" tool.',
            ));
        }

        return output(
            blob,
            'adawaty-merged-video-with-audio.mp4',
            language,
            'الفيديو المدموج مع الصوت جاهز',
            'The merged video with audio is ready',
        );
    },
});

const videoExtraToolDefinitions = Object.freeze({
    [videoRotator.id]: videoRotator,
    [videoCropper.id]: videoCropper,
    [videoMerger.id]: videoMerger,
    [videoMergerWithAudio.id]: videoMergerWithAudio,
    [videoWatermark.id]: videoWatermark,
    [videoReverser.id]: videoReverser,
    [videoLooper.id]: videoLooper,
});

export { videoExtraToolDefinitions };

// END OF FILE
