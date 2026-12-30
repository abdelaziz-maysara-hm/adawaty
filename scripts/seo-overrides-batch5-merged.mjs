/**
 * Page copy for the seven tools that absorbed near-duplicate pages in 0.5.166
 * (their old URLs 301-redirect here with the old settings preselected, see
 * worker/tool-redirects.js). Same rules as scripts/seo-overrides.mjs: every
 * statement below comes from the tool's own code (numbers in the examples were
 * run through it, and the file conversions were checked with
 * `npm run test:smoke:merged`); Arabic and English are written separately.
 */
export const SEO_OVERRIDES_BATCH5_MERGED = {
    'unit-converter': {
        ar: {
            title: 'محول الوحدات: الطول والوزن والحرارة والسرعة وأكثر | أدواتي',
            description: 'محول واحد لـ 21 فئة قياس: طول ووزن وحرارة ومساحة وحجم وسرعة وبيانات ووقت وضغط وطاقة وغيرها. اختر وحدتين من الفئة نفسها واحصل على النتيجة فورًا.',
            h1: 'محول الوحدات',
            introHeading: 'كيف يعمل محول الوحدات',
            intro: [
                'اكتب القيمة، ثم اختر الوحدة في قائمة «من». القائمة مقسمة حسب الفئة (الطول، الوزن، درجة الحرارة، المساحة، الحجم، السرعة، سعة البيانات، الوقت، الزوايا، الضغط، الطاقة، التسارع، القوة، القدرة، عزم الدوران، التردد، الكثافة، معدل التدفق، مقاييس الطبخ، سرعة نقل البيانات، شدة الاستضاءة)، وبعد اختيارها تقتصر قائمة «إلى» على وحدات الفئة نفسها. زر «بدّل الوحدتين» يعكس الاتجاه بنقرة.',
                'في كل الفئات عدا درجة الحرارة تُحوَّل القيمة إلى الوحدة الأساسية للفئة بمعامل ثابت ثم إلى الوحدة الهدف. أما المئوية وفهرنهايت وكلفن فتُحوَّل بمعادلاتها المعتادة. تظهر النتيجة بدقة حتى 10 منازل عشرية مع سطر يلخص التحويل مثل «100 km/h = 62.1371192237 mph». كانت لكل فئة صفحة مستقلة؛ فتح الرابط القديم يوصلك الآن إلى هذه الصفحة مع الوحدتين المعتادتين مختارتين.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب «القيمة» (يمكن أن تكون سالبة أو عشرية).',
                        'اختر وحدة «من»؛ فئتها تحدد الوحدات المتاحة في «إلى».',
                        'اختر وحدة «إلى» (أو استخدم «بدّل الوحدتين»).',
                        'اضغط الزر لتظهر القيمة المحوّلة وسطر التحويل.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        '1 ميل = 1.609344 كيلومتر، و100 كم/س = 62.1371192237 ميل/س.',
                        '100 درجة مئوية = 212 فهرنهايت، و300 كلفن = 80.33 فهرنهايت.',
                        '1 كيلوواط ساعة = 3,600 كيلوجول، و1 حصان ميكانيكي = 745.699872 واط.',
                        '1 كوب أمريكي = 236.5882365 ملليلتر، و1 جالون أمريكي = 3.785411784 لتر.',
                        '1 ميجابت/ث = 0.125 ميجابايت/ث.',
                    ],
                },
                {
                    heading: 'الحدود التي يجب معرفتها',
                    items: [
                        'سعة البيانات هنا ثنائية: 1 كيلوبايت = 1,024 بايت و1 جيجابايت = 1,024 ميجابايت. أما سرعة نقل البيانات فبمضاعفات عشرية (1 ميجابت = 1,000,000 بت).',
                        'الجالون والكوب والملعقة والباينت والكوارت أمريكية، والحصان هو الميكانيكي (745.699872 واط)، والطن هو الطن المتري.',
                        'لكل فئة وحدات محددة فقط؛ لا توجد مثلًا ياردة ولا ميل بحري ولا أسبوع ولا شهر ولا ستون. والتحويل بين فئتين مختلفتين مرفوض برسالة.',
                        'القيمة المدخلة بين ‎-10¹²‎ و10¹²، وتُقرَّب النتيجة إلى 10 منازل عشرية.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كم كيلومترًا في الميل؟',
                    a: 'الميل الواحد يساوي 1.609344 كيلومتر بالضبط، وبالعكس 1 كيلومتر يساوي 0.6213711922 ميل. اختر «ميل» في «من» و«كيلومتر» في «إلى».',
                },
                {
                    q: 'كيف أحوّل الدرجة المئوية إلى فهرنهايت؟',
                    a: 'اختر «درجة مئوية» في «من» و«فهرنهايت» في «إلى». المعادلة هي المئوية × 9/5 + 32، فتكون 100 مئوية = 212 فهرنهايت و0 مئوية = 32 فهرنهايت.',
                },
                {
                    q: 'هل 1 جيجابايت يساوي 1000 أم 1024 ميجابايت؟',
                    a: 'في هذه الأداة 1 جيجابايت = 1,024 ميجابايت (ثنائي). أما في فئة سرعة نقل البيانات فالمضاعفات عشرية، فكل 1 ميجابت/ث يساوي 0.125 ميجابايت/ث.',
                },
                {
                    q: 'لماذا لا أجد وحدة معينة مثل الياردة؟',
                    a: 'تضم الأداة الوحدات المذكورة في كل فئة فقط، ولا تحسب وحدات خارجها. يمكنك حسابها يدويًا من الوحدات القريبة، فالياردة مثلًا 3 أقدام.',
                },
                {
                    q: 'ماذا حدث لصفحات محول الطول ومحول الوزن وغيرها؟',
                    a: 'دُمجت كلها في هذه الصفحة. الروابط القديمة تُحوَّلك تلقائيًا إليها مع الوحدتين المعتادتين لتلك الفئة، ولا تتغير طريقة الحساب.',
                },
            ],
        },
        en: {
            title: 'Unit Converter: Length, Weight, Temperature, Speed and More | Adawaty',
            description: 'One converter for 21 measurement categories: length, weight, temperature, area, volume, speed, data, time, pressure, energy and more. Instant result.',
            h1: 'Unit Converter',
            introHeading: 'How the unit converter works',
            intro: [
                'Type a value and choose the unit in the From list. The list is grouped by category (length, weight, temperature, area, volume, speed, data storage, time, angle, pressure, energy, acceleration, force, power, torque, frequency, density, flow rate, cooking volume, data transfer rate, illuminance), and once you pick one the To list shows only units of that category. The swap button reverses the direction in one click.',
                'In every category except temperature the value is multiplied into the category\'s base unit with a fixed factor and then divided by the target unit\'s factor. Celsius, Fahrenheit and Kelvin use their usual formulas instead. The result is shown to up to 10 decimal places, with a line that sums it up, such as "100 km/h = 62.1371192237 mph". Each category used to have its own page; an old link now lands here with that category\'s usual two units already chosen.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Type the Value (negative and decimal numbers are fine).',
                        'Choose the From unit; its category decides which units the To list offers.',
                        'Choose the To unit, or press Swap units.',
                        'Press the button to see the converted value and the summary line.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        '1 mile = 1.609344 km, and 100 km/h = 62.1371192237 mph.',
                        '100 °C = 212 °F, and 300 K = 80.33 °F.',
                        '1 kWh = 3,600 kJ, and 1 mechanical horsepower = 745.699872 W.',
                        '1 US cup = 236.5882365 mL, and 1 US gallon = 3.785411784 L.',
                        '1 Mbps = 0.125 MB/s.',
                    ],
                },
                {
                    heading: 'Limits worth knowing',
                    items: [
                        'Data storage is binary here: 1 KB = 1,024 bytes and 1 GB = 1,024 MB. Data transfer rate uses decimal multiples (1 megabit = 1,000,000 bits).',
                        'Gallons, cups, spoons, pints and quarts are US measures, horsepower is the mechanical one (745.699872 W) and the tonne is the metric tonne.',
                        'Each category has a fixed list of units; there is no yard, nautical mile, week, month or stone. Converting between two different categories is refused with a message.',
                        'The value must be between -10^12 and 10^12, and the result is rounded to 10 decimal places.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How many kilometres are in a mile?',
                    a: 'One mile is exactly 1.609344 kilometres, and one kilometre is 0.6213711922 miles. Pick Miles in From and Kilometres in To.',
                },
                {
                    q: 'How do I convert Celsius to Fahrenheit?',
                    a: 'Choose Celsius in From and Fahrenheit in To. The formula is Celsius x 9/5 + 32, so 100 °C is 212 °F and 0 °C is 32 °F.',
                },
                {
                    q: 'Is 1 GB 1,000 or 1,024 MB?',
                    a: 'In this tool 1 GB = 1,024 MB (binary). The data transfer rate category uses decimal multiples instead, so 1 Mbps equals 0.125 MB/s.',
                },
                {
                    q: 'Why is a unit such as the yard missing?',
                    a: 'The converter only has the units listed in each category and does not calculate others. You can work one out from a nearby unit: a yard is 3 feet, for example.',
                },
                {
                    q: 'What happened to the separate length, weight and other converter pages?',
                    a: 'They were merged into this page. Old links redirect here with that category\'s usual two units chosen, and the calculation is unchanged.',
                },
            ],
        },
    },

    'word-counter': {
        ar: {
            title: 'عداد الكلمات والحروف والجمل والفقرات أونلاين | أدواتي',
            description: 'الصق نصك لتعرف عدد الكلمات والحروف (مع المسافات وبدونها) والأسطر والجمل والفقرات فورًا. يعمل مع العربية والإنجليزية داخل المتصفح بدون رفع النص.',
            h1: 'عداد الكلمات والحروف',
            introHeading: 'ماذا يحسب عداد الكلمات',
            intro: [
                'الصق النص أو اكتبه ثم اضغط الزر، فتظهر عدد الكلمات كرقم رئيسي ومعه في سطر واحد: عدد الحروف الكلي، وعددها دون المسافات، وعدد الأسطر (وكم منها غير فارغ)، وعدد الجمل، وعدد الفقرات. تتم الحسابات في متصفحك ولا يُرسل النص إلى أي خادم.',
                'كانت لعدّاد الحروف والأسطر والجمل والفقرات صفحات مستقلة، ودُمجت كلها هنا لأنها تحسب من النص نفسه؛ فتح أي رابط قديم يوصلك إلى هذه الصفحة. قواعد العد واضحة: الكلمة كل مقطع تحيط به مسافات بيضاء، والجملة تنتهي بنقطة أو علامة تعجب أو استفهام (. ! ? ؟) يتبعها فراغ أو نهاية النص، والفقرة كتلة نص يفصلها سطر فارغ.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'الصق النص في الخانة أو اكتبه.',
                        'اضغط الزر.',
                        'اقرأ عدد الكلمات في الأعلى، والحروف والأسطر والجمل والفقرات في السطر التالي له.',
                    ],
                },
                {
                    heading: 'مثال محسوب',
                    items: [
                        'النص «First line. Second line!» ثم سطر فارغ ثم «New paragraph?» يعطي: 6 كلمات، و40 حرفًا (34 بدون مسافات)، و3 أسطر (2 غير فارغ)، و3 جمل، وفقرتين.',
                        'النص «مرحبا بالعالم. كيف حالك؟» يعطي: 4 كلمات، و24 حرفًا (21 بدون مسافات)، وسطرًا واحدًا، وجملتين، وفقرة واحدة.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'تُحسب الحروف بوحدات يونيكود، فالرمز التعبيري العادي حرف واحد، لكن الرموز المركبة (مثل الأعلام) قد تُحسب أكثر من حرف.',
                        'اللغات التي تُكتب دون مسافات بين الكلمات (كالصينية) تُحسب كلمة واحدة لكل مقطع متصل.',
                        'نقطة بعد اختصار مثل «Dr.» تُحسب نهاية جملة، أما النقطة داخل رقم مثل 3.5 فلا تُحسب.',
                        'لا تحسب الأداة وقت القراءة ولا كثافة الكلمات؛ لذلك توجد أدوات مستقلة لهما.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أعرف عدد الكلمات في نص عربي؟',
                    a: 'الصق النص واضغط الزر. تُفصل الكلمات حسب المسافات البيضاء، فالنص العربي يُحسب كما الإنجليزي ويظهر العدد في الأعلى.',
                },
                {
                    q: 'ما الفرق بين الحروف مع المسافات وبدونها؟',
                    a: '«مع المسافات» تعدّ كل رمز في النص بما فيها المسافات وفواصل الأسطر، و«بدون مسافات» تحذف كل المسافات البيضاء قبل العد. تظهر القيمتان في سطر النتيجة.',
                },
                {
                    q: 'كيف تُعدّ الجمل والفقرات؟',
                    a: 'الجملة تنتهي بـ . أو ! أو ? أو ؟ يتبعها فراغ أو نهاية النص، والنص بلا علامة نهاية يُحسب جملة واحدة. الفقرة كتلة يفصلها سطر فارغ واحد أو أكثر.',
                },
                {
                    q: 'هل يُحفظ نصي أو يُرسل إلى مكان ما؟',
                    a: 'لا. العد يتم داخل صفحتك على جهازك، ولا يُرفع النص.',
                },
                {
                    q: 'أين ذهبت صفحات عداد الحروف وعداد الأسطر وعداد الجمل وعداد الفقرات؟',
                    a: 'دُمجت في هذه الصفحة وتظهر أرقامها كلها في سطر النتيجة. الروابط القديمة تُحوَّلك إليها تلقائيًا.',
                },
            ],
        },
        en: {
            title: 'Word, Character, Sentence and Paragraph Counter | Adawaty',
            description: 'Paste text to count words, characters (with and without spaces), lines, sentences and paragraphs at once. Works with Arabic and English, in your browser.',
            h1: 'Word and Character Counter',
            introHeading: 'What the counter measures',
            intro: [
                'Paste or type your text and press the button. The word count is the main number, and one line under it gives the total characters, the characters without spaces, the lines (and how many of them are not empty), the sentences and the paragraphs. Everything is worked out in your browser; the text is not sent to any server.',
                'The character, line, sentence and paragraph counters used to be separate pages. They are merged here because they all measure the same text, and an old link opens this page. The counting rules are plain: a word is any run of text between whitespace, a sentence ends at a full stop, exclamation mark or question mark (. ! ? or the Arabic question mark) followed by a space or the end of the text, and a paragraph is a block of text separated by a blank line.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Paste the text into the box or type it.',
                        'Press the button.',
                        'Read the word count at the top and the characters, lines, sentences and paragraphs on the line below it.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        '"First line. Second line!", a blank line, then "New paragraph?" gives 6 words, 40 characters (34 without spaces), 3 lines (2 non-empty), 3 sentences and 2 paragraphs.',
                        'A text of two Arabic sentences with 4 words gives 4 words, 24 characters (21 without spaces), 1 line, 2 sentences and 1 paragraph.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Characters are counted as Unicode characters, so a plain emoji is one character, but composite symbols such as flags can count as more than one.',
                        'Languages written without spaces between words (Chinese, for example) count as one word per unbroken run.',
                        'A full stop after an abbreviation such as "Dr." counts as a sentence end, while the point inside a number like 3.5 does not.',
                        'The tool does not work out reading time or keyword density; separate tools do that.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I count the words in an Arabic text?',
                    a: 'Paste the text and press the button. Words are split on whitespace, so Arabic is counted the same way as English and the number appears at the top.',
                },
                {
                    q: 'What is the difference between characters with and without spaces?',
                    a: 'With spaces counts every character, including spaces and line breaks. Without spaces removes all whitespace before counting. Both numbers are in the result line.',
                },
                {
                    q: 'How are sentences and paragraphs counted?',
                    a: 'A sentence ends at . ! ? or the Arabic question mark followed by a space or the end of the text, and text with no ending mark counts as one sentence. A paragraph is a block separated by one or more blank lines.',
                },
                {
                    q: 'Is my text saved or sent anywhere?',
                    a: 'No. The count is done on the page in your browser and the text is not uploaded.',
                },
                {
                    q: 'Where did the character, line, sentence and paragraph counters go?',
                    a: 'They were merged into this page, and all their numbers appear in the result line. Old links redirect here automatically.',
                },
            ],
        },
    },

    'audio-format-converter': {
        ar: {
            title: 'تحويل وضغط ملفات الصوت MP3 وM4A وWAV | أدواتي',
            description: 'اضغط ملفات الصوت باختيار 64 أو 96 أو 128 كيلوبت/ث وقارن حجم الملف قبل وبعد. حوّل إلى MP3 أو M4A أو WAV وغيرها محليًا دون رفع الملف.',
            h1: 'تحويل وضغط ملفات الصوت',
            introHeading: 'ما الذي تُحوّله وتضغطه الأداة',
            intro: [
                'اختر ملفًا صوتيًا (MP3 أو WAV أو OGG أو M4A أو AAC أو FLAC أو Opus أو WebM) أو فيديو (MP4 أو MOV أو MKV أو AVI)، ثم صيغة الإخراج، واضغط الزر. مع الفيديو تُستخرج مسارات الصوت فقط ويُهمل أي مسار صورة. يجري التحويل داخل المتصفح بمحرك ffmpeg، ولا يُرفع الملف إلى خادم.',
                'كانت للتحويلات الأشهر صفحات مستقلة (WAV إلى MP3، وM4A إلى MP3، وFLAC إلى MP3، وOGG إلى MP3، وOpus إلى MP3، وMP4 إلى MP3، وMP3 إلى WAV)، ودُمجت كلها هنا؛ والروابط القديمة تفتح هذه الصفحة بالصيغة المناسبة مختارة. قائمة الجودة (64 أو 96 أو 128 أو 192 أو 320 كيلوبت/ث) تؤثر في MP3 وM4A وAAC فقط، والافتراضي 192.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر الملف الصوتي أو الفيديو.',
                        'اختر «صيغة الإخراج».',
                        'اختر الجودة إن كانت الصيغة MP3 أو M4A أو AAC.',
                        'لتصغير الحجم اختر 64 أو 96 أو 128 كيلوبت/ث ثم قارن حجم الملف قبل وبعد. قد يقل مستوى الجودة؛ التصغير غير مضمون لكل ملف.',
                        'اضغط الزر وانتظر ثم نزّل الملف الناتج باسم adawaty-اسم-الملف.الامتداد.',
                    ],
                },
                {
                    heading: 'ما الذي تُنتجه كل صيغة',
                    items: [
                        'MP3: ترميز libmp3lame بالجودة المختارة. M4A وAAC: ترميز AAC بالجودة المختارة.',
                        'WAV: غير مضغوط 16 بت، لذلك يكون الملف أكبر بكثير. FLAC: ضغط بلا فقد.',
                        'OGG: Vorbis بجودة ثابتة. Opus وWebM: ترميز Opus بمعدل 128 كيلوبت/ث ونموذجة 48 كيلوهرتز وقناتين.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'التحويل بين صيغتين مضغوطتين (مثل MP3 إلى M4A) لا يعيد جودة فُقدت، ورفع الجودة إلى 320 لا يحسّن ملفًا منخفض الجودة.',
                        'تحميل المحرك أول مرة يحتاج اتصالًا بالإنترنت وقد يستغرق لحظات، والملفات الطويلة تحتاج ذاكرة أكبر.',
                        'فيديو بلا مسار صوتي لا يمكن تحويله، وتظهر رسالة فشل عند ذلك.',
                        'ملف يحمل صيغة غير مدعومة في ffmpeg المحلي قد يفشل ولا تحاول الأداة إصلاحه.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أقلّل حجم MP3؟',
                    a: 'اختر MP3 أو M4A أو AAC بمعدل 64 أو 96 أو 128 كيلوبت/ث، ثم قارن الحجم قبل وبعد. إعادة الترميز بمعدل أقل قد تقلل الجودة ولا تضمن أن يكون كل ناتج أصغر.',
                },
                {
                    q: 'كيف أحوّل WAV إلى MP3؟',
                    a: 'اختر ملف WAV وصيغة الإخراج MP3 والجودة (192 كيلوبت/ث افتراضيًا ثم 320 لأفضل جودة) واضغط الزر. الملف الناتج يحمل اسم الأصل بامتداد mp3.',
                },
                {
                    q: 'كيف أستخرج الصوت من فيديو MP4 بصيغة MP3؟',
                    a: 'اختر ملف الفيديو بدل الملف الصوتي، واختر MP3. تُستخرج مسارات الصوت فقط ويُهمل مسار الصورة.',
                },
                {
                    q: 'ما الجودة التي أختارها لملف MP3؟',
                    a: '64 و96 كيلوبت/ث لتسجيلات الكلام والحجم الأصغر، و128 خيار صغير، و192 توازن جيد، و320 معدل بت مرتفع بملف أكبر. لا تنطبق القائمة على WAV وFLAC وOGG وOpus.',
                },
                {
                    q: 'هل يُرفع ملفي إلى الإنترنت؟',
                    a: 'لا. يعمل ffmpeg داخل متصفحك، ويلزم الاتصال بالإنترنت فقط لتحميل المحرك أول مرة.',
                },
                {
                    q: 'ما الذي حدث لصفحات التحويل المنفصلة مثل WAV إلى MP3؟',
                    a: 'دُمجت في هذه الصفحة. فتح الرابط القديم يوصلك إلى هنا مع صيغة الإخراج المناسبة مختارة.',
                },
            ],
        },
        en: {
            title: 'Audio Converter & File Compressor: MP3, M4A, WAV | Adawaty',
            description: 'Reduce audio file size at 64, 96 or 128 kbps and compare actual before and after sizes. Convert to MP3, M4A, WAV and more locally in your browser.',
            h1: 'Audio Converter & File Compressor',
            introHeading: 'What this audio converter and compressor handles',
            intro: [
                'Choose an audio file (MP3, WAV, OGG, M4A, AAC, FLAC, Opus or WebM) or a video (MP4, MOV, MKV or AVI), pick the output format and press the button. With a video only the sound is kept and any picture track is dropped. The conversion runs in your browser with ffmpeg, and the file is not uploaded.',
                'The most-used conversions used to have pages of their own (WAV to MP3, M4A to MP3, FLAC to MP3, OGG to MP3, Opus to MP3, MP4 to MP3 and MP3 to WAV). They are merged here, and an old link opens this page with the right format already selected. The bitrate list (64, 96, 128, 192 or 320 kbps) affects MP3, M4A and AAC only, and defaults to 192.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the audio or video file.',
                        'Choose the Output format.',
                        'Choose the bitrate if the format is MP3, M4A or AAC.',
                        'To reduce size, choose 64, 96 or 128 kbps and compare actual before and after sizes. Lower bitrate may reduce quality; a smaller output is not guaranteed.',
                        'Press the button, wait, and download the result named adawaty-file-name.extension.',
                    ],
                },
                {
                    heading: 'What each format produces',
                    items: [
                        'MP3: libmp3lame at the chosen bitrate. M4A and AAC: AAC at the chosen bitrate.',
                        'WAV: uncompressed 16-bit, so the file is much larger. FLAC: lossless compression.',
                        'OGG: Vorbis at a fixed quality. Opus and WebM: Opus at 128 kbps, 48 kHz, two channels.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Converting between two lossy formats (MP3 to M4A, for example) cannot restore quality that was already lost, and 320 kbps does not improve a low-quality source.',
                        'The first run downloads the engine, which needs an internet connection and may take a moment; long files need more memory.',
                        'A video with no audio track cannot be converted and the tool reports a failure.',
                        'A file whose codec the in-browser ffmpeg cannot read may fail; the tool does not try to repair it.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How can I make an MP3 smaller?',
                    a: 'Choose MP3, M4A or AAC at 64, 96 or 128 kbps and compare the before and after sizes. Re-encoding at lower bitrate may reduce quality and does not guarantee a smaller file.',
                },
                {
                    q: 'How do I convert WAV to MP3?',
                    a: 'Choose the WAV file, set the output format to MP3, pick a bitrate (192 kbps by default, 320 for best quality) and press the button. The result keeps the original name with an mp3 extension.',
                },
                {
                    q: 'How do I extract the audio of an MP4 as MP3?',
                    a: 'Choose the video file instead of an audio file and set the format to MP3. Only the sound is kept and the picture track is dropped.',
                },
                {
                    q: 'Which MP3 bitrate should I pick?',
                    a: '64 and 96 kbps are useful for smaller speech recordings, 128 is a small-file choice, 192 is a good balance and 320 is a higher bitrate with a larger file. The list has no effect on WAV, FLAC, OGG or Opus.',
                },
                {
                    q: 'Is my file uploaded?',
                    a: 'No. ffmpeg runs inside your browser; the internet is only needed to download the engine the first time.',
                },
                {
                    q: 'What happened to the separate WAV to MP3 style pages?',
                    a: 'They were merged into this page. An old link opens it here with the matching output format selected.',
                },
            ],
        },
    },

    'video-format-converter': {
        ar: {
            title: 'محول الفيديو: MOV وMKV وAVI وWebM إلى MP4 وأكثر | أدواتي',
            description: 'حوّل فيديو MP4 أو MOV أو MKV أو AVI أو WebM إلى MP4 أو WebM أو MKV أو AVI أو MOV أو GIF متحرك داخل متصفحك دون رفع الملف أو تسجيل حساب.',
            h1: 'محول صيغ الفيديو',
            introHeading: 'ما الذي يحوّله هذا المحول',
            intro: [
                'اختر فيديو بصيغة MP4 أو WebM أو MOV أو AVI أو MKV ثم صيغة الإخراج: MP4 أو WebM أو MKV أو AVI أو MOV أو GIF متحرك. يُعاد ترميز الفيديو على جهازك بمحرك ffmpeg دون رفعه، وتُنتج الأداة ملفًا باسم adawaty-converted-video.الامتداد.',
                'كانت للتحويلات الأشهر صفحات مستقلة (MOV وMKV وAVI وWebM إلى MP4، وMP4 إلى WebM وMOV)، ودُمجت هنا؛ والروابط القديمة تفتح هذه الصفحة بالصيغة المناسبة مختارة. في MP4 وMOV وMKV وAVI يكون الفيديو H.264 والصوت AAC، وWebM يستخدم VP8 مع صوت Vorbis.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر ملف الفيديو.',
                        'اختر «صيغة الإخراج».',
                        'اضغط الزر وانتظر انتهاء الترميز.',
                        'نزّل الملف الناتج.',
                    ],
                },
                {
                    heading: 'الإعدادات المستخدمة',
                    items: [
                        'MP4 وMOV: H.264 بجودة CRF 24 وصيغة ألوان yuv420p، وصوت AAC، مع نقل بيانات الفهرس للبداية ليبدأ التشغيل بسرعة.',
                        'MKV وAVI: H.264 بالإعدادات نفسها وصوت AAC داخل الحاوية المختارة.',
                        'WebM: VP8 بنمط سريع وبمعدل نحو 1.5 ميجابت/ث وصوت Vorbis.',
                        'GIF: 12 إطارًا في الثانية وعرض 480 بكسل مع تكرار لا نهائي، ولا صوت فيه.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'الترميز بإعداد السرعة القصوى (ultrafast) في المتصفح، لذلك قد يكون الملف أكبر من ناتج برنامج مخصص بإعدادات أبطأ.',
                        'الملفات الطويلة تحتاج وقتًا وذاكرة أكثر، وتحميل المحرك أول مرة يحتاج اتصالًا بالإنترنت.',
                        'GIF مناسب للمقاطع القصيرة فقط، فحجمه يكبر بسرعة مع الطول.',
                        'تُعاد معالجة الفيديو دائمًا ولا يُنسخ كما هو، فتختلف الجودة قليلًا عن الأصل.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحوّل MOV إلى MP4؟',
                    a: 'اختر ملف MOV وصيغة الإخراج MP4 واضغط الزر. يكون الناتج H.264 مع صوت AAC ويفتح في معظم المشغلات والهواتف.',
                },
                {
                    q: 'هل يمكن تحويل MKV أو AVI أو WebM إلى MP4؟',
                    a: 'نعم، كلها مقبولة كمدخل، واختر MP4 مخرجًا.',
                },
                {
                    q: 'كيف أصنع GIF من فيديو؟',
                    a: 'اختر الفيديو والصيغة «GIF متحرك». يخرج بعرض 480 بكسل و12 إطارًا في الثانية بلا صوت، والأفضل أن يكون المقطع قصيرًا.',
                },
                {
                    q: 'هل يُرفع الفيديو إلى خادم؟',
                    a: 'لا. الترميز يتم في متصفحك، ويحتاج الإنترنت فقط لتحميل المحرك أول مرة.',
                },
                {
                    q: 'ما الذي حدث لصفحات التحويل المنفصلة مثل MOV إلى MP4؟',
                    a: 'دُمجت في هذه الصفحة. فتح الرابط القديم يوصلك هنا مع الصيغة المناسبة مختارة.',
                },
            ],
        },
        en: {
            title: 'Video Converter: MOV, MKV, AVI, WebM to MP4 and More | Adawaty',
            description: 'Convert MP4, MOV, MKV, AVI or WebM video to MP4, WebM, MKV, AVI, MOV or an animated GIF in your browser, with no upload and no account.',
            h1: 'Video Format Converter',
            introHeading: 'What this converter does',
            intro: [
                'Choose a video in MP4, WebM, MOV, AVI or MKV, then the output format: MP4, WebM, MKV, AVI, MOV or an animated GIF. The video is re-encoded on your device with ffmpeg, without uploading it, and the result is named adawaty-converted-video.extension.',
                'The most-used conversions used to have pages of their own (MOV, MKV, AVI and WebM to MP4, and MP4 to WebM and MOV). They are merged here, and an old link opens this page with the right format selected. MP4, MOV, MKV and AVI output uses H.264 video with AAC audio, and WebM uses VP8 with Vorbis audio.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the video file.',
                        'Choose the Output format.',
                        'Press the button and wait for the encode to finish.',
                        'Download the result.',
                    ],
                },
                {
                    heading: 'Settings used',
                    items: [
                        'MP4 and MOV: H.264 at CRF 24 in yuv420p, AAC audio, with the index moved to the start so playback begins quickly.',
                        'MKV and AVI: H.264 with the same settings and AAC audio inside the chosen container.',
                        'WebM: VP8 in a fast mode at about 1.5 Mbps with Vorbis audio.',
                        'GIF: 12 frames per second, 480 pixels wide, looping forever, with no sound.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Encoding uses the fastest (ultrafast) preset in the browser, so the file can be larger than one made by a desktop program with slower settings.',
                        'Long files need more time and memory, and the first run needs an internet connection to download the engine.',
                        'GIF suits short clips only, because its size grows quickly with length.',
                        'The video is always re-encoded, never copied as is, so quality differs slightly from the original.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I convert MOV to MP4?',
                    a: 'Choose the MOV file, set the output format to MP4 and press the button. The result is H.264 video with AAC audio, which plays in most players and phones.',
                },
                {
                    q: 'Can I convert MKV, AVI or WebM to MP4?',
                    a: 'Yes. All of them are accepted as input; choose MP4 as the output.',
                },
                {
                    q: 'How do I make a GIF from a video?',
                    a: 'Choose the video and the format Animated GIF. It comes out 480 pixels wide at 12 frames per second with no sound, and a short clip works best.',
                },
                {
                    q: 'Is the video uploaded to a server?',
                    a: 'No. Encoding happens in your browser; the internet is only needed to download the engine the first time.',
                },
                {
                    q: 'What happened to the separate MOV to MP4 style pages?',
                    a: 'They were merged into this page. An old link opens it here with the matching format selected.',
                },
            ],
        },
    },

    'compress-image-to-target-size': {
        ar: {
            title: 'ضغط الصورة إلى حجم محدد: 20KB أو 50KB أو 100KB وأكثر | أدواتي',
            description: 'اضغط صورة JPG أو PNG أو WebP حتى تصبح 20KB أو 50KB أو 100KB أو 200KB أو 500KB أو أي حجم تكتبه بين 5 و5000KB، داخل المتصفح ودون رفعها.',
            h1: 'ضغط الصورة إلى حجم محدد بالكيلوبايت',
            introHeading: 'كيف تصل الأداة إلى الحجم المطلوب',
            intro: [
                'اختر الصورة واكتب الحجم الأقصى بالكيلوبايت (من 5 إلى 5000، والافتراضي 100)، فتخرج الأداة صورة JPG لا يزيد حجمها عنه ما أمكن. تجرّب الأداة درجات جودة مختلفة بالبحث الثنائي بين 5% و95%؛ فإن لم تكفِ أصغرت أبعاد الصورة تدريجيًا حتى ست محاولات. تظهر النتيجة بالحجم الفعلي والأبعاد، وتُحفظ باسم adawaty-اسم-الصورة-100kb.jpg.',
                'كانت لأحجام 20 و50 و100 و200 و500 كيلوبايت صفحات مستقلة، ودُمجت هنا؛ والروابط القديمة تفتح هذه الصفحة والحجم مكتوب فيها. وهذا مفيد لنماذج التقديم التي تشترط حدًا أقصى لحجم الصورة. تتم العملية في المتصفح ولا تُرفع الصورة.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر الصورة (JPG أو PNG أو WebP أو AVIF أو BMP).',
                        'اكتب الحجم الأقصى بالكيلوبايت.',
                        'اضغط الزر وانتظر.',
                        'نزّل الصورة وراجع الحجم الفعلي في النتيجة.',
                    ],
                },
                {
                    heading: 'نتائج فعلية من اختبار الأداة',
                    items: [
                        'صورة 1600×1200 بكسل بحجم كبير: هدف 20KB أعطى 19.3KB، وهدف 50KB أعطى 48.2KB، وهدف 100KB أعطى 98.6KB، وهدف 200KB أعطى 198.8KB.',
                        'هدف 500KB أعطى 418.2KB لأن أعلى جودة تستخدمها الأداة (95%) أنتجت هذا الحجم، فلا تكبّر الأداة الملف لتبلغ الهدف.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'الناتج دائمًا JPG، والشفافية في PNG أو WebP تُستبدل بخلفية بيضاء.',
                        'للأهداف الصغيرة جدًا قد تُخفَّض الأبعاد، وإن تعذّر بلوغ الهدف بعد المحاولات تُسلَّم أصغر نسخة وصلت إليها وقد تتجاوز الحجم المطلوب.',
                        'الحجم المسموح من 5 إلى 5000 كيلوبايت، وتُقرَّب القيمة إلى أقرب عدد صحيح.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أضغط صورة إلى 50KB؟',
                    a: 'اختر الصورة واكتب 50 في خانة الحجم واضغط الزر. تخفّض الأداة الجودة، ثم الأبعاد عند الحاجة، حتى يصبح الملف 50KB أو أقل.',
                },
                {
                    q: 'هل يمكن ضغط الصورة إلى 20KB أو 100KB أو 200KB؟',
                    a: 'نعم، اكتب أي حجم من 5 إلى 5000 كيلوبايت. في اختبار الأداة على صورة 1600×1200 خرجت ملفات 19.3 و98.6 و198.8 كيلوبايت لأهداف 20 و100 و200.',
                },
                {
                    q: 'لماذا الصورة الناتجة JPG دائمًا؟',
                    a: 'لأن JPG يسمح بضبط الجودة تدريجيًا للوصول إلى حجم محدد. وإن كانت الصورة الأصلية شفافة فتُملأ الخلفية بالأبيض.',
                },
                {
                    q: 'هل يُرفع ملفي إلى الإنترنت؟',
                    a: 'لا. الضغط يتم في المتصفح على جهازك.',
                },
                {
                    q: 'ماذا حدث لصفحات الضغط إلى 20KB و50KB و100KB؟',
                    a: 'دُمجت في هذه الصفحة. فتح الرابط القديم يوصلك هنا والحجم القديم مكتوب في الخانة.',
                },
            ],
        },
        en: {
            title: 'Compress Image to a Target Size: 20KB, 50KB, 100KB and More | Adawaty',
            description: 'Compress a JPG, PNG or WebP image to 20KB, 50KB, 100KB, 200KB, 500KB or any size from 5 to 5000KB, in your browser with no upload.',
            h1: 'Compress an Image to a Target Size in KB',
            introHeading: 'How the tool reaches your size',
            intro: [
                'Choose an image and type the maximum size in kilobytes (5 to 5000, default 100). The tool produces a JPG no larger than that, whenever possible. It tries different quality levels with a binary search between 5% and 95%; if that is not enough it shrinks the image dimensions step by step, for up to six attempts. The result shows the real size and dimensions and is saved as adawaty-image-name-100kb.jpg.',
                'The 20, 50, 100, 200 and 500 KB sizes used to have pages of their own. They are merged here, and an old link opens this page with the size already filled in. That helps with application forms that cap the size of an uploaded photo. The work happens in your browser and the image is not uploaded.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the image (JPG, PNG, WebP, AVIF or BMP).',
                        'Type the maximum size in kilobytes.',
                        'Press the button and wait.',
                        'Download the image and check the real size in the result.',
                    ],
                },
                {
                    heading: 'Real results from testing the tool',
                    items: [
                        'A large 1600 x 1200 pixel photo: a 20KB target gave 19.3KB, 50KB gave 48.2KB, 100KB gave 98.6KB and 200KB gave 198.8KB.',
                        'A 500KB target gave 418.2KB because the highest quality the tool uses (95%) already produced that size; the tool does not enlarge a file to hit the target.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The output is always JPG, and transparency in PNG or WebP becomes a white background.',
                        'For very small targets the dimensions may be reduced, and if the target cannot be reached after the attempts you get the smallest version found, which can be above the size you asked for.',
                        'The allowed size is 5 to 5000 KB, and the value is rounded to a whole number.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I compress an image to 50KB?',
                    a: 'Choose the image, type 50 in the size box and press the button. The tool lowers the quality, then the dimensions if needed, until the file is 50KB or less.',
                },
                {
                    q: 'Can I compress to 20KB, 100KB or 200KB?',
                    a: 'Yes, type any size from 5 to 5000 KB. Testing a 1600 x 1200 photo gave 19.3, 98.6 and 198.8 KB for targets of 20, 100 and 200.',
                },
                {
                    q: 'Why is the result always a JPG?',
                    a: 'Because JPG lets the quality be tuned gradually to reach a given size. If the original is transparent the background is filled with white.',
                },
                {
                    q: 'Is my file uploaded?',
                    a: 'No. Compression runs in your browser on your device.',
                },
                {
                    q: 'What happened to the 20KB, 50KB and 100KB pages?',
                    a: 'They were merged into this page. An old link opens it here with the old size already typed in.',
                },
            ],
        },
    },

    'images-to-pdf-converter': {
        ar: {
            title: 'تحويل الصور إلى PDF: JPG وPNG وWebP في ملف واحد | أدواتي',
            description: 'ادمج صور JPG أو PNG أو WebP بالترتيب الذي تختاره في ملف PDF واحد، صفحة لكل صورة، داخل متصفحك ودون رفع الصور أو تسجيل حساب.',
            h1: 'تحويل الصور إلى ملف PDF',
            introHeading: 'كيف تُحوَّل الصور إلى PDF',
            intro: [
                'اختر صورة أو عدة صور (JPG أو PNG أو WebP)، فتظهر قائمة بأسمائها مرقّمة بالترتيب مع زر × لحذف أي صورة، ثم اضغط الزر. تُنشأ صفحة PDF لكل صورة بمقاسها، ويحفظ الملف باسم adawaty-images.pdf. يتم كل شيء في المتصفح ولا تُرفع الصور.',
                'كانت لتحويل JPG إلى PDF وPNG إلى PDF صفحتان مستقلتان، ودُمجتا هنا لأن الأداة نفسها تقبل الصيغتين وWebP معًا؛ والروابط القديمة تفتح هذه الصفحة. صور JPG تُضمَّن كما هي دون إعادة ضغط، وصور WebP تُحوَّل أولًا إلى PNG.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر الصور بالترتيب الذي تريده لصفحات المستند (ويمكن إضافة المزيد بعد الاختيار الأول).',
                        'احذف أي صورة بزر × إن لزم.',
                        'اضغط «أنشئ PDF».',
                        'نزّل الملف وراجع عدد الصفحات في النتيجة.',
                    ],
                },
                {
                    heading: 'اختبار فعلي',
                    items: [
                        'صورة JPG وصورة PNG أنتجتا ملف PDF من صفحتين، وقد تأكدنا من عدد الصفحات ببرنامج PDF خارجي.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'مقاس الصفحة هو مقاس الصورة نفسها (يُصغَّر إن زاد أكبر بُعد فيها عن 2000 نقطة)؛ لا يوجد خيار لمقاس A4 أو لهوامش.',
                        'لا يمكن ضبط اتجاه الصفحة أو تدوير الصور أو قصها داخل الأداة.',
                        'الصيغ المقبولة JPG وPNG وWebP فقط.',
                        'لا توجد خيارات ضغط للملف الناتج، فحجمه قريب من مجموع حجم الصور.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحوّل عدة صور JPG إلى ملف PDF واحد؟',
                    a: 'اختر الصور بالترتيب المطلوب واضغط «أنشئ PDF». تظهر كل صورة في صفحة مستقلة بحسب ترتيب الاختيار.',
                },
                {
                    q: 'هل يمكن تحويل PNG إلى PDF؟',
                    a: 'نعم، وتقبل الأداة PNG وJPG وWebP معًا، ويمكنك الجمع بينها في المستند نفسه.',
                },
                {
                    q: 'هل يمكن تغيير ترتيب الصفحات؟',
                    a: 'الترتيب هو ترتيب اختيار الصور. تستطيع حذف صورة بزر × ثم إعادة اختيارها لتصبح في آخر القائمة.',
                },
                {
                    q: 'هل تُرفع صوري إلى خادم؟',
                    a: 'لا. يُنشأ الملف داخل المتصفح على جهازك.',
                },
                {
                    q: 'ماذا حدث لصفحتي JPG إلى PDF وPNG إلى PDF؟',
                    a: 'دُمجتا في هذه الصفحة. الرابط القديم يوصلك إليها تلقائيًا.',
                },
            ],
        },
        en: {
            title: 'Images to PDF: Combine JPG, PNG and WebP Into One PDF | Adawaty',
            description: 'Merge JPG, PNG or WebP images, in the order you choose, into one PDF with a page per image. It runs in your browser: no upload and no account.',
            h1: 'Images to PDF Converter',
            introHeading: 'How images become a PDF',
            intro: [
                'Choose one or more images (JPG, PNG or WebP). A numbered list of their names appears with an x button to remove any of them; then press the button. One PDF page is created per image at the image\'s own size, and the file is saved as adawaty-images.pdf. Everything happens in your browser and the images are not uploaded.',
                'JPG to PDF and PNG to PDF used to be two separate pages. They are merged here because this one tool accepts both formats and WebP together, and old links open this page. JPG images are embedded as they are without recompression, and WebP images are first converted to PNG.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the images in the order you want the pages (you can add more after the first selection).',
                        'Remove any image with the x button if needed.',
                        'Press Create PDF.',
                        'Download the file and check the page count in the result.',
                    ],
                },
                {
                    heading: 'Tested',
                    items: [
                        'One JPG and one PNG produced a two-page PDF; the page count was confirmed with an independent PDF program.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The page size is the image\'s own size (scaled down if its longer side exceeds 2000 points); there is no A4 option and no margins.',
                        'You cannot set page orientation, or rotate or crop images, in this tool.',
                        'Only JPG, PNG and WebP are accepted.',
                        'There are no compression options for the output, so its size is close to the total size of the images.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I combine several JPG images into one PDF?',
                    a: 'Choose the images in the order you need and press Create PDF. Each image gets its own page, in selection order.',
                },
                {
                    q: 'Can I convert PNG to PDF?',
                    a: 'Yes. The tool accepts PNG, JPG and WebP together, so you can mix them in the same document.',
                },
                {
                    q: 'Can I change the page order?',
                    a: 'The order is the order you chose the images in. You can remove an image with the x button and add it again so it goes to the end of the list.',
                },
                {
                    q: 'Are my images uploaded to a server?',
                    a: 'No. The file is created in your browser on your device.',
                },
                {
                    q: 'What happened to the JPG to PDF and PNG to PDF pages?',
                    a: 'They were merged into this page, and the old link redirects here automatically.',
                },
            ],
        },
    },

    'pdf-to-images-converter': {
        ar: {
            title: 'تحويل PDF إلى صور: كل صفحة JPG أو PNG داخل ZIP | أدواتي',
            description: 'حوّل كل صفحة في ملف PDF إلى صورة JPG أو PNG بدقة تختارها من 0.5× إلى 3×، ونزّلها في ملف ZIP واحد، داخل متصفحك ودون رفع المستند.',
            h1: 'تحويل PDF إلى صور JPG أو PNG',
            introHeading: 'كيف تتحول صفحات PDF إلى صور',
            intro: [
                'اختر ملف PDF، ثم صيغة الصور (JPG أو PNG) ودقة الإخراج، واضغط الزر. تُرسم كل صفحة على خلفية بيضاء بمحرك PDF.js داخل المتصفح، وتُجمع الصور في ملف adawaty-pdf-pages.zip بأسماء page-1 وpage-2 (وبأصفار بادئة مثل page-01 إذا بلغت الصفحات عشرًا أو أكثر). لا يُرفع المستند.',
                'كانت لتحويل PDF إلى JPG وPDF إلى PNG صفحتان مستقلتان، ودُمجتا هنا لأن الأداة نفسها تعطي الصيغتين؛ والروابط القديمة تفتح هذه الصفحة بالصيغة مختارة. الدقة الافتراضية 1.5×، والمعامل 1× هو مقاس الصفحة الأصلي (72 نقطة للبوصة) فتكون الصفحة 612×792 بكسل لمقاس Letter، وتصل الدقة إلى 3×.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر ملف PDF.',
                        'اختر صيغة الصور: JPG أصغر حجمًا (جودة 92%)، وPNG بلا فقد وأكبر.',
                        'اختر الدقة من 0.5 إلى 3 (الافتراضي 1.5).',
                        'اضغط الزر ونزّل ملف ZIP.',
                    ],
                },
                {
                    heading: 'اختبار فعلي',
                    items: [
                        'مستند من صفحتين أنتج ZIP فيه page-1.jpg وpage-2.jpg بصيغة JPEG حقيقية، وبصيغة PNG أنتج page-1.png وpage-2.png بصيغة PNG حقيقية.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'تُحوَّل كل الصفحات دائمًا؛ لا يوجد اختيار لصفحات محددة.',
                        'الملف المحمي بكلمة مرور لا يُفتح، وتظهر رسالة خطأ.',
                        'الدقة العالية على مستند طويل تستهلك ذاكرة ووقتًا كبيرين.',
                        'الناتج صور نقطية؛ لا يُستخرج النص ولا تُحفظ الروابط.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحوّل PDF إلى JPG؟',
                    a: 'اختر ملف PDF والصيغة JPG واضغط الزر. تحصل على ZIP فيه صورة لكل صفحة باسم page-1.jpg وما بعده.',
                },
                {
                    q: 'هل يمكن تحويل PDF إلى PNG؟',
                    a: 'نعم، اختر PNG. الصور بلا فقد في الجودة لكنها أكبر حجمًا من JPG.',
                },
                {
                    q: 'ما الدقة المناسبة؟',
                    a: 'الافتراضي 1.5× (نحو 108 نقطة للبوصة)، ويصل إلى 3× لصور أوضح وأكبر. استخدم 1× لمقاس الصفحة الأصلي.',
                },
                {
                    q: 'هل يُرفع الملف إلى خادم؟',
                    a: 'لا. الصفحات تُرسم وتُضغط في متصفحك على جهازك.',
                },
                {
                    q: 'ماذا حدث لصفحتي PDF إلى JPG وPDF إلى PNG؟',
                    a: 'دُمجتا في هذه الصفحة. الرابط القديم يوصلك إليها والصيغة المناسبة مختارة.',
                },
            ],
        },
        en: {
            title: 'PDF to Images: Every Page as JPG or PNG in a ZIP | Adawaty',
            description: 'Turn every page of a PDF into a JPG or PNG image at a resolution from 0.5x to 3x and download them in one ZIP, in your browser with no upload.',
            h1: 'PDF to JPG or PNG Converter',
            introHeading: 'How PDF pages become images',
            intro: [
                'Choose a PDF, then the image format (JPG or PNG) and the output resolution, and press the button. Each page is drawn on a white background by the PDF.js engine in your browser, and the images are collected in adawaty-pdf-pages.zip as page-1, page-2 and so on (zero-padded like page-01 once there are ten or more pages). The document is not uploaded.',
                'PDF to JPG and PDF to PNG used to be two separate pages. They are merged here because this one tool produces both formats, and old links open this page with the format selected. The default resolution is 1.5x, where 1x is the page\'s own size (72 points per inch), so a Letter page is 612 x 792 pixels at 1x, and the maximum is 3x.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the PDF file.',
                        'Choose the image format: JPG is smaller (92% quality), PNG is lossless and larger.',
                        'Choose the resolution from 0.5 to 3 (default 1.5).',
                        'Press the button and download the ZIP.',
                    ],
                },
                {
                    heading: 'Tested',
                    items: [
                        'A two-page document produced a ZIP with page-1.jpg and page-2.jpg that are real JPEG files, and with PNG it produced page-1.png and page-2.png that are real PNG files.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Every page is always converted; you cannot pick specific pages.',
                        'A password-protected file cannot be opened and an error is shown.',
                        'A high resolution on a long document needs a lot of memory and time.',
                        'The output is raster images; text is not extracted and links are not kept.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I convert a PDF to JPG?',
                    a: 'Choose the PDF, set the format to JPG and press the button. You get a ZIP with one image per page, named page-1.jpg and so on.',
                },
                {
                    q: 'Can I convert a PDF to PNG?',
                    a: 'Yes, choose PNG. The images are lossless but larger than JPG.',
                },
                {
                    q: 'What resolution should I use?',
                    a: 'The default is 1.5x (about 108 points per inch), up to 3x for sharper, larger images. Use 1x for the page\'s original size.',
                },
                {
                    q: 'Is the file uploaded to a server?',
                    a: 'No. The pages are drawn and zipped in your browser on your device.',
                },
                {
                    q: 'What happened to the PDF to JPG and PDF to PNG pages?',
                    a: 'They were merged into this page, and the old link opens it here with the matching format selected.',
                },
            ],
        },
    },
};

// END OF FILE
