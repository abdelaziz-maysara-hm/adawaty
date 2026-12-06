/**
 * Page copy for media, image-layout and calculator tools (0.5.166). Same rules as
 * scripts/seo-overrides.mjs: every statement comes from the tool's own code, and the
 * numbers on these pages were measured by scripts/tool-smoke/copy-claims-smoke.mjs
 * (media, GIF and image tools) or tests/product/copy-claims-calculators.integration.mjs
 * (the three calculators). The Arabic and English texts are written separately.
 */
export const SEO_OVERRIDES_BATCH5_MEDIA = {
    'audio-speed-changer': {
        ar: {
            title: 'تغيير سرعة الصوت أونلاين: تسريع أو إبطاء ملف صوتي | أدواتي',
            description: 'سرّع ملفًا صوتيًا أو أبطئه من 0.25x إلى 3x داخل متصفحك واحصل على ملف WAV. لاحظ أن طبقة الصوت تتغير مع السرعة. بلا رفع للملف.',
            h1: 'تغيير سرعة الصوت',
            introHeading: 'كيف تغيّر الأداة سرعة الصوت',
            intro: [
                'اختر ملفًا صوتيًا (MP3 أو WAV أو OGG أو M4A أو AAC أو FLAC أو Opus أو WebM)، واكتب معامل السرعة بين 0.25 و3 (القيمة المبدئية 1.5)، واضغط الزر. يفك متصفحك الملف، وتُعاد عيّنات الصوت بالاستيفاء الخطي، فيقصر الملف عند التسريع ويطول عند الإبطاء، وينتج ملف WAV باسم adawaty-speed-changed-audio.wav.',
                'تتغير طبقة الصوت مع السرعة كما في شريط كاسيت يُسرَّع أو يُبطأ، فالتسريع يجعل الصوت أحدّ والإبطاء يجعله أغلظ؛ الأداة لا تحافظ على الطبقة. تظهر في النتيجة مدة الملف الجديد بصيغة د:ث، وتحتها معدل العيّنات وعدد القنوات وحجم الملف.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر الملف الصوتي.',
                        'اكتب معامل السرعة: أقل من 1 للإبطاء وأكثر من 1 للتسريع.',
                        'اضغط الزر ثم نزّل ملف WAV.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        'ملف مدته ثانيتان بمعامل 2 يصبح ثانية واحدة (تظهر 0:01).',
                        'الملف نفسه بمعامل 0.5 يصبح 4 ثوانٍ (تظهر 0:04).',
                        'ملف مدته دقيقة بمعامل 1.5 يصبح 40 ثانية.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'الناتج WAV غير مضغوط، فحجمه أكبر من MP3 الأصلي، وكلما طال الملف زاد الحجم.',
                        'الملفات التي يعجز متصفحك عن فك ترميزها تُرفض برسالة.',
                        'لا يوجد تصحيح لطبقة الصوت ولا تغيير للسرعة بقيم خارج 0.25–3 في الواجهة.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أسرّع ملفًا صوتيًا؟',
                    a: 'اختر الملف واكتب معاملًا أكبر من 1، مثل 1.5 أو 2، واضغط الزر. تحصل على ملف WAV أقصر بالنسبة نفسها.',
                },
                {
                    q: 'هل تتغير نبرة الصوت عند التسريع؟',
                    a: 'نعم. تتغير طبقة الصوت مع السرعة، فيصير الصوت أحدّ عند التسريع وأغلظ عند الإبطاء.',
                },
                {
                    q: 'بأي صيغة يخرج الملف؟',
                    a: 'بصيغة WAV دائمًا. إن أردت MP3 فحوّله بعد ذلك بأداة تحويل الصوت.',
                },
                {
                    q: 'هل يُرفع ملفي إلى خادم؟',
                    a: 'لا. يُفك الملف ويُعالج في متصفحك.',
                },
            ],
        },
        en: {
            title: 'Audio Speed Changer Online: Speed Up or Slow Down Audio | Adawaty',
            description: 'Speed up or slow down an audio file from 0.25x to 3x in your browser and get a WAV file. Note that pitch changes with speed. Nothing is uploaded.',
            h1: 'Audio Speed Changer',
            introHeading: 'How the tool changes audio speed',
            intro: [
                'Choose an audio file (MP3, WAV, OGG, M4A, AAC, FLAC, Opus or WebM), type a speed factor between 0.25 and 3 (the starting value is 1.5) and press the button. Your browser decodes the file and the samples are resampled with linear interpolation, so the file gets shorter when sped up and longer when slowed down. The result is a WAV file named adawaty-speed-changed-audio.wav.',
                'Pitch changes with speed, as with a cassette tape played fast or slow: speeding up makes the voice higher and slowing down makes it deeper. The tool does not keep the pitch. The result shows the new length as m:ss, with the sample rate, channel count and file size underneath.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the audio file.',
                        'Type the speed factor: below 1 slows it down, above 1 speeds it up.',
                        'Press the button, then download the WAV file.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        'A 2-second file at factor 2 becomes 1 second (shown as 0:01).',
                        'The same file at 0.5 becomes 4 seconds (shown as 0:04).',
                        'A 1-minute file at 1.5 becomes 40 seconds.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The output is uncompressed WAV, so it is larger than an MP3 original, and the size grows with length.',
                        'Files your browser cannot decode are refused with a message.',
                        'There is no pitch correction, and the form accepts factors only from 0.25 to 3.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I speed up an audio file?',
                    a: 'Choose the file and type a factor above 1, such as 1.5 or 2, then press the button. You get a WAV file that is shorter by the same ratio.',
                },
                {
                    q: 'Does the pitch change when the speed changes?',
                    a: 'Yes. Pitch follows speed, so the voice gets higher when sped up and deeper when slowed down.',
                },
                {
                    q: 'What format is the output?',
                    a: 'Always WAV. If you want MP3, convert it afterwards with the audio format converter.',
                },
                {
                    q: 'Is my file uploaded to a server?',
                    a: 'No. The file is decoded and processed in your browser.',
                },
            ],
        },
    },

    'bass-booster': {
        ar: {
            title: 'تعزيز الباص أونلاين: رفع الترددات المنخفضة في ملف صوتي | أدواتي',
            description: 'ارفع الترددات المنخفضة في ملف صوتي بمقدار 3 أو 6 أو 12 ديسيبل بفلتر ffmpeg داخل متصفحك، واحصل على MP3 بجودة 192 كيلوبت. بلا رفع للملف.',
            h1: 'تعزيز الباص في الصوت',
            introHeading: 'ماذا يفعل تعزيز الباص هنا',
            intro: [
                'اختر ملفًا صوتيًا (MP3 أو WAV أو OGG أو M4A أو AAC أو FLAC أو Opus أو WebM) واختر مقدار التعزيز: 3 أو 6 أو 12 ديسيبل، ثم اضغط الزر. تطبّق الأداة فلتر bass في ffmpeg بتردد 110 هرتز، وهو فلتر «رف» يرفع الترددات الأخفض من هذا الحد.',
                'قيس الرفع على نغمات اختبار: عند اختيار 6 ديسيبل ارتفع مستوى نغمة 50 هرتز بنحو 5 ديسيبل، وارتفعت نغمة 110 هرتز بنحو 3 ديسيبل (نصف التعزيز عند حدّ الفلتر)، ولم يتغير مستوى نغمة 1000 هرتز تقريبًا. الناتج ملف MP3 بمعدل 192 كيلوبت في الثانية باسم adawaty-اسم-الملف-bass-boosted.mp3.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر الملف الصوتي.',
                        'اختر التعزيز: 3 أو 6 أو 12 ديسيبل.',
                        'اضغط الزر ثم نزّل ملف MP3.',
                    ],
                },
                {
                    heading: 'نصائح',
                    items: [
                        'ابدأ بـ 3 أو 6 ديسيبل؛ فالتعزيز الكبير على ملف عالي الصوت أصلًا قد يسبب تشويهًا.',
                        'سماعات الهاتف الصغيرة لا تُظهر الباص أصلًا، فاختبر على سماعة أو مكبر مناسب.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'التردد ثابت عند 110 هرتز ولا يمكن تغييره، ولا يوجد معادل (إيكولايزر).',
                        'الناتج دائمًا MP3 بمعدل 192 كيلوبت، فيُعاد ترميز الصوت حتى لو كان الأصل WAV أو FLAC.',
                        'التعزيز لا يضيف باصًا غير موجود في التسجيل؛ يرفع ما فيه فقط.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أزيد الباص في أغنية أو تسجيل؟',
                    a: 'اختر الملف واختر 3 أو 6 أو 12 ديسيبل واضغط الزر. تحصل على MP3 بترددات منخفضة أعلى.',
                },
                {
                    q: 'أي مقدار أختار؟',
                    a: 'ابدأ بـ 6 أو أقل. المقدار 12 ديسيبل قوي وقد يشوّه الملفات التي مستواها عالٍ أصلًا.',
                },
                {
                    q: 'هل يتأثر باقي الطيف الصوتي؟',
                    a: 'الفلتر يرفع الترددات المنخفضة فقط؛ في الاختبار لم يتغير مستوى نغمة 1000 هرتز تقريبًا.',
                },
                {
                    q: 'هل يُرفع ملفي إلى خادم؟',
                    a: 'لا. تتم المعالجة في متصفحك.',
                },
            ],
        },
        en: {
            title: 'Bass Booster Online: Boost Low Frequencies in an Audio File | Adawaty',
            description: 'Boost the low frequencies of an audio file by 3, 6 or 12 dB with an ffmpeg filter in your browser and get a 192 kbps MP3. Nothing is uploaded.',
            h1: 'Audio Bass Booster',
            introHeading: 'What the bass boost does here',
            intro: [
                'Choose an audio file (MP3, WAV, OGG, M4A, AAC, FLAC, Opus or WebM), choose the boost of 3, 6 or 12 dB and press the button. The tool applies ffmpeg\'s bass filter at 110 Hz, a shelf filter that lifts frequencies below that point.',
                'We measured the lift on test tones: at 6 dB a 50 Hz tone rose by about 5 dB, a 110 Hz tone by about 3 dB (half the boost at the filter\'s corner), and a 1000 Hz tone barely changed. The output is an MP3 at 192 kbps named adawaty-file-name-bass-boosted.mp3.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the audio file.',
                        'Choose the boost: 3, 6 or 12 dB.',
                        'Press the button, then download the MP3.',
                    ],
                },
                {
                    heading: 'Tips',
                    items: [
                        'Start with 3 or 6 dB; a large boost on a file that is already loud can distort.',
                        'Small phone speakers hardly reproduce bass at all, so check on headphones or a proper speaker.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The frequency is fixed at 110 Hz and cannot be changed; there is no equaliser.',
                        'The output is always a 192 kbps MP3, so audio is re-encoded even when the source is WAV or FLAC.',
                        'A boost cannot add bass that is not in the recording; it only lifts what is there.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I add more bass to a song or recording?',
                    a: 'Choose the file, pick 3, 6 or 12 dB and press the button. You get an MP3 with stronger low frequencies.',
                },
                {
                    q: 'Which amount should I choose?',
                    a: 'Start at 6 or lower. 12 dB is strong and may distort files that are already loud.',
                },
                {
                    q: 'Does it affect the rest of the spectrum?',
                    a: 'The filter lifts low frequencies only; in our test a 1000 Hz tone barely changed.',
                },
                {
                    q: 'Is my file uploaded to a server?',
                    a: 'No. It is processed in your browser.',
                },
            ],
        },
    },

    'gif-reverser': {
        ar: {
            title: 'عكس GIF أونلاين: شغّل الصورة المتحركة بالعكس | أدواتي',
            description: 'اعكس ترتيب إطارات ملف GIF متحرك لتُشغَّل من النهاية إلى البداية، مع لوحة ألوان جديدة وتكرار لا نهائي. داخل المتصفح بلا رفع للملف.',
            h1: 'عكس ملف GIF',
            introHeading: 'كيف يعكس الأداة صورة GIF',
            intro: [
                'اختر ملف GIF متحركًا واضغط الزر. تُقرأ الإطارات وتُرتَّب من الأخير إلى الأول بمحرك ffmpeg في متصفحك، ويُنشأ ملف GIF جديد بلوحة ألوان مولّدة له، ويتكرر إلى ما لا نهاية، ويُحفظ باسم الملف الأصلي مع -reversed، مثل cat-reversed.gif.',
                'اختُبرت الأداة على GIF من خمسة إطارات ملونة: خرجت الإطارات الخمسة نفسها بالترتيب المعكوس، والتكرار لا نهائي. تُقبل ملفات gif فقط (يُتحقق من امتداد الاسم).',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر ملف GIF.',
                        'اضغط الزر وانتظر انتهاء المعالجة.',
                        'نزّل الملف المعكوس.',
                    ],
                },
                {
                    heading: 'متى يفيد',
                    items: [
                        'صنع تأثير الرجوع للخلف في صورة متحركة قصيرة.',
                        'عمل حلقة «ذهاب وإياب»: اعكس الملف ثم الصق نسخة منه بعد الأصل في أداة أخرى.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'العكس يحتاج تحميل كل الإطارات في الذاكرة، فقد تفشل الملفات الطويلة أو الكبيرة على الأجهزة محدودة الذاكرة.',
                        'يُعاد بناء لوحة الألوان، فقد يختلف الحجم أو بعض الألوان قليلًا عن الأصل.',
                        'لا يُقبل غير GIF؛ لعكس فيديو استخدم أدوات الفيديو.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أعكس ملف GIF؟',
                    a: 'اختر الملف واضغط الزر. تحصل على GIF تُشغَّل إطاراته من الأخير إلى الأول ويتكرر بلا نهاية.',
                },
                {
                    q: 'هل يحافظ الناتج على تكرار الحركة؟',
                    a: 'نعم، يتكرر الناتج إلى ما لا نهاية.',
                },
                {
                    q: 'لماذا يفشل ملفي الطويل؟',
                    a: 'لأن العكس يحتاج إلى ذاكرة تتسع للإطارات كلها. جرّب قص الملف أو تصغيره أولًا.',
                },
                {
                    q: 'هل يُرفع الملف إلى خادم؟',
                    a: 'لا. تتم المعالجة في متصفحك.',
                },
            ],
        },
        en: {
            title: 'GIF Reverser Online: Play an Animated GIF Backwards | Adawaty',
            description: 'Reverse the frame order of an animated GIF so it plays from end to start, with a fresh colour palette and an endless loop. In your browser, no upload.',
            h1: 'GIF Reverser',
            introHeading: 'How the tool reverses a GIF',
            intro: [
                'Choose an animated GIF and press the button. The frames are read and put in order from last to first by ffmpeg in your browser, and a new GIF is made with a palette generated for it, looping forever and saved under the original name with -reversed added, such as cat-reversed.gif.',
                'We tested it on a five-frame colour GIF: the same five frames came out in reverse order, and the loop is endless. Only .gif files are accepted (the check is on the file name).',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the GIF file.',
                        'Press the button and wait for processing to finish.',
                        'Download the reversed file.',
                    ],
                },
                {
                    heading: 'When it helps',
                    items: [
                        'Making a rewind effect from a short animation.',
                        'Building a back-and-forth loop: reverse the file, then join a copy after the original in another tool.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Reversing needs all frames in memory, so long or large GIFs may fail on devices with little memory.',
                        'The palette is rebuilt, so the size or a few colours may differ slightly from the original.',
                        'Only GIF is accepted; to reverse a video, use the video tools.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I reverse a GIF?',
                    a: 'Choose the file and press the button. You get a GIF whose frames play from last to first and that loops forever.',
                },
                {
                    q: 'Does the output keep looping?',
                    a: 'Yes, the output loops forever.',
                },
                {
                    q: 'Why does my long file fail?',
                    a: 'Because reversing needs memory for all the frames. Try trimming or shrinking the GIF first.',
                },
                {
                    q: 'Is the file uploaded to a server?',
                    a: 'No. It is processed in your browser.',
                },
            ],
        },
    },

    'gif-speed-changer': {
        ar: {
            title: 'تغيير سرعة GIF أونلاين: تسريع أو إبطاء الصورة المتحركة | أدواتي',
            description: 'سرّع ملف GIF متحرك أو أبطئه من 0.25x إلى 4x مع تكرار لا نهائي، داخل متصفحك وبلا رفع للملف. يُحفظ الناتج باسم الملف مع -speed.',
            h1: 'تغيير سرعة GIF',
            introHeading: 'كيف تغيّر الأداة سرعة GIF',
            intro: [
                'اختر ملف GIF متحركًا واكتب معامل السرعة بين 0.25 و4 (1 يعني بلا تغيير)، ثم اضغط الزر. تقسم الأداة زمن عرض الإطارات على المعامل بمحرك ffmpeg، وتبني لوحة ألوان جديدة، وتحفظ الناتج متكررًا بلا نهاية باسم الملف الأصلي مع -speed، مثل cat-speed.gif.',
                'قيست النتيجة على GIF مدته ثانيتان وعشرون إطارًا: مع المعامل 2 صارت مدته نحو ثانية واحدة، ومع 0.5 صارت نحو أربع ثوانٍ. عند التسريع قد تُحذف بعض الإطارات للحفاظ على معدل إطارات منتظم، بينما يحتفظ الإبطاء بكل الإطارات ويطيل الفاصل بينها.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر ملف GIF.',
                        'اكتب المعامل: أقل من 1 للإبطاء وأكثر من 1 للتسريع.',
                        'اضغط الزر ونزّل الناتج.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        'GIF مدته ثانيتان بمعامل 2 يدور في نحو ثانية.',
                        'الملف نفسه بمعامل 0.5 يدور في نحو 4 ثوانٍ.',
                        'المعامل 1 يعيد بناء الملف بالسرعة نفسها، وقد يغيّر حجمه قليلًا.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'تُقبل ملفات GIF فقط.',
                        'يُعاد بناء لوحة الألوان، فقد يختلف الحجم عن الأصل.',
                        'التسريع الكبير قد يجعل الحركة متقطعة لحذف إطارات منها.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أسرّع ملف GIF؟',
                    a: 'اختر الملف واكتب معاملًا أكبر من 1، مثل 2، واضغط الزر. يخرج GIF أقصر زمنًا ومتكررًا.',
                },
                {
                    q: 'كيف أبطئ GIF؟',
                    a: 'اكتب معاملًا أقل من 1، مثل 0.5، فيطول الزمن بين الإطارات ويطول الملف.',
                },
                {
                    q: 'هل يظل الناتج متكررًا؟',
                    a: 'نعم، يتكرر بلا نهاية.',
                },
                {
                    q: 'هل يُرفع الملف إلى خادم؟',
                    a: 'لا. تتم المعالجة في متصفحك.',
                },
            ],
        },
        en: {
            title: 'GIF Speed Changer Online: Speed Up or Slow Down a GIF | Adawaty',
            description: 'Speed up or slow down an animated GIF from 0.25x to 4x with an endless loop, in your browser with no upload. The result is saved with -speed after the name.',
            h1: 'GIF Speed Changer',
            introHeading: 'How the tool changes GIF speed',
            intro: [
                'Choose an animated GIF, type a speed factor between 0.25 and 4 (1 means no change) and press the button. The tool divides the frame timing by the factor with ffmpeg, builds a new palette and saves the result looping forever under the original name with -speed added, such as cat-speed.gif.',
                'We measured it on a two-second, 20-frame GIF: at factor 2 it ran for about one second, and at 0.5 for about four. When speeding up, some frames may be dropped to keep a steady frame rate, while slowing down keeps every frame and lengthens the gap between them.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the GIF file.',
                        'Type the factor: below 1 slows it down, above 1 speeds it up.',
                        'Press the button and download the result.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        'A two-second GIF at factor 2 runs for about one second.',
                        'The same file at 0.5 runs for about 4 seconds.',
                        'Factor 1 rebuilds the file at the same speed and may change its size slightly.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Only GIF files are accepted.',
                        'The palette is rebuilt, so the size may differ from the original.',
                        'A large speed-up can look choppy because frames are dropped.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I speed up a GIF?',
                    a: 'Choose the file, type a factor above 1 such as 2 and press the button. The GIF comes out shorter and looping.',
                },
                {
                    q: 'How do I slow a GIF down?',
                    a: 'Type a factor below 1 such as 0.5. The time between frames grows and the file runs longer.',
                },
                {
                    q: 'Does the output keep looping?',
                    a: 'Yes, it loops forever.',
                },
                {
                    q: 'Is the file uploaded to a server?',
                    a: 'No. It is processed in your browser.',
                },
            ],
        },
    },

    'image-batch-processor': {
        ar: {
            title: 'معالجة الصور دفعة واحدة: تصغير وتحويل وتدوير حتى 30 صورة | أدواتي',
            description: 'عالج حتى 30 صورة JPG أو PNG أو WebP معًا: عرض أقصى، تحويل الصيغة، جودة، سطوع وتباين وتشبع، تدرج رمادي وتدوير. تنزيل ZIP واحد، بلا رفع.',
            h1: 'معالج الصور بالدفعة',
            introHeading: 'ماذا تفعل بالصور دفعة واحدة',
            intro: [
                'اختر حتى 30 صورة بصيغة JPG أو PNG أو WebP، واضبط الإعدادات مرة واحدة تُطبَّق على كل الصور، ثم اضغط الزر. الإعدادات: العرض الأقصى بالبكسل (0 يعني إبقاء الأصل، والتصغير فقط دون تكبير)، وصيغة الإخراج (الأصلية أو WebP أو JPG أو PNG)، والجودة (القيمة المبدئية 85)، والسطوع والتباين من 25 إلى 200، والتشبع من 0 إلى 200، والتدرج الرمادي، والتدوير 0 أو 90 أو 180 أو 270 درجة.',
                'تُجمَّع النتائج في ملف adawaty-processed-images.zip تحمل صوره الاسم الأصلي مع -processed، مثل photo-processed.webp. تُجرى المعالجة كلها في متصفحك فلا تُرفع الصور. اختُبر على ثلاث صور: عرض أقصى 100 وWebP ورمادي وتدوير 90 فخرجت الصور الثلاث بحجم 75×100 بكسل وبالاسم المذكور.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر الصور (حتى 30).',
                        'اضبط العرض الأقصى والصيغة والجودة والتعديلات المطلوبة؛ اترك ما لا تريده على قيمته المبدئية.',
                        'اضغط الزر ونزّل ملف ZIP.',
                    ],
                },
                {
                    heading: 'مثال محسوب',
                    items: [
                        'صورة 1600×1200 بعرض أقصى 100 تصبح 100×75، وبعد تدوير 90 درجة تصبح 75×100.',
                        'صورة عرضها 80 بكسل لا تُكبَّر عند عرض أقصى 100؛ الأداة تصغّر فقط.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'الحد الأقصى 30 صورة في الدفعة، وأكثر من ذلك يُرفض برسالة.',
                        'تُقبل JPG وPNG وWebP فقط.',
                        'الجودة تؤثر في JPG وWebP؛ أما PNG فلا يفقد جودة بالمعنى المعتاد.',
                        'التعديلات اللونية تعتمد على مرشحات متصفحك، فقد تختلف قليلًا من متصفح لآخر.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أصغّر عدة صور دفعة واحدة؟',
                    a: 'اختر الصور واكتب العرض الأقصى بالبكسل واضغط الزر. تُصغَّر كل صورة بنسبة أبعادها وتُنزَّل كلها في ملف ZIP.',
                },
                {
                    q: 'هل أستطيع تحويل صيغة الصور كلها معًا؟',
                    a: 'نعم، اختر WebP أو JPG أو PNG. وخيار «الأصلية» يُبقي JPG وPNG وWebP كما هي.',
                },
                {
                    q: 'كم صورة تقبل الأداة؟',
                    a: 'حتى 30 صورة في المرة الواحدة.',
                },
                {
                    q: 'هل تُرفع صوري إلى خادم؟',
                    a: 'لا. كل العمليات تتم في متصفحك.',
                },
            ],
        },
        en: {
            title: 'Batch Image Processor: Resize and Convert 30 Images | Adawaty',
            description: 'Process up to 30 JPG, PNG or WebP images together: max width, format, quality, brightness, contrast, saturation, greyscale and rotation. One ZIP, no upload.',
            h1: 'Batch Image Processor',
            introHeading: 'What you can do to many images at once',
            intro: [
                'Choose up to 30 images in JPG, PNG or WebP, set the options once so they apply to every image, and press the button. The options are: maximum width in pixels (0 keeps the original, and images are only scaled down, never up), output format (original, WebP, JPG or PNG), quality (starting at 85), brightness and contrast from 25 to 200, saturation from 0 to 200, greyscale, and rotation of 0, 90, 180 or 270 degrees.',
                'The results are bundled into adawaty-processed-images.zip, with each image keeping its name plus -processed, such as photo-processed.webp. Everything runs in your browser, so the images are not uploaded. We tested it on three images with a max width of 100, WebP, greyscale and a 90-degree rotation: all three came out at 75 x 100 pixels with the names above.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the images (up to 30).',
                        'Set the maximum width, format, quality and any adjustments; leave what you do not need at its starting value.',
                        'Press the button and download the ZIP file.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        'A 1600 x 1200 image with a max width of 100 becomes 100 x 75, and after a 90-degree rotation 75 x 100.',
                        'An image 80 pixels wide is not enlarged by a max width of 100; the tool only scales down.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The batch limit is 30 images; more than that is refused with a message.',
                        'Only JPG, PNG and WebP are accepted.',
                        'Quality affects JPG and WebP; PNG is lossless in the usual sense.',
                        'The colour adjustments use your browser\'s filters, so they may differ slightly between browsers.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I resize many images at once?',
                    a: 'Choose the images, type the maximum width in pixels and press the button. Each image is scaled with its proportions kept and all are downloaded in one ZIP.',
                },
                {
                    q: 'Can I convert the format of all the images together?',
                    a: 'Yes, choose WebP, JPG or PNG. The Original option keeps JPG, PNG and WebP as they are.',
                },
                {
                    q: 'How many images does it accept?',
                    a: 'Up to 30 at a time.',
                },
                {
                    q: 'Are my images uploaded to a server?',
                    a: 'No. Everything runs in your browser.',
                },
            ],
        },
    },

    'video-contact-sheet-generator': {
        ar: {
            title: 'صانع لوحة لقطات الفيديو: شبكة صور مصغرة من الفيديو | أدواتي',
            description: 'أنشئ صورة واحدة تضم من 4 إلى 16 لقطة موزعة بالتساوي على فيديو MP4 أو WebM أو MOV، بأعمدة وعرض لقطة تختارهما. ناتج JPG داخل متصفحك بلا رفع.',
            h1: 'صانع لوحة لقطات الفيديو',
            introHeading: 'كيف تُبنى لوحة اللقطات',
            intro: [
                'اختر فيديو MP4 أو WebM أو MOV، واضبط عدد اللقطات (من 4 إلى 16، والمبدئي 9) وعدد الأعمدة (من 2 إلى 4، والمبدئي 3) وعرض اللقطة (من 160 إلى 960 بكسل، والمبدئي 480)، ثم اضغط الزر. تُؤخذ اللقطات من نقاط متساوية البعد على طول الفيديو بحيث لا تقع لقطة على أول إطار ولا على آخره: لفيديو مدته 10 دقائق وتسع لقطات تُؤخذ كل دقيقة، عند الدقيقة 1 و2 حتى 9.',
                'تُرتَّب اللقطات في شبكة بينها فجوة 10 بكسل على خلفية داكنة، ويُحفظ الناتج JPG بجودة 0.9 باسم adawaty-video-contact-sheet.jpg. اختُبر على فيديو بنسبة 4:3 بإعدادات المبدئية فخرجت صورة 1480×1120 بكسل (3 أعمدة × 480 مع 4 فجوات، و3 صفوف × 360).',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر ملف الفيديو.',
                        'اضبط عدد اللقطات والأعمدة وعرض اللقطة.',
                        'اضغط الزر وشاهد المعاينة ثم نزّل الصورة.',
                    ],
                },
                {
                    heading: 'مثال محسوب',
                    items: [
                        'تسع لقطات في 3 أعمدة بعرض 480 لفيديو 4:3: ارتفاع اللقطة 360، فالعرض الكلي 3×480 + 4×10 = 1480 والارتفاع 3×360 + 4×10 = 1120.',
                        'إن زاد عدد الأعمدة عن عدد اللقطات فُرض عدد الأعمدة ليساوي عدد اللقطات.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'تُقبل MP4 وWebM وMOV فقط، ويجب أن يستطيع متصفحك تشغيل الفيديو.',
                        'لا تُكتب أوقات اللقطات على الصورة.',
                        'تُختار نقاط اللقطات تلقائيًا ولا يمكن تحديد لحظات بعينها.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أصنع صورة مصغرات من فيديو؟',
                    a: 'اختر الفيديو وعدد اللقطات واضغط الزر. تحصل على صورة JPG واحدة فيها اللقطات في شبكة.',
                },
                {
                    q: 'من أين تؤخذ اللقطات؟',
                    a: 'من نقاط متساوية البعد على طول الفيديو، دون أول إطار وآخر إطار.',
                },
                {
                    q: 'أي صيغ فيديو تُقبل؟',
                    a: 'MP4 وWebM وMOV، بشرط أن يشغّلها متصفحك.',
                },
                {
                    q: 'هل يُرفع الفيديو إلى خادم؟',
                    a: 'لا. يُقرأ الفيديو وتُلتقط اللقطات في متصفحك.',
                },
            ],
        },
        en: {
            title: 'Video Contact Sheet Generator: A Thumbnail Grid From Video | Adawaty',
            description: 'Make one image with 4 to 16 frames spread evenly across an MP4, WebM or MOV video, with the columns and frame width you choose. JPG output, no upload.',
            h1: 'Video Contact Sheet Generator',
            introHeading: 'How the contact sheet is built',
            intro: [
                'Choose an MP4, WebM or MOV video, set the number of frames (4 to 16, starting at 9), the columns (2 to 4, starting at 3) and the frame width (160 to 960 pixels, starting at 480), then press the button. Frames are taken at evenly spaced points along the video, never on the very first or last frame: for a 10-minute video with nine frames you get one every minute, at minute 1, 2 and on to 9.',
                'The frames are laid out in a grid with a 10-pixel gap on a dark background, and the result is saved as a JPG at 0.9 quality named adawaty-video-contact-sheet.jpg. We tested it on a 4:3 video with the starting settings and got an image of 1480 x 1120 pixels (3 columns of 480 plus 4 gaps, and 3 rows of 360).',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the video file.',
                        'Set the number of frames, the columns and the frame width.',
                        'Press the button, look at the preview and download the image.',
                    ],
                },
                {
                    heading: 'Worked example',
                    items: [
                        'Nine frames in 3 columns at width 480 on a 4:3 video: each frame is 360 tall, so the total width is 3 x 480 + 4 x 10 = 1480 and the height is 3 x 360 + 4 x 10 = 1120.',
                        'If the columns exceed the number of frames, the columns are reduced to the number of frames.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Only MP4, WebM and MOV are accepted, and your browser must be able to play the video.',
                        'Timestamps are not written on the image.',
                        'The frame points are chosen automatically; you cannot pick particular moments.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I make a thumbnail image from a video?',
                    a: 'Choose the video and the number of frames and press the button. You get one JPG with the frames laid out in a grid.',
                },
                {
                    q: 'Where are the frames taken from?',
                    a: 'From evenly spaced points along the video, excluding the first and last frame.',
                },
                {
                    q: 'Which video formats work?',
                    a: 'MP4, WebM and MOV, as long as your browser can play them.',
                },
                {
                    q: 'Is the video uploaded to a server?',
                    a: 'No. The video is read and the frames are captured in your browser.',
                },
            ],
        },
    },

    'grid-maker': {
        ar: {
            title: 'صانع الشبكة: دمج الصور في صورة واحدة بأعمدة وخلايا مربعة | أدواتي',
            description: 'ادمج صورتين أو أكثر في شبكة واحدة PNG: اختر عدد الأعمدة (1–10) وحجم الخلية (50–1000 بكسل). تُقصّ كل صورة لتملأ خلية مربعة. داخل المتصفح.',
            h1: 'صانع شبكة الصور',
            introHeading: 'كيف تُرتَّب الصور في الشبكة',
            intro: [
                'اختر صورتين على الأقل (JPG أو PNG أو WebP)، واضبط عدد الأعمدة (من 1 إلى 10، والمبدئي 3) وحجم الخلية بالبكسل (من 50 إلى 1000، والمبدئي 300)، ثم اضغط الزر. تُرتَّب الصور بالترتيب الذي اخترتها به، من أعلى اليسار صفًا بصف، وتُقصّ كل صورة من المنتصف لتملأ خلية مربعة، فلا تُشوَّه نسبتها.',
                'بين الخلايا فجوة 8 بكسل على خلفية بيضاء، والناتج PNG باسم adawaty-image-grid.png. تظهر في النتيجة أبعاد الصورة وعدد الصور. اختُبرت الأداة بست صور وثلاثة أعمدة وخلية 300: خرجت صورة 916×608 بكسل.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر الصور بالترتيب الذي تريده (صورتان على الأقل).',
                        'اضبط عدد الأعمدة وحجم الخلية.',
                        'اضغط الزر ونزّل صورة الشبكة.',
                    ],
                },
                {
                    heading: 'مثال محسوب',
                    items: [
                        'ست صور في 3 أعمدة بخلية 300: العرض 3×300 + 2×8 = 916 والارتفاع صفان 2×300 + 8 = 608.',
                        'اختيار صورة واحدة فقط يُرفض برسالة «اختر صورتين على الأقل».',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'القص من المنتصف قد يقطع أطراف الصور غير المربعة.',
                        'الفجوة 8 بكسل والخلفية البيضاء ثابتتان.',
                        'الخلايا المتبقية في الصف الأخير تبقى بيضاء.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أدمج عدة صور في صورة واحدة؟',
                    a: 'اختر الصور واضبط عدد الأعمدة وحجم الخلية واضغط الزر. تحصل على صورة PNG واحدة فيها الصور في شبكة.',
                },
                {
                    q: 'لماذا تُقص صوري؟',
                    a: 'لأن كل خلية مربعة، فتُقص الصورة من المنتصف لتملأها بدل أن تتشوه نسبتها.',
                },
                {
                    q: 'كم صورة أحتاج؟',
                    a: 'صورتان على الأقل.',
                },
                {
                    q: 'هل تُرفع الصور إلى خادم؟',
                    a: 'لا. تُركَّب الشبكة في متصفحك.',
                },
            ],
        },
        en: {
            title: 'Grid Maker: Combine Images Into One Square Grid | Adawaty',
            description: 'Combine two or more images into one PNG grid: choose the columns (1 to 10) and the cell size (50 to 1000 px). Each image is cropped to fill a square.',
            h1: 'Image Grid Maker',
            introHeading: 'How images are arranged in the grid',
            intro: [
                'Choose at least two images (JPG, PNG or WebP), set the number of columns (1 to 10, starting at 3) and the cell size in pixels (50 to 1000, starting at 300), then press the button. Images are placed in the order you selected them, from the top left, row by row, and each is cropped from its centre to fill a square cell, so its proportions are not distorted.',
                'There is an 8-pixel gap between cells on a white background, and the result is a PNG named adawaty-image-grid.png. The result shows the dimensions and the number of images. We tested six images with three columns and a 300-pixel cell: the image came out at 916 x 608 pixels.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the images in the order you want (at least two).',
                        'Set the number of columns and the cell size.',
                        'Press the button and download the grid image.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        'Six images in 3 columns with a 300 cell: the width is 3 x 300 + 2 x 8 = 916 and the height, two rows, is 2 x 300 + 8 = 608.',
                        'Choosing only one image is refused with "Choose at least two images".',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Centre cropping can cut the edges of images that are not square.',
                        'The 8-pixel gap and the white background are fixed.',
                        'Unused cells in the last row stay white.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I combine several images into one?',
                    a: 'Choose the images, set the columns and cell size and press the button. You get one PNG with the images in a grid.',
                },
                {
                    q: 'Why are my images cropped?',
                    a: 'Because each cell is square, so an image is cropped from the centre to fill it instead of being stretched.',
                },
                {
                    q: 'How many images do I need?',
                    a: 'At least two.',
                },
                {
                    q: 'Are the images uploaded to a server?',
                    a: 'No. The grid is composed in your browser.',
                },
            ],
        },
    },

    'image-blur-tool': {
        ar: {
            title: 'تمويه الصورة أونلاين: طمس صورة JPG أو PNG أو WebP | أدواتي',
            description: 'موّه صورة بنصف قطر من 1 إلى 50 بكسل داخل متصفحك واحصل على صورة بنفس الصيغة والأبعاد. لا ترفع الصورة. الاسم الناتج: اسم-الصورة-blurred.',
            h1: 'أداة تمويه الصور',
            introHeading: 'كيف تموّه الأداة الصورة',
            intro: [
                'اختر صورة JPG أو PNG أو WebP، واكتب نصف قطر التمويه بالبكسل (من 1 إلى 50، والمبدئي 8)، ثم اضغط الزر. تطبّق الأداة مرشح التمويه في متصفحك على الصورة كلها، وتخرج الصورة بنفس صيغة الأصل ونفس أبعاده، باسم الأصل مع -blurred، مثل a-blurred.jpg، وتظهر معاينة وأبعاد الصورة وحجمها بالكيلوبايت.',
                'اختُبرت على صورة 320×240 بنصف قطر 8: بقي المقاس 320×240 وانخفض متوسط حدة الحواف في الصورة بأكثر من النصف. نصف القطر يُحسب بوحدات بكسل الصورة نفسها، فالقيمة نفسها تبدو أخف على صورة كبيرة منها على صورة صغيرة.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر الصورة.',
                        'اكتب نصف القطر: رقم صغير لتمويه خفيف وكبير لتمويه قوي.',
                        'اضغط الزر وشاهد المعاينة ثم نزّل الصورة.',
                    ],
                },
                {
                    heading: 'متى يصلح',
                    items: [
                        'تجهيز صورة خلفية ناعمة.',
                        'إخفاء تفاصيل غير مهمة في صورة.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'التمويه يشمل الصورة كلها؛ لا يوجد تمويه لمنطقة محددة.',
                        'لا تعتمد على التمويه الخفيف لإخفاء معلومات حساسة كنص أو رقم؛ قد يبقى مقروءًا. غطِّ المنطقة بدلًا من تمويهها.',
                        'تُقبل JPG وPNG وWebP فقط.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أموّه صورة؟',
                    a: 'اختر الصورة واكتب نصف قطر التمويه واضغط الزر. تحصل على صورة مموهة بنفس الأبعاد والصيغة.',
                },
                {
                    q: 'هل أستطيع تمويه جزء من الصورة؟',
                    a: 'لا. يُموَّه الصورة كلها.',
                },
                {
                    q: 'هل تتغير أبعاد الصورة؟',
                    a: 'لا. تبقى الأبعاد والصيغة كما في الأصل.',
                },
                {
                    q: 'هل تُرفع صورتي إلى خادم؟',
                    a: 'لا. تتم المعالجة في متصفحك.',
                },
            ],
        },
        en: {
            title: 'Blur Image Online: Blur a JPG, PNG or WebP Photo | Adawaty',
            description: 'Blur an image with a radius of 1 to 50 pixels in your browser and get a picture of the same format and size. Not uploaded. Saved as name-blurred.',
            h1: 'Image Blur Tool',
            introHeading: 'How the tool blurs an image',
            intro: [
                'Choose a JPG, PNG or WebP image, type the blur radius in pixels (1 to 50, starting at 8) and press the button. The tool applies the browser\'s blur filter to the whole picture, and the result keeps the original format and dimensions, named after the original with -blurred added, such as a-blurred.jpg, with a preview, the image size and the file size in KB.',
                'We tested it on a 320 x 240 image with radius 8: the size stayed 320 x 240 and the average edge strength dropped by more than half. The radius is measured in the image\'s own pixels, so the same value looks lighter on a large photo than on a small one.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the image.',
                        'Type the radius: a small number for a light blur and a large one for a strong blur.',
                        'Press the button, look at the preview and download the image.',
                    ],
                },
                {
                    heading: 'When it helps',
                    items: [
                        'Preparing a soft background image.',
                        'Hiding unimportant detail in a picture.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The blur covers the whole image; there is no blur for a chosen area.',
                        'Do not rely on a light blur to hide sensitive information such as text or a number; it may stay readable. Cover the area instead of blurring it.',
                        'Only JPG, PNG and WebP are accepted.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I blur an image?',
                    a: 'Choose the image, type the blur radius and press the button. You get a blurred picture of the same size and format.',
                },
                {
                    q: 'Can I blur just part of the image?',
                    a: 'No. The whole image is blurred.',
                },
                {
                    q: 'Do the dimensions change?',
                    a: 'No. The dimensions and format stay as in the original.',
                },
                {
                    q: 'Is my image uploaded to a server?',
                    a: 'No. It is processed in your browser.',
                },
            ],
        },
    },

    'shipping-dimensional-weight-calculator': {
        ar: {
            title: 'حاسبة الوزن الحجمي للشحن: الطول × العرض × الارتفاع ÷ المعامل | أدواتي',
            description: 'احسب الوزن الحجمي لطرد بالكيلوغرام: الطول × العرض × الارتفاع بالسنتيمتر مقسومًا على معامل الشركة، مثل 5000 أو 6000. 40×30×20 يساوي 4.8 كغ.',
            h1: 'حاسبة الوزن الحجمي للشحن',
            introHeading: 'كيف يُحسب الوزن الحجمي',
            intro: [
                'اكتب طول الطرد وعرضه وارتفاعه بالسنتيمتر، ثم المعامل (القيمة المبدئية 5000)، واضغط الزر. الناتج هو الطول × العرض × الارتفاع ÷ المعامل بالكيلوغرام، ويُعرض بمنزلتين عشريتين كحد أقصى. أغلب شركات الشحن تحاسب على الأكبر من الوزن الفعلي والوزن الحجمي، لذلك يلزمك وزن طردك الفعلي أيضًا للمقارنة.',
                'المعامل تحدده شركة الشحن، ويشيع 5000 و6000 للسنتيمتر، فاسأل شركتك عن معاملها. الأداة لا تعرف الشركة ولا تقرّب إلى شرائح الوزن عندها، فتعطيك الحساب الرياضي فقط.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب الطول والعرض والارتفاع بالسنتيمتر.',
                        'اكتب معامل شركة الشحن (5000 أو 6000 مثلًا).',
                        'اضغط الزر وقارن الناتج بوزن الطرد الفعلي.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        '40×30×20 ÷ 5000 = 4.8 كغ.',
                        '50×40×30 ÷ 6000 = 10 كغ.',
                        '35×25×15 ÷ 5000 = 2.625، ويظهر 2.63 كغ.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'الناتج معنون بالكيلوغرام، فأدخل الأبعاد بالسنتيمتر ومعاملًا مخصصًا لها؛ معاملات البوصة والرطل تعطي رقمًا لا يطابق هذا العنوان.',
                        'لا تقرّب الأداة إلى نصف كيلو أو كيلو كاملة كما تفعل بعض الشركات، ولا تقارن بالوزن الفعلي.',
                        'تختلف قواعد الشركات، فراجع شروط شركتك قبل الاعتماد على الناتج.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحسب الوزن الحجمي لطرد؟',
                    a: 'اضرب الطول في العرض في الارتفاع بالسنتيمتر واقسم على المعامل. الأداة تفعل ذلك وتعرض الناتج بالكيلوغرام.',
                },
                {
                    q: 'ما معامل الوزن الحجمي؟',
                    a: 'رقم تحدده شركة الشحن، ويشيع 5000 و6000 للسنتيمتر.',
                },
                {
                    q: 'هل تحاسب الشركة على الوزن الحجمي أم الفعلي؟',
                    a: 'غالبًا على الأكبر منهما، لكن القاعدة تخص كل شركة. الأداة تحسب الحجمي فقط فقارنه بالفعلي بنفسك.',
                },
                {
                    q: 'هل تقرّب الأداة الناتج؟',
                    a: 'تعرضه بمنزلتين عشريتين كحد أقصى فقط، ولا تقرّب إلى شرائح الشركات.',
                },
            ],
        },
        en: {
            title: 'Shipping Dimensional Weight Calculator: L x W x H / Divisor | Adawaty',
            description: 'Calculate a parcel\'s dimensional weight in kg: length x width x height in cm divided by the carrier\'s divisor, such as 5000 or 6000. 40 x 30 x 20 gives 4.8 kg.',
            h1: 'Shipping Dimensional Weight Calculator',
            introHeading: 'How dimensional weight is calculated',
            intro: [
                'Enter the parcel\'s length, width and height in centimetres, then the divisor (starting at 5000), and press the button. The result is length x width x height / divisor in kilograms, shown with at most two decimals. Most carriers charge on the larger of the actual weight and the dimensional weight, so you need your parcel\'s real weight as well to compare.',
                'The divisor is set by the carrier, and 5000 and 6000 are common for centimetres, so ask your carrier for theirs. The tool does not know the carrier and does not round to its weight bands; it gives you the arithmetic only.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Enter the length, width and height in centimetres.',
                        'Enter your carrier\'s divisor (such as 5000 or 6000).',
                        'Press the button and compare the result with the parcel\'s actual weight.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        '40 x 30 x 20 / 5000 = 4.8 kg.',
                        '50 x 40 x 30 / 6000 = 10 kg.',
                        '35 x 25 x 15 / 5000 = 2.625, shown as 2.63 kg.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The result is labelled in kilograms, so enter centimetres and a divisor meant for them; inch and pound divisors give a number that does not match that label.',
                        'The tool does not round up to half or whole kilos as some carriers do, and it does not compare with the actual weight.',
                        'Carrier rules differ, so check your carrier\'s terms before relying on the result.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I calculate the dimensional weight of a parcel?',
                    a: 'Multiply length by width by height in centimetres and divide by the divisor. The tool does this and shows the result in kilograms.',
                },
                {
                    q: 'What is the dimensional weight divisor?',
                    a: 'A number set by the carrier; 5000 and 6000 are common for centimetres.',
                },
                {
                    q: 'Does the carrier charge for dimensional or actual weight?',
                    a: 'Usually the larger of the two, but the rule belongs to each carrier. The tool calculates only the dimensional figure, so compare it with the actual weight yourself.',
                },
                {
                    q: 'Does the tool round the result?',
                    a: 'It only shows at most two decimals and does not round to a carrier\'s bands.',
                },
            ],
        },
    },

    'electricity-cost-calculator': {
        ar: {
            title: 'حاسبة تكلفة الكهرباء لجهاز: الواط × الساعات × الأيام × السعر | أدواتي',
            description: 'احسب تكلفة تشغيل جهاز كهربائي: القدرة بالواط والساعات يوميًا وعدد الأيام وسعر الكيلوواط ساعة. مثال: 1500 واط 4 ساعات 30 يومًا = 180 كيلوواط ساعة.',
            h1: 'حاسبة تكلفة الكهرباء',
            introHeading: 'كيف تُحسب تكلفة تشغيل الجهاز',
            intro: [
                'اكتب قدرة الجهاز بالواط (تجدها على ملصقه)، وساعات التشغيل يوميًا (من 0 إلى 24)، وعدد الأيام (من 1 إلى 366)، وسعر الكيلوواط ساعة عندك، ثم اضغط الزر. التكلفة = (الواط ÷ 1000) × الساعات × الأيام × السعر، ويظهر أسفلها الاستهلاك بالكيلوواط ساعة.',
                'بالقيم المبدئية: 1500 واط لمدة 4 ساعات يوميًا طوال 30 يومًا يستهلك 180 كيلوواط ساعة، وبسعر 1.5 تكون التكلفة 270. والجهاز 100 واط يعمل 24 ساعة طوال 366 يومًا يستهلك 878.4 كيلوواط ساعة. العملة هي عملة السعر الذي تكتبه، ولا تضيف الأداة رمز عملة.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب قدرة الجهاز بالواط.',
                        'اكتب ساعات التشغيل يوميًا وعدد الأيام.',
                        'اكتب سعر الكيلوواط ساعة من فاتورتك.',
                        'اضغط الزر.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        '1500 واط × 4 ساعات × 30 يومًا = 180 كيلوواط ساعة؛ بسعر 1.5 للكيلوواط ساعة تكون التكلفة 270.',
                        '100 واط × 24 ساعة × 366 يومًا = 878.4 كيلوواط ساعة.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'تفترض الأداة سعرًا واحدًا للكيلوواط ساعة؛ لا تحسب الشرائح المتدرجة ولا الرسوم الثابتة أو الضرائب، فقد تختلف فاتورتك الفعلية.',
                        'تفترض أن الجهاز يسحب قدرته المكتوبة طوال التشغيل؛ أجهزة مثل الثلاجة والمكيف تعمل بقدرة متغيرة.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحسب تكلفة تشغيل جهاز كهربائي؟',
                    a: 'اضرب (الواط ÷ 1000) في ساعات التشغيل ثم الأيام ثم سعر الكيلوواط ساعة. الأداة تفعل ذلك وتعرض الاستهلاك أيضًا.',
                },
                {
                    q: 'من أين آخذ سعر الكيلوواط ساعة؟',
                    a: 'من فاتورة الكهرباء أو تعرفة شركة الكهرباء عندك. إن كانت لديك شرائح فاحسب كل شريحة على حدة.',
                },
                {
                    q: 'هل الناتج هو فاتورتي الفعلية؟',
                    a: 'لا، هو تقدير. لا تحسب الأداة الشرائح ولا الرسوم، وقد تختلف قدرة الجهاز الفعلية عن المكتوبة.',
                },
                {
                    q: 'ما عملة الناتج؟',
                    a: 'عملة السعر الذي كتبته؛ الأداة لا تضيف رمز عملة.',
                },
            ],
        },
        en: {
            title: 'Electricity Cost Calculator: Watts x Hours x Days x Rate | Adawaty',
            description: 'Work out what an appliance costs to run: power in watts, hours per day, number of days and price per kWh. Example: 1500 W, 4 h, 30 days = 180 kWh.',
            h1: 'Electricity Cost Calculator',
            introHeading: 'How an appliance\'s running cost is calculated',
            intro: [
                'Enter the appliance\'s power in watts (it is on its label), the hours it runs per day (0 to 24), the number of days (1 to 366) and your price per kWh, then press the button. Cost = (watts / 1000) x hours x days x price, and the consumption in kWh appears below it.',
                'With the starting values, 1500 W for 4 hours a day over 30 days uses 180 kWh, and at a price of 1.5 the cost is 270. A 100 W device running 24 hours for 366 days uses 878.4 kWh. The currency is that of the price you type; the tool adds no currency symbol.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Enter the appliance\'s power in watts.',
                        'Enter the hours of use per day and the number of days.',
                        'Enter the price per kWh from your bill.',
                        'Press the button.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        '1500 W x 4 hours x 30 days = 180 kWh; at 1.5 per kWh the cost is 270.',
                        '100 W x 24 hours x 366 days = 878.4 kWh.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The tool assumes one price per kWh; it does not apply tiered rates, fixed charges or taxes, so your actual bill may differ.',
                        'It assumes the appliance draws its labelled power the whole time it runs; a fridge or air conditioner draws a varying amount.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I calculate what an appliance costs to run?',
                    a: 'Multiply (watts / 1000) by the hours, then the days, then the price per kWh. The tool does this and shows the consumption too.',
                },
                {
                    q: 'Where do I find the price per kWh?',
                    a: 'On your electricity bill or your supplier\'s tariff. If you have tiers, calculate each tier separately.',
                },
                {
                    q: 'Is the result my actual bill?',
                    a: 'No, it is an estimate. The tool does not apply tiers or fees, and a device\'s real draw can differ from its label.',
                },
                {
                    q: 'What currency is the result in?',
                    a: 'The currency of the price you typed; the tool does not add a symbol.',
                },
            ],
        },
    },

    'business-days-calculator': {
        ar: {
            title: 'حاسبة أيام العمل بين تاريخين: عدّ الاثنين إلى الجمعة | أدواتي',
            description: 'احسب عدد أيام العمل (الاثنين إلى الجمعة) بين تاريخين شاملًا البداية والنهاية. العطلة السبت والأحد ولا تُخصم العطلات الرسمية. ديسمبر 2026 فيه 23 يومًا.',
            h1: 'حاسبة أيام العمل',
            introHeading: 'كيف تُحسب أيام العمل',
            intro: [
                'اختر تاريخ البداية وتاريخ النهاية واضغط الزر. تعدّ الأداة الأيام من الاثنين إلى الجمعة بين التاريخين، وتشمل تاريخ البداية وتاريخ النهاية معًا. إن أدخلت التاريخين معكوسين بُدِّل الترتيب تلقائيًا، فيبقى الناتج نفسه.',
                'العطلة الأسبوعية في الحساب هي السبت والأحد وثابتة؛ لذلك لا تناسب بلدًا عطلته الجمعة والسبت. ولا تُخصم العطلات الرسمية والأعياد، فاطرح عددها بنفسك. مثلًا من 1 إلى 31 ديسمبر 2026 يخرج 23 يوم عمل.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر تاريخ البداية.',
                        'اختر تاريخ النهاية.',
                        'اضغط الزر واقرأ عدد أيام العمل.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        'من 2026-12-01 إلى 2026-12-31: 23 يوم عمل.',
                        'من 2026-12-04 (جمعة) إلى 2026-12-05 (سبت): يوم عمل واحد.',
                        'من 2026-12-05 (سبت) إلى 2026-12-06 (أحد): صفر.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'الأيام المحسوبة هي الاثنين إلى الجمعة فقط، ولا يمكن تغيير أيام العطلة.',
                        'لا تُخصم العطلات الرسمية ولا الأعياد.',
                        'يُحسب التاريخان كلاهما؛ إن كنت تريد استبعاد يوم البداية فاطرح واحدًا إن كان يوم عمل.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحسب أيام العمل بين تاريخين؟',
                    a: 'اختر التاريخين واضغط الزر. تعدّ الأداة الاثنين إلى الجمعة شاملة البداية والنهاية.',
                },
                {
                    q: 'هل تُحسب العطلات الرسمية؟',
                    a: 'لا. لا تُخصم، فاطرحها بنفسك من الناتج.',
                },
                {
                    q: 'هل تناسب بلدًا عطلته الجمعة والسبت؟',
                    a: 'لا، فالعطلة المحسوبة هي السبت والأحد ولا تتغير.',
                },
                {
                    q: 'هل يهم ترتيب التاريخين؟',
                    a: 'لا. إن أدخلتهما معكوسين بُدِّل الترتيب تلقائيًا.',
                },
            ],
        },
        en: {
            title: 'Business Days Calculator: Monday to Friday Between Dates | Adawaty',
            description: 'Count the business days (Monday to Friday) between two dates, both ends included. The weekend is Saturday and Sunday; holidays are not removed.',
            h1: 'Business Days Calculator',
            introHeading: 'How business days are counted',
            intro: [
                'Pick a start date and an end date and press the button. The tool counts the days from Monday to Friday between the two dates, including both the start date and the end date. If you enter the dates the wrong way round they are swapped automatically, so the result is the same.',
                'The weekend in the calculation is Saturday and Sunday and is fixed, so it does not suit a country whose weekend is Friday and Saturday. Public holidays are not removed, so subtract them yourself. For example, 1 to 31 December 2026 gives 23 business days.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Pick the start date.',
                        'Pick the end date.',
                        'Press the button and read the number of business days.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        '2026-12-01 to 2026-12-31: 23 business days.',
                        '2026-12-04 (Friday) to 2026-12-05 (Saturday): 1 business day.',
                        '2026-12-05 (Saturday) to 2026-12-06 (Sunday): 0.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Only Monday to Friday are counted, and the weekend days cannot be changed.',
                        'Public holidays are not removed.',
                        'Both dates are counted; to exclude the start day, subtract one if it is a business day.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I count business days between two dates?',
                    a: 'Pick the two dates and press the button. The tool counts Monday to Friday including both ends.',
                },
                {
                    q: 'Are public holidays counted?',
                    a: 'They are not removed, so subtract them yourself from the result.',
                },
                {
                    q: 'Does it suit a country with a Friday and Saturday weekend?',
                    a: 'No. The weekend it uses is Saturday and Sunday and cannot change.',
                },
                {
                    q: 'Does the order of the dates matter?',
                    a: 'No. If you enter them the wrong way round they are swapped automatically.',
                },
            ],
        },
    },
};

// END OF FILE
