/**
 * Page copy for the PDF tools added in 0.5.159 (unlock, repair, redact,
 * compare, forms, translate). Same shape and rules as scripts/seo-overrides.mjs:
 * every sentence describes what the tool's code really does, and the Arabic
 * and English texts are written separately rather than translated.
 */
export const SEO_OVERRIDES_PDF_BATCH3 = {
    'pdf-unlock': {
        ar: {
            title: 'فك حماية PDF وإزالة كلمة المرور مجانًا بدون رفع | أدواتي',
            description: 'أزل كلمة مرور فتح ملف PDF تعرفها أو قيود الطباعة والنسخ والتعديل، واحفظ نسخة تفتح مباشرة. المعالجة داخل متصفحك بمحرك qpdf ولا يُرفع الملف.',
            h1: 'فك حماية ملف PDF',
            introHeading: 'كيف تزيل كلمة مرور ملف PDF',
            intro: [
                'اختر الملف، واكتب كلمة مرور الفتح إن كان يطلبها، ثم اضغط «افتح القفل». تحصل على نسخة بلا تشفير تفتح في أي قارئ دون سؤال عن كلمة مرور، ويمكن طباعتها ونسخ نصها وتعديلها.',
                'بعض الملفات تفتح عادي لكنها تمنع الطباعة أو النسخ؛ هذه تُفك بدون كتابة أي شيء. الأداة لا تخمّن كلمات المرور ولا تحاول كسرها، فإن نسيت كلمة مرور الفتح فلن تستطيع فتح الملف بها. يعمل فك التشفير داخل متصفحك بنسخة WebAssembly من برنامج qpdf، ويدعم تشفير RC4 وAES-128 وAES-256.',
            ],
            faq: [
                {
                    q: 'هل تستطيع الأداة فتح ملف PDF نسيت كلمة مروره؟',
                    a: 'لا. لإزالة كلمة مرور الفتح يجب أن تكتبها. الأداة لا تجرّب كلمات مرور ولا تكسر التشفير.',
                },
                {
                    q: 'الملف يفتح لكنه يمنع الطباعة والنسخ، فماذا أفعل؟',
                    a: 'اختره واترك خانة كلمة المرور فارغة ثم اضغط «افتح القفل». تُزال القيود وتظهر في النتيجة القيود التي كانت موجودة.',
                },
                {
                    q: 'ماذا يحدث لو كتبت كلمة مرور خاطئة؟',
                    a: 'تظهر رسالة بأن كلمة المرور غير صحيحة ولا يُنشأ أي ملف. تأكد من الأحرف الكبيرة والصغيرة ولغة لوحة المفاتيح.',
                },
            ],
        },
        en: {
            title: 'Unlock PDF: Remove a PDF Password Free, No Upload | Adawaty',
            description: 'Take the open password off a PDF you know the password for, or lift its print, copy and edit restrictions. Runs in your browser with qpdf; the file is not uploaded.',
            h1: 'Unlock a PDF',
            introHeading: 'How to remove a password from a PDF',
            intro: [
                'Choose the file, type its open password if it asks for one, and click Unlock PDF. You get an unencrypted copy that opens in any reader without a password prompt and can be printed, copied and edited.',
                'Some files open normally but block printing or copying; those are unlocked without typing anything. The tool does not guess or crack passwords, so a forgotten open password cannot be removed. Decryption runs in your browser with a WebAssembly build of qpdf and handles RC4, AES-128 and AES-256 encryption.',
            ],
            faq: [
                {
                    q: 'Can it open a PDF if I forgot the password?',
                    a: 'No. To remove an open password you have to type it. The tool does not try passwords or break the encryption.',
                },
                {
                    q: 'My PDF opens but won\u2019t let me print or copy. What do I do?',
                    a: 'Choose it, leave the password box empty and click Unlock PDF. The restrictions are removed, and the result lists the ones that were there.',
                },
                {
                    q: 'What happens if I type the wrong password?',
                    a: 'You get a message that the password is incorrect and no file is created. Check upper and lower case and your keyboard language.',
                },
            ],
        },
    },
    'pdf-repair': {
        ar: {
            title: 'إصلاح ملف PDF تالف لا يفتح مجانًا أونلاين | أدواتي',
            description: 'أصلح ملف PDF تالفًا أو جدول مراجعه معطوب: تعيد الأداة كتابة الملف بـ qpdf أو تعيد بناء الجدول من كائناته، وتتأكد أن النسخة الجديدة تفتح. داخل متصفحك.',
            h1: 'إصلاح ملف PDF تالف',
            introHeading: 'ما الذي يصلحه الإصلاح',
            intro: [
                'كثير من ملفات PDF التي ترفض الفتح سليمة المحتوى لكن جدول المراجع الداخلي فيها معطوب، مثلًا بعد تعديل ناقص أو نقل خاطئ للملف. تحاول الأداة أولًا إعادة كتابة الملف بـ qpdf، فإن تعذّر ذلك تقرأ كل كائنات الملف من أوله لآخره وتكتب ملفًا جديدًا بجدول مراجع سليم، ثم تفتح النتيجة بمحرك pdf.js للتأكد من عدد صفحاتها.',
                'الإصلاح لا يعيد محتوى غير موجود في الملف أصلًا، مثل صفحات مقطوعة من ملف لم يكتمل تنزيله. الملفات المحمية بكلمة مرور افتحها أولًا بأداة «فك حماية PDF».',
            ],
            faq: [
                {
                    q: 'هل يمكن إصلاح أي ملف PDF تالف؟',
                    a: 'يمكن إصلاح الملفات التي ما زالت كائناتها موجودة لكن بنيتها أو جدول مراجعها معطوب. إن لم يُعثر على صفحات قابلة للاستعادة تظهر رسالة بذلك ولا يُنشأ ملف.',
                },
                {
                    q: 'هل تحوّل الأداة الملف إلى PDF/A؟',
                    a: 'لا. التحويل الحقيقي إلى PDF/A يحتاج تضمين كل الخطوط وملف ألوان وفحص مطابقة لا يمكن إنجازه بشكل موثوق داخل المتصفح، لذلك لا نقدّمه.',
                },
            ],
        },
        en: {
            title: 'Repair a Corrupted PDF That Won\u2019t Open, Free | Adawaty',
            description: 'Fix a damaged PDF with a broken cross-reference table: qpdf rewrites it or the table is rebuilt from its objects, then the copy is checked. Runs in your browser.',
            h1: 'Repair a Damaged PDF',
            introHeading: 'What the repair fixes',
            intro: [
                'Many PDFs that refuse to open still contain all their content, but the internal cross-reference table is broken, for example after an interrupted edit or a bad transfer. The tool first tries to rewrite the file with qpdf; if that fails it reads every object from the start of the file to the end and writes a new file with a correct table, then opens the result with pdf.js to confirm its page count.',
                'Repair cannot bring back content that is missing from the file, such as pages cut off an incomplete download. Unlock password-protected files with the Unlock PDF tool first.',
            ],
            faq: [
                {
                    q: 'Can every damaged PDF be repaired?',
                    a: 'Files whose objects are still there but whose structure or cross-reference table is broken can be repaired. If no recoverable pages are found, you get a message saying so and no file is created.',
                },
                {
                    q: 'Does it convert to PDF/A?',
                    a: 'No. Real PDF/A conversion needs every font embedded, a colour profile and a conformance check, which cannot be done reliably in the browser, so it is not offered.',
                },
            ],
        },
    },
    'pdf-redact': {
        ar: {
            title: 'حجب نص في PDF نهائيًا (Redact) مجانًا وبدون رفع | أدواتي',
            description: 'احجب أسماء وأرقامًا وبريدًا وهواتف أو مناطق ترسمها على صفحات PDF، مع حذف النص الأصلي من تحت المربع الأسود فعلًا وليس تغطيته فقط. داخل متصفحك.',
            h1: 'حجب النصوص في PDF نهائيًا',
            introHeading: 'كيف يعمل الحجب الحقيقي',
            intro: [
                'اكتب الكلمات أو العبارات المراد حجبها، أو اختر البحث التلقائي عن عناوين البريد وأرقام الهواتف، أو ارسم مستطيلات على معاينة الصفحة. البحث لا يفرّق بين الأحرف الكبيرة والصغيرة، ويجد العربي أيضًا.',
                'وضع مربع أسود فوق النص لا يكفي، لأن النص يبقى تحته ويمكن نسخه. هنا كل صفحة فيها حجب تُرسم من جديد كصورة عليها المربعات السوداء، ولا يُنسخ منها أي نص أو صورة أو تعليق أصلي، ثم يُضاف نص مخفي لباقي الكلمات حتى يظل البحث والنسخ ممكنًا. الصفحات بلا حجب تبقى كما هي، وتُحذف بيانات الملف الوصفية والفهرس.',
            ],
            faq: [
                {
                    q: 'هل يمكن استرجاع النص المحجوب من الملف الناتج؟',
                    a: 'لا. الصفحات المحجوبة تُبنى من صورة جديدة، والنص الأصلي لتلك الصفحات لا يُنسخ إلى الملف. نختبر ذلك آليًا بفحص نص الملف الناتج وكائناته غير المضغوطة.',
                },
                {
                    q: 'هل تعمل مع ملفات PDF الممسوحة ضوئيًا؟',
                    a: 'البحث يعتمد على طبقة النص، والصفحات الممسوحة ليس فيها نص. حدّد المناطق يدويًا بالرسم على المعاينة.',
                },
                {
                    q: 'ماذا يحدث لحقول النماذج والتعليقات؟',
                    a: 'في الصفحات التي فيها حجب تُحذف التعليقات وحقول النماذج. إن أردت إبقاء قيم الحقول ظاهرة فثبّتها أولًا بأداة «ملء نماذج PDF» ثم احجب.',
                },
            ],
        },
        en: {
            title: 'Redact PDF Online: Permanently Remove Text, Free | Adawaty',
            description: 'Black out names, numbers, emails, phone numbers or areas you draw on a PDF, and actually remove the text under each box, not just cover it. Runs in your browser.',
            h1: 'Redact a PDF Permanently',
            introHeading: 'How true redaction works here',
            intro: [
                'Type the words or phrases to redact, turn on automatic matching for email addresses and phone numbers, or drag rectangles on the page preview. Matching ignores upper and lower case and also works for Arabic text.',
                'Drawing a black box over text is not enough, because the text stays underneath and can still be copied. Here every page with a redaction is drawn again as an image with the black boxes on it, and none of that page\u2019s original text, images or comments are copied over; an invisible text layer is then added for the remaining words so search and copy still work. Pages without redactions are kept as they are, and the file\u2019s metadata and bookmarks are dropped.',
            ],
            faq: [
                {
                    q: 'Can the redacted text be recovered from the result?',
                    a: 'No. Redacted pages are rebuilt from a new image, and their original text is not copied into the file. Our automated test checks both the extracted text and the uncompressed objects of the output.',
                },
                {
                    q: 'Does it work on scanned PDFs?',
                    a: 'Search uses the text layer, and scanned pages have none. Mark the areas by hand by dragging on the preview.',
                },
                {
                    q: 'What happens to form fields and comments?',
                    a: 'They are removed from the pages that get a redaction. To keep field values visible, flatten the form first with the Fill PDF Forms tool, then redact.',
                },
            ],
        },
    },
    'pdf-compare': {
        ar: {
            title: 'مقارنة ملفي PDF وإظهار الفروق مجانًا | أدواتي',
            description: 'قارن نسختين من ملف PDF: كل كلمة حُذفت أو أُضيفت، وكل صفحتين متقابلتين جنبًا إلى جنب مع تحديد المناطق المختلفة بالأحمر، في تقرير PDF. داخل متصفحك.',
            h1: 'مقارنة ملفي PDF',
            introHeading: 'ما الذي تقارنه الأداة',
            intro: [
                'اختر النسخة الأصلية ثم النسخة المعدّلة واضغط «قارن الملفين». تقارن الأداة الكلمات في الملف كله وتسرد كل تغيير مع رقم صفحته في الملفين، ثم ترسم كل صفحتين متقابلتين وتحدد بالأحمر المناطق التي تختلف فيها النقاط الملونة.',
                'تحصل على تقرير PDF: الصفحة الأولى ملخص وقائمة الاختلافات النصية (المحذوف بالأحمر والمضاف بالأخضر)، وبعدها صفحة لكل زوج صفحات. الملفات الممسوحة ضوئيًا بلا طبقة نص تُقارن بصريًا فقط.',
            ],
            faq: [
                {
                    q: 'هل تعتبر الأداة النص المنقول إلى صفحة أخرى تغييرًا؟',
                    a: 'في مقارنة النص لا، لأنها تقارن كلمات الملف كله بالترتيب. أما المقارنة البصرية فتقارن الصفحة 1 بالصفحة 1، فإضافة صفحة في المنتصف تجعل الصفحات التالية تظهر مختلفة.',
                },
                {
                    q: 'هل تقارن الملفات العربية؟',
                    a: 'نعم، تُقرأ الكلمات العربية بترتيبها الصحيح وتُكتب في التقرير من اليمين لليسار.',
                },
            ],
        },
        en: {
            title: 'Compare Two PDF Files and See the Differences, Free | Adawaty',
            description: 'Compare two versions of a PDF: every word removed or added, and each page pair side by side with changed areas outlined in red, in a PDF report. In your browser.',
            h1: 'Compare Two PDFs',
            introHeading: 'What gets compared',
            intro: [
                'Choose the original version, then the changed version, and click Compare PDFs. The tool compares the words of the whole document and lists each change with its page number in both files, then renders each pair of pages and outlines in red the areas where the pixels differ.',
                'You get a PDF report: the first page is a summary and the list of text changes (removed in red, added in green), followed by one page per page pair. Scanned files without a text layer are compared visually only.',
            ],
            faq: [
                {
                    q: 'Does text that moved to another page count as a change?',
                    a: 'Not in the text comparison, which compares the words of the whole document in order. The visual comparison pairs page 1 with page 1, so a page inserted in the middle makes the following pages look different.',
                },
                {
                    q: 'Does it work with Arabic PDFs?',
                    a: 'Yes. Arabic words are read back in the right order and written right to left in the report.',
                },
            ],
        },
    },
    'pdf-forms': {
        ar: {
            title: 'ملء نماذج PDF أونلاين بالعربي وتثبيتها مجانًا | أدواتي',
            description: 'املأ حقول نموذج PDF من نصوص ومربعات اختيار وقوائم بالعربي أو الإنجليزي، وثبّت القيم اختياريًا أو أضف حقولًا بسيطة. داخل متصفحك دون رفع الملف.',
            h1: 'ملء نماذج PDF',
            introHeading: 'كيف تملأ نموذج PDF',
            intro: [
                'عند اختيار الملف تظهر حقوله في المربع بصيغة «اسم الحقل = القيمة» مع الاختيارات المتاحة لكل قائمة. عدّل القيم بعد علامة = ثم اضغط «املأ النموذج». مربعات الاختيار تقبل yes أو no (أو نعم ولا).',
                'اختر «ثبّت القيم في الصفحة» لتصبح القيم جزءًا من الصفحة ولا يمكن تعديلها. لإضافة حقل جديد اكتب سطرًا مثل «+ text الهاتف @ 1: 10 20 40 4» (الصفحة ثم الموضع والحجم بالنسبة المئوية). النص العربي يظهر في الحقل كما يرسمه متصفحك بشكل صحيح، ويُحفظ النص نفسه كقيمة للحقل.',
            ],
            faq: [
                {
                    q: 'هل تدعم الأداة الكتابة بالعربي في حقول PDF؟',
                    a: 'نعم. خط Helvetica القياسي في ملفات PDF لا يحتوي حروفًا عربية، لذلك يُرسم النص العربي بالمتصفح ويُستخدم كمظهر للحقل، وتبقى القيمة نصًا عاديًا.',
                },
                {
                    q: 'ما النماذج غير المدعومة؟',
                    a: 'نماذج XFA المصنوعة ببرنامج Adobe LiveCycle، وحقول التوقيع الرقمي. أما نماذج AcroForm العادية فمدعومة.',
                },
                {
                    q: 'ماذا لو كتبت اسم حقل خطأ؟',
                    a: 'لا يُحفظ الملف، وتظهر رسالة برقم السطر وسبب المشكلة حتى تصححه.',
                },
            ],
        },
        en: {
            title: 'Fill PDF Forms Online & Flatten Them, Free, No Upload | Adawaty',
            description: 'Fill in PDF form fields (text, checkboxes, dropdowns, radio buttons) in English or Arabic, optionally flatten the values, or add simple fields. Runs in your browser.',
            h1: 'Fill PDF Forms',
            introHeading: 'How to fill a PDF form',
            intro: [
                'When you choose the file, its fields are listed in the box as "field name = value", with the available choices for each list. Edit the values after the = sign and click Fill form. Checkboxes take yes or no.',
                'Choose "Flatten the values into the page" to make the values part of the page so they can no longer be changed. To add a field, write a line such as "+ text Phone @ 1: 10 20 40 4" (page, then position and size in percent of the page). Arabic text is shown in the field as your browser draws it, and the text itself is kept as the field value.',
            ],
            faq: [
                {
                    q: 'Can I type Arabic into PDF form fields?',
                    a: 'Yes. The standard Helvetica font used by PDF forms has no Arabic letters, so Arabic values are drawn by the browser and used as the field\u2019s appearance, while the value stays plain text.',
                },
                {
                    q: 'Which forms are not supported?',
                    a: 'XFA forms made with Adobe LiveCycle, and digital-signature fields. Regular AcroForm forms are supported.',
                },
                {
                    q: 'What if I mistype a field name?',
                    a: 'The file is not saved, and a message tells you which line has the problem and why, so you can fix it.',
                },
            ],
        },
    },
    'speech-to-text': {
        ar: {
            title: 'تحويل الصوت إلى نص عربي وإنجليزي مجانًا (Whisper) | أدواتي',
            description: 'حوّل تسجيلًا صوتيًا أو فيديو إلى نص أو ملف ترجمة SRT بنموذج Whisper على جهازك، أو بوضع سحابي مجاني اختياري أدق. العربية والإنجليزية.',
            h1: 'تحويل الصوت إلى نص',
            introHeading: 'كيف يعمل التحويل',
            intro: [
                'تقرأ الأداة الصوت من الملف (MP3 أو WAV أو M4A أو فيديو MP4 وغيرها)، ثم تحوّله إلى نص بنموذج Whisper. في الوضع الافتراضي يعمل نموذج Whisper base على جهازك: يُنزَّل مرة واحدة (نحو 77 ميجابايت)، ولا يُرفع الملف، ويستغرق التحويل وقتًا قريبًا من طول التسجيل أو أطول حسب جهازك.',
                'إذا اخترت «ذكاء اصطناعي سحابي» يُرسل الصوت على مقاطع مدة كل منها 30 ثانية إلى نموذج Whisper large-v3-turbo على Cloudflare Workers AI، وهو أدق في العربية وأسرع. يقبل هذا الوضع حتى 15 دقيقة، وله حد مجاني يومي، وعند الوصول إليه يكمل النموذج المحلي ما تبقى. يمكنك تنزيل النتيجة نصًا عاديًا أو ملف SRT بتوقيت كل جملة.',
            ],
            faq: [
                {
                    q: 'هل يُحفظ التسجيل على الخادم؟',
                    a: 'لا. في الوضع الافتراضي لا يغادر الملف جهازك. الوضع السحابي اختياري ولا يعمل إلا بعد موافقتك: يمر الصوت عبر خادم الموقع إلى Cloudflare Workers AI ثم يُعاد النص. لا نخزّن الصوت ولا النص ولا عنوان بروتوكول الإنترنت (IP)، وتذكر Cloudflare أنها لا تحتفظ بالمدخلات ولا تستخدمها في التدريب. له حد مجاني يومي (حتى 15 دقيقة لكل تسجيل)، وعند انتهائه يكمل النموذج المحلي التحويل.',
                },
                {
                    q: 'ما مدى دقة النص؟',
                    a: 'الدقة جيدة في التسجيلات الواضحة، وتقل مع الضوضاء أو تداخل الأصوات أو اللهجات الثقيلة. الوضع السحابي أدق عادةً في العربية. النص آلي، فراجعه قبل نشره أو الاعتماد عليه.',
                },
                {
                    q: 'هل يمكن عمل ترجمة (Subtitles) لفيديو؟',
                    a: 'نعم. اختر ملف الفيديو واختر «ملف ترجمة بتوقيت (SRT)» من الناتج، ثم أضف الملف إلى مشغل الفيديو أو برنامج المونتاج. التوقيت تقريبي حسب مقاطع الكلام.',
                },
            ],
        },
        en: {
            title: 'Speech to Text for Arabic & English, Free (Whisper) | Adawaty',
            description: 'Turn an audio recording or video into text or SRT subtitles with Whisper on your device, or with an optional, more accurate free cloud mode.',
            h1: 'Speech to Text',
            introHeading: 'How the transcription works',
            intro: [
                'The tool reads the audio from your file (MP3, WAV, M4A, an MP4 video and more) and turns it into text with Whisper. By default the Whisper base model runs on your device: it is downloaded once (about 77 MB), the file is not uploaded, and transcription takes about as long as the recording or longer, depending on your device.',
                'If you pick Cloud AI, the audio is sent in 30-second pieces to Whisper large-v3-turbo on Cloudflare Workers AI, which is more accurate for Arabic and faster. This mode takes up to 15 minutes and has a free daily limit; when that is reached, the on-device model transcribes the rest. You can download the result as plain text or as an SRT file with a time for each line.',
            ],
            faq: [
                {
                    q: 'Is my recording stored on a server?',
                    a: 'No. In the default mode the file never leaves your device. Cloud mode is optional and runs only after you confirm: the audio passes through the site\'s server to Cloudflare Workers AI and the text comes back. We don\'t store the audio, the text or your IP address, and Cloudflare says it neither keeps the inputs nor trains on them. It has a free daily allowance (up to 15 minutes per recording); when that is reached, the on-device model transcribes the rest.',
                },
                {
                    q: 'How accurate is it?',
                    a: 'Clear recordings come out well; noise, people talking over each other and strong accents lower the accuracy. Cloud mode is usually more accurate for Arabic. The text is machine-made, so review it before publishing or relying on it.',
                },
                {
                    q: 'Can I make subtitles for a video?',
                    a: 'Yes. Choose the video file and pick Timed subtitles (SRT) as the output, then add the file to your video player or editor. Timings are approximate and follow the spoken phrases.',
                },
            ],
        },
    },
    'pdf-translate': {
        ar: {
            title: 'ترجمة ملف PDF من الإنجليزي للعربي والعكس مجانًا | أدواتي',
            description: 'ترجم ملف PDF بين الإنجليزية والعربية داخل متصفحك بنموذج OPUS-MT أو بذكاء اصطناعي سحابي اختياري، مع وضع الترجمة مكان النص الأصلي، أو نزّلها كملف نصي.',
            h1: 'ترجمة ملف PDF',
            introHeading: 'كيف تتم الترجمة',
            intro: [
                'تقرأ الأداة نص كل صفحة وتجمعه في فقرات، ثم تترجم كل جملة بنموذج OPUS-MT من جامعة هلسنكي يعمل على جهازك. في الملف الناتج تُرسم كل صفحة كصورة، ويُغطّى مكان كل فقرة بلون خلفيتها وتُكتب الترجمة مكانها بلون النص الأصلي، مع نص مخفي للبحث والنسخ.',
                'في أول استخدام يُنزَّل النموذج مرة واحدة (نحو 110 ميجابايت لكل اتجاه) ويحفظه المتصفح. الترجمة جيدة في الجمل الكاملة وأضعف في العناوين القصيرة والمصطلحات، وإن لم ينتج النموذج ترجمة صالحة لفقرة يبقى نصها الأصلي. يُترجم أول 30 صفحة، والصفحات الممسوحة ضوئيًا تحتاج OCR أولًا.',
            ],
            faq: [
                {
                    q: 'هل يُرسل الملف إلى خدمة ترجمة؟',
                    a: 'افتراضيًا لا. الترجمة تعمل داخل متصفحك، ويُنزَّل نموذج الترجمة نفسه من Hugging Face مرة واحدة. إذا اخترت «ذكاء اصطناعي سحابي» ووافقت في نافذة التأكيد، يُرسل نص أول 10 صفحات (وليس الملف نفسه) عبر خادم الموقع إلى Cloudflare Workers AI. لا نخزّن النص ولا عنوان بروتوكول الإنترنت (IP)، وتذكر Cloudflare أنها لا تحتفظ بالمدخلات ولا تستخدمها في التدريب.',
                },
                {
                    q: 'ما فائدة المحرك السحابي؟',
                    a: 'يترجم بنموذج لغوي أكبر، فيكون عادةً أدق في المصطلحات والعناوين ومن العربية إلى الإنجليزية. له حد مجاني يومي، وعند الوصول إليه يكمل النموذج المحلي الترجمة وتظهر رسالة بذلك.',
                },
                {
                    q: 'ما اللغات المدعومة؟',
                    a: 'من الإنجليزية إلى العربية ومن العربية إلى الإنجليزية. يمكن ترك الاتجاه «تلقائي» ليُختار حسب اللغة الغالبة في الملف.',
                },
                {
                    q: 'هل يبقى تنسيق الصفحات كما هو؟',
                    a: 'تبقى الصور والألوان وأماكن الفقرات، لكن الصفحات تصبح صورًا عليها نص مخفي، وقد يصغر الخط إذا كانت الترجمة أطول من الأصل.',
                },
            ],
        },
        en: {
            title: 'Translate PDF English to Arabic & Arabic to English, Free | Adawaty',
            description: 'Translate a PDF between English and Arabic in your browser with OPUS-MT or an optional cloud AI, with the translation placed where the text was, or as a text file.',
            h1: 'Translate a PDF',
            introHeading: 'How the translation works',
            intro: [
                'The tool reads the text of each page, groups it into paragraphs and translates every sentence with an OPUS-MT model from the University of Helsinki running on your device. In the output each page is drawn as an image: every paragraph is covered with its own background colour and the translation is written in its place in the original text colour, with an invisible text layer for search and copy.',
                'The first time, the model is downloaded once (about 110 MB per direction) and kept by your browser. Full sentences come out well; short headings and specialist terms are weaker, and when the model gives no usable result for a paragraph its original text is left in place. The first 30 pages are translated, and scanned pages need OCR first.',
            ],
            faq: [
                {
                    q: 'Is my file sent to a translation service?',
                    a: 'Not by default. Translation runs in your browser, and the translation model itself is downloaded once from Hugging Face. If you pick Cloud AI and confirm, the text of the first 10 pages (not the file itself) is sent through the site\'s server to Cloudflare Workers AI. We don\'t store the text or your IP address, and Cloudflare says it neither keeps the inputs nor trains on them.',
                },
                {
                    q: 'What does the cloud engine add?',
                    a: 'It uses a larger language model, which is usually better with terms, headings and Arabic to English. It has a free daily limit; when that is reached, the on-device model finishes the translation and the result says so.',
                },
                {
                    q: 'Which languages are supported?',
                    a: 'English to Arabic and Arabic to English. Leave the direction on Automatic to pick it from the main language of the file.',
                },
                {
                    q: 'Is the page layout kept?',
                    a: 'Pictures, colours and paragraph positions are kept, but pages become images with an invisible text layer, and the font may get smaller when the translation is longer than the original.',
                },
            ],
        },
    },
};
