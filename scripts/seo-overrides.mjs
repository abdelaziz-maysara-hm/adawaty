/**
 * Hand-written SEO copy for the tools that already show up in Google Search
 * (see docs/ROADMAP.md, "SEO"). Everything here describes behaviour that is in
 * the tool's own code; nothing is invented. Arabic and English are written
 * independently, not translated from each other.
 *
 * Shape per tool and language:
 *   title        full <title> text
 *   description  meta description
 *   h1           visible heading
 *   introHeading heading of the "about" section shown under the tool
 *   intro        paragraphs of that section
 *   faq          extra FAQ items { q, a } (also emitted as FAQPage JSON-LD)
 *
 * Batch 1 (below) covers the first five ranking tools; batch 2 lives in
 * scripts/seo-overrides-gsc-batch2.mjs and the PDF tools added in 0.5.159 in
 * scripts/seo-overrides-pdf-batch3.mjs. Batch 4 (0.5.165) is split into
 * seo-overrides-batch4-media.mjs, -dev.mjs and -calc.mjs and also carries
 * `sections` (steps, use cases, limits). Batch 5 (0.5.166) is
 * seo-overrides-batch5-merged.mjs (the seven tools that absorbed duplicate pages),
 * -dev.mjs and -media.mjs. A tool may appear in only one batch.
 */
import { SEO_OVERRIDES_BATCH2 } from './seo-overrides-gsc-batch2.mjs';
import { SEO_OVERRIDES_PDF_BATCH3 } from './seo-overrides-pdf-batch3.mjs';
import { SEO_OVERRIDES_BATCH4_MEDIA } from './seo-overrides-batch4-media.mjs';
import { SEO_OVERRIDES_BATCH4_DEV } from './seo-overrides-batch4-dev.mjs';
import { SEO_OVERRIDES_BATCH4_CALC } from './seo-overrides-batch4-calc.mjs';
import { SEO_OVERRIDES_BATCH5_MERGED } from './seo-overrides-batch5-merged.mjs';
import { SEO_OVERRIDES_BATCH5_DEV } from './seo-overrides-batch5-dev.mjs';
import { SEO_OVERRIDES_BATCH5_MEDIA } from './seo-overrides-batch5-media.mjs';

