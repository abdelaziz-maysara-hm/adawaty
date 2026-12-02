/**
 * Second batch of hand-written SEO copy (December 2026), chosen from Search
 * Console data: the tool pages with the most impressions and no clicks, plus
 * the few with queries already ranking around positions 5-15. The selection
 * and the numbers behind it are recorded in docs/ROADMAP.md ("SEO").
 *
 * Same rules and shape as scripts/seo-overrides.mjs: every sentence describes
 * what the tool's own code does, and Arabic and English are written
 * separately for the queries people type in each language.
 */
export const SEO_OVERRIDES_BATCH2 = {
    'data-transfer-time-calculator': {
        ar: {
            title: 'حاسبة زمن نقل البيانات: كم يستغرق رفع أو تحميل ملف؟ | أدواتي',
            description: 'أدخل حجم الملف بالجيجابايت وسرعة الإنترنت بالميجابت في الثانية لتعرف الزمن النظري لرفع الملف أو تحميله أو نسخه عبر الشبكة، بالثواني أو الدقائق أو الساعات.',
            h1: 'حاسبة زمن نقل البيانات ورفع الملفات',
            introHeading: 'كيف تحسب مدة نقل ملف',
            intro: [
                'اكتب حجم الملف بالجيجابايت (GB) وسرعة الاتصال بالميجابت في الثانية (Mbps)، فتعرض الحاسبة الزمن بالثواني إذا كان أقل من دقيقة، وبالدقائق أو الساعات إذا كان أطول، مع العدد الكامل بالثواني تحت النتيجة.',
                'المعادلة: الزمن بالثواني = الحجم بالجيجابايت × 8000 ÷ السرعة بالميجابت. الرقم 8000 يأتي من أن الجيجابايت الواحد 1000 ميجابايت وكل بايت 8 بت. النتيجة نظرية لسرعة ثابتة، ولا تحسب ازدحام الشبكة ولا الحمل الإضافي للبروتوكولات، لذلك يكون الزمن الفعلي عادة أطول قليلًا.',
            ],
            faq: [
                {
                    q: 'كم يستغرق رفع ملف 10 جيجا على سرعة 100 ميجا؟',
                    a: 'نظريًا 10 × 8000 ÷ 100 = 800 ثانية، أي حوالي 13.3 دقيقة. أدخل أرقامك في الحاسبة لتحصل على الزمن مباشرة.',
                },
                {
                    q: 'لماذا يختلف الزمن الحقيقي عن نتيجة الحاسبة؟',
                    a: 'لأن الحاسبة تفترض سرعة ثابتة طوال النقل، ولا تدخل فيها ازدحام الشبكة أو الحمل الإضافي للبروتوكولات أو زمن الاستجابة.',
                },
                {
                    q: 'ما الفرق بين الميجابايت والميجابت؟',
                    a: 'الميجابايت (MB) يساوي 8 ميجابت (Mb). سرعات الإنترنت تُكتب غالبًا بالميجابت في الثانية، وأحجام الملفات بالبايت، ولهذا تضرب الحاسبة الحجم في 8.',
                },
            ],
        },
        en: {
            title: 'Data Transfer Time Calculator: Upload & Download Time | Adawaty',
            description: 'Estimate how long a file takes to upload, download or copy over a network. Enter the size in GB and the speed in Mbps to get the time in seconds, minutes or hours.',
            h1: 'Data Transfer Time Calculator',
            introHeading: 'How the transfer time is calculated',
            intro: [
                'Enter the file size in gigabytes and your connection speed in megabits per second. The result is shown in seconds, minutes or hours, whichever reads best, with the exact number of seconds underneath.',
                'The formula is time (s) = size (GB) × 8,000 ÷ speed (Mbps), because one gigabyte is 1,000 megabytes and every byte is 8 bits. It assumes a steady speed for the whole transfer and leaves out congestion, latency and protocol overhead, so a real upload or download usually takes a little longer.',
            ],
            faq: [
                {
                    q: 'How long does it take to upload 10 GB at 100 Mbps?',
                    a: 'In theory 10 × 8,000 ÷ 100 = 800 seconds, which is about 13.3 minutes. Type your own numbers into the calculator to get the figure straight away.',
                },
                {
                    q: 'Does the calculator include latency or protocol overhead?',
                    a: 'No. It gives the theoretical time at a constant speed. Latency, congestion and protocol overhead are not part of the calculation.',
                },
                {
                    q: 'Why multiply the file size by 8?',
                    a: 'File sizes are measured in bytes while connection speeds are quoted in bits per second, and one byte is 8 bits.',
                },
            ],
        },
    },
    'image-size': {
        ar: {
            title: 'معرفة أبعاد الصورة وحجمها بالبكسل أونلاين | أدواتي',
            description: 'اعرف عرض الصورة وارتفاعها بالبكسل، وحجم الملف بالكيلوبايت، ونسبة الأبعاد، وصيغة الملف في خطوة واحدة. يدعم JPG وPNG وWebP وGIF وBMP دون رفع الصورة.',
            h1: 'معرفة أبعاد الصورة وحجمها',
            introHeading: 'ماذا تعرض الأداة عن صورتك',
            intro: [
                'اختر صورة JPG أو PNG أو WebP أو GIF أو BMP واضغط «حلّل الصورة». تظهر الأبعاد بالبكسل (العرض × الارتفاع)، ثم حجم الملف بالكيلوبايت، ونسبة العرض إلى الارتفاع مختصرة مثل 16:9 أو 4:3، ونوع الملف كما يقرؤه المتصفح.',
                'تُقرأ الصورة داخل متصفحك فقط ولا تُرفع إلى أي خادم، لذلك يمكنك فحص صور خاصة أو صور مستندات قبل إرسالها لمعرفة إن كانت تطابق المقاس أو الحجم المطلوب.',
            ],
            faq: [
                {
                    q: 'كيف أعرف أبعاد الصورة بالبكسل؟',
                    a: 'اختر الصورة واضغط «حلّل الصورة»، فيظهر العرض والارتفاع بالبكسل في أعلى النتيجة، مثل 1920 × 1080.',
                },
                {
                    q: 'كيف أعرف حجم الصورة بالكيلوبايت؟',
                    a: 'يظهر حجم الملف بالكيلوبايت (KB) ضمن تفاصيل النتيجة، بجانب نسبة الأبعاد وصيغة الملف.',
                },
                {
                    q: 'هل تُرفع صورتي؟',
                    a: 'لا. التحليل يتم داخل المتصفح على جهازك.',
                },
            ],
        },
        en: {
            title: 'Image Size Checker: Pixel Dimensions & File Size | Adawaty',
            description: 'Check an image’s width and height in pixels, its file size in KB, aspect ratio and format in one step. Works with JPG, PNG, WebP, GIF and BMP, without uploading.',
            h1: 'Image Size and Dimensions Checker',
            introHeading: 'What the checker shows',
            intro: [
                'Pick a JPG, PNG, WebP, GIF or BMP file and click Analyze image. You get the pixel dimensions (width × height), the file size in kilobytes, the aspect ratio reduced to its simplest form such as 16:9 or 4:3, and the file type as the browser reports it.',
                'The image is read inside your browser and never sent to a server, which makes it a quick way to confirm a photo meets a required size before you upload it somewhere else.',
            ],
            faq: [
                {
                    q: 'How do I check how many pixels an image is?',
                    a: 'Choose the image and click Analyze image. The width and height in pixels appear at the top of the result, for example 1920 × 1080.',
                },
                {
                    q: 'How do I check an image’s file size?',
                    a: 'The file size in KB is listed in the result details, together with the aspect ratio and the format.',
                },
                {
                    q: 'Is my image uploaded?',
                    a: 'No. The analysis runs in your browser on your own device.',
                },
            ],
        },
    },
    'audio-volume-changer': {
        ar: {
            title: 'رفع صوت ملف MP3 أو خفضه أونلاين بنسبة تختارها | أدواتي',
            description: 'ارفع صوت تسجيل أو أغنية أو اخفضه من 0% حتى 300% من مستواه الأصلي، ثم نزّل النتيجة بصيغة WAV. يقبل MP3 وWAV وOGG وM4A وAAC وFLAC وOpus داخل متصفحك.',
            h1: 'رفع وخفض صوت ملف صوتي',
            introHeading: 'كيف تغيّر مستوى صوت الملف',
            intro: [
                'اختر الملف الصوتي، ثم اكتب مستوى الصوت كنسبة من الأصل: 100% يبقيه كما هو، وأقل من 100% يخفضه، وأكثر من 100% يرفعه حتى 300%. القيمة المبدئية 120%. بعد الضغط على «غيّر الصوت» تحصل على ملف WAV جاهز للتنزيل.',
                'التعديل يتم داخل متصفحك دون رفع الملف. إذا كان التسجيل مرتفعًا من الأصل فقد تسبب النسب الكبيرة جدًا تشوهًا في الصوت، لذلك جرّب زيادة صغيرة أولًا.',
            ],
            faq: [
                {
                    q: 'كيف أرفع صوت ملف MP3؟',
                    a: 'اختر الملف واكتب نسبة أكبر من 100%، مثل 150% لزيادة الصوت مرة ونصف، ثم اضغط «غيّر الصوت» ونزّل الناتج.',
                },
                {
                    q: 'كيف أخفض صوت تسجيل مرتفع؟',
                    a: 'اكتب نسبة أقل من 100%، مثل 60%، وسيصبح الصوت أهدأ بنفس النسبة.',
                },
                {
                    q: 'ما صيغة الملف الناتج؟',
                    a: 'الناتج دائمًا ملف WAV، أيًّا كانت صيغة الملف الأصلي.',
                },
            ],
        },
        en: {
            title: 'Change Audio Volume Online: Make MP3 Louder or Quieter | Adawaty',
            description: 'Turn an audio file up or down from 0% to 300% of its original level and download the result as WAV. Accepts MP3, WAV, OGG, M4A, AAC, FLAC and Opus, in your browser.',
            h1: 'Audio Volume Changer',
            introHeading: 'How to increase or decrease audio volume',
            intro: [
                'Choose an audio file and set the volume as a percentage of the original: 100% leaves it unchanged, lower values make it quieter and higher values make it louder, up to 300%. The field starts at 120%. Click Change volume and download the adjusted file as WAV.',
                'Everything happens in your browser, so the file is not uploaded. If the recording is already loud, a very high setting can distort it, so start with a small boost.',
            ],
            faq: [
                {
                    q: 'How do I make an MP3 louder?',
                    a: 'Choose the file, enter a value above 100% (for example 150%) and click Change volume, then download the result.',
                },
                {
                    q: 'How do I lower the volume of a recording?',
                    a: 'Enter a value below 100%, such as 60%, and the audio becomes quieter by that amount.',
                },
                {
                    q: 'What format is the output?',
                    a: 'The adjusted audio is always saved as a WAV file, whatever format you started with.',
                },
            ],
        },
    },
    'concrete-volume-calculator': {
        ar: {
            title: 'حاسبة حجم الخرسانة بالمتر المكعب للبلاطات | أدواتي',
            description: 'احسب كمية الخرسانة بالمتر المكعب لبلاطة أو أرضية مستطيلة من الطول والعرض بالمتر والسمك بالسنتيمتر، مع نسبة إضافية للهدر تحددها بنفسك.',
            h1: 'حاسبة حجم الخرسانة بالمتر المكعب',
            introHeading: 'طريقة حساب حجم الخرسانة',
            intro: [
                'أدخل طول البلاطة وعرضها بالمتر، وسمكها بالسنتيمتر، ونسبة إضافية للهدر (5% افتراضيًا). تحوّل الحاسبة السمك إلى متر وتطبّق المعادلة: الحجم = الطول × العرض × السمك × (1 + نسبة الهدر)، وتعرض النتيجة بالمتر المكعب (م³).',
                'مثال: بلاطة 6 × 4 متر بسمك 15 سم تحتاج 3.6 م³، وتصبح 3.78 م³ بعد إضافة 5%. الحاسبة مخصصة للأشكال المستطيلة؛ للأشكال الأخرى قسّمها إلى مستطيلات واجمع النتائج.',
            ],
            faq: [
                {
                    q: 'كيف أحسب كمية الخرسانة بالمتر المكعب؟',
                    a: 'اضرب الطول في العرض في السمك بعد تحويله إلى متر. مثلًا 6 × 4 × 0.15 = 3.6 م³. الحاسبة تفعل ذلك وتضيف نسبة الهدر التي تختارها.',
                },
                {
                    q: 'لماذا أضيف نسبة هدر؟',
                    a: 'لتغطية الفروق في السمك والفاقد أثناء الصب. يمكنك ضبط النسبة من 0% إلى 100% حسب تقديرك.',
                },
            ],
        },
        en: {
            title: 'Concrete Volume Calculator in Cubic Metres (m³) | Adawaty',
            description: 'Work out how much concrete a rectangular slab needs in cubic metres. Enter length and width in metres, thickness in centimetres and an allowance for waste.',
            h1: 'Concrete Volume Calculator (m³)',
            introHeading: 'How to calculate concrete volume',
            intro: [
                'Enter the slab length and width in metres, the thickness in centimetres and an extra allowance (5% by default). The calculator converts the thickness to metres and applies volume = length × width × thickness × (1 + allowance), giving the answer in cubic metres.',
                'For example, a 6 m × 4 m slab that is 15 cm thick needs 3.6 m³, or 3.78 m³ with a 5% allowance. It is built for rectangular slabs and pads; for an L-shape or other outline, split it into rectangles and add the results.',
            ],
            faq: [
                {
                    q: 'How do I calculate the volume of concrete for a slab?',
                    a: 'Multiply length × width × thickness, all in metres. A 6 × 4 m slab at 0.15 m thick is 3.6 m³. The calculator does the conversion and adds your allowance.',
                },
                {
                    q: 'Does it work in feet or cubic yards?',
                    a: 'No. Inputs are metres and centimetres, and the result is in cubic metres.',
                },
            ],
        },
    },
    'image-rotate-flip': {
        ar: {
            title: 'تدوير الصورة وقلبها أفقيًا أو رأسيًا أونلاين | أدواتي',
            description: 'دوّر الصورة 90 أو 180 أو 270 درجة، أو اقلبها أفقيًا (عكس اليمين واليسار) أو رأسيًا أو بالاتجاهين معًا، ثم نزّلها. يعمل مع JPG وPNG وWebP دون رفع الصورة.',
            h1: 'تدوير الصورة وقلبها',
            introHeading: 'كيف تدوّر الصورة أو تعكسها',
            intro: [
                'اختر الصورة، ثم حدّد زاوية التدوير (90° يمينًا، أو 180°، أو 90° يسارًا) واتجاه القلب (أفقي، أو رأسي، أو الاثنين). يمكنك الجمع بين التدوير والقلب في خطوة واحدة، ثم الضغط على «طبّق التدوير» وتنزيل الصورة.',
                'القلب الأفقي يعكس الصورة من اليمين إلى اليسار مثل المرآة، وهو مفيد لصور السيلفي المعكوسة. تحتفظ صور JPG وPNG وWebP بصيغتها، أما GIF وBMP فتُحفظ بصيغة PNG. المعالجة كلها داخل متصفحك.',
            ],
            faq: [
                {
                    q: 'كيف أقلب الصورة من اليمين لليسار؟',
                    a: 'اختر «قلب أفقي» من قائمة اتجاه القلب واترك التدوير على «بدون تدوير»، ثم اضغط «طبّق التدوير».',
                },
                {
                    q: 'هل يمكن تدوير الصورة وقلبها في نفس الوقت؟',
                    a: 'نعم، اختر الزاوية واتجاه القلب معًا وسيُطبَّقان في ملف واحد.',
                },
            ],
        },
        en: {
            title: 'Rotate and Flip Image Online, Mirror Left to Right | Adawaty',
            description: 'Rotate a picture 90°, 180° or 270°, or flip it horizontally (mirror left to right), vertically or both, then download it. JPG, PNG and WebP, done in your browser.',
            h1: 'Rotate and Flip an Image',
            introHeading: 'How to rotate or mirror a picture',
            intro: [
                'Choose an image, pick a rotation (90° clockwise, 180° or 90° counterclockwise) and a flip direction (horizontal, vertical or both). Rotation and flip can be combined in a single pass; click Apply transform and download the new image.',
                'A horizontal flip mirrors the picture left to right, handy for selfies that came out reversed. JPG, PNG and WebP files keep their format, while GIF and BMP are saved as PNG. The work is done in your browser and nothing is uploaded.',
            ],
            faq: [
                {
                    q: 'How do I flip an image from left to right?',
                    a: 'Set Flip direction to "Flip horizontally", leave rotation at "No rotation" and click Apply transform.',
                },
                {
                    q: 'Can I rotate and flip at the same time?',
                    a: 'Yes. Choose both an angle and a flip direction and they are applied together to one output file.',
                },
            ],
        },
    },
    'combination-calculator': {
        ar: {
            title: 'حاسبة التوافيق nCr: عدد طرق اختيار r من n | أدواتي',
            description: 'احسب التوافيق C(n, r)، أي عدد طرق اختيار r عنصرًا من n دون اعتبار الترتيب. أدخل n وr كأعداد صحيحة حتى 170 واحصل على الناتج مباشرة.',
            h1: 'حاسبة التوافيق nCr',
            introHeading: 'ما التوافيق وكيف تُحسب',
            intro: [
                'التوافيق تعدّ طرق اختيار مجموعة من العناصر عندما لا يهم ترتيبها، وقانونها C(n, r) = n! ÷ (r! × (n − r)!). أدخل العدد الكلي n وعدد العناصر المختارة r، فتعرض الحاسبة الناتج مع الرمز C(n, r).',
                'يجب أن تكون القيمتان أعدادًا صحيحة من 0 إلى 170 وألا تزيد r على n. تستخدم الحاسبة طريقة ضرب متتابع بدل حساب المضروبات كاملة، مما يقلل العمليات مع الأعداد الكبيرة.',
            ],
            faq: [
                {
                    q: 'كم عدد طرق اختيار 3 من 10؟',
                    a: 'C(10, 3) = 120 طريقة. أدخل 10 في n و3 في r لتتحقق.',
                },
                {
                    q: 'ما الفرق بين التوافيق والتباديل؟',
                    a: 'في التوافيق لا يهم الترتيب، فالاختيار {أ، ب} هو نفسه {ب، أ}. في التباديل يُحسب كل ترتيب على حدة، لذلك يكون عدده أكبر.',
                },
            ],
        },
        en: {
            title: 'Combination Calculator (nCr): n Choose r | Adawaty',
            description: 'Calculate combinations C(n, r), the number of ways to choose r items from n when order does not matter. Enter whole numbers up to 170 and get the answer instantly.',
            h1: 'Combination Calculator (nCr)',
            introHeading: 'What “n choose r” means',
            intro: [
                'A combination counts the ways to pick r items out of n when the order of the picked items does not matter: C(n, r) = n! ÷ (r! × (n − r)!). Enter the total n and the number chosen r, and the calculator returns the count labelled C(n, r).',
                'Both values must be whole numbers from 0 to 170, and r cannot be larger than n. Instead of computing full factorials it multiplies step by step, which keeps the work small for large inputs.',
            ],
            faq: [
                {
                    q: 'What is 10 choose 3?',
                    a: 'C(10, 3) = 120. Enter n = 10 and r = 3 to check it.',
                },
                {
                    q: 'What is the difference between a combination and a permutation?',
                    a: 'Combinations ignore order, so {A, B} and {B, A} count once. Permutations count every ordering separately, so there are more of them.',
                },
            ],
        },
    },
    'percentage-calculator': {
        ar: {
            title: 'حساب النسبة المئوية أونلاين: من مبلغ أو بين رقمين | أدواتي',
            description: 'احسب النسبة المئوية بثلاث طرق: كم تساوي نسبة من مبلغ، أو كم تمثل قيمة من قيمة أخرى بالنسبة المئوية، أو نسبة الزيادة والنقص بين رقمين.',
            h1: 'حاسبة النسبة المئوية',
            introHeading: 'كيف تحسب النسبة المئوية',
            intro: [
                'اختر طريقة الحساب التي تناسب سؤالك ثم أدخل الرقمين: «كام % من رقم» لحساب مثلًا 20% من 150 (الناتج 30)، و«رقم كام % من رقم تاني» لمعرفة أن 30 تمثل 20% من 150، و«نسبة التغيّر بين رقمين» لمعرفة نسبة الزيادة أو النقص من قيمة قديمة إلى جديدة.',
                'المعادلات المستخدمة: النسبة من مبلغ = (النسبة ÷ 100) × المبلغ، والنسبة بين رقمين = (الأول ÷ الثاني) × 100، ونسبة التغيّر = (الجديد − القديم) ÷ القديم × 100.',
            ],
            faq: [
                {
                    q: 'كيف أحسب النسبة المئوية من مبلغ؟',
                    a: 'اقسم النسبة على 100 واضربها في المبلغ. مثلًا 15% من 200 = 0.15 × 200 = 30. اختر «كام % من رقم» في الحاسبة وأدخل 15 ثم 200.',
                },
                {
                    q: 'كيف أحسب النسبة المئوية بين رقمين؟',
                    a: 'اقسم الرقم الأول على الثاني واضرب في 100. مثلًا 45 من 60 = 75%. اختر «رقم كام % من رقم تاني».',
                },
                {
                    q: 'كيف أحسب نسبة الزيادة أو النقص؟',
                    a: 'اطرح القيمة القديمة من الجديدة واقسم الفرق على القديمة ثم اضرب في 100. اختر «نسبة التغيّر بين رقمين» وأدخل القديم أولًا ثم الجديد.',
                },
            ],
        },
        en: {
            title: 'Percentage Calculator: % of a Number, % Change | Adawaty',
            description: 'Three percentage calculations in one place: X% of a number, what percent one number is of another, and the percent increase or decrease between two values.',
            h1: 'Percentage Calculator',
            introHeading: 'Three ways to calculate a percentage',
            intro: [
                'Pick the mode that matches your question and enter two numbers. "X% of a number" answers questions like 20% of 150 (30). "What % is one number of another" tells you 30 is 20% of 150. "Percent change" gives the increase or decrease from an old value to a new one.',
                'The formulas are: X% of Y = X ÷ 100 × Y; A as a percent of B = A ÷ B × 100; percent change = (new − old) ÷ old × 100. Negative numbers are allowed, so a fall in value shows as a negative change.',
            ],
            faq: [
                {
                    q: 'How do I work out a percentage of a number?',
                    a: 'Divide the percentage by 100 and multiply by the number: 15% of 200 = 0.15 × 200 = 30. Use the "X% of a number" mode.',
                },
                {
                    q: 'How do I find what percent one number is of another?',
                    a: 'Divide the first by the second and multiply by 100: 45 out of 60 is 75%. Use the "What % is one number of another" mode.',
                },
                {
                    q: 'How do I calculate percent increase or decrease?',
                    a: 'Subtract the old value from the new one, divide by the old value and multiply by 100. Use "Percent change" and enter the old value first.',
                },
            ],
        },
    },
    'vat-calculator': {
        ar: {
            title: 'حاسبة ضريبة القيمة المضافة: احسب الضريبة والإجمالي | أدواتي',
            description: 'أدخل المبلغ قبل الضريبة ونسبة ضريبة القيمة المضافة في بلدك، مثل 14% أو 15% أو 5%، لتعرف قيمة الضريبة والمبلغ الإجمالي بعد إضافتها.',
            h1: 'حاسبة ضريبة القيمة المضافة',
            introHeading: 'طريقة حساب الضريبة',
            intro: [
                'اكتب المبلغ قبل الضريبة ثم نسبة الضريبة المطبقة على فاتورتك. تعرض الحاسبة الإجمالي بعد الضريبة كنتيجة رئيسية، وتحته قيمة الضريبة وحدها والمبلغ الأصلي.',
                'المعادلة: قيمة الضريبة = المبلغ × النسبة ÷ 100، والإجمالي = المبلغ + قيمة الضريبة. مثلًا 1000 بنسبة 14% تعطي ضريبة 140 وإجماليًا 1140. النسبة غير مثبتة على بلد معين، فأدخل النسبة المعتمدة عندك.',
            ],
            faq: [
                {
                    q: 'كيف أحسب ضريبة القيمة المضافة على مبلغ؟',
                    a: 'اضرب المبلغ في نسبة الضريبة واقسم على 100. مثلًا 500 × 15 ÷ 100 = 75، فيصبح الإجمالي 575.',
                },
                {
                    q: 'هل تستخرج الحاسبة الضريبة من سعر شامل لها؟',
                    a: 'لا. هذه الحاسبة تضيف الضريبة إلى مبلغ قبل الضريبة. إذا كان السعر شاملًا، فالمبلغ قبل الضريبة = السعر ÷ (1 + النسبة ÷ 100).',
                },
            ],
        },
        en: {
            title: 'VAT Calculator: Add VAT and Get the Total | Adawaty',
            description: 'Enter a net amount and your VAT rate, for example 20%, 15% or 5%, to see the VAT due and the gross total. Works with any rate from 0% to 100%.',
            h1: 'VAT Calculator',
            introHeading: 'How VAT is added',
            intro: [
                'Type the amount before VAT and the rate that applies to your invoice. The calculator shows the total including VAT as the main result, with the VAT amount on its own and the original net amount underneath.',
                'The maths is VAT = amount × rate ÷ 100 and total = amount + VAT, so 1,000 at 20% gives 200 VAT and 1,200 in total. The rate is not fixed to any country, so it works for whichever VAT or sales-tax rate you need.',
            ],
            faq: [
                {
                    q: 'How do I add VAT to a price?',
                    a: 'Multiply the net price by the rate and divide by 100, then add it on. For 500 at 15%: 500 × 15 ÷ 100 = 75, total 575.',
                },
                {
                    q: 'Can it remove VAT from a gross price?',
                    a: 'No, it adds VAT to a net amount. To get the net from a VAT-inclusive price, divide by (1 + rate ÷ 100).',
                },
            ],
        },
    },
    'scanned-pdf-ocr': {
        ar: {
            title: 'استخراج النص من PDF مصور OCR مجانًا | أدواتي',
            description: 'حوّل صفحات PDF الممسوحة ضوئيًا إلى نص قابل للبحث والنسخ، على جهازك أو بوضع سحابي اختياري لأول 10 صفحات.',
            h1: 'استخراج النص من PDF مصور',
            introHeading: 'كيف تستخرج النص من ملف مصور',
            intro: [
                'اختر ملف PDF، ثم حدّد لغة النص: العربية أو الإنجليزية أو الاثنتين، واضغط «تعرّف على النص». تُقرأ الصفحات بتقنية OCR ويُنزل النص في ملف ‎.txt مع فاصل لكل صفحة.',
                'الوضع الافتراضي يعمل على جهازك بـ Tesseract، وقد يستغرق عدة دقائق للملفات الطويلة، والملف لا يُرفع. يمكنك اختيار «ذكاء اصطناعي سحابي» لأول 10 صفحات: لا يعمل إلا بعد موافقتك، ويرسل صور الصفحات عبر خادم الموقع إلى Cloudflare Workers AI. لا نخزّن الصور ولا النص ولا عنوان بروتوكول الإنترنت (IP)، وتذكر Cloudflare أنها لا تحتفظ بالمدخلات ولا تستخدمها في التدريب. له حد مجاني يومي، وعند انتهائه يكمل Tesseract على جهازك.',
            ],
            faq: [
                {
                    q: 'هل يُرفع ملف PDF؟',
                    a: 'افتراضيًا لا؛ التعرّف يتم على جهازك. إذا اخترت الذكاء الاصطناعي السحابي ووافقت، تُرسل صور أول 10 صفحات عبر خادم الموقع إلى Cloudflare Workers AI. لا نخزّن الصور ولا النص ولا عنوان IP، وتذكر Cloudflare أنها لا تحتفظ بالمدخلات ولا تستخدمها في التدريب. باقي الصفحات، أو كل الصفحات عند انتهاء الحد اليومي، تُعالج على جهازك بـ Tesseract.',
                },
                {
                    q: 'هل تدعم الأداة العربية؟',
                    a: 'نعم. اختر «العربية» أو «العربية والإنجليزية» من لغة المستند. الوضع السحابي يكون عادةً أدق مع العربية.',
                },
                {
                    q: 'ماذا عن الملفات الأطول من 10 صفحات؟',
                    a: 'الوضع السحابي يقرأ أول 10 صفحات فقط، وتُعالج الصفحات التالية على جهازك. يمكنك ترك المحرك على «على جهازك» لمعالجة الملف كله محليًا.',
                },
            ],
        },
        en: {
            title: 'Scanned PDF OCR: Extract Arabic & English Text | Adawaty',
            description: 'Turn scanned PDF pages into searchable, copyable text, on your device or with an optional cloud mode for the first 10 pages.',
            h1: 'Scanned PDF OCR',
            introHeading: 'How to extract text from a scanned PDF',
            intro: [
                'Choose a PDF, pick the language of the text (Arabic, English, or both) and click Run OCR. Each page is read with optical character recognition and the text is downloaded as a .txt file, with a marker for every page.',
                'By default Tesseract runs on your device; long files can take several minutes, and the file is not uploaded. You can pick Cloud AI for the first 10 pages: it runs only after you confirm, and it sends images of those pages through the site\'s server to Cloudflare Workers AI. We don\'t store the images, the text or your IP address, and Cloudflare says it neither keeps the inputs nor trains on them. This mode has a free daily allowance; when it runs out, Tesseract finishes the job on your device.',
            ],
            faq: [
                {
                    q: 'Is my PDF uploaded?',
                    a: 'Not by default; recognition runs on your device. If you pick Cloud AI and confirm, images of the first 10 pages are sent through the site\'s server to Cloudflare Workers AI. We don\'t store the images, the text or your IP address, and Cloudflare says it neither keeps the inputs nor trains on them. Later pages, or every page once the daily allowance is used up, are processed on your device with Tesseract.',
                },
                {
                    q: 'Does it support Arabic?',
                    a: 'Yes. Choose Arabic, or Arabic and English, as the document language. Cloud mode is usually more accurate for Arabic.',
                },
                {
                    q: 'What about files longer than 10 pages?',
                    a: 'Cloud mode reads only the first 10 pages; the rest are processed on your device. Leave the engine on "On your device" to run the whole file locally.',
                },
            ],
        },
    },
    'image-to-text-ocr': {
        ar: {
            title: 'تحويل الصورة إلى نص عربي وإنجليزي مجانًا OCR | أدواتي',
            description: 'استخرج النص المكتوب من صورة أو لقطة شاشة أو صورة مستند بالعربية أو الإنجليزية أو الاثنين، ونزّله ملفًا نصيًا ‎.txt. يدعم JPG وPNG وWebP وBMP.',
            h1: 'تحويل الصورة إلى نص',
            introHeading: 'كيف تستخرج النص من صورة',
            intro: [
                'اختر الصورة، ثم حدّد لغة النص فيها: العربية أو الإنجليزية أو العربية والإنجليزية معًا، واضغط «استخرج النص». تتعرف الأداة على الحروف بتقنية OCR، وتعرض عدد الحروف المستخرجة، ثم تنزّل النص في ملف ‎.txt.',
                'دقة النتيجة تعتمد على وضوح الصورة: الصور المستقيمة عالية الدقة ذات الخط الواضح تعطي أفضل نتيجة، والخط اليدوي أو الصور المائلة والمعتمة تقلل الدقة. افتراضيًا يتم التعرف داخل متصفحك ولا تُرفع الصورة. ويمكنك اختيار «ذكاء اصطناعي سحابي» من طريقة التعرّف، وهو أدق عادةً مع العربية، ويرسل الصورة إلى Cloudflare Workers AI دون أن نخزّنها، وله حد مجاني يومي.',
            ],
            faq: [
                {
                    q: 'هل تدعم الأداة استخراج النص العربي من الصور؟',
                    a: 'نعم. اختر «العربية» من لغة المستند، أو «العربية والإنجليزية» إذا كانت الصورة تحتوي على اللغتين.',
                },
                {
                    q: 'كيف أحصل على أفضل نتيجة عند تحويل الصورة إلى نص؟',
                    a: 'استخدم صورة واضحة ومستقيمة وعالية الدقة، واختر لغة النص الصحيحة قبل البدء.',
                },
                {
                    q: 'ما الفرق بين التعرّف على جهازك والذكاء الاصطناعي السحابي؟',
                    a: 'التعرّف على جهازك (Tesseract) لا يرفع الصورة. الوضع السحابي اختياري ولا يعمل إلا بعد موافقتك: تُرسل الصورة عبر خادم الموقع إلى Cloudflare Workers AI. لا نخزّن الصورة ولا النص ولا عنوان بروتوكول الإنترنت (IP)، وتذكر Cloudflare أنها لا تحتفظ بالمدخلات ولا تستخدمها في التدريب. غالبًا يكون أدق مع العربية، وله حد مجاني يومي؛ وعند الوصول إليه يكمل Tesseract على جهازك وتظهر رسالة بذلك.',
                },
                {
                    q: 'ما صيغ الصور المدعومة؟',
                    a: 'PNG وJPG وWebP وBMP. لملفات PDF المصورة استخدم أداة تحويل PDF المصور إلى Word.',
                },
            ],
        },
        en: {
            title: 'Image to Text OCR: Extract Arabic & English Text | Adawaty',
            description: 'Pull the text out of a photo, screenshot or scanned page in Arabic, English or both, and download it as a .txt file. Supports JPG, PNG, WebP and BMP.',
            h1: 'Image to Text (OCR)',
            introHeading: 'How to extract text from an image',
            intro: [
                'Choose an image, select the language of the text (Arabic, English, or Arabic and English together) and click Extract text. Optical character recognition reads the letters, reports how many characters it found and gives you the text as a .txt download.',
                'Accuracy depends on the picture: sharp, straight, high-resolution images with printed text work best, while handwriting, skewed photos and low light reduce it. By default recognition runs in your browser and the image is not uploaded. You can also pick Cloud AI as the engine: it is usually more accurate for Arabic, sends the image to Cloudflare Workers AI without us storing it, and has a free daily limit.',
            ],
            faq: [
                {
                    q: 'Can it read Arabic text in a picture?',
                    a: 'Yes. Choose Arabic as the document language, or "Arabic and English" if the image mixes both.',
                },
                {
                    q: 'How do I get the most accurate result?',
                    a: 'Use a clear, straight, high-resolution image and pick the right language before you start.',
                },
                {
                    q: 'What is the difference between on-device and cloud AI recognition?',
                    a: 'On-device recognition (Tesseract) never uploads the image. Cloud AI is optional and runs only after you confirm: the image is sent through the site\'s server to Cloudflare Workers AI. We don\'t store the image, the text or your IP address, and Cloudflare says it neither keeps the inputs nor trains on them. It is usually more accurate for Arabic, and it has a free daily allowance; when that is reached, Tesseract finishes on your device and the result says so.',
                },
                {
                    q: 'Which image formats are supported?',
                    a: 'PNG, JPG, WebP and BMP. For scanned PDF files, use the Scanned PDF to Word tool instead.',
                },
            ],
        },
    },
    'pdf-merge': {
        ar: {
            title: 'دمج ملفات PDF في ملف واحد مجانًا وبدون رفع | أدواتي',
            description: 'اجمع ملفين PDF أو أكثر في مستند واحد بترتيب اختيارك، مع خيار إبقاء مقاس كل صفحة أو توحيد الصفحات على A4 أو Letter. تتم المعالجة داخل متصفحك.',
            h1: 'دمج ملفات PDF في ملف واحد',
            introHeading: 'كيف تدمج ملفات PDF',
            intro: [
                'اختر ملفين PDF أو أكثر، ثم حدّد مقاس صفحات الملف الناتج: الحجم الأصلي لكل صفحة، أو توحيد كل الصفحات على A4، أو على Letter، أو على مقاس أول صفحة. اضغط «ادمج ملفات PDF» ونزّل الملف merged-document.pdf.',
                'عند التوحيد توضع كل صفحة في منتصف الصفحة الجديدة بحجم مناسب، فلا تظهر قفزات في المقاس بين الملفات. إذا كانت ملفاتك بنفس المقاس أصلًا فاختر «الحجم الأصلي» لتبقى الصفحات كما هي. الملفات لا تُرفع، ويلزم الإنترنت أول مرة فقط لتحميل محرك PDF.',
            ],
            faq: [
                {
                    q: 'كيف أجمع أكثر من ملف PDF في ملف واحد؟',
                    a: 'اختر الملفات معًا (ملفان على الأقل)، ثم اضغط «ادمج ملفات PDF» ونزّل الملف المدمج.',
                },
                {
                    q: 'ملفاتي بمقاسات مختلفة، فماذا أختار؟',
                    a: 'اختر «توحيد الكل على A4» أو «Letter» أو «حسب مقاس أول صفحة» لتصبح كل الصفحات بنفس المقاس.',
                },
            ],
        },
        en: {
            title: 'Merge PDF Files into One PDF, Free & No Upload | Adawaty',
            description: 'Combine two or more PDFs into a single document in the order you choose. Keep each page’s size or make every page A4 or Letter. Runs in your browser.',
            h1: 'Merge PDF Files',
            introHeading: 'How to combine PDF files',
            intro: [
                'Select two or more PDF files, then choose the output page size: keep the original size of every page, or make all pages A4, Letter, or the size of the first page. Click Merge PDF files and download merged-document.pdf.',
                'When you pick a uniform size, each page is scaled to fit and centred on the new page, so there are no jumps in size between files. If your PDFs already share one size, keep "Original size" so nothing is rescaled. Files stay on your device; an internet connection is only needed once to load the PDF engine.',
            ],
            faq: [
                {
                    q: 'How do I put several PDFs into one file?',
                    a: 'Select the files together (at least two), click Merge PDF files and download the combined PDF.',
                },
                {
                    q: 'What if my PDFs have different page sizes?',
                    a: 'Choose "Unify all pages to A4", "Letter" or "the first page’s size" and every page in the result will have the same dimensions.',
                },
            ],
        },
    },
    'days-until-date-calculator': {
        ar: {
            title: 'كم باقي على تاريخ معين؟ حاسبة الأيام المتبقية | أدواتي',
            description: 'اختر أي تاريخ لتعرف عدد الأيام المتبقية حتى يصل، أو عدد الأيام التي مضت عليه إذا كان في الماضي. يبدأ العدّ من تاريخ اليوم على جهازك.',
            h1: 'كم باقي على تاريخ معين؟',
            introHeading: 'كيف تعدّ الأيام حتى تاريخ معين',
            intro: [
                'اختر التاريخ المستهدف، مثل موعد امتحان أو سفر أو مناسبة، فتعرض الحاسبة عدد الأيام بينه وبين اليوم، مع كلمة «متبقية» إذا كان التاريخ قادمًا أو «مضت» إذا كان قد مر، ومعها التاريخ مكتوبًا.',
                'يُؤخذ تاريخ اليوم من جهازك، ويُحسب الفرق بالأيام الكاملة دون ساعات أو دقائق.',
            ],
            faq: [
                {
                    q: 'كيف أعرف كم يوم باقي على تاريخ معين؟',
                    a: 'اختر التاريخ في الحاسبة، فيظهر عدد الأيام المتبقية من اليوم حتى ذلك التاريخ.',
                },
                {
                    q: 'هل يمكن معرفة كم يوم مضى منذ تاريخ سابق؟',
                    a: 'نعم. إذا اخترت تاريخًا في الماضي تعرض الحاسبة عدد الأيام التي مضت منذ ذلك التاريخ.',
                },
            ],
        },
        en: {
            title: 'Days Until Calculator: How Many Days Left to a Date | Adawaty',
            description: 'Pick any date to see how many days are left until it, or how many days have passed since it if the date is behind you. Counts from today’s date on your device.',
            h1: 'Days Until a Date',
            introHeading: 'Counting the days to (or since) a date',
            intro: [
                'Choose a target date such as an exam, a trip or a birthday. The calculator shows the number of days between today and that date, labelled "remaining" for a future date or "elapsed" for one that has already passed, along with the date written out.',
                'Today is taken from your device’s clock, and the gap is counted in whole days.',
            ],
            faq: [
                {
                    q: 'How many days until a specific date?',
                    a: 'Select the date and the calculator shows the number of days remaining from today.',
                },
                {
                    q: 'Can it count days since a past date?',
                    a: 'Yes. Pick a date in the past and the result shows how many days have elapsed since then.',
                },
            ],
        },
    },
    'age-at-date-calculator': {
        ar: {
            title: 'حساب العمر بين تاريخين بالسنة والشهر واليوم | أدواتي',
            description: 'أدخل تاريخ الميلاد وأي تاريخ آخر لتعرف العمر في ذلك اليوم بالسنوات والأشهر والأيام، سواء كان التاريخ اليوم أو في الماضي أو المستقبل.',
            h1: 'حساب العمر في تاريخ محدد',
            introHeading: 'كيف تحسب العمر بين تاريخين',
            intro: [
                'اختر تاريخ الميلاد ثم التاريخ المرجعي الذي تريد معرفة العمر فيه، مثل تاريخ التقديم على وظيفة أو مدرسة. تعرض الحاسبة عدد السنوات، وتحتها الأشهر والأيام المتبقية.',
                'يمكن أن يكون التاريخ المرجعي اليوم أو أي تاريخ سابق أو لاحق، بشرط أن يكون بعد تاريخ الميلاد. تُحسب الأيام الزائدة حسب عدد أيام الشهر الفعلي.',
            ],
            faq: [
                {
                    q: 'كيف أحسب عمري في تاريخ معين؟',
                    a: 'أدخل تاريخ ميلادك، ثم التاريخ الذي تريد معرفة عمرك فيه، فيظهر العمر بالسنوات والأشهر والأيام.',
                },
                {
                    q: 'هل يمكن حساب العمر في تاريخ مستقبلي؟',
                    a: 'نعم، اختر أي تاريخ قادم كتاريخ مرجعي لتعرف كم سيكون عمرك فيه.',
                },
            ],
        },
        en: {
            title: 'Age Calculator Between Two Dates: Years, Months, Days | Adawaty',
            description: 'Enter a birth date and any other date to get the exact age on that day in years, months and days. The second date can be today, in the past or in the future.',
            h1: 'Age at a Specific Date',
            introHeading: 'Working out age between two dates',
            intro: [
                'Enter the date of birth and the reference date you care about, for example a school cut-off or an application deadline. The calculator gives the age in full years, plus the remaining months and days.',
                'The reference date can be today, earlier or later, as long as it comes after the birth date. Leftover days are counted against the real length of the month.',
            ],
            faq: [
                {
                    q: 'How do I calculate someone’s age on a certain date?',
                    a: 'Enter the birth date and the date you want, and the age appears in years, months and days.',
                },
                {
                    q: 'Can I see how old I will be on a future date?',
                    a: 'Yes. Use a future date as the reference date.',
                },
            ],
        },
    },
    'csv-delimiter-converter': {
        ar: {
            title: 'تغيير فاصل CSV: فاصلة أو فاصلة منقوطة أو Tab | أدواتي',
            description: 'حوّل بيانات CSV من الفاصلة إلى الفاصلة المنقوطة أو علامة التبويب أو الشرطة العمودية والعكس، مع الحفاظ على الحقول المقتبسة والأسطر داخلها، ونزّل الناتج.',
            h1: 'تغيير فاصل ملف CSV',
            introHeading: 'متى تحتاج تغيير فاصل CSV',
            intro: [
                'بعض نسخ Excel تتوقع الفاصلة المنقوطة (;) بدل الفاصلة، وبعض الأنظمة تطلب Tab أو الشرطة العمودية (|). الصق بيانات CSV، واختر الفاصل الحالي والفاصل الجديد، فتحصل على البيانات بالفاصل المطلوب في ملف ‎.csv جاهز للتنزيل.',
                'الأداة تقرأ الحقول المقتبسة بعلامات التنصيص بشكل صحيح، فلا تنكسر الأعمدة التي تحتوي على فواصل أو أسطر جديدة داخل الخلية.',
            ],
            faq: [
                {
                    q: 'كيف أحوّل CSV من فاصلة إلى فاصلة منقوطة؟',
                    a: 'الصق البيانات، واختر الفاصلة كفاصل حالي والفاصلة المنقوطة كفاصل جديد، ثم نزّل الناتج.',
                },
                {
                    q: 'هل تتأثر الخلايا التي تحتوي على فواصل؟',
                    a: 'لا. الحقول المقتبسة تُقرأ كخلية واحدة حتى لو احتوت على فاصل أو سطر جديد.',
                },
            ],
        },
        en: {
            title: 'CSV Delimiter Converter: Comma, Semicolon, Tab, Pipe | Adawaty',
            description: 'Change a CSV’s delimiter between comma, semicolon, tab and pipe. Quoted fields with commas or line breaks inside them are kept intact. Paste, convert, download.',
            h1: 'CSV Delimiter Converter',
            introHeading: 'Switching a CSV’s separator',
            intro: [
                'Paste your CSV data, choose the current delimiter and the one you want, and download the converted text as a .csv file. Typical uses are turning a comma file into a semicolon file for a European Excel locale, or into tab-separated data for another system.',
                'The parser understands quoted fields, so a cell that contains the delimiter or a line break stays in one column instead of breaking the row.',
            ],
            faq: [
                {
                    q: 'How do I change a CSV delimiter online?',
                    a: 'Paste the data, set Current delimiter and New delimiter, then download the result.',
                },
                {
                    q: 'Will cells that contain commas break?',
                    a: 'No. Quoted fields are treated as one value even when they contain the delimiter or a new line.',
                },
            ],
        },
    },
    'tile-calculator': {
        ar: {
            title: 'حاسبة عدد البلاط للمتر المربع مع نسبة الهدر | أدواتي',
            description: 'احسب عدد البلاطات التي تحتاجها لأرضية من مساحتها بالمتر المربع ومقاس البلاطة بالسنتيمتر، مثل 60×60 أو 30×30، مع نسبة هدر للقص والكسر.',
            h1: 'حاسبة عدد البلاط',
            introHeading: 'كيف تحسب عدد البلاط',
            intro: [
                'أدخل مساحة الأرضية بالمتر المربع، وعرض البلاطة وطولها بالسنتيمتر، ونسبة الهدر (10% افتراضيًا). تحسب الأداة مساحة البلاطة الواحدة، ثم تقسم المساحة بعد إضافة الهدر عليها وتقرّب الناتج لأعلى إلى عدد صحيح، وتعرض أيضًا المساحة التي ستشتريها فعليًا.',
                'مثال: أرضية 24 م² ببلاط 60×60 سم (0.36 م² للبلاطة) ونسبة هدر 10% تحتاج 74 بلاطة. للغرف غير المستطيلة احسب المساحة أولًا ثم أدخلها.',
            ],
            faq: [
                {
                    q: 'كم بلاطة 60×60 في المتر المربع؟',
                    a: 'البلاطة 60×60 سم مساحتها 0.36 م²، لذلك يحتاج المتر المربع حوالي 2.8 بلاطة قبل إضافة الهدر.',
                },
                {
                    q: 'ما نسبة الهدر المناسبة؟',
                    a: 'الحاسبة تبدأ بـ 10% ويمكنك تغييرها من 0% إلى 100%. الغرف ذات الزوايا الكثيرة أو التركيب المائل تحتاج عادة نسبة أكبر.',
                },
            ],
        },
        en: {
            title: 'Tile Calculator: How Many Tiles Do I Need? | Adawaty',
            description: 'Find how many floor tiles you need from the area in square metres and the tile size in centimetres, such as 60×60 or 30×30, plus a waste allowance for cuts.',
            h1: 'Tile Calculator',
            introHeading: 'How the tile count is worked out',
            intro: [
                'Enter the floor area in m², the tile width and length in cm and a waste allowance (10% by default). The calculator works out the area of one tile, divides the floor area plus waste by it and rounds up to a whole tile. It also shows the total area you will actually buy.',
                'For example, 24 m² with 60 × 60 cm tiles (0.36 m² each) and 10% waste needs 74 tiles. For an irregular room, measure the area first and enter that figure.',
            ],
            faq: [
                {
                    q: 'How many 60×60 tiles are in a square metre?',
                    a: 'A 60 × 60 cm tile covers 0.36 m², so one square metre takes about 2.8 tiles before any waste allowance.',
                },
                {
                    q: 'How much waste should I allow?',
                    a: 'The field starts at 10% and accepts 0% to 100%. Rooms with many corners or a diagonal layout usually need more.',
                },
            ],
        },
    },
    'html-to-markdown-converter': {
        ar: {
            title: 'تحويل HTML إلى Markdown أونلاين | أدواتي',
            description: 'الصق كود HTML لتحويل العناوين والفقرات والروابط والصور والقوائم والخط العريض والمائل والاقتباسات إلى Markdown، ثم نزّل النتيجة كملف ‎.md.',
            h1: 'تحويل HTML إلى Markdown',
            introHeading: 'ما الذي يتحوّل إلى Markdown',
            intro: [
                'الصق كود HTML، فتحوّل الأداة العناوين من h1 إلى h6 إلى علامات #، والفقرات إلى أسطر منفصلة، والروابط إلى [نص](رابط)، والصور إلى ![وصف](مصدر)، وعناصر القوائم إلى أسطر تبدأ بشرطة، والخط العريض والمائل والكود والاقتباسات والخط الفاصل إلى صيغتها في Markdown.',
                'أي وسوم أخرى تُحذف ويبقى نصها، والجداول لا تتحول إلى جداول Markdown. تنزل النتيجة كملف adawaty-converted.md، والتحويل يتم داخل متصفحك.',
            ],
            faq: [
                {
                    q: 'هل تتحول الجداول إلى Markdown؟',
                    a: 'لا. الأداة تحوّل العناوين والفقرات والروابط والصور والقوائم والتنسيق الأساسي، أما الجداول فيبقى نص خلاياها فقط.',
                },
                {
                    q: 'هل تحتفظ القوائم المرقمة بأرقامها؟',
                    a: 'عناصر القوائم كلها تتحول إلى أسطر تبدأ بشرطة (-)، سواء كانت القائمة مرقمة أو نقطية.',
                },
            ],
        },
        en: {
            title: 'HTML to Markdown Converter Online | Adawaty',
            description: 'Paste HTML and turn headings, paragraphs, links, images, lists, bold, italic, code and blockquotes into Markdown, then download the result as a .md file.',
            h1: 'HTML to Markdown Converter',
            introHeading: 'What gets converted',
            intro: [
                'Paste HTML and the converter maps h1–h6 to # headings, paragraphs to separate blocks, links to [text](url), images to ![alt](src), list items to "- " lines, and strong, em, code, blockquote and hr to their Markdown equivalents. It is handy for moving web content into a README, docs site or static blog.',
                'Other tags are dropped and their text kept; tables are not turned into Markdown tables. The output downloads as adawaty-converted.md, and the conversion runs in your browser.',
            ],
            faq: [
                {
                    q: 'Does it convert HTML tables?',
                    a: 'No. Headings, paragraphs, links, images, lists and inline formatting are converted; tables keep only their cell text.',
                },
                {
                    q: 'Are numbered lists kept as numbers?',
                    a: 'All list items become "- " bullet lines, whether the original list was ordered or unordered.',
                },
            ],
        },
    },
    'image-cropper': {
        ar: {
            title: 'قص الصورة أونلاين بالبكسل وبالتحديد الدقيق | أدواتي',
            description: 'قص جزءًا محددًا من الصورة بإدخال نقطة البداية والعرض والارتفاع بالبكسل، ثم نزّل الصورة المقصوصة. يعمل مع JPG وPNG وWebP دون رفع الصورة.',
            h1: 'قص الصورة بالبكسل',
            introHeading: 'كيف تقص جزءًا محددًا من الصورة',
            intro: [
                'اختر الصورة، ثم أدخل البداية الأفقية والرأسية بالبكسل محسوبة من أعلى يسار الصورة، وعرض الجزء المطلوب وارتفاعه. اضغط «اقتص الصورة» فتحصل على الجزء الذي حددته بالضبط.',
                'إذا تجاوزت منطقة القص حدود الصورة تعرض الأداة أبعاد الصورة الأصلية لتصحح القيم. صور JPG وPNG وWebP تبقى بصيغتها، وGIF وBMP تُحفظ PNG. المعالجة على جهازك بالكامل.',
            ],
            faq: [
                {
                    q: 'كيف أقص الصورة بمقاس محدد بالبكسل؟',
                    a: 'اكتب العرض والارتفاع المطلوبين بالبكسل، ونقطة البداية من أعلى يسار الصورة، ثم اضغط «اقتص الصورة».',
                },
                {
                    q: 'كيف أعرف أبعاد صورتي قبل القص؟',
                    a: 'استخدم أداة معرفة أبعاد الصورة وحجمها، أو جرّب القص وستظهر لك الأبعاد إذا تجاوزت القيم حدود الصورة.',
                },
            ],
        },
        en: {
            title: 'Crop Image Online to Exact Pixels | Adawaty',
            description: 'Cut out an exact area of a picture by entering the start position, width and height in pixels, then download the cropped image. JPG, PNG and WebP, no upload.',
            h1: 'Crop an Image by Pixels',
            introHeading: 'How to crop an exact area',
            intro: [
                'Choose an image, enter the left and top position in pixels (measured from the top-left corner) and the width and height of the area you want. Click Crop image and download exactly that rectangle.',
                'If the area runs past the edge of the picture, the tool tells you the image’s real dimensions so you can adjust. JPG, PNG and WebP keep their format; GIF and BMP are saved as PNG. Everything is processed on your device.',
            ],
            faq: [
                {
                    q: 'How do I crop an image to a specific size in pixels?',
                    a: 'Enter the width and height you need, set the left and top position from the top-left corner, and click Crop image.',
                },
                {
                    q: 'How do I find my image’s dimensions first?',
                    a: 'Use the Image Size Analyzer, or simply try a crop: if it is too large, the tool shows the image’s dimensions.',
                },
            ],
        },
    },
    'scanned-pdf-to-word-ocr': {
        ar: {
            title: 'تحويل PDF مصور إلى Word قابل للتعديل بالعربي OCR | أدواتي',
            description: 'حوّل ملف PDF ممسوح ضوئيًا إلى مستند Word (DOCX) يحتوي على النص المستخرج بالعربية أو الإنجليزية أو الاثنين، مع فصل كل صفحة عن التالية.',
            h1: 'تحويل PDF مصور إلى Word بتقنية OCR',
            introHeading: 'كيف يتحول PDF المصور إلى Word',
            intro: [
                'ملفات PDF المصورة صور للصفحات وليس فيها نص يمكن نسخه. اختر الملف ولغة النص فيه (العربية أو الإنجليزية أو الاثنتين)، فتقرأ الأداة كل صفحة بتقنية OCR وتنشئ ملف Word يفصل نص كل صفحة عن التالية، باسم الملف الأصلي مع إضافة ‎-ocr.docx.',
                'الملف الناتج يحتوي على النص فقط؛ لا يعيد بناء التنسيق المعقد ولا الصور ولا الجداول. كلما كانت الصفحات أوضح كانت النتيجة أدق، والملفات الطويلة تحتاج وقتًا أطول. التعرف يتم على جهازك افتراضيًا، ويمكنك اختيار الذكاء الاصطناعي السحابي لأول 10 صفحات: أدق غالبًا مع العربية، ويرسل صور الصفحات إلى Cloudflare Workers AI دون أن نخزّنها، وله حد مجاني يومي.',
            ],
            faq: [
                {
                    q: 'هل يدعم التحويل اللغة العربية؟',
                    a: 'نعم. اختر «العربية» أو «العربية والإنجليزية» من لغة المستند قبل التحويل.',
                },
                {
                    q: 'هل يحافظ ملف Word على تنسيق الـ PDF؟',
                    a: 'لا. يُنقل النص المستخرج صفحةً بصفحة، أما التنسيق المعقد والصور والجداول فلا يُعاد بناؤها.',
                },
                {
                    q: 'هل يُرفع الملف إذا اخترت الذكاء الاصطناعي السحابي؟',
                    a: 'الملف نفسه لا يُرفع. الوضع السحابي اختياري ولا يعمل إلا بعد موافقتك: تُرسل صور أول 10 صفحات عبر خادم الموقع إلى Cloudflare Workers AI. لا نخزّن الصور ولا النص ولا عنوان بروتوكول الإنترنت (IP)، وتذكر Cloudflare أنها لا تحتفظ بالمدخلات ولا تستخدمها في التدريب. له حد مجاني يومي، وعند الوصول إليه يكمل Tesseract على جهازك.',
                },
            ],
        },
        en: {
            title: 'Scanned PDF to Word with OCR, Arabic & English | Adawaty',
            description: 'Turn a scanned or image-only PDF into an editable Word (DOCX) file. OCR reads Arabic, English or both, and the recognised text is split page by page.',
            h1: 'Scanned PDF to Word (OCR)',
            introHeading: 'How the OCR conversion works',
            intro: [
                'A scanned PDF holds pictures of pages, so there is no text to copy. Choose the file and the language (Arabic, English, or both); each page is recognised with OCR and the text goes into a Word document that keeps each page’s text separate, named after your file with -ocr.docx at the end.',
                'The result is the recognised text only: complex layouts, images and tables are not rebuilt. Clean, sharp scans give the best accuracy, and long documents take longer. Recognition runs on your device by default; you can choose Cloud AI for the first 10 pages, which is usually more accurate for Arabic, sends the page images to Cloudflare Workers AI without us storing them, and has a free daily limit.',
            ],
            faq: [
                {
                    q: 'Can it convert a scanned Arabic PDF to Word?',
                    a: 'Yes. Choose Arabic, or Arabic and English, as the document language before converting.',
                },
                {
                    q: 'Will the Word file keep the PDF’s layout?',
                    a: 'No. The recognised text is transferred page by page; layouts, images and tables are not recreated.',
                },
                {
                    q: 'Is the file uploaded if I pick Cloud AI?',
                    a: 'The file itself is not uploaded. Cloud mode is optional and runs only after you confirm: images of the first 10 pages are sent through the site\'s server to Cloudflare Workers AI. We don\'t store the images, the text or your IP address, and Cloudflare says it neither keeps the inputs nor trains on them. It has a free daily allowance; when that is reached, Tesseract finishes on your device.',
                },
            ],
        },
    },
    'calorie-deficit-calculator': {
        ar: {
            title: 'حاسبة عجز السعرات الحرارية اليومي | أدواتي',
            description: 'أدخل سعرات الحفاظ على وزنك وحجم العجز اليومي الذي تريده لتعرف هدف السعرات اليومي والتغير التقديري في الوزن أسبوعيًا بالكيلوجرام.',
            h1: 'حاسبة عجز السعرات',
            introHeading: 'كيف تعمل حاسبة عجز السعرات',
            intro: [
                'أدخل عدد السعرات التي تحافظ على وزنك الحالي، ثم العجز اليومي الذي تريده (500 افتراضيًا). تطرح الحاسبة العجز من سعرات الحفاظ لتعطيك هدف السعرات اليومي، وتقدّر التغير الأسبوعي بقسمة عجز الأسبوع على 7700 سعرة لكل كيلوجرام.',
                'الحاسبة لا تقدّر سعرات الحفاظ بنفسها، لذلك تحتاج أن تعرف هذا الرقم مسبقًا. النتائج تقديرية، والعجز الكبير يحتاج إلى إشراف متخصص.',
            ],
            faq: [
                {
                    q: 'كم سعرة أحتاج يوميًا لعجز 500 سعرة؟',
                    a: 'اطرح 500 من سعرات الحفاظ على وزنك. مثلًا إذا كانت 2400 فالهدف 1900 سعرة يوميًا.',
                },
                {
                    q: 'كيف يُقدَّر التغير الأسبوعي في الوزن؟',
                    a: 'يُضرب العجز اليومي في 7 ويُقسم على 7700 سعرة لكل كيلوجرام. عجز 500 يوميًا يعطي حوالي 0.45 كجم أسبوعيًا كتقدير.',
                },
            ],
        },
        en: {
            title: 'Calorie Deficit Calculator: Daily Calorie Target | Adawaty',
            description: 'Enter your maintenance calories and the daily deficit you want to get a daily calorie target and an estimated weekly change in weight in kilograms.',
            h1: 'Calorie Deficit Calculator',
            introHeading: 'How the deficit calculation works',
            intro: [
                'Enter the calories that maintain your current weight and the daily deficit you are aiming for (500 by default). The calculator subtracts the deficit to give your daily calorie target, and estimates the weekly change by dividing the week’s deficit by 7,700 kcal per kilogram.',
                'It does not estimate maintenance calories for you, so you need that number first. The results are estimates, and large deficits should be discussed with a professional.',
            ],
            faq: [
                {
                    q: 'What is my calorie target for a 500 kcal deficit?',
                    a: 'Subtract 500 from your maintenance calories. With 2,400 kcal maintenance, the target is 1,900 kcal a day.',
                },
                {
                    q: 'How is the weekly weight change estimated?',
                    a: 'The daily deficit is multiplied by 7 and divided by 7,700 kcal per kg. A 500 kcal daily deficit works out to roughly 0.45 kg a week.',
                },
            ],
        },
    },
    'json-tree-viewer': {
        ar: {
            title: 'عرض JSON كشجرة أونلاين مع نوع كل قيمة | أدواتي',
            description: 'الصق JSON لتراه كشجرة نصية توضح الكائنات والمصفوفات المتداخلة ومستوياتها ونوع كل قيمة وعدد عناصر كل مصفوفة، مع رسالة واضحة إذا كان JSON غير صالح.',
            h1: 'عرض JSON كشجرة',
            introHeading: 'قراءة بنية JSON بسرعة',
            intro: [
                'الصق بيانات JSON فتعرضها الأداة كشجرة نصية بخطوط تفرع، يظهر فيها كل مفتاح وقيمته، ونوع الكائنات، وعدد عناصر كل مصفوفة مثل array(3). هذا يسهّل فهم ردود الـ API الطويلة أو ملفات الإعدادات المتداخلة.',
                'إذا كان النص غير صالح تظهر رسالة الخطأ من محلل JSON لتعرف موضع المشكلة. الأداة تختلف عن منسّق JSON العادي لأنها تركّز على الهيكل ونوع كل قيمة.',
            ],
            faq: [
                {
                    q: 'ما الفرق بين عرض JSON كشجرة وتنسيق JSON؟',
                    a: 'التنسيق يعيد ترتيب المسافات فقط، أما الشجرة فتوضح التداخل بخطوط تفرع وتكتب نوع كل كائن وعدد عناصر المصفوفات.',
                },
                {
                    q: 'ماذا يحدث إذا كان JSON غير صالح؟',
                    a: 'تظهر رسالة «JSON غير صالح» مع تفاصيل الخطأ من المحلل بدل الشجرة.',
                },
            ],
        },
        en: {
            title: 'JSON Tree Viewer Online: See Structure and Types | Adawaty',
            description: 'Paste JSON and see it as a text tree that shows nested objects and arrays, each value’s type and every array’s length. Invalid JSON gets a clear parser error.',
            h1: 'JSON Tree Viewer',
            introHeading: 'Read JSON structure at a glance',
            intro: [
                'Paste JSON and it is drawn as a text tree with branch lines, listing every key and value, the type of each object and the length of each array, such as array(3). It makes long API responses and deeply nested config files easier to follow.',
                'If the input is not valid JSON, the parser’s error message is shown so you can find the problem. Unlike a formatter, the focus here is the shape of the data and the type of each value.',
            ],
            faq: [
                {
                    q: 'How is this different from a JSON formatter?',
                    a: 'A formatter only re-indents the text. The tree view draws the nesting with branch lines and labels each object’s type and each array’s length.',
                },
                {
                    q: 'What happens with invalid JSON?',
                    a: 'You get an "Invalid JSON" message with the parser’s details instead of a tree.',
                },
            ],
        },
    },
    'stereo-to-mono-converter': {
        ar: {
            title: 'تحويل الصوت من Stereo إلى Mono أونلاين | أدواتي',
            description: 'ادمج قناتي الصوت اليسرى واليمنى في قناة Mono واحدة بالتساوي، ونزّل الناتج بصيغة WAV. يقبل MP3 وWAV وOGG وM4A وAAC وFLAC وOpus دون رفع الملف.',
            h1: 'تحويل Stereo إلى Mono',
            introHeading: 'لماذا وكيف تحوّل الصوت إلى Mono',
            intro: [
                'تحويل التسجيل إلى Mono مفيد للبودكاست والتسجيلات الصوتية والمكالمات، أو عندما يُسمع الصوت من سماعة واحدة فقط. اختر الملف واضغط «حوّل إلى Mono»، فتُمزج كل القنوات بالتساوي في قناة واحدة وتنزل النتيجة بصيغة WAV.',
                'المعالجة تتم داخل متصفحك ولا يُرفع الملف إلى أي خادم.',
            ],
            faq: [
                {
                    q: 'كيف أحوّل ملف MP3 من Stereo إلى Mono؟',
                    a: 'اختر الملف واضغط «حوّل إلى Mono»، ثم نزّل ملف WAV الناتج.',
                },
                {
                    q: 'هل يضيع جزء من الصوت عند التحويل؟',
                    a: 'القنوات تُمزج بالتساوي في قناة واحدة، فيبقى ما في القناتين مسموعًا لكن دون الإحساس بالاتجاه يمينًا ويسارًا.',
                },
            ],
        },
        en: {
            title: 'Stereo to Mono Converter: Make Audio Mono Online | Adawaty',
            description: 'Mix the left and right channels of an audio file evenly into one mono channel and download it as WAV. Works with MP3, WAV, OGG, M4A, AAC, FLAC and Opus.',
            h1: 'Stereo to Mono Converter',
            introHeading: 'Converting audio to mono',
            intro: [
                'Mono is useful for podcasts, voice recordings and audio that will be heard through a single speaker or earbud. Choose a file and click Convert to mono: all channels are mixed evenly into one, and the result downloads as a WAV file.',
                'The conversion runs in your browser, so the file is never uploaded.',
            ],
            faq: [
                {
                    q: 'How do I convert an MP3 to mono?',
                    a: 'Choose the file, click Convert to mono and download the WAV file it produces.',
                },
                {
                    q: 'Do I lose anything when converting to mono?',
                    a: 'Both channels are blended evenly, so everything stays audible, but the left-right stereo placement is gone.',
                },
            ],
        },
    },
    'video-audio-remover': {
        ar: {
            title: 'إزالة الصوت من الفيديو أونلاين بدون برامج | أدواتي',
            description: 'احذف الصوت من فيديو MP4 أو MOV أو WebM أو MKV أو AVI ونزّل نسخة صامتة بصيغة MP4. تتم العملية داخل متصفحك دون تثبيت برامج ودون رفع الفيديو.',
            h1: 'إزالة الصوت من الفيديو',
            introHeading: 'كيف تحذف الصوت من الفيديو',
            intro: [
                'اختر الفيديو واضغط «احذف الصوت». تحذف الأداة المسار الصوتي كاملًا وتعيد حفظ الصورة بصيغة MP4 (H.264) بجودة عالية، فتحصل على فيديو صامت جاهز للنشر أو لإضافة صوت آخر عليه.',
                'تتم المعالجة على جهازك داخل المتصفح، لذلك لا يُرفع الفيديو. الفيديوهات الطويلة أو عالية الدقة تحتاج وقتًا أطول لأن الصورة يُعاد ترميزها.',
            ],
            faq: [
                {
                    q: 'كيف أحذف الصوت من الفيديو بدون برامج؟',
                    a: 'افتح الأداة في المتصفح، واختر الفيديو، واضغط «احذف الصوت»، ثم نزّل النسخة الصامتة.',
                },
                {
                    q: 'ما صيغة الفيديو الناتج؟',
                    a: 'MP4 دائمًا، أيًّا كانت صيغة الفيديو الأصلي (MP4 أو MOV أو WebM أو MKV أو AVI).',
                },
            ],
        },
        en: {
            title: 'Remove Audio from Video Online, No Software | Adawaty',
            description: 'Strip the sound from an MP4, MOV, WebM, MKV or AVI video and download a silent MP4. It runs in your browser, with nothing to install and no upload.',
            h1: 'Remove Audio from a Video',
            introHeading: 'How to mute a video file',
            intro: [
                'Choose a video and click Remove audio. The audio track is dropped entirely and the picture is saved as a high-quality H.264 MP4, giving you a silent clip to post as it is or to put new sound on.',
                'Processing happens on your device inside the browser, so the video is not uploaded. Long or high-resolution videos take longer because the picture is re-encoded.',
            ],
            faq: [
                {
                    q: 'How do I remove sound from a video without installing anything?',
                    a: 'Open the tool in your browser, choose the video, click Remove audio and download the silent copy.',
                },
                {
                    q: 'What format is the silent video?',
                    a: 'Always MP4, whether the original was MP4, MOV, WebM, MKV or AVI.',
                },
            ],
        },
    },
    'paint-calculator': {
        ar: {
            title: 'حاسبة كمية الدهان باللتر للجدران | أدواتي',
            description: 'احسب كم لترًا من الدهان تحتاجه من مساحة الجدران بالمتر المربع وعدد الطبقات وتغطية اللتر، مع نسبة هدر، وتظهر الكمية مقرّبة لأعلى لأقرب لتر.',
            h1: 'حاسبة كمية الدهان',
            introHeading: 'كيف تحسب كمية الدهان',
            intro: [
                'أدخل مساحة الجدران بالمتر المربع بعد طرح الأبواب والنوافذ، وعدد الطبقات (من 1 إلى 10)، وتغطية اللتر الواحد بالمتر المربع كما هي مكتوبة على العلبة (10 م² افتراضيًا)، ونسبة الهدر (10% افتراضيًا).',
                'المعادلة: اللترات = المساحة × عدد الطبقات ÷ التغطية × (1 + الهدر). مثلًا 80 م² بطبقتين وتغطية 10 م²/لتر وهدر 10% تحتاج 17.6 لترًا، أي 18 لترًا بعد التقريب.',
            ],
            faq: [
                {
                    q: 'كم لتر دهان أحتاج لغرفة؟',
                    a: 'احسب مساحة الجدران، واضربها في عدد الطبقات، واقسم على تغطية اللتر، ثم أضف نسبة هدر. الحاسبة تقوم بذلك وتقرّب الناتج لأعلى.',
                },
                {
                    q: 'من أين أعرف تغطية اللتر؟',
                    a: 'تكتبها الشركات المصنعة على العلبة عادة بالمتر المربع لكل لتر. إن لم تجدها فالقيمة الافتراضية في الحاسبة 10 م²/لتر.',
                },
            ],
        },
        en: {
            title: 'Paint Calculator: How Many Litres of Paint Do I Need? | Adawaty',
            description: 'Estimate the litres of paint for your walls from the area in m², number of coats and coverage per litre, with a waste allowance. Also rounded up to whole litres.',
            h1: 'Paint Calculator',
            introHeading: 'How the paint estimate works',
            intro: [
                'Enter the wall area in square metres (with doors and windows taken off), the number of coats from 1 to 10, the coverage per litre from the tin (10 m²/L by default) and a waste allowance (10% by default).',
                'Litres = area × coats ÷ coverage × (1 + waste). For 80 m², two coats, 10 m²/L and 10% waste you need 17.6 L, shown rounded up to 18 L.',
            ],
            faq: [
                {
                    q: 'How much paint do I need for a room?',
                    a: 'Work out the wall area, multiply by the number of coats, divide by the coverage per litre and add some waste. The calculator does this and rounds up.',
                },
                {
                    q: 'Where do I find the coverage per litre?',
                    a: 'It is usually printed on the tin in m² per litre. If you cannot find it, the calculator starts at 10 m²/L.',
                },
            ],
        },
    },
    'video-watermark': {
        ar: {
            title: 'إضافة علامة مائية أو شعار على الفيديو أونلاين | أدواتي',
            description: 'ضع شعارك أو صورة علامة مائية PNG أو JPG أو WebP فوق الفيديو في أحد الأركان الأربعة أو المنتصف، ونزّل الفيديو بصيغة MP4. يعمل داخل متصفحك.',
            h1: 'إضافة علامة مائية للفيديو',
            introHeading: 'كيف تضيف شعارًا على الفيديو',
            intro: [
                'اختر الفيديو، ثم صورة الشعار أو العلامة المائية، وحدّد موضعها: أعلى أو أسفل اليمين، أو أعلى أو أسفل اليسار، أو المنتصف. توضع الصورة بحجمها الأصلي على بعد 10 بكسل من حافة الفيديو، ويبقى الصوت كما هو.',
                'لأفضل نتيجة استخدم صورة PNG بخلفية شفافة، واضبط حجمها قبل الإضافة لأن الأداة لا تغيّر مقاس الصورة. الناتج ملف MP4، والمعالجة على جهازك دون رفع الفيديو.',
            ],
            faq: [
                {
                    q: 'كيف أضع شعاري على الفيديو؟',
                    a: 'اختر الفيديو ثم صورة الشعار، وحدد الركن أو المنتصف، واضغط «أضف علامة مائية» ونزّل الناتج.',
                },
                {
                    q: 'هل يمكن تغيير حجم العلامة المائية؟',
                    a: 'تُوضع الصورة بحجمها الأصلي بالبكسل، لذلك صغّرها أو كبّرها قبل اختيارها، مثلًا بأداة تغيير حجم الصور.',
                },
            ],
        },
        en: {
            title: 'Add Watermark or Logo to Video Online | Adawaty',
            description: 'Place a logo or watermark image (PNG, JPG or WebP) over your video in any corner or the centre, and download the result as MP4. Runs in your browser.',
            h1: 'Add a Watermark to a Video',
            introHeading: 'How to put a logo on a video',
            intro: [
                'Choose the video, then the logo or watermark image, and pick a position: top-left, top-right, bottom-left, bottom-right or centre. The image is placed at its own pixel size, 10 px in from the edge, and the original audio is kept.',
                'A PNG with a transparent background gives the cleanest look. The tool does not resize the image, so size it before you add it. The output is an MP4, processed on your device without uploading the video.',
            ],
            faq: [
                {
                    q: 'How do I add my logo to a video?',
                    a: 'Choose the video and the logo image, select a corner or the centre, click Add watermark and download the result.',
                },
                {
                    q: 'Can I change the watermark size?',
                    a: 'The image is used at its original pixel size, so resize it first, for example with an image resizer, before adding it.',
                },
            ],
        },
    },
};
