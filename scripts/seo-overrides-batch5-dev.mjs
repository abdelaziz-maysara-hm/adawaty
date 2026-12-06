/**
 * Page copy for developer, text and SEO tools (0.5.166). Same rules as
 * scripts/seo-overrides.mjs: every statement comes from the tool's own code,
 * the example inputs and outputs below were run through the tools, and the
 * Arabic and English texts are written separately, not translated.
 */
export const SEO_OVERRIDES_BATCH5_DEV = {
    'markdown-to-html-converter': {
        ar: {
            title: 'تحويل Markdown إلى HTML أونلاين: عناوين وقوائم وروابط | أدواتي',
            description: 'حوّل نص Markdown إلى كود HTML بسيط وآمن: عناوين وقوائم وخط عريض ومائل وكود وروابط. تُهرَّب الوسوم الخام، والتحويل داخل المتصفح بلا رفع.',
            h1: 'تحويل Markdown إلى HTML',
            introHeading: 'ماذا يدعم المحوّل من Markdown',
            intro: [
                'الصق نص Markdown واضغط الزر لتحصل على كود HTML نصي يمكنك نسخه. يدعم المحوّل مجموعة صغيرة محددة: العناوين من # إلى ######، والقوائم النقطية بـ - أو *، والخط العريض **هكذا**، والمائل *هكذا*، والكود المضمن بعلامتي ` ` ` ` والروابط [نص](https://...).',
                'قبل أي تحويل تُهرَّب كل علامات HTML الخام (< و> و& وعلامات الاقتباس)، فلا يمر وسم script أو غيره إلى الناتج، ولا تتحول الروابط إلا إذا بدأت بـ http أو https. الناتج مناسب للمقاطع القصيرة والتعليقات والوصف، وليس بديلًا لمحوّل Markdown كامل.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'الصق نص Markdown في الخانة.',
                        'اضغط الزر.',
                        'انسخ كود HTML الظاهر في النتيجة (يظهر نصًا ولا يُعرض صفحةً).',
                    ],
                },
                {
                    heading: 'مثال محسوب',
                    items: [
                        'الإدخال «# Tools» ثم سطر فارغ ثم «- Fast» و«- Free» يعطي h1 وقائمة ul فيها عنصران li.',
                        'السطر «Visit **Adawaty** and *try* `code`.» يعطي فقرة فيها strong وem وcode.',
                        'الرابط [site](https://adawaty.tools) يعطي a بالخاصية rel="noopener noreferrer".',
                    ],
                },
                {
                    heading: 'ما لا يدعمه',
                    items: [
                        'القوائم المرقمة (1. 2.) تُعامل فقرات عادية، ولا توجد قوائم متداخلة.',
                        'لا اقتباس بعلامة >، ولا كتل كود بثلاث علامات، ولا صور، ولا جداول.',
                        'كل سطر غير فارغ يصبح فقرة مستقلة؛ لا تُدمج الأسطر المتتالية في فقرة واحدة.',
                        'الخط المائل بالشرطة السفلية (_نص_) غير مدعوم، والمدعوم النجمة فقط.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحوّل Markdown إلى HTML؟',
                    a: 'الصق النص واضغط الزر. تظهر عناصر HTML المقابلة للعناوين والقوائم والعريض والمائل والكود والروابط، فانسخها حيث تريد.',
                },
                {
                    q: 'هل يمكن أن يمر وسم script داخل النص إلى الناتج؟',
                    a: 'لا. تُهرَّب علامات HTML الخام قبل التحويل، فيظهر الوسم نصًا مثل &lt;script&gt; ولا يعمل كوسم.',
                },
                {
                    q: 'هل تدعم الأداة القوائم المرقمة والجداول؟',
                    a: 'لا. المدعوم هو العناوين والقوائم النقطية والعريض والمائل والكود المضمن والروابط فقط.',
                },
                {
                    q: 'لماذا لم يتحول رابطي؟',
                    a: 'يتحول الرابط بصيغة [نص](https://...) إذا بدأ العنوان بـ http أو https فقط. وصلات أخرى مثل javascript: تبقى نصًا.',
                },
            ],
        },
        en: {
            title: 'Markdown to HTML Converter Online: Headings, Lists, Links | Adawaty',
            description: 'Convert Markdown to simple, escaped HTML: headings, lists, bold, italic, inline code and links. Raw tags are escaped; it runs in your browser with no upload.',
            h1: 'Markdown to HTML Converter',
            introHeading: 'Which Markdown the converter supports',
            intro: [
                'Paste Markdown and press the button to get HTML as text you can copy. The converter supports a small, fixed set: headings from # to ######, bullet lists with - or *, **bold**, *italic*, inline `code` and [text](https://...) links.',
                'Before anything is converted, all raw HTML characters (<, >, & and quotes) are escaped, so a script tag or any other tag cannot pass through to the output, and links are converted only when they start with http or https. The output suits short snippets, comments and descriptions; it is not a replacement for a full Markdown engine.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Paste the Markdown into the box.',
                        'Press the button.',
                        'Copy the HTML shown in the result (it appears as text; it is not rendered as a page).',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        '"# Tools", a blank line, then "- Fast" and "- Free" gives an h1 and a ul with two li items.',
                        'The line "Visit **Adawaty** and *try* `code`." gives a paragraph with strong, em and code.',
                        'The link [site](https://adawaty.tools) gives an a element with rel="noopener noreferrer".',
                    ],
                },
                {
                    heading: 'What it does not support',
                    items: [
                        'Numbered lists (1. 2.) are treated as ordinary paragraphs, and there are no nested lists.',
                        'No > blockquotes, no triple-backtick code blocks, no images and no tables.',
                        'Every non-empty line becomes its own paragraph; consecutive lines are not merged into one.',
                        'Underscore italics (_text_) are not supported; only the asterisk is.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I convert Markdown to HTML?',
                    a: 'Paste the text and press the button. The matching HTML for headings, lists, bold, italic, code and links appears, ready to copy.',
                },
                {
                    q: 'Can a script tag in the text get into the output?',
                    a: 'No. Raw HTML characters are escaped before conversion, so the tag appears as text such as &lt;script&gt; and does not act as a tag.',
                },
                {
                    q: 'Does it support numbered lists and tables?',
                    a: 'No. Only headings, bullet lists, bold, italic, inline code and links are supported.',
                },
                {
                    q: 'Why did my link not convert?',
                    a: 'A [text](https://...) link converts only if the address starts with http or https. Others, such as javascript:, stay as plain text.',
                },
            ],
        },
    },

    'html-minifier': {
        ar: {
            title: 'تصغير HTML أونلاين: حذف التعليقات والمسافات الزائدة | أدواتي',
            description: 'صغّر كود HTML بحذف التعليقات والمسافات والأسطر التي لا تظهر في الصفحة، مع إبقاء pre وtextarea وscript وstyle كما هي. بلا رفع، داخل المتصفح.',
            h1: 'تصغير HTML',
            introHeading: 'ماذا يحذف مصغّر HTML',
            intro: [
                'الصق كود HTML واضغط الزر، فيظهر الكود المصغّر وبجانبه عدد الأحرف التي وُفّرت. تُحذف التعليقات (عدا تعليقات IE الشرطية مثل <!--[if IE]>)، وتُحذف المسافات والأسطر الواقعة بجوار الوسوم الكتلية كالـ div وp وli وh1 وtable، وتُختزل أي مسافات متتالية إلى مسافة واحدة.',
                'المسافة الظاهرة بين عنصرين سطريين مثل <b>أ</b> <i>ب</i> تبقى مسافة واحدة، حتى لا يلتصق النص في الصفحة. ويبقى محتوى وسوم pre وtextarea وscript وstyle كما كتبته بالضبط. الأداة تقلص المسافات ولا تعيد كتابة الخصائص ولا تحذف الوسوم الاختيارية.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'الصق كود HTML.',
                        'اضغط الزر.',
                        'انسخ الكود المصغّر، وراجع عدد الأحرف الموفَّرة في سطر النتيجة.',
                    ],
                },
                {
                    heading: 'مثال محسوب',
                    items: [
                        'عنصر main فيه h1 وp على سطرين مزاحين (51 حرفًا بالأسطر والمسافات) يصبح «<main><h1>Hello</h1><p>Free tools</p></main>» ويظهر «7 أحرف وُفّرت».',
                        'الكود ‎<p>Free   tools <b>bold</b> <i>it</i></p>‎ يصبح ‎<p>Free tools <b>bold</b> <i>it</i></p>‎؛ فتُختزل مسافات «Free tools» وتبقى المسافة بين b وi.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'لا يصغّر CSS أو JavaScript داخل وسمي style وscript، فهما يُتركان كما هما.',
                        'لا يحذف علامات الاقتباس من الخصائص ولا الوسوم الاختيارية، فالتوفير محصور في المسافات والتعليقات.',
                        'الوسوم تُتعرَّف بتعبير نمطي بسيط، فقد يتأثر كود يحمل علامة > داخل قيمة خاصية. راجع الناتج قبل النشر.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أصغّر كود HTML؟',
                    a: 'الصق الكود واضغط الزر. تُحذف التعليقات والمسافات الزائدة ويظهر الكود المصغّر مع عدد الأحرف الموفَّرة.',
                },
                {
                    q: 'هل يغيّر التصغير شكل الصفحة؟',
                    a: 'يُفترض ألا يغيّره: تُحذف المسافات التي لا تظهر فقط، وتبقى المسافة بين العناصر السطرية. تبقى محتويات pre وtextarea كما هي.',
                },
                {
                    q: 'هل تُحذف التعليقات كلها؟',
                    a: 'نعم عدا تعليقات IE الشرطية التي تبدأ بـ ‎<!--[if‎.',
                },
                {
                    q: 'هل يُصغَّر CSS وJavaScript داخل الصفحة؟',
                    a: 'لا. محتوى style وscript يُترك كما هو دون أي تعديل.',
                },
            ],
        },
        en: {
            title: 'HTML Minifier Online: Remove Comments and Extra Whitespace | Adawaty',
            description: 'Minify HTML by removing comments and the whitespace and line breaks that do not show on the page, keeping pre, textarea, script and style as written. No upload.',
            h1: 'HTML Minifier',
            introHeading: 'What the HTML minifier removes',
            intro: [
                'Paste HTML and press the button. The minified code appears with the number of characters saved. Comments are removed (except IE conditional comments such as <!--[if IE]>), whitespace and line breaks next to block-level tags such as div, p, li, h1 and table are removed, and any run of whitespace is collapsed to a single space.',
                'The visible space between two inline elements, as in <b>a</b> <i>b</i>, stays as one space so text does not run together on the page. The content of pre, textarea, script and style elements is kept exactly as you wrote it. The tool shrinks whitespace; it does not rewrite attributes or drop optional tags.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Paste the HTML.',
                        'Press the button.',
                        'Copy the minified code and check the characters saved in the result line.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        'A main element holding an h1 and a p on indented lines (51 characters with line breaks and indentation) becomes "<main><h1>Hello</h1><p>Free tools</p></main>", and the result reads "7 characters saved".',
                        '<p>Free   tools <b>bold</b> <i>it</i></p> becomes <p>Free tools <b>bold</b> <i>it</i></p>: the spaces in "Free tools" are collapsed and the space between b and i stays.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'It does not minify the CSS or JavaScript inside style and script; they are left as they are.',
                        'It does not remove attribute quotes or optional tags, so the saving is limited to whitespace and comments.',
                        'Tags are recognised with a simple pattern, so code with a > character inside an attribute value may be affected. Check the output before you publish.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I minify HTML?',
                    a: 'Paste the code and press the button. Comments and extra whitespace are removed and the minified code appears with the number of characters saved.',
                },
                {
                    q: 'Does minifying change how the page looks?',
                    a: 'It should not: only whitespace that does not show is removed, and the space between inline elements stays. pre and textarea content is untouched.',
                },
                {
                    q: 'Are all comments removed?',
                    a: 'Yes, except IE conditional comments that start with <!--[if.',
                },
                {
                    q: 'Does it minify CSS and JavaScript inside the page?',
                    a: 'No. The content of style and script is left exactly as it is.',
                },
            ],
        },
    },

    'url-encoder-decoder': {
        ar: {
            title: 'ترميز وفك ترميز الروابط URL أونلاين مع العربية | أدواتي',
            description: 'رمّز النص أو الكلمات العربية للاستخدام داخل رابط URL (%D9%85...) أو فك الترميز، بنفس دالة encodeURIComponent القياسية. داخل المتصفح بلا رفع.',
            h1: 'ترميز وفك ترميز روابط URL',
            introHeading: 'كيف يرمّز المحوّل النص للروابط',
            intro: [
                'اختر «ترميز» أو «فك الترميز» ثم الصق النص واضغط الزر. يستخدم المحوّل دالتي encodeURIComponent وdecodeURIComponent المعتمدتين في المتصفحات، أي ترميز «مكوّن» الرابط: يُحوَّل كل رمز عدا الحروف اللاتينية والأرقام والرموز - _ . ! ~ * ‘ ( ) إلى تسلسل %XX بترميز UTF-8.',
                'لذلك تُرمَّز الرموز الفاصلة في الروابط أيضًا (/ ? & = : #) وتُرمَّز المسافة إلى %20 لا إلى +. هذا مناسب لترميز قيمة معامل أو جزء من مسار، وليس لترميز رابط كامل مع إبقاء بنيته. الحروف العربية تصبح بايتات UTF-8 مثل مرحبا ← %D9%85%D8%B1%D8%AD%D8%A8%D8%A7.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر العملية: ترميز أو فك الترميز.',
                        'الصق النص أو القيمة المرمّزة.',
                        'اضغط الزر وانسخ النتيجة.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        'ترميز «a b&c=d/é?x» يعطي a%20b%26c%3Dd%2F%C3%A9%3Fx.',
                        'فك ترميز «a%20b%26c%3Dd%2F%C3%A9» يعطي «a b&c=d/é».',
                        'ترميز «مرحبا» يعطي %D9%85%D8%B1%D8%AD%D8%A8%D8%A7.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'لا يُحوَّل + إلى مسافة عند فك الترميز؛ تبقى + كما هي.',
                        'نص مرمَّز ناقص أو خاطئ مثل %E0%A4%A يُرفض برسالة «ترميز URL غير صالح».',
                        'الأداة لا تحلل الرابط إلى أجزاء ولا تحافظ على الشرطتين // أو ?؛ رمّز كل قيمة على حدة ثم ركّب الرابط.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أرمّز كلمات عربية داخل رابط؟',
                    a: 'اختر «ترميز» والصق الكلمات. تتحول كل حرف عربي إلى بايتي UTF-8 مثل %D9%85، فتصبح «مرحبا» %D9%85%D8%B1%D8%AD%D8%A8%D8%A7.',
                },
                {
                    q: 'كيف أفك ترميز رابط فيه %20 و%D8؟',
                    a: 'اختر «فك الترميز» والصق النص. يُعاد %20 إلى مسافة وتتحول تسلسلات UTF-8 إلى حروفها.',
                },
                {
                    q: 'هل أرمّز الرابط كاملًا بهذه الأداة؟',
                    a: 'الأفضل لا. الترميز هنا يشمل : و/ و? و&، فيفقد الرابط الكامل بنيته. رمّز القيم المنفردة ثم ركّب الرابط.',
                },
                {
                    q: 'لماذا تظهر رسالة ترميز غير صالح؟',
                    a: 'لأن النص يحوي تسلسل % ناقصًا أو بايتات UTF-8 غير صحيحة.',
                },
            ],
        },
        en: {
            title: 'URL Encoder and Decoder Online, With Arabic Support | Adawaty',
            description: 'Encode text or Arabic words for use in a URL (%D9%85...) or decode them, using the standard encodeURIComponent. Runs in your browser with no upload.',
            h1: 'URL Encoder and Decoder',
            introHeading: 'How the encoder prepares text for URLs',
            intro: [
                'Choose Encode or Decode, paste the text and press the button. The tool uses the browsers\' encodeURIComponent and decodeURIComponent, which is "component" encoding: every character except Latin letters, digits and - _ . ! ~ * \' ( ) becomes a %XX sequence in UTF-8.',
                'That means the separators of a URL are encoded too (/ ? & = : #), and a space becomes %20, not +. It suits encoding a parameter value or part of a path, not a whole URL whose structure you want to keep. Arabic letters become UTF-8 bytes, so an Arabic greeting such as the word for "hello" becomes %D9%85%D8%B1%D8%AD%D8%A8%D8%A7.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the operation: Encode or Decode.',
                        'Paste the text or the encoded value.',
                        'Press the button and copy the result.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        'Encoding "a b&c=d/é?x" gives a%20b%26c%3Dd%2F%C3%A9%3Fx.',
                        'Decoding "a%20b%26c%3Dd%2F%C3%A9" gives "a b&c=d/é".',
                        'Encoding the Arabic word for "hello" gives %D9%85%D8%B1%D8%AD%D8%A8%D8%A7.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Decoding does not turn + into a space; the + stays as it is.',
                        'Incomplete or invalid encoded text such as %E0%A4%A is refused with "Invalid URL-encoded input".',
                        'The tool does not split a URL into parts or keep :// and ?; encode each value on its own, then assemble the URL.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I encode Arabic words in a URL?',
                    a: 'Choose Encode and paste the words. Each Arabic letter becomes two UTF-8 bytes such as %D9%85, so an Arabic greeting turns into %D9%85%D8%B1%D8%AD%D8%A8%D8%A7.',
                },
                {
                    q: 'How do I decode a URL that contains %20 and %D8?',
                    a: 'Choose Decode and paste the text. %20 returns to a space and the UTF-8 sequences return to their letters.',
                },
                {
                    q: 'Should I encode a whole URL with this tool?',
                    a: 'Better not. The encoding here includes : / ? and &, so a whole URL loses its structure. Encode single values, then assemble the URL.',
                },
                {
                    q: 'Why do I get an invalid input message?',
                    a: 'Because the text contains an incomplete % sequence or UTF-8 bytes that are not valid.',
                },
            ],
        },
    },

    'csv-file-to-json-converter': {
        ar: {
            title: 'تحويل ملف CSV إلى JSON أونلاين بدون رفع الملف | أدواتي',
            description: 'حوّل ملف CSV أو TSV إلى مصفوفة JSON: الصف الأول أسماء الحقول، مع دعم الفاصلة والتبويب والفاصلة المنقوطة والحقول المقتبسة. داخل المتصفح بلا رفع.',
            h1: 'تحويل ملف CSV إلى JSON',
            introHeading: 'كيف يتحول ملف CSV إلى JSON',
            intro: [
                'اختر ملف CSV أو TSV، واختر الفاصل (فاصلة أو علامة تبويب أو فاصلة منقوطة)، ثم اضغط الزر. يُقرأ الملف في متصفحك، ويُعدّ الصف الأول أسماء الحقول، ويصبح كل صف بعده كائنًا في مصفوفة JSON منسقة بمسافتين، ويُنزَّل الناتج باسم الملف الأصلي مع إضافة .json (people.csv ← people.csv.json).',
                'يقرأ المحلل الحقول المقتبسة بعلامتي اقتباس، فتبقى الفواصل داخلها جزءًا من القيمة، وتُقرأ العلامة المزدوجة "" داخل الحقل كعلامة اقتباس واحدة، ويُقبل فاصل سطر داخل حقل مقتبس. الأسطر الفارغة تُتخطى ولا يظهر كائن فارغ في آخر المصفوفة عند انتهاء الملف بسطر جديد.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر ملف CSV أو TSV.',
                        'اختر الفاصل المناسب لملفك.',
                        'اضغط الزر ونزّل ملف JSON الناتج.',
                    ],
                },
                {
                    heading: 'مثال محسوب',
                    items: [
                        'الملف «name,age,note» ثم «Ada,36,"likes, commas"» ثم «Bob,41» يعطي كائنين: {"name":"Ada","age":"36","note":"likes, commas"} و{"name":"Bob","age":"41","note":""}.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'كل القيم تبقى نصوصًا بين علامتي اقتباس؛ لا تتحول الأرقام ولا true/false إلى أنواع JSON.',
                        'الصف الذي ينقصه حقل تُملأ خلاياه الناقصة بنص فارغ، وتُهمل الخلايا الزائدة عن عدد العناوين.',
                        'إذا تكرر اسم العمود تبقى قيمة العمود الأخير فقط.',
                        'الفاصل يُختار يدويًا ولا يُكتشف تلقائيًا.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحوّل ملف CSV إلى JSON؟',
                    a: 'اختر الملف والفاصل واضغط الزر. يُنزَّل ملف JSON فيه مصفوفة كائنات، ولكل كائن حقول بأسماء الصف الأول.',
                },
                {
                    q: 'هل تتحول الأرقام إلى أرقام في JSON؟',
                    a: 'لا. كل القيم تبقى نصوصًا، فالعدد 36 يظهر "36". حوّلها في برنامجك إن احتجت أرقامًا.',
                },
                {
                    q: 'ماذا لو كان ملفي يستخدم فاصلة منقوطة أو تبويبًا؟',
                    a: 'اختر الفاصل المطابق من القائمة: فاصلة أو علامة تبويب أو فاصلة منقوطة.',
                },
                {
                    q: 'هل يُرفع الملف إلى خادم؟',
                    a: 'لا. يُقرأ الملف ويُحوَّل داخل متصفحك.',
                },
            ],
        },
        en: {
            title: 'CSV File to JSON Converter Online With No Upload | Adawaty',
            description: 'Convert a CSV or TSV file to a JSON array: the first row gives the field names, with comma, tab and semicolon delimiters and quoted fields. In your browser.',
            h1: 'CSV File to JSON Converter',
            introHeading: 'How a CSV file becomes JSON',
            intro: [
                'Choose a CSV or TSV file, choose the delimiter (comma, tab or semicolon) and press the button. The file is read in your browser; the first row is taken as the field names and every row after it becomes an object in a JSON array formatted with two-space indentation. The result downloads under the original name with .json added (people.csv becomes people.csv.json).',
                'The parser reads fields wrapped in double quotes, so commas inside them stay part of the value, a doubled "" inside a field is read as one quote mark, and a line break inside a quoted field is accepted. Blank lines are skipped, and a file that ends with a line break does not add an empty object at the end of the array.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the CSV or TSV file.',
                        'Choose the delimiter your file uses.',
                        'Press the button and download the JSON file.',
                    ],
                },
                {
                    heading: 'Worked example',
                    items: [
                        'The file "name,age,note", then "Ada,36,"likes, commas"", then "Bob,41" gives two objects: {"name":"Ada","age":"36","note":"likes, commas"} and {"name":"Bob","age":"41","note":""}.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'All values stay text in quotes; numbers and true/false are not turned into JSON types.',
                        'A row that is missing fields gets empty text for them, and cells beyond the number of headers are ignored.',
                        'If a column name repeats, only the last column\'s value is kept.',
                        'The delimiter is chosen by hand and is not detected automatically.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I convert a CSV file to JSON?',
                    a: 'Choose the file and the delimiter and press the button. A JSON file downloads with an array of objects, each with the field names from the first row.',
                },
                {
                    q: 'Do numbers become numbers in JSON?',
                    a: 'No. Every value stays text, so 36 appears as "36". Convert them in your own code if you need numbers.',
                },
                {
                    q: 'What if my file uses semicolons or tabs?',
                    a: 'Choose the matching delimiter in the list: comma, tab or semicolon.',
                },
                {
                    q: 'Is the file uploaded to a server?',
                    a: 'No. The file is read and converted in your browser.',
                },
            ],
        },
    },

    'find-and-replace-tool': {
        ar: {
            title: 'بحث واستبدال في النص أونلاين مع عدد الاستبدالات | أدواتي',
            description: 'استبدل كل ظهور لكلمة أو عبارة في نصك دفعة واحدة، أو احذفها بترك البديل فارغًا. البحث حرفي وحساس لحالة الأحرف ويُظهر عدد الاستبدالات. داخل المتصفح.',
            h1: 'أداة البحث والاستبدال في النص',
            introHeading: 'كيف يعمل البحث والاستبدال',
            intro: [
                'الصق النص، واكتب العبارة التي تبحث عنها في خانة «ابحث عن»، والعبارة الجديدة في «استبدل بـ»، ثم اضغط الزر. تُستبدل كل مرة تظهر فيها العبارة، ويظهر النص الجديد وتحته عدد الاستبدالات التي تمت. اترك خانة البديل فارغة لحذف العبارة من النص كله.',
                'البحث حرفي تمامًا: النقطة والنجمة وعلامة + تُعامل كما هي دون أن تكون تعبيرات نمطية، والمطابقة حساسة لحالة الأحرف الإنجليزية (Adawaty لا تطابق adawaty). وتبقى رموز مثل $& في البديل نصًّا كما كتبتها.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'الصق النص.',
                        'اكتب العبارة في «ابحث عن» (إلزامية).',
                        'اكتب البديل في «استبدل بـ»، أو اتركه فارغًا للحذف.',
                        'اضغط الزر وانسخ النص الجديد.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        'استبدال «Adawaty» بـ «The platform» في «Adawaty has useful tools. adawaty is bilingual.» يستبدل المرة الأولى فقط (عدد الاستبدالات: 1) لأن «adawaty» بحرف صغير لا تطابق.',
                        'استبدال «.» بنص فارغ في «a.b.c» يعطي «abc» وعدد الاستبدالات 2.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'لا يدعم التعبيرات النمطية ولا تجاهل حالة الأحرف ولا «الكلمة كاملة فقط».',
                        'يستبدل كل الظهورات دائمًا؛ لا يوجد استبدال واحد واحد بالتأكيد.',
                        'عبارة البحث الفارغة تُرفض برسالة.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أستبدل كلمة في نص كامل؟',
                    a: 'الصق النص واكتب الكلمة في «ابحث عن» والكلمة الجديدة في «استبدل بـ» ثم اضغط الزر. تُستبدل كل مرة تظهر فيها.',
                },
                {
                    q: 'كيف أحذف كلمة من النص كله؟',
                    a: 'اكتب الكلمة في «ابحث عن» واترك «استبدل بـ» فارغًا. تُحذف كل مرة تظهر فيها ويظهر عدد المرات.',
                },
                {
                    q: 'هل البحث حساس لحالة الأحرف؟',
                    a: 'نعم، فكلمة Adawaty لا تطابق adawaty. اكتب الحالة المطلوبة تمامًا.',
                },
                {
                    q: 'هل أستطيع استخدام تعبيرات نمطية؟',
                    a: 'لا. يُبحث عن النص حرفيًا، فالنقطة تعني نقطة والنجمة تعني نجمة.',
                },
            ],
        },
        en: {
            title: 'Find and Replace Text Online With a Replacement Count | Adawaty',
            description: 'Replace every occurrence of a word or phrase in your text at once, or delete it by leaving the replacement empty. Literal, case-sensitive, with a count.',
            h1: 'Find and Replace Text Tool',
            introHeading: 'How find and replace works',
            intro: [
                'Paste your text, type the phrase to look for in Find and the new phrase in Replace with, then press the button. Every occurrence is replaced, and the new text appears with the number of replacements made under it. Leave Replace with empty to delete the phrase from the whole text.',
                'The search is fully literal: a full stop, an asterisk or a + sign is treated as itself, not as a regular expression, and matching is case-sensitive (Adawaty does not match adawaty). Characters such as $& in the replacement stay exactly as you typed them.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Paste the text.',
                        'Type the phrase in Find (required).',
                        'Type the new phrase in Replace with, or leave it empty to delete.',
                        'Press the button and copy the new text.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        'Replacing "Adawaty" with "The platform" in "Adawaty has useful tools. adawaty is bilingual." changes only the first one ("1 replacement") because lowercase "adawaty" does not match.',
                        'Replacing "." with nothing in "a.b.c" gives "abc" with "2 replacements".',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'No regular expressions, no case-insensitive option and no whole-word-only option.',
                        'It always replaces every occurrence; there is no confirm-one-by-one mode.',
                        'An empty Find phrase is refused with a message.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I replace a word in a whole text?',
                    a: 'Paste the text, type the word in Find and the new word in Replace with, and press the button. Every occurrence is replaced.',
                },
                {
                    q: 'How do I delete a word from the whole text?',
                    a: 'Type the word in Find and leave Replace with empty. Every occurrence is removed and the count is shown.',
                },
                {
                    q: 'Is the search case-sensitive?',
                    a: 'Yes. Adawaty does not match adawaty, so type the exact case you need.',
                },
                {
                    q: 'Can I use regular expressions?',
                    a: 'No. The text is searched literally, so a full stop means a full stop and an asterisk means an asterisk.',
                },
            ],
        },
    },

    'aes-encryption-tool': {
        ar: {
            title: 'تشفير وفك تشفير النص بـ AES-256 وكلمة مرور أونلاين | أدواتي',
            description: 'شفّر نصًا بكلمة مرور باستخدام AES-256-GCM أو فك تشفيره، داخل متصفحك. مفتاح مشتق بـ PBKDF2 وملح عشوائي، ولا يُرسل النص ولا كلمة المرور لأي خادم.',
            h1: 'تشفير وفك تشفير النص بـ AES',
            introHeading: 'كيف يشفّر هذا الأداة نصك',
            intro: [
                'اختر «تشفير»، والصق النص، واكتب كلمة مرور، ثم اضغط الزر. تشتق الأداة مفتاحًا من كلمة المرور بخوارزمية PBKDF2 مع SHA-256 و100,000 تكرار وملح عشوائي من 16 بايت، ثم تشفّر النص بـ AES-256 في وضع GCM مع متجه ابتدائي عشوائي من 12 بايت. الناتج نص Base64 واحد يجمع الملح والمتجه والنص المشفّر.',
                'لفك التشفير اختر «فك التشفير» والصق نص Base64 نفسه واكتب كلمة المرور نفسها. كل عملية تشفير تعطي ناتجًا مختلفًا لأن الملح والمتجه عشوائيان، وهذا طبيعي. وضع GCM يتحقق من سلامة النص، فكلمة مرور خاطئة أو نص معدّل يُرفض برسالة. العملية تتم بواجهة Web Crypto في متصفحك ولا يغادر شيء جهازك.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر العملية: تشفير أو فك التشفير.',
                        'الصق النص (أو نص Base64 المشفّر عند فك التشفير).',
                        'اكتب كلمة المرور.',
                        'اضغط الزر وانسخ النتيجة.',
                    ],
                },
                {
                    heading: 'ما يجب أن تعرفه',
                    items: [
                        'النص المشفَّر بهذه الأداة لا يفكّه إلا هي بصيغتها (ملح + متجه + نص مشفّر) وبكلمة المرور نفسها؛ لا يوافق صيغ أدوات أخرى.',
                        'لا توجد طريقة لاسترجاع النص إذا نسيت كلمة المرور، فاحفظها جيدًا.',
                        'قوة التشفير تعتمد على قوة كلمة المرور؛ كلمة قصيرة أو شائعة يسهل تخمينها مهما كانت الخوارزمية.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'الأداة للنصوص القصيرة والمتوسطة، وليست لتشفير الملفات.',
                        'كلمة المرور والنص إلزاميان، وتظهر رسالة إذا فُقد أحدهما.',
                        'لا تُغني عن مراجعة أمنية إذا كانت البيانات حساسة للغاية.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أشفّر نصًا بكلمة مرور؟',
                    a: 'اختر «تشفير» والصق النص واكتب كلمة المرور واضغط الزر. تحصل على نص Base64 تحفظه أو ترسله، ولا يُفتح إلا بكلمة المرور.',
                },
                {
                    q: 'لماذا يتغير الناتج كل مرة بنفس النص وكلمة المرور؟',
                    a: 'لأن لكل عملية ملحًا ومتجهًا عشوائيين. كل الناتجات صحيحة وكلها تُفك بكلمة المرور نفسها.',
                },
                {
                    q: 'ماذا لو نسيت كلمة المرور؟',
                    a: 'لا يمكن استرجاع النص. لا تُخزَّن كلمة المرور في أي مكان.',
                },
                {
                    q: 'هل يُرسل نصي أو كلمة المرور إلى خادم؟',
                    a: 'لا. يتم الاشتقاق والتشفير داخل متصفحك بواجهة Web Crypto.',
                },
            ],
        },
        en: {
            title: 'AES-256 Text Encryption and Decryption With a Password | Adawaty',
            description: 'Encrypt text with a password using AES-256-GCM, or decrypt it, in your browser. The key comes from PBKDF2 with a random salt; nothing is sent to any server.',
            h1: 'AES Text Encryption and Decryption',
            introHeading: 'How this tool encrypts your text',
            intro: [
                'Choose Encrypt, paste the text, type a password and press the button. The tool derives a key from the password with PBKDF2 using SHA-256, 100,000 iterations and a random 16-byte salt, then encrypts the text with AES-256 in GCM mode and a random 12-byte initialisation vector. The result is one Base64 string that holds the salt, the vector and the ciphertext.',
                'To decrypt, choose Decrypt, paste that same Base64 string and type the same password. Each encryption gives a different result because the salt and vector are random, and that is normal. GCM mode checks integrity, so a wrong password or an altered text is refused with a message. It all runs in your browser through the Web Crypto API and nothing leaves your device.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the operation: Encrypt or Decrypt.',
                        'Paste the text (or the encrypted Base64 text when decrypting).',
                        'Type the password.',
                        'Press the button and copy the result.',
                    ],
                },
                {
                    heading: 'What to know',
                    items: [
                        'Text encrypted here can only be decrypted by this tool\'s own format (salt + vector + ciphertext) and the same password; it does not match other tools\' formats.',
                        'There is no way to recover the text if you forget the password, so keep it safe.',
                        'The strength depends on the password: a short or common one is easy to guess whatever the algorithm.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'It is meant for short and medium text, not for encrypting files.',
                        'The password and the text are both required, and a message appears if either is missing.',
                        'It is not a substitute for a security review if the data is extremely sensitive.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I encrypt text with a password?',
                    a: 'Choose Encrypt, paste the text, type the password and press the button. You get a Base64 string to keep or send, and it opens only with the password.',
                },
                {
                    q: 'Why does the result change every time with the same text and password?',
                    a: 'Because each encryption uses a random salt and vector. Every result is valid and all of them decrypt with the same password.',
                },
                {
                    q: 'What if I forget the password?',
                    a: 'The text cannot be recovered. The password is not stored anywhere.',
                },
                {
                    q: 'Is my text or password sent to a server?',
                    a: 'No. The key derivation and encryption happen in your browser through the Web Crypto API.',
                },
            ],
        },
    },

    'utm-link-builder': {
        ar: {
            title: 'منشئ روابط UTM: أضف معاملات تتبع الحملات لأي رابط | أدواتي',
            description: 'أضف utm_source وutm_medium وutm_campaign وutm_content إلى أي رابط بترميز صحيح، مع الحفاظ على معاملاته القديمة وجزء # منه. داخل المتصفح بلا رفع.',
            h1: 'منشئ روابط UTM للحملات',
            introHeading: 'كيف يبني المنشئ رابط الحملة',
            intro: [
                'اكتب الرابط الأساسي كاملًا مع https://، ثم مصدر الحملة (مثل newsletter) والوسيط (مثل email) واسم الحملة (مثل summer_launch)، واختياريًا محتوى الإعلان (utm_content)، ثم اضغط الزر. تُضاف المعاملات utm_source وutm_medium وutm_campaign وutm_content بترميز صحيح إلى الرابط.',
                'تحافظ الأداة على بقية معاملات الرابط وعلى الجزء بعد # كما هما، فيصبح «https://example.com/landing-page?ref=a#top» «...?ref=a&utm_source=...&utm_campaign=summer_launch#top». وتُزال المسافات الزائدة حول كل قيمة، وتُرمَّز المسافة الداخلية إلى +، وتُرمَّز الحروف العربية بترميز URL.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب الرابط الأساسي كاملًا.',
                        'اكتب المصدر والوسيط واسم الحملة.',
                        'أضف محتوى الإعلان إن أردت، أو اتركه فارغًا.',
                        'اضغط الزر وانسخ رابط الحملة.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        'الرابط https://example.com/landing-page?ref=a#top مع المصدر «news letter» والوسيط email والحملة summer_launch يعطي https://example.com/landing-page?ref=a&utm_source=news+letter&utm_medium=email&utm_campaign=summer_launch#top.',
                        'رابط فيه utm_source=old مسبقًا يُستبدل معامله بالقيمة الجديدة فلا يتكرر.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'المعاملات المدعومة أربعة: source وmedium وcampaign وcontent. لا يوجد utm_term ولا utm_id.',
                        'الرابط يجب أن يكون مطلقًا (يبدأ بـ https:// مثلًا) وإلا ظهرت رسالة «أدخل رابطًا كاملًا وصالحًا».',
                        'الأداة لا تختصر الرابط ولا تتحقق من وجود الصفحة.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أنشئ رابط UTM؟',
                    a: 'اكتب الرابط الأساسي والمصدر والوسيط واسم الحملة واضغط الزر. يظهر الرابط بالمعاملات المضافة جاهزًا للنسخ.',
                },
                {
                    q: 'هل محتوى الإعلان إلزامي؟',
                    a: 'لا. إن تركت الحقل فارغًا لا يُضاف utm_content إلى الرابط.',
                },
                {
                    q: 'ماذا يحدث لمعاملات الرابط القديمة؟',
                    a: 'تبقى كما هي. وإن كان في الرابط معامل UTM بالاسم نفسه فيُستبدل بالقيمة الجديدة.',
                },
                {
                    q: 'لماذا تظهر رسالة رابط غير صالح؟',
                    a: 'لأن الرابط ليس مطلقًا. اكتبه كاملًا بما فيه https://.',
                },
            ],
        },
        en: {
            title: 'UTM Link Builder: Add Campaign Tracking to Any URL | Adawaty',
            description: 'Add utm_source, utm_medium, utm_campaign and utm_content to any URL with correct encoding, keeping its existing parameters and # part. No upload, in your browser.',
            h1: 'UTM Campaign Link Builder',
            introHeading: 'How the builder makes a campaign link',
            intro: [
                'Type the full base URL including https://, then the campaign source (such as newsletter), the medium (such as email) and the campaign name (such as summer_launch), and optionally the ad content (utm_content), then press the button. The utm_source, utm_medium, utm_campaign and utm_content parameters are added to the URL with correct encoding.',
                'The tool keeps the URL\'s other parameters and the part after # as they are, so "https://example.com/landing-page?ref=a#top" becomes "...?ref=a&utm_source=...&utm_campaign=summer_launch#top". Extra spaces around each value are trimmed, a space inside a value becomes +, and Arabic letters are URL-encoded.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Type the full base URL.',
                        'Type the source, medium and campaign name.',
                        'Add the ad content if you want, or leave it empty.',
                        'Press the button and copy the campaign link.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        'The URL https://example.com/landing-page?ref=a#top with source "news letter", medium email and campaign summer_launch gives https://example.com/landing-page?ref=a&utm_source=news+letter&utm_medium=email&utm_campaign=summer_launch#top.',
                        'A URL that already has utm_source=old has that parameter replaced by the new value, so it does not repeat.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Four parameters are supported: source, medium, campaign and content. There is no utm_term or utm_id.',
                        'The URL must be absolute (starting with https://, for example), otherwise the message "Enter a valid absolute URL" appears.',
                        'The tool does not shorten the link or check that the page exists.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I create a UTM link?',
                    a: 'Type the base URL, source, medium and campaign name and press the button. The URL appears with the parameters added, ready to copy.',
                },
                {
                    q: 'Is the ad content required?',
                    a: 'No. If you leave it empty, utm_content is not added to the URL.',
                },
                {
                    q: 'What happens to the URL\'s existing parameters?',
                    a: 'They stay as they are. If the URL already has a UTM parameter of the same name it is replaced by the new value.',
                },
                {
                    q: 'Why do I get an invalid URL message?',
                    a: 'Because the URL is not absolute. Type it in full, including https://.',
                },
            ],
        },
    },
};

// END OF FILE