const SEO_OVERRIDES_BATCH1 = {
    'video-splitter': {
        ar: {
            title: 'تقسيم الفيديو إلى أجزاء أونلاين مجانًا وبدون رفع الملف | أدواتي',
            description: 'قسّم فيديو MP4 أو WebM أو MOV أو MKV أو AVI إلى أجزاء بمدة محددة أو بعدد متساوٍ أو عند نقاط قص تختارها، ثم حمّلها في ملف ZIP. يعمل داخل متصفحك.',
            h1: 'تقسيم الفيديو إلى أجزاء أونلاين',
            introHeading: 'كيف تقسّم الفيديو إلى أجزاء',
            intro: [
                'اختر الفيديو ثم حدّد طريقة التقسيم: مدة ثابتة لكل جزء بالدقائق، أو عدد من الأجزاء المتساوية، أو نقاط قص تكتبها بنفسك مفصولة بفواصل مثل 1:30, 4:00, 6:45. بعد الضغط على «قسّم الفيديو» تحصل على ملف ZIP واحد فيه كل الأجزاء بأسماء مرتّبة (adawaty-video-part-01 وما بعدها).',
                'القص يتم بنسخ الفيديو والصوت كما هما دون إعادة ترميز، لذلك تبقى الجودة كما في الأصل وتنتهي العملية بسرعة. وبسبب ذلك قد تتحرك نقطة القص قليلًا إلى أقرب إطار مفتاحي بدل الثانية التي كتبتها بالضبط. الأجزاء تحتفظ بصيغة الفيديو الأصلية، وتُنفَّذ العملية على جهازك دون رفع الملف. الحد الأقصى في المرة الواحدة 100 جزء أو 99 نقطة قص.',
            ],
            faq: [
                {
                    q: 'كيف أقسّم فيديو إلى أجزاء أونلاين؟',
                    a: 'اختر الفيديو، ثم اختر طريقة التقسيم (مدة كل جزء بالدقائق، أو عدد الأجزاء المتساوية، أو نقاط قص مخصصة)، وأدخل القيمة واضغط «قسّم الفيديو». عند الانتهاء حمّل ملف ZIP الذي يضم كل الأجزاء.',
                },
                {
                    q: 'هل يمكن تقطيع الفيديو إلى أجزاء متساوية؟',
                    a: 'نعم. اختر «عدد الأجزاء المتساوية» وأدخل العدد الذي تريده (جزءان على الأقل). يمكن إنشاء حتى 100 جزء في العملية الواحدة.',
                },
                {
                    q: 'كيف أقص الفيديو عند أوقات محددة؟',
                    a: 'اختر «نقاط قص مخصصة» واكتب الأوقات مفصولة بفواصل مثل 1:30, 4:00, 6:45. يجب أن تكون كل نقطة أقل من مدة الفيديو، ويُسمح بحتى 99 نقطة في المرة الواحدة. ولأن الفيديو لا يُعاد ترميزه قد تنتقل نقطة القص إلى أقرب إطار مفتاحي.',
                },
                {
                    q: 'ما صيغ الفيديو المدعومة؟',
                    a: 'MP4 وWebM وMOV وMKV وAVI. تحتفظ الأجزاء الناتجة بنفس صيغة الفيديو الأصلي.',
                },
                {
                    q: 'هل يقلل التقسيم من جودة الفيديو؟',
                    a: 'لا. تنسخ الأداة مسارات الفيديو والصوت دون إعادة ترميز، فتكون جودة كل جزء مطابقة للأصل.',
                },
            ],
        },
        en: {
            title: 'Split Video into Parts Online, Free & No Upload | Adawaty',
            description: 'Break a video into parts by length, into equal parts, or at your own cut points, and download one ZIP. MP4, WebM, MOV, MKV, AVI. Runs in your browser.',
            h1: 'Split a Video into Parts',
            introHeading: 'How to split a video into parts',
            intro: [
                'Choose your video, then pick how to cut it: a fixed number of minutes per part, a set number of equal parts, or custom cut points that you type in, separated by commas (for example 1:30, 4:00, 6:45). Click Split video and you get a single ZIP with every part, named adawaty-video-part-01, adawaty-video-part-02 and so on.',
                'The video and audio are copied as they are, without re-encoding, so quality is unchanged and the job is quick. The trade-off is that a cut can land on the nearest keyframe rather than the exact second you typed. Each part keeps the original video format, and the work happens on your own device, so the file is not uploaded. One run can produce up to 100 parts or use up to 99 cut points.',
            ],
            faq: [
                {
                    q: 'How do I split a video into parts online?',
                    a: 'Choose your video, pick a split method (minutes per part, number of equal parts, or custom cut points), enter the value and click Split video. When it finishes, download the ZIP that contains all the parts.',
                },
                {
                    q: 'Can I break a video into equal parts?',
                    a: 'Yes. Choose "Number of equal parts" and enter how many you want, at least 2. One run can create up to 100 parts.',
                },
                {
                    q: 'How do I cut a video at exact times?',
                    a: 'Choose "Custom cut points" and type the times separated by commas, such as 1:30, 4:00, 6:45. Each point must be earlier than the end of the video, and up to 99 points are allowed per run. Because the video is not re-encoded, a cut can move to the nearest keyframe.',
                },
                {
                    q: 'Which video formats can I split?',
                    a: 'MP4, WebM, MOV, MKV and AVI. The parts keep the same format as the original file.',
                },
                {
                    q: 'Does splitting reduce video quality?',
                    a: 'No. The tool copies the video and audio streams without re-encoding them, so each part has the same quality as the original.',
                },
            ],
        },
    },

    'audio-noise-remover': {
        ar: {
            title: 'إزالة الضوضاء والضجيج من الصوت أونلاين مجانًا | أدواتي',
            description: 'خفّض الضوضاء الثابتة مثل الهسيس وصوت المروحة في ملفات MP3 وWAV وM4A وغيرها. اختر قوة خفيفة أو متوازنة أو قوية، والمعالجة داخل متصفحك.',
            h1: 'إزالة الضوضاء والضجيج من الصوت',
            introHeading: 'كيف تزيل الضوضاء من تسجيل صوتي',
            intro: [
                'تخفّض هذه الأداة الضوضاء الثابتة في التسجيل، مثل الهسيس الدائم لميكروفون بسيط أو صوت مروحة أو تكييف في الخلفية. اختر الملف الصوتي، ثم قوة الإزالة (خفيفة أو متوازنة أو قوية)، واضغط «أزل الضوضاء».',
                'تعمل الأداة بمرشّح إزالة ضوضاء يعتمد على الترددات (afftdn من FFmpeg) داخل متصفحك. ابدأ بالمستوى المتوازن واستمع للنتيجة، ولا تنتقل إلى القوي إلا عند الحاجة، لأن الإزالة القوية قد تؤثر في تفاصيل الصوت الهادئ. هي مصمّمة للضوضاء الثابتة، فلا تزيل الأصوات المتغيرة مثل حديث شخص آخر في الخلفية. الناتج ملف MP3 بجودة 192 kbps.',
            ],
            faq: [
                {
                    q: 'كيف أزيل الضوضاء من ملف صوتي؟',
                    a: 'اختر الملف الصوتي، ثم اختر قوة الإزالة، واضغط «أزل الضوضاء». عند الانتهاء حمّل الملف الناتج. ابدأ بالمستوى المتوازن.',
                },
                {
                    q: 'ما الفرق بين إزالة الضوضاء وإزالة الضجيج؟',
                    a: 'هما اسمان لنفس المهمة هنا: تخفيض الصوت الثابت غير المرغوب في الخلفية، مثل الهسيس وصوت المروحة. الأداة نفسها تناسب من يبحث بأيٍّ من التعبيرين.',
                },
                {
                    q: 'أي قوة إزالة أختار؟',
                    a: 'ابدأ بالمتوازنة. الخفيفة تحافظ على أكبر قدر من الصوت الأصلي، والقوية تخفض الضوضاء أكثر لكنها قد تؤثر في تفاصيل الصوت الهادئ.',
                },
                {
                    q: 'ما صيغ الصوت المدعومة وما الناتج؟',
                    a: 'يمكنك اختيار ملفات MP3 وWAV وOGG وM4A وAAC وFLAC وOpus وWebM. الناتج ملف MP3 بجودة 192 kbps.',
                },
            ],
        },
        en: {
            title: 'Remove Background Noise from Audio Online, Free | Adawaty',
            description: 'Reduce steady background noise such as hiss and fan sounds in MP3, WAV, M4A and other audio files. Pick light, balanced or strong. Runs in your browser.',
            h1: 'Remove Background Noise from Audio',
            introHeading: 'How to remove noise from a recording',
            intro: [
                'This tool lowers steady background noise in a recording, such as the constant hiss of an inexpensive microphone or a fan or air conditioner running behind you. Choose an audio file, pick a strength (light, balanced or strong) and click Remove noise.',
                'It applies a frequency-based noise-reduction filter (FFmpeg\'s afftdn) inside your browser. Start with Balanced, listen to the result, and move to Strong only if you need to, because stronger reduction can affect quiet details in the audio. It is built for steady noise, so it will not remove changing sounds such as someone talking in the background. The result is saved as an MP3 at 192 kbps.',
            ],
            faq: [
                {
                    q: 'How do I remove background noise from an audio file?',
                    a: 'Choose your audio file, pick a noise-reduction strength and click Remove noise. When it finishes, download the cleaned file. Start with Balanced.',
                },
                {
                    q: 'What kind of noise does it remove?',
                    a: 'Steady background noise, for example microphone hiss or a fan. It is not designed to remove changing sounds such as speech from another person or music.',
                },
                {
                    q: 'Which strength should I choose?',
                    a: 'Start with Balanced. Light changes the original sound the least, while Strong reduces more noise but may affect quiet details in the audio.',
                },
                {
                    q: 'Which audio formats are supported, and what do I get back?',
                    a: 'You can choose MP3, WAV, OGG, M4A, AAC, FLAC, Opus or WebM audio files. The result is an MP3 at 192 kbps.',
                },
            ],
        },
    },

    'text-to-handwriting': {
        ar: {
            title: 'تحويل النص إلى خط يد أونلاين مجانًا (صورة PNG) | أدواتي',
            description: 'حوّل نصًا مكتوبًا إلى صورة تبدو بخط اليد على ورقة مسطّرة أو سادة، وحمّلها بصيغة PNG. مجاني ويعمل داخل متصفحك.',
            h1: 'تحويل النص إلى خط يد',
            introHeading: 'كيف تحوّل النص إلى خط يد',
            intro: [
                'اكتب النص أو الصقه، واختر ورقة مسطّرة أو سادة، ثم اضغط الزر لتحصل على صورة PNG بعرض 800 بكسل تبدو كأنها مكتوبة بخط اليد على ورقة.',
                'شكل الخط يأتي من خط كتابة يدوية موجود على جهازك (مثل Comic Sans MS أو Segoe Print إن توفّرا)، لذلك يختلف الشكل قليلًا من جهاز لآخر، وهو تقريبي ولا يغني عن توقيع حقيقي. كل سطر تكتبه يظهر في سطر مستقل، ولا تلتف الأسطر الطويلة تلقائيًا؛ اضغط Enter لتبدأ سطرًا جديدًا.',
            ],
            faq: [
                {
                    q: 'كيف أحوّل النص المكتوب إلى خط يد؟',
                    a: 'اكتب النص في الحقل، واختر نوع الورق (مسطّر أو سادة)، ثم اضغط الزر لإنشاء الصورة وحمّلها بصيغة PNG.',
                },
                {
                    q: 'هل تلتف الأسطر الطويلة تلقائيًا؟',
                    a: 'لا. كل سطر تكتبه يظهر في سطر واحد على الورقة، لذلك اضغط Enter لتقسيم النص الطويل إلى أسطر.',
                },
                {
                    q: 'هل يظهر النص العربي كخط يد على كل الأجهزة؟',
                    a: 'تقبل الأداة النص العربي، لكن شكل الحروف يعتمد على الخطوط المثبّتة على جهازك. إذا لم يتوفر خط يد يدعم العربية، قد تظهر الحروف بخط عادي. جرّب سطرًا قصيرًا قبل تنزيل الصورة.',
                },
            ],
        },
        en: {
            title: 'Text to Handwriting Converter, Free Online (PNG) | Adawaty',
            description: 'Turn typed text into an image that looks handwritten on lined or plain paper, then download it as a PNG. Free, and it runs in your browser.',
            h1: 'Text to Handwriting Converter',
            introHeading: 'How to turn text into handwriting',
            intro: [
                'Type or paste your text, choose lined or plain paper and click the button. You get an 800-pixel-wide PNG image that looks as if the text had been written by hand on a sheet of paper.',
                'The handwriting look comes from a cursive font that is already on your device (Comic Sans MS or Segoe Print when available), so it can look a little different from one device to another. It is an approximation and not a replacement for a real signature. Each line you type becomes one line on the paper and long lines are not wrapped for you, so press Enter to start a new line.',
            ],
            faq: [
                {
                    q: 'How do I convert typed text to handwriting?',
                    a: 'Type your text in the box, choose lined or plain paper, then click the button to create the image and download it as a PNG.',
                },
                {
                    q: 'Does it wrap long lines automatically?',
                    a: 'No. Each line you type stays on one line of the paper, so press Enter to break a long text into lines.',
                },
                {
                    q: 'Will Arabic text look handwritten on every device?',
                    a: 'The tool accepts Arabic text, but the appearance depends on installed fonts. If your device does not have a handwriting font that covers Arabic, letters may appear in a standard font. Try a short line before downloading the image.',
                },
            ],
        },
    },

    'pdf-to-word-converter': {
        ar: {
            title: 'تحويل PDF إلى Word مجانًا ويدعم العربية | أدواتي',
            description: 'حوّل ملف PDF إلى مستند Word قابل للتعديل مع العناوين والخطوط والقوائم والجداول ذات الحدود والصور، ويدعم النص العربي من اليمين لليسار. داخل متصفحك.',
            h1: 'تحويل PDF إلى Word (يدعم العربية)',
            introHeading: 'ما الذي تحصل عليه من التحويل',
            intro: [
                'اختر ملف PDF لتحصل على مستند Word قابل للتعديل يحافظ على العناوين وأحجام الخطوط والعريض والمائل والألوان والقوائم والجداول ذات الحدود والصور، مع دعم النص العربي من اليمين لليسار. يتم التحويل داخل متصفحك دون رفع الملف.',
                'تعرّف على حدود التحويل قبل البدء: الجداول بلا حدود تظهر كفقرات، وقد تحتاج التخطيطات متعددة الأعمدة والنصوص فوق الصور إلى مراجعة، والصفحات الممسوحة ضوئيًا تُضاف كصور (استخدم أداة OCR لاستخراج نصها).',
            ],
            faq: [],
        },
        en: {
            title: 'Convert PDF to Word Online Free, Arabic Supported | Adawaty',
            description: 'Convert a PDF into an editable Word document that keeps headings, lists, bordered tables and images, with right-to-left Arabic support. Runs in your browser.',
            h1: 'PDF to Word Converter (Arabic Supported)',
            introHeading: 'What you get from the conversion',
            intro: [
                'Choose a PDF and download an editable Word document that keeps headings, font sizes, bold and italic, colours, lists, bordered tables and images, with support for right-to-left Arabic text. The conversion runs in your browser, so the file is not uploaded.',
                'Know the limits before you start: tables without borders come out as paragraphs, multi-column layouts and text over images may need a quick review, and scanned pages are added as pictures (use the OCR tool to get their text).',
            ],
            faq: [],
        },
    },

    'word-to-pdf-converter': {
        ar: {
            title: 'تحويل Word إلى PDF مجانًا بنفس الشكل ويدعم العربية | أدواتي',
            description: 'حوّل مستند Word (.docx) إلى PDF بنفس شكله: العناوين والخطوط والقوائم والجداول والصور، بالعربي والإنجليزي. المعالجة داخل متصفحك.',
            h1: 'تحويل Word (docx) إلى PDF',
            introHeading: 'ما الذي تحصل عليه من التحويل',
            intro: [
                'اختر مستند Word بصيغة .docx لتحصل على ملف PDF بنفس الشكل: العناوين والخطوط والأحجام والعريض والمائل والقوائم المرقّمة والنقطية والجداول والصور وعدد الصفحات، بالعربي والإنجليزي. يتم التحويل داخل متصفحك دون رفع الملف.',
                'كل صفحة تُحفظ كصورة عالية الدقة مع طبقة نص مخفية، فيمكن البحث في النص ونسخه لكن لا يمكن تعديله كنص داخل الـ PDF. ملفات .doc القديمة غير مدعومة؛ احفظها كـ .docx أولًا.',
            ],
            faq: [],
        },
        en: {
            title: 'Convert Word to PDF Online Free, Arabic Supported | Adawaty',
            description: 'Convert a Word (.docx) document into a PDF that looks like the original: headings, fonts, lists, tables and images, in English and Arabic. Runs in your browser.',
            h1: 'Word (DOCX) to PDF Converter',
            introHeading: 'What you get from the conversion',
            intro: [
                'Choose a Word document in .docx format and download a PDF that looks like the original: headings, fonts, sizes, bold and italic, bulleted and numbered lists, tables, images and page count, in English and Arabic. The conversion runs in your browser, so the file is not uploaded.',
                'Each page is saved as a high-resolution image with a hidden text layer, so the text can be searched and copied but not edited as text inside the PDF. Old .doc files are not supported; save them as .docx first.',
            ],
            faq: [],
        },
    },
};

