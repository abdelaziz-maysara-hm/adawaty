/** Bilingual usage guides for five existing, tested tools (0.5.167). */
export const SEO_OVERRIDES_BATCH6_ESSENTIALS = {
    'pdf-splitter': {
        ar: {
            title: 'تقسيم PDF إلى صفحة لكل ملف وتنزيل ZIP | أدواتي',
            description: 'افصل صفحات PDF كلها إلى ملفات مستقلة بالترتيب، وحمّلها دفعة واحدة في ZIP. تتم المعالجة في متصفحك دون رفع المستند.',
            h1: 'تقسيم مستند PDF إلى ملفات صفحة واحدة',
            introHeading: 'صفحة واحدة في كل ملف',
            intro: ['استخدم هذه الأداة عندما تريد مشاركة صفحات المستند منفصلة بدل إرسال الملف كاملًا. تحصل على ملف PDF مستقل لكل صفحة، وتُجمع الملفات في أرشيف ZIP واحد.', 'الصفحات تبقى بترتيب المستند. المعالجة تتم في المتصفح، فالمستند الأصلي لا يُرفع إلى خادم.'],
            sections: [
                { heading: 'طريقة التقسيم', ordered: true, items: ['اختر ملف PDF واحدًا واضغط «قسّم PDF».', 'نزّل ZIP وفك الضغط لفتح ملفات الصفحات.'] },
                { heading: 'مثال من ملف اختبار', items: ['ملف من ثلاث صفحات يعطي ثلاثة ملفات، من page-1.pdf إلى page-3.pdf.', 'الملف الثاني يحتوي على الصفحة الثانية وحدها؛ لا تُدمج الصفحات معًا.'] },
                { heading: 'حدود الأداة', items: ['تقسّم الأداة كل الصفحات. إذا أردت صفحات بعينها، استخدم أداة استخراج صفحات PDF.', 'المستندات الكبيرة تحتاج ذاكرة ووقتًا أكثر.'] },
            ],
            faq: [
                { q: 'هل تخرج الصفحات كصور؟', a: 'لا، كل صفحة تخرج كملف PDF مستقل.' },
                { q: 'هل أحتاج لتنزيل كل صفحة وحدها؟', a: 'لا، الأداة تجمع ملفات الصفحات داخل ZIP واحد.' },
                { q: 'هل تغيّر الأداة ترتيب الصفحات؟', a: 'لا، الرقم في اسم كل ملف يدل على ترتيب صفحته في المستند.' },
                { q: 'هل يُرفع المستند إلى سيرفر؟', a: 'لا، يُعالَج الملف داخل المتصفح.' },
            ],
        },
        en: {
            title: 'Split PDF into Single-Page Files in One ZIP | Adawaty',
            description: 'Save every PDF page as its own document, in order. Download one ZIP with all the pages. Processing takes place in your browser.',
            h1: 'Split a PDF into one document per page',
            introHeading: 'Get separately shareable PDF pages',
            intro: ['Split a report, receipt bundle, or worksheet so each page has its own file. The download is a ZIP of PDFs, not a folder of images.', 'The numbers in the filenames follow the source order. The original PDF stays in your browser during processing.'],
            sections: [
                { heading: 'Split and download', ordered: true, items: ['Select one PDF and choose Split PDF.', 'Download the ZIP, then extract it to open the individual files.'] },
                { heading: 'A tested three-page example', items: ['A three-page fixture returned page-1.pdf, page-2.pdf, and page-3.pdf.', 'The second file contained only the original second page.'] },
                { heading: 'What this tool does not do', items: ['This splits every page. Use Extract PDF Pages to choose a range or specific pages instead.', 'Large documents may need extra memory and processing time.'] },
            ],
            faq: [
                { q: 'Are the results still PDFs?', a: 'Yes. Each output file is a single-page PDF.' },
                { q: 'How many downloads do I need?', a: 'One. The ZIP contains all the output files.' },
                { q: 'How do I identify the original page number?', a: 'Check the number in the filename; it matches the original order.' },
                { q: 'Does the website receive my PDF?', a: 'No. The split runs locally in the browser.' },
            ],
        },
    },
    'image-resizer': {
        ar: {
            title: 'تغيير عرض الصورة مع حفظ نسبة الأبعاد | أدواتي',
            description: 'اضبط عرض الصورة بالبكسل واترك للأداة حساب الارتفاع تلقائيًا. نزّل الصورة بالمقاس الجديد دون قصّها أو رفعها.',
            h1: 'تغيير مقاس الصورة بالعرض المطلوب',
            introHeading: 'حدّد العرض من غير ما تمدّد الصورة',
            intro: ['عندما يطلب موقع عرضًا محددًا لصورة، اكتب العرض الجديد بالبكسل بدل تجربة مقاسات عشوائية. الأداة تحسب الارتفاع بناءً على نسبة أبعاد الصورة الأصلية.', 'تغيير الأبعاد لا يساوي القص ولا يضمن حجم ملف معين. الصورة تُعالَج في المتصفح وتُنَزَّل كملف جديد.'],
            sections: [
                { heading: 'تغيير المقاس', ordered: true, items: ['اختر الصورة وأدخل العرض الجديد بالبكسل.', 'غيّر الجودة إذا احتجت، ثم اضغط «غيّر المقاس» ونزّل الملف.'] },
                { heading: 'مثال بالأبعاد', items: ['صورة عرضها 800 وارتفاعها 400 بكسل تصبح 300 × 150 عند إدخال عرض 300.', 'الصورة الناتجة في هذا المثال بقيت بصيغة PNG.'] },
                { heading: 'ما لا يفعله تغيير المقاس', items: ['لا تختار الأداة عرضًا وارتفاعًا مستقلين، ولا تقص أطراف الصورة.', 'تقليل الجودة لا يحدد حجمًا نهائيًا بالكيلوبايت، وضبط الجودة لا يغيّر ترميز PNG غير الفاقد.'] },
            ],
            faq: [
                { q: 'هل أحتاج إلى حساب الارتفاع؟', a: 'لا. يتغير الارتفاع تلقائيًا حتى تبقى نسبة العرض إلى الارتفاع كما هي.' },
                { q: 'هل تقص الأداة الصورة؟', a: 'لا. تتغير أبعاد الصورة كاملة من غير حذف أجزاء منها.' },
                { q: 'هل يمكن اختيار العرض بالبكسل؟', a: 'نعم، أدخل العرض المطلوب في خانة «العرض الجديد».' },
                { q: 'هل يُرفع الملف خارج جهازي؟', a: 'لا. المعالجة والتنزيل يتمان داخل المتصفح.' },
            ],
        },
        en: {
            title: 'Resize Image Width and Keep the Aspect Ratio | Adawaty',
            description: 'Enter a new image width in pixels. Height adjusts proportionally, so the image is resized without stretching or cropping. No upload.',
            h1: 'Resize an image to a specific width',
            introHeading: 'Set the width without stretching the picture',
            intro: ['Use this when a form, webpage or document asks for an image of a certain width. Enter that width in pixels; the tool calculates the proportional height.', 'Resizing changes pixel dimensions, not the crop or a guaranteed download size. You get a new file locally, with no image upload.'],
            sections: [
                { heading: 'Resize and save', ordered: true, items: ['Select an image and enter the desired width in pixels.', 'Adjust output quality if needed, run the resize, and download the new file.'] },
                { heading: 'A checked size example', items: ['An 800 × 400 image resized to width 300 came out as 300 × 150.', 'The PNG input in this example also downloaded as PNG.'] },
                { heading: 'Limits to know', items: ['The tool does not let you set width and height independently or crop the image.', 'Quality is not a target file size in KB; the PNG encoder is lossless.'] },
            ],
            faq: [
                { q: 'Do I have to enter the height?', a: 'No. Height is calculated from the original aspect ratio.' },
                { q: 'Will the edges be cut off?', a: 'No. Resizing scales the whole picture.' },
                { q: 'Can I set the width in pixels?', a: 'Yes. Use the New width field.' },
                { q: 'Is the image sent to a server?', a: 'No. It is resized in your browser.' },
            ],
        },
    },
    'qr-code-generator': {
        ar: {
            title: 'إنشاء رمز QR من رابط أو نص وتنزيل PNG | أدواتي',
            description: 'حوّل رابطًا أو نصًا، بما فيه العربية، إلى رمز QR ثابت. اختر مقاس الصورة ومستوى تصحيح الخطأ وحمّل PNG.',
            h1: 'إنشاء رمز QR ثابت من نص أو رابط',
            introHeading: 'رابط للمسح أو نص يُقرأ مباشرة',
            intro: ['ألصق رابط صفحة تريد مشاركتها من ورقة أو شاشة، أو اكتب نصًا قصيرًا ليقرأه الماسح عند التقاط الرمز. الأداة لا تضيف خدمة تحويل أو رابطًا مختصرًا.', 'تحصل على صورة PNG داخل المتصفح. اختر المقاس بالبكسل، واختبر الرمز من هاتف قبل طباعته أو مشاركته.'],
            sections: [
                { heading: 'خطوات إنشاء الرمز', ordered: true, items: ['أدخل النص أو الرابط كاملًا. للرابط، ابدأ بـ https:// إذا كان هذا عنوانه.', 'اختر الحجم ومستوى التصحيح ثم شغّل الأداة، ونزّل الصورة.'] },
                { heading: 'أمثلة مجرّبة', items: ['رابط https://adawaty.tools/ مع حجم 256 يعطي PNG مقاس 256 × 256.', 'النص «أدواتي» مع حجم 512 يعطي رمزًا يمكن مسحه لقراءة الكلمة.'] },
                { heading: 'حدود الرمز', items: ['الرمز ثابت؛ إذا تغيّر النص أو الرابط ستحتاج إلى رمز جديد.', 'النصوص الطويلة تزيد كثافة الرمز. جرّب المسح من المقاس الذي ستستخدمه فعلًا.'] },
            ],
            faq: [
                { q: 'هل يدعم النص العربي؟', a: 'نعم. الكلمة العربية جزء من البيانات التي يقرأها الماسح.' },
                { q: 'هل أقدر على تعديل الرابط بعد التنزيل؟', a: 'لا. لتغيير الرابط المشفّر، أنشئ رمزًا جديدًا.' },
                { q: 'ما صيغة الملف؟', a: 'صورة PNG مربعة بالمقاس الذي تختاره.' },
                { q: 'هل أحتاج إلى حساب؟', a: 'لا. توليد الصورة لا يتطلب تسجيل الدخول.' },
            ],
        },
        en: {
            title: 'Generate a QR Code from a URL or Text as PNG | Adawaty',
            description: 'Encode a URL or text as a static QR code. Choose pixel size and error correction, then download a PNG from your browser.',
            h1: 'Create a static QR code for a link or text',
            introHeading: 'Print or share the code without a tracking redirect',
            intro: ['Put a website link on a sign, or let someone scan a short piece of text. The QR code carries what you supply directly, rather than passing through a link-shortening service.', 'Download a square PNG. Pick a size for where it will appear, then scan the result on a phone before you ship a design to print.'],
            sections: [
                { heading: 'Make and save the QR code', ordered: true, items: ['Paste the complete URL or type the text.', 'Choose the size and error correction level, run the generator, and download the PNG.'] },
                { heading: 'Checked examples', items: ['https://adawaty.tools/ at size 256 gives a 256 × 256 PNG.', 'The Arabic word in the second example at size 512 can be recovered by scanning the generated code.'] },
                { heading: 'When to regenerate a code', items: ['The payload is static. Generate a new code when the encoded URL or wording changes.', 'Long strings make denser codes. Test the code at the intended print or display size.'] },
            ],
            faq: [
                { q: 'Can the generator encode Arabic text?', a: 'Yes. Scanning can recover the original Arabic text.' },
                { q: 'Can I edit the encoded URL later?', a: 'Not in an already downloaded image. Create a new code to change it.' },
                { q: 'Which image format is downloaded?', a: 'A square PNG at the selected pixel size.' },
                { q: 'Do I need a sign-in?', a: 'No account is required to generate a code.' },
            ],
        },
    },
    'json-formatter': {
        ar: {
            title: 'تنسيق JSON والتحقق من الصيغة بمسافتين | أدواتي',
            description: 'الصق JSON لعرض العناصر المتداخلة بتنسيق واضح ومسافتين لكل مستوى. تظهر رسالة إذا كان النص غير صالح.',
            h1: 'تنسيق نص JSON والتحقق من صلاحيته',
            introHeading: 'اقرأ JSON المضغوط من غير ما ترفع البيانات',
            intro: ['حوّل النص المكتوب في سطر واحد إلى صيغة أسهل للقراءة. يوضح التنسيق أين يبدأ كل كائن أو مصفوفة وأين ينتهي، بمسافتين لكل مستوى.', 'الأداة تتحقق من صحة صيغة JSON فقط، لا من صحة الأرقام أو مطابقتها لمخطط معيّن. النص المدخل يعالَج في متصفحك.'],
            sections: [
                { heading: 'طريقة التنسيق', ordered: true, items: ['الصق نص JSON في الخانة.', 'شغّل الأداة وانسخ الناتج إذا كانت الصيغة صحيحة.'] },
                { heading: 'أمثلة مجرّبة', items: ['النص {"city":"القاهرة","n":[1,2]} يظهر على عدة سطور، مع بقاء العربية.', 'النص {"city":"Cairo",} مرفوض بسبب الفاصلة بعد آخر عنصر.'] },
                { heading: 'حدود التحقق', items: ['التعليقات والفواصل النهائية ليست جزءًا من JSON القياسي.', 'لا تستخدم الناتج لحفظ أعداد صحيحة كبيرة بدقة أعلى مما تدعمه أرقام JavaScript.'] },
            ],
            faq: [
                { q: 'كم مسافة يستخدم التنسيق؟', a: 'مسافتان لكل مستوى من التداخل.' },
                { q: 'هل تصلح الأداة أخطاء JSON تلقائيًا؟', a: 'لا. تعرض خطأ عند وجود صيغة غير صالحة.' },
                { q: 'هل تبقى الحروف العربية في الناتج؟', a: 'نعم. التنسيق يدعم النص العربي داخل القيم.' },
                { q: 'هل تتحقق من JSON Schema؟', a: 'لا. تتحقق من الصيغة فقط، وليس من الحقول التي يتطلبها مخطط.' },
            ],
        },
        en: {
            title: 'Format and Validate JSON with Two-Space Indents | Adawaty',
            description: 'Pretty-print JSON in your browser with two-space indentation. Check for syntax errors and copy readable output without uploading the input.',
            h1: 'Format JSON and check its syntax',
            introHeading: 'Make compact JSON easier to inspect',
            intro: ['Paste minified JSON and expand it into readable lines at two spaces per level. It is useful for checking nested arrays and objects before sharing a snippet.', 'A valid result means the text parses as JSON. It does not prove that fields have the values, types, or constraints required by your application.'],
            sections: [
                { heading: 'Format the text', ordered: true, items: ['Paste the JSON input.', 'Run the formatter and copy the result if parsing succeeds.'] },
                { heading: 'Two tested inputs', items: ['An object containing a city name in Arabic and the array [1,2] returned indented JSON with the original text.', 'The input {"city":"Cairo",} was refused because it contains a trailing comma.'] },
                { heading: 'Limits to keep in mind', items: ['The formatter expects strict JSON, not JavaScript object syntax or JSON with comments.', 'The browser uses JavaScript numbers, so large integer values may lose precision.'] },
            ],
            faq: [
                { q: 'How many spaces are used for indentation?', a: 'Two spaces for each nesting level.' },
                { q: 'Does it repair invalid JSON?', a: 'No. Invalid input produces an error instead of a guessed repair.' },
                { q: 'Will non-Latin characters survive formatting?', a: 'Yes. For example, an Arabic city name remains in the output.' },
                { q: 'Does it check a JSON Schema?', a: 'No. This tool checks JSON syntax only.' },
            ],
        },
    },
    'study-plan-calculator': {
        ar: {
            title: 'حاسبة خطة المذاكرة: فصول يومية وإجمالي الساعات | أدواتي',
            description: 'وزّع الفصول أو الوحدات على الأيام المتاحة للمذاكرة، واعرف متوسط الفصول في اليوم وإجمالي الوقت قبل الاختبار.',
            h1: 'احسب عدد الفصول يوميًا لخطة المذاكرة',
            introHeading: 'حوّل عدد الفصول إلى هدف يومي',
            intro: ['أدخل عدد الفصول والأيام المتاحة وعدد الساعات التي تستطيع تخصيصها كل يوم. الناتج يوضح متوسط الفصول يوميًا وإجمالي وقت المذاكرة.', 'المتوسط نقطة بداية، وليس جدولًا آليًا. خصّص وقتًا أطول للأجزاء الصعبة واحجز أيام المراجعة قبل إدخال عدد أيام الدراسة.'],
            sections: [
                { heading: 'الحساب قبل الامتحان', ordered: true, items: ['حدّد عدد الفصول أو الوحدات التي ستذاكرها والأيام المتاحة لها.', 'أدخل عدد الساعات في اليوم ثم اقرأ المتوسط وإجمالي الساعات.'] },
                { heading: 'مثالان تم اختبارهما', items: ['24 فصلًا على 12 يومًا، و3 ساعات يوميًا: فصلان يوميًا و36 ساعة إجمالًا.', '10 فصول على 4 أيام، وساعة ونصف يوميًا: 2.5 فصل يوميًا في المتوسط، و6 ساعات إجمالًا.'] },
                { heading: 'ما الذي يُحسب وما الذي لا يُحسب', items: ['المتوسط = عدد الفصول ÷ الأيام. إجمالي الوقت = الأيام × ساعات اليوم.', 'لا توزّع الأداة الفصول حسب الصعوبة، ولا تخصم أوقات الراحة تلقائيًا.'] },
            ],
            faq: [
                { q: 'ماذا يعني متوسط 2.5 فصل؟', a: 'يمكن أن يكون يومان بثلاثة فصول ويومان بفصلين عند توزيع عشرة فصول على أربعة أيام.' },
                { q: 'هل يحسب البرنامج وقت الراحة؟', a: 'لا. احسب الساعات المتاحة للمذاكرة بعد خصم الراحة.' },
                { q: 'هل يلزم أن تكون ساعات اليوم عددًا صحيحًا؟', a: 'لا. يمكن إدخال ساعة ونصف مثلًا.' },
                { q: 'هل أحصل على جدول لكل مادة؟', a: 'لا. الناتج هو متوسط يومي وإجمالي وقت؛ وزّع المواد بنفسك حسب الصعوبة.' },
            ],
        },
        en: {
            title: 'Study Plan Calculator: Chapters and Total Hours | Adawaty',
            description: 'Enter chapters, available days, and hours per day to calculate a daily chapter target and your total study time before an exam.',
            h1: 'Calculate a daily chapter target for exam study',
            introHeading: 'Check whether your study target fits the time',
            intro: ['Turn a reading list into an average daily target. Enter the units left, the days you can study, and the hours available on each of those days.', 'Use the result to sketch your own schedule. The calculation treats units evenly; it cannot tell which chapter needs a longer session.'],
            sections: [
                { heading: 'Estimate your workload', ordered: true, items: ['Count the units and the days they need to fit into.', 'Enter your study hours per day and read both the chapter rate and total hours.'] },
                { heading: 'Worked checks', items: ['24 chapters over 12 days at 3 hours per day gives 2 chapters per day and 36 study hours.', '10 chapters in 4 days at 1.5 hours per day gives 2.5 chapters per day and 6 study hours.'] },
                { heading: 'How to use the result', items: ['Chapters divided by days gives the daily average; days times hours gives the total.', 'Reserve revision and break time yourself. This does not generate a dated timetable.'] },
            ],
            faq: [
                { q: 'How do I use a fractional chapter target?', a: 'For 10 chapters in 4 days, two days with 3 chapters and two with 2 chapters meet the same average.' },
                { q: 'Are breaks included?', a: 'Only enter the time you want to count as study time; breaks are not subtracted automatically.' },
                { q: 'Can I study for one and a half hours daily?', a: 'Yes. Enter 1.5 hours per day.' },
                { q: 'Does this schedule each subject?', a: 'No. It calculates a daily average and total study hours, leaving the subject order to you.' },
            ],
        },
    },
};
