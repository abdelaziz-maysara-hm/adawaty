// Examples verified with a 20-second WAV in both language versions.
export const AUDIO_EDITS = {
    'audio-trimmer': {
        ar: {
            title: 'قص الصوت أونلاين واستخراج مقطع من تسجيل | أدواتي',
            description: 'حدّد بداية المقطع ونهايته بالثواني من ملف MP3 أو تسجيل آخر يدعمه متصفحك. نزّل الجزء المحدد بصيغة WAV على جهازك.',
            h1: 'قص الصوت واستخراج مقطع محدد',
            introHeading: 'استخرج عشر ثوانٍ من تسجيل',
            intro: [
                'لو عندك تسجيل مدته 20 ثانية وتريد سماع الجملة التي تبدأ بعد 3 ثوانٍ وتنتهي عند الثانية 13، أدخل 3 في البداية و13 في النهاية. نزّل المقطع لتسمع عشر ثوانٍ فقط.',
                'اكتب توقيت النهاية نفسه حتى لو بدأت من منتصف التسجيل. لو المقطع يبدأ في الدقيقة الأولى ويمتد 15 ثانية، اكتب 60 ثم 75. تأكد أن مدة التسجيل تسمح بذلك.',
            ],
            faq: [
                { q: 'هل أستطيع اختيار جزء من الثانية؟', a: 'نعم، يمكنك إدخال التوقيت بأعشار الثانية. مثلًا من 1.5 إلى 4.5 يعطيك 3 ثوانٍ.' },
                { q: 'كيف أحتفظ بما قبل المقطع وما بعده؟', a: 'استخدم أداة حذف جزء من تسجيل صوتي. قص الصوت هنا يحتفظ بالجزء الواقع بين التوقيتين فقط.' },
                { q: 'لماذا حجم المقطع أكبر من الملف الأصلي أحيانًا؟', a: 'الناتج ملف WAV غير مضغوط، وقد يشغل مساحة أكبر من ملف MP3 حتى لو كانت المدة أقصر.' },
            ],
        },
        en: {
            title: 'Audio Trimmer – Extract a Clip and Save as WAV | Adawaty',
            description: 'Choose start and end times in seconds to keep one clip from an MP3 or another recording your browser can decode. Download the trimmed WAV locally.',
            h1: 'Trim a recording to one audio clip',
            introHeading: 'Keep an exact interval from your recording',
            intro: [
                'To isolate a sentence from a 20-second recording, enter 3 for the start and 13 for the end. The downloaded WAV contains the ten seconds between those two positions.',
                'The end field takes a position on the original timeline. For a 15-second clip starting one minute in, enter 60 and 75. Check that the recording runs at least that long.',
            ],
            faq: [
                { q: 'Can I trim at fractional seconds?', a: 'Use tenths of a second. For instance, starting at 1.5 and ending at 4.5 gives a three-second clip.' },
                { q: 'How do I remove the middle and keep both ends?', a: 'Use Audio Cutter to join the two remaining sections. The trimmer exports only the selected interval.' },
                { q: 'Why is a short clip larger than the original MP3?', a: 'The download is an uncompressed WAV. Its size can exceed that of a longer compressed recording.' },
            ],
        },
    },
    'audio-splitter': {
        ar: {
            title: 'تقسيم ملف صوتي إلى جزأين وتنزيلهما معًا | أدواتي',
            description: 'اختر نقطة واحدة لفصل التسجيل إلى ملفين WAV مع الاحتفاظ بالجزأين. نزّلهما معًا داخل ملف ZIP وافتحه على جهازك.',
            h1: 'تقسيم الصوت إلى ملفين عند وقت محدد',
            introHeading: 'افصل المقدمة عن بقية التسجيل',
            intro: [
                'اختر التسجيل وأدخل توقيت الفصل بالثواني. في تسجيل مدته 20 ثانية، اكتب 8 ثم اضغط «قسّم الصوت». فك ضغط الملف لتجد مقدمة من 8 ثوانٍ وملفًا ثانيًا من 12 ثانية.',
                'اختَر لحظة صمت قصيرة بين جملتين كي تحافظ على الكلمات كاملة. بعد فك الضغط، استمع لنهاية الجزء الأول وبداية الجزء الثاني للتأكد من مكان الفصل.',
            ],
            faq: [
                { q: 'كيف أقسّم عند الدقيقة الثانية والنصف؟', a: 'أدخل 150 ثانية. يجب أن يكون التسجيل أطول من 150 ثانية لتبقى مادة صوتية في الجزء الثاني.' },
                { q: 'ما ترتيب الملفين داخل الأرشيف؟', a: 'يبدأ adawaty-part-1.wav من بداية التسجيل، ويبدأ adawaty-part-2.wav من نقطة الفصل ويستمر حتى النهاية.' },
                { q: 'هل يمكن الحصول على ثلاثة ملفات؟', a: 'قسّم التسجيل مرة واحدة، ثم افتح الجزء الذي يحتاج إلى فصل إضافي وأدخل الزمن محسوبًا من بداية ذلك الجزء.' },
            ],
        },
        en: {
            title: 'Split Audio into Two WAV Files in One ZIP | Adawaty',
            description: 'Enter one split point in seconds and keep both sides of a recording. Download the two WAV files together in a ZIP archive.',
            h1: 'Split one recording into two WAV files',
            introHeading: 'Separate an introduction from the rest of a recording',
            intro: [
                'Select a 20-second file and set the split point to 8. Choose Split audio, download the ZIP and extract it. The first WAV lasts eight seconds and the second lasts twelve.',
                'Place the cut in a pause between sentences to keep words intact. Listen to the end of the first file and the start of the second before sharing either part.',
            ],
            faq: [
                { q: 'How do I split at two and a half minutes?', a: 'Enter 150 seconds. The recording must extend past that point to leave audio for the second file.' },
                { q: 'Which file contains the beginning?', a: 'adawaty-part-1.wav contains the opening. adawaty-part-2.wav starts at the cut and runs to the end.' },
                { q: 'Can I make a third section?', a: 'Extract the ZIP and split one of the resulting files again. Measure the new cut from the start of that file.' },
            ],
        },
    },
    'audio-fade-in-out-editor': {
        ar: {
            title: 'تدرّج الصوت في بداية التسجيل ونهايته أونلاين | أدواتي',
            description: 'اضبط مدة ارتفاع الصوت عند البداية وانخفاضه عند النهاية بشكل مستقل. جرّب تدرجًا لطيفًا لتسجيل كلام ونزّل ملف WAV بنفس المدة.',
            h1: 'إضافة تدرّج دخول وخروج للصوت',
            introHeading: 'خفّف البداية والنهاية من غير قص التسجيل',
            intro: [
                'جرّب على تسجيل مدته 20 ثانية. اضبط الدخول على ثانيتين والخروج على 3 ثوانٍ ثم طبّق التدرّج. يبدأ التسجيل بصوت خافت يرتفع خلال أول ثانيتين، ويبدأ الانخفاض عند الثانية 17. يبقى طول الملف 20 ثانية.',
                'استمع لأول كلمة وآخر كلمة في ملف WAV الناتج. إذا اختفى جزء من الكلام، قلّل التدرّج عند هذا الطرف. كل مدة محسوبة بالثواني من طرف التسجيل الأقرب لها.',
            ],
            faq: [
                { q: 'هل أقدر أخفّض النهاية وحدها؟', a: 'نعم. أدخل صفرًا في مدة الدخول، واكتب عدد الثواني التي تريد أن ينخفض الصوت خلالها عند النهاية.' },
                { q: 'ماذا يحدث لو تداخل التدرّجان؟', a: 'تستخدم الأداة مستوى الصوت الأقل في منطقة التداخل. قصّر المدتين لو احتجت جزءًا في المنتصف بمستواه الأصلي.' },
                { q: 'هل يختفي التشويش من منتصف المقطع؟', a: 'تغيّر الأداة مستوى الصوت عند الطرفين. يظل التشويش الموجود في وسط التسجيل كما هو خارج منطقتي التدرّج.' },
            ],
        },
        en: {
            title: 'Fade In and Fade Out Audio Online – WAV Export | Adawaty',
            description: 'Set separate fade times for the start and end of a recording. Soften abrupt transitions and save a WAV with the original duration.',
            h1: 'Fade the beginning and end of an audio recording',
            introHeading: 'Soften the edges of a voice recording',
            intro: [
                'Try a two-second fade-in and a three-second fade-out on a 20-second clip. The volume rises over the first two seconds and starts falling at second 17. The exported WAV still runs for 20 seconds.',
                'Listen to the first and last words. If a syllable becomes too faint, shorten the fade on that side. Each duration is measured from its own end of the recording.',
            ],
            faq: [
                { q: 'Can I fade only the ending?', a: 'Set fade-in to zero and enter the number of seconds over which the ending should become quieter.' },
                { q: 'What if the fades overlap?', a: 'The lower gain applies where the fades meet. Shorten the fades to leave a section at its original level in the middle.' },
                { q: 'Will a fade remove background noise?', a: 'The effect adjusts the level at the edges. Noise elsewhere in the recording remains unchanged.' },
            ],
        },
    },
};