import { SEO_OVERRIDES_BATCH6_ESSENTIALS } from './seo-overrides-batch6-essentials.mjs';
import { SEO_OVERRIDES_BATCH7_PRACTICAL } from './seo-overrides-batch7-practical.mjs';

import { SEO_OVERRIDES_BATCH8_PRACTICAL } from './seo-overrides-batch8-practical.mjs';

import { SEO_OVERRIDES_BATCH9_TEXT_CSS } from './seo-overrides-batch9-text-css.mjs';

import { SEO_OVERRIDES_BATCH10_ESSENTIALS } from './seo-overrides-batch10-essentials.mjs';

import { SEO_OVERRIDES_BATCH11_FILES } from './seo-overrides-batch11-files.mjs';

import { SEO_OVERRIDES_BATCH12_FOUNDATIONS } from './seo-overrides-batch12-foundations.mjs';

import { SEO_OVERRIDES_BATCH13_QUICK_TASKS } from './seo-overrides-batch13-quick-tasks.mjs';

import { SEO_OVERRIDES_BATCH14_STUDY_TOOLS } from './seo-overrides-batch14-study-tools.mjs';

import { SEO_OVERRIDES_BATCH15_DATA_TOOLS } from './seo-overrides-batch15-data-tools.mjs';

import { SEO_OVERRIDES_BATCH16_IMAGE_GUIDES } from './seo-overrides-batch16-image-guides.mjs';

import { SEO_OVERRIDES_BATCH17_DATA_AND_WEB } from './seo-overrides-batch17-data-and-web.mjs';

const batches = [
    SEO_OVERRIDES_BATCH17_DATA_AND_WEB,
    SEO_OVERRIDES_BATCH16_IMAGE_GUIDES,
    SEO_OVERRIDES_BATCH15_DATA_TOOLS,
    SEO_OVERRIDES_BATCH14_STUDY_TOOLS,
    SEO_OVERRIDES_BATCH12_FOUNDATIONS,
    SEO_OVERRIDES_BATCH10_ESSENTIALS,
    SEO_OVERRIDES_BATCH8_PRACTICAL,
    SEO_OVERRIDES_BATCH1,
    SEO_OVERRIDES_BATCH2,
    SEO_OVERRIDES_PDF_BATCH3,
    SEO_OVERRIDES_BATCH4_MEDIA,
    SEO_OVERRIDES_BATCH4_DEV,
    SEO_OVERRIDES_BATCH4_CALC,
    SEO_OVERRIDES_BATCH5_MERGED,
    SEO_OVERRIDES_BATCH5_DEV,
    SEO_OVERRIDES_BATCH5_MEDIA,
    SEO_OVERRIDES_BATCH6_ESSENTIALS,
    SEO_OVERRIDES_BATCH7_PRACTICAL,
    SEO_OVERRIDES_BATCH9_TEXT_CSS,
    SEO_OVERRIDES_BATCH11_FILES,
    SEO_OVERRIDES_BATCH13_QUICK_TASKS,
];
const seen = new Set();
const duplicated = batches.flatMap((batch) => Object.keys(batch)).filter((id) => (seen.has(id) ? true : (seen.add(id), false)));
if (duplicated.length) throw new Error(`SEO overrides defined twice: ${duplicated.join(', ')}`);

export const SEO_OVERRIDES = Object.freeze(Object.assign({}, ...batches));
