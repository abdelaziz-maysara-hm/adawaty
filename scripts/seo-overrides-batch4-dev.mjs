/**
 * Page copy for the developer, text and security tools that have real search
 * demand (Search Console, Jul-Dec 2026), added in 0.5.165. Same rules as
 * scripts/seo-overrides.mjs: every sentence describes what the tool's own code
 * does (checked against src/product/definitions), and the Arabic and English
 * texts are written separately, not translated. `sections` is rendered under
 * the intro (steps, use cases, formats and limits).
 */
export const SEO_OVERRIDES_BATCH4_DEV = {
    'html-list-to-text-converter': {
        ar: {
            title: 'تحويل قوائم HTML (ul وol) إلى نص عادي أونلاين | أدواتي',
            description: 'الصق كود HTML واستخرج عناصر القوائم ul وol كنص عادي: شرطة لكل عنصر في القائمة النقطية وترقيم للمرتبة. ينزّل الناتج TXT، ويعمل في متصفحك.',
            h1: 'تحويل قوائم HTML إلى نص عادي',
            introHeading: 'ماذا تستخرج الأداة من كود HTML',
            intro: [
                'الصق كود HTML في الحقل واضغط «نفّذ المعالجة». تبحث الأداة عن كل قائمة ol وul وتقرأ عناصر li المباشرة فيها، وتكتب كل عنصر في سطر مستقل: القائمة النقطية ul تبدأ فيها الأسطر بشرطة وفراغ مثل «- تفاح»، والقائمة المرتبة ol تُرقَّم أسطرها «1. » و«2. » وهكذا، ويعود الترقيم إلى 1 مع كل قائمة مرتبة جديدة.',
                'كل عنصر يُكتب بنصه هو فقط، وتظهر القائمة المتداخلة تحته بإزاحة مسافتين لكل مستوى دون تكرار نص العنصر الأب. الناتج ملف نصي باسم adawaty-html-lists.txt مع عدد الأحرف في النتيجة. يُحلَّل الكود بمحلل DOM في متصفحك بطريقة لا تشغّل أي سكربت داخله ولا تحمّل صورًا أو موارد، ولا يُرسَل شيء إلى خادم. الأداة مخصصة للقوائم فقط؛ أما لتحويل الصفحة كلها إلى نص فاستخدم أداة تحويل HTML إلى نص.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'انسخ كود HTML الذي يحتوي على القوائم، من مصدر الصفحة أو من محرر.',
                        'الصقه في حقل «كود HTML».',
                        'اضغط «نفّذ المعالجة».',
                        'نزّل ملف TXT أو انسخ الأسطر، فإن لم توجد قوائم تظهر رسالة بذلك.',
                    ],
                },
                {
                    heading: 'مثال على التحويل',
                    items: [
                        'الإدخال <ul><li>تفاح</li><li>موز</li></ul> يعطي سطرين: «- تفاح» ثم «- موز».',
                        'الإدخال <ol><li>اغسل</li><li>قطّع</li></ol> يعطي «1. اغسل» ثم «2. قطّع».',
                        'قائمة داخل قائمة: <ul><li>فواكه<ul><li>تفاح</li></ul></li></ul> تعطي «- فواكه» ثم «  - تفاح» بإزاحة، والنص «فواكه» يظهر مرة واحدة.',
                        'إذا كان في الكود أكثر من قائمة فتُكتب أسطرها واحدة بعد الأخرى دون سطر فارغ بينها.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'تُقرأ عناصر li المباشرة لكل قائمة، والقائمة المتداخلة تُكتب بإزاحة مسافتين لكل مستوى. الترقيم يبدأ من 1 في كل قائمة مرتبة، ولا تُقرأ الخاصية start في ol.',
                        'تُدمج المسافات والأسطر الجديدة داخل العنصر في مسافة واحدة، فيبقى كل عنصر في سطر واحد.',
                        'تُهمل النصوص والعناوين والفقرات خارج القوائم، وقوائم dl.',
                        'الروابط والتنسيق داخل العنصر يُحوَّلان إلى نص عادي فقط.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحوّل قائمة HTML إلى نص عادي؟',
                    a: 'الصق كود HTML في الأداة واضغط «نفّذ المعالجة». تظهر عناصر li سطرًا لكل عنصر، بشرطة للقوائم النقطية وبأرقام للمرتبة، وتنزّلها بصيغة TXT.',
                },
                {
                    q: 'هل تحافظ الأداة على ترقيم القوائم المرتبة؟',
                    a: 'نعم. تُرقَّم أسطر كل قائمة ol بدءًا من 1، ويعود الترقيم إلى 1 عند قائمة مرتبة جديدة.',
                },
                {
                    q: 'ماذا يحدث مع القوائم المتداخلة؟',
                    a: 'يُكتب كل عنصر بنصه فقط، وتظهر القائمة الداخلية تحته بإزاحة مسافتين لكل مستوى، ولا يتكرر نص العنصر الأب.',
                },
                {
                    q: 'لماذا ظهرت رسالة أنه لا توجد قوائم؟',
                    a: 'لأن الكود لا يحتوي على وسم ul أو ol فيه عناصر li. تأكد من لصق الكود الصحيح.',
                },
                {
                    q: 'هل يُرفَع الكود الذي ألصقه إلى أي مكان؟',
                    a: 'لا. يُحلَّل في متصفحك فقط ولا يُرسَل إلى خادم.',
                },
            ],
        },
        en: {
            title: 'HTML List to Plain Text Converter (ul and ol) Online | Adawaty',
            description: 'Paste HTML and pull the items of ul and ol lists out as plain text: a dash for each bullet and numbers for ordered lists. Download a TXT; runs in your browser.',
            h1: 'Convert HTML Lists to Plain Text',
            introHeading: 'What the tool extracts from your HTML',
            intro: [
                'Paste HTML into the box and click Process content. The tool finds every ol and ul list, reads its direct li items and writes each one on its own line. Bulleted ul lines start with a dash and a space, such as "- Apples", and ordered ol lines are numbered "1. ", "2. " and so on, restarting at 1 for each new ordered list.',
                'Each item is written with its own text only, and a nested list appears under it indented by two spaces per level, without repeating the parent item\'s text. The result is a text file named adawaty-html-lists.txt, and the page shows the character count. The code is parsed with your browser\'s DOM parser in a way that runs no scripts and loads no images or other resources, and nothing is sent to a server. It is meant for lists only; to turn a whole page into text, use the HTML to Text Converter.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Copy the HTML that contains the lists, from the page source or an editor.',
                        'Paste it into the HTML code box.',
                        'Click Process content.',
                        'Download the TXT file or copy the lines. If there are no lists, a message tells you so.',
                    ],
                },
                {
                    heading: 'Example',
                    items: [
                        'The input <ul><li>Apples</li><li>Bananas</li></ul> gives two lines: "- Apples" then "- Bananas".',
                        'The input <ol><li>Wash</li><li>Chop</li></ol> gives "1. Wash" then "2. Chop".',
                        'A list inside a list: <ul><li>Fruit<ul><li>Apple</li></ul></li></ul> gives "- Fruit" then "  - Apple", indented, and "Fruit" appears once.',
                        'If the code has several lists, their lines are written one after the other with no blank line between them.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The direct li items of each list are read, and a nested list is written indented by two spaces per level. Numbering starts at 1 in every ordered list; the start attribute of ol is not read.',
                        'Spaces and line breaks inside an item are merged into single spaces, so each item stays on one line.',
                        'Text, headings and paragraphs outside lists are ignored, and so are dl lists.',
                        'Links and formatting inside an item become plain text only.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I convert an HTML list to plain text?',
                    a: 'Paste the HTML into the tool and click Process content. You get one line per li item, with a dash for bulleted lists and numbers for ordered ones, and you can download it as a TXT file.',
                },
                {
                    q: 'Does it keep the numbering of ordered lists?',
                    a: 'Yes. The lines of each ol list are numbered from 1, and numbering restarts at 1 for a new ordered list.',
                },
                {
                    q: 'What happens with nested lists?',
                    a: 'Each item is written with its own text only, and the inner list appears under it indented by two spaces per level. The parent item\'s text is not repeated.',
                },
                {
                    q: 'Why does it say no lists were found?',
                    a: 'Because the code has no ul or ol tag containing li items. Make sure you pasted the right code.',
                },
                {
                    q: 'Is the code I paste uploaded anywhere?',
                    a: 'No. It is parsed in your browser only and is not sent to a server.',
                },
            ],
        },
    },

    'css-clip-path-generator': {
        ar: {
            title: 'مولّد CSS clip-path: مثلث وسداسي ونجمة ودائرة جاهزة | أدواتي',
            description: 'اختر شكلًا من 7 أشكال جاهزة (مثلث، شبه منحرف، خماسي، سداسي، نجمة، دائرة، فقاعة) واحصل على سطر clip-path جاهز للنسخ إلى CSS.',
            h1: 'مولّد CSS Clip-Path',
            introHeading: 'ماذا يعطيك المولّد',
            intro: [
                'يقص الخاصية clip-path في CSS عنصرًا بشكل هندسي، فيظهر فقط ما بداخل الشكل. اختر من القائمة واحدًا من سبعة أشكال جاهزة واضغط الزر، فيظهر سطر CSS جاهز بالصيغة clip-path: ...; تنسخه إلى ملف الأنماط. القيم نسب مئوية من أبعاد العنصر، فيتكيّف الشكل مع أي مقاس.',
                'الأشكال الجاهزة: المثلث، وشبه المنحرف، والخماسي، والسداسي، والنجمة (عشر نقاط)، والدائرة، وفقاعة حوار. المولّد يعطي النص فقط ولا يعرض معاينة، فجرّب السطر على عنصر في صفحتك.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر «الشكل» من القائمة.',
                        'انسخ سطر clip-path الناتج.',
                        'ألصقه في قاعدة CSS للعنصر، مثل صورة أو بطاقة أو زر.',
                    ],
                },
                {
                    heading: 'القيم الناتجة',
                    items: [
                        'مثلث: polygon(50% 0%, 0% 100%, 100% 100%)',
                        'سداسي: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                        'دائرة: circle(50% at 50% 50%)',
                        'ومثلها باقي الأشكال الأربعة: شبه المنحرف والخماسي والنجمة وفقاعة الحوار.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'سبعة أشكال ثابتة فقط، ولا يمكن تحريك النقاط أو إضافة نقاط جديدة.',
                        'لا توجد معاينة داخل الأداة.',
                        'لا تُنتج الأداة بادئات المتصفحات القديمة مثل -webkit-؛ والمتصفحات الحديثة تدعم clip-path بلا بادئة.',
                        'نصف قطر الدائرة نسبة من أبعاد العنصر، فاستخدمها مع عنصر مربع؛ في العنصر المستطيل تُقصّ الدائرة عند حافته.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'ما هي خاصية clip-path في CSS؟',
                    a: 'خاصية تقص العنصر بشكل محدد (مضلع أو دائرة أو غيرهما) فيظهر المحتوى داخل الشكل فقط ويختفي ما حوله.',
                },
                {
                    q: 'كيف أصنع مثلثًا أو سداسيًا من عنصر في CSS؟',
                    a: 'اختر الشكل من المولّد وانسخ السطر الناتج إلى العنصر. للمثلث مثلًا: clip-path: polygon(50% 0%, 0% 100%, 100% 100%);',
                },
                {
                    q: 'هل يمكنني رسم شكل مخصص بنقاطي؟',
                    a: 'لا، الأداة تقدم سبعة أشكال جاهزة فقط. تستطيع بعد النسخ تعديل نسب النقاط يدويًا في CSS.',
                },
                {
                    q: 'لماذا لا أرى معاينة للشكل؟',
                    a: 'لأن الأداة تولّد سطر CSS فقط. جرّبه على عنصر في صفحتك أو في محرر CSS.',
                },
                {
                    q: 'هل تتغير الأشكال حسب حجم العنصر؟',
                    a: 'نعم، لأن القيم نسب مئوية من عرض العنصر وارتفاعه، فيتمدد الشكل معه.',
                },
            ],
        },
        en: {
            title: 'CSS clip-path Generator: Triangle, Hexagon, Star, Circle | Adawaty',
            description: 'Pick one of 7 ready shapes (triangle, trapezoid, pentagon, hexagon, star, circle, speech bubble) and get a clip-path line to paste into your CSS.',
            h1: 'CSS Clip-Path Generator',
            introHeading: 'What the generator gives you',
            intro: [
                'The CSS clip-path property cuts an element into a geometric shape, so only what is inside the shape shows. Choose one of seven ready-made shapes from the list and click the button, and a CSS line in the form clip-path: ...; appears for you to copy into your stylesheet. The values are percentages of the element\'s size, so the shape adapts to any dimensions.',
                'The shapes are the triangle, trapezoid, pentagon, hexagon, star (ten points), circle and speech bubble. The generator outputs text only and shows no preview, so try the line on an element in your own page.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the Shape from the list.',
                        'Copy the clip-path line it produces.',
                        'Paste it into the CSS rule of your element, such as an image, a card or a button.',
                    ],
                },
                {
                    heading: 'Example output',
                    items: [
                        'Triangle: polygon(50% 0%, 0% 100%, 100% 100%)',
                        'Hexagon: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                        'Circle: circle(50% at 50% 50%)',
                        'The other four shapes work the same way: trapezoid, pentagon, star and speech bubble.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Only seven fixed shapes: you cannot drag points or add new ones.',
                        'There is no preview inside the tool.',
                        'It does not add old vendor prefixes such as -webkit-; current browsers support clip-path without a prefix.',
                        'The circle\'s radius is a percentage of the element\'s dimensions, so use it on a square element; on a rectangle the circle is cut off at the element\'s edge.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'What is the CSS clip-path property?',
                    a: 'A property that cuts an element to a defined shape (a polygon, a circle and others), so the content shows only inside the shape and disappears outside it.',
                },
                {
                    q: 'How do I make an element a triangle or hexagon in CSS?',
                    a: 'Pick the shape in the generator and copy the line to your element. For a triangle that is clip-path: polygon(50% 0%, 0% 100%, 100% 100%);',
                },
                {
                    q: 'Can I draw a custom shape with my own points?',
                    a: 'No, the tool offers seven ready-made shapes only. After copying, you can edit the point percentages by hand in your CSS.',
                },
                {
                    q: 'Why is there no preview of the shape?',
                    a: 'Because the tool only generates the CSS line. Try it on an element in your page or in a CSS editor.',
                },
                {
                    q: 'Do the shapes change with the element size?',
                    a: 'Yes, because the values are percentages of the element\'s width and height, so the shape stretches with it.',
                },
            ],
        },
    },

    'code-to-image': {
        ar: {
            title: 'تحويل الكود إلى صورة PNG أونلاين (لقطة كود) | أدواتي',
            description: 'ألصق مقطع كود واحصل على صورة PNG بنافذة محرر مظلمة أو فاتحة وعنوان اختياري. بخط ثابت العرض ودون رفع الكود، ويعمل في متصفحك.',
            h1: 'تحويل الكود إلى صورة',
            introHeading: 'كيف تُنتج الأداة صورة من الكود',
            intro: [
                'ألصق الكود في الحقل، واكتب عنوان النافذة إن أردت (مثل اسم الملف app.js)، واختر المظهر داكنًا أو فاتحًا ثم اضغط الزر. تُرسَم صورة PNG تشبه نافذة محرر: شريط علوي بثلاث نقاط ملونة والعنوان، وتحته الكود بخط ثابت العرض بحجم 16 بكسل، ويُحفظ الناتج باسم code-snippet.png وتنزّله.',
                'تُرسم الصورة على لوحة canvas داخل متصفحك، فلا يُرفع الكود. عرض الصورة يتبع أطول سطر في الكود، وارتفاعها يتبع عدد الأسطر. الكود يظهر بلون واحد دون تلوين للصياغة (Syntax Highlighting).',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'الصق الكود في حقل «الكود».',
                        'اكتب «عنوان النافذة» إن أردت، وهو اختياري.',
                        'اختر «المظهر»: داكن أو فاتح.',
                        'اضغط الزر ثم نزّل صورة PNG.',
                    ],
                },
                {
                    heading: 'متى تستخدمها',
                    items: [
                        'مشاركة مقطع كود في منشور أو عرض تقديمي أو مدوّنة.',
                        'إرفاق مثال بسيط في توثيق أو تدريس.',
                        'حفظ لقطة من الكود دون التقاط الشاشة.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'لا يوجد تلوين للصياغة؛ كل الكود بلون واحد.',
                        'الخط ثابت العرض والصورة بدقة 1×، ولا يمكن تغيير الخط أو حجمه أو الخلفية.',
                        'عرض الأحرف يُحسب بقيمة ثابتة، فالأسطر الطويلة جدًا أو الخطوط غير المتناسبة قد يُقص طرفها. استخدم مسافات بدل علامات الجدولة (Tab) لتظهر المسافات كما تريد.',
                        'الصورة بلا شفافية، والتصدير بصيغة PNG فقط.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحوّل كودًا إلى صورة؟',
                    a: 'ألصق الكود في الأداة، واختر المظهر، واضغط الزر. تحصل على صورة PNG بنافذة محرر تعرض الكود، وتنزّلها باسم code-snippet.png.',
                },
                {
                    q: 'هل تلوّن الأداة كلمات الكود (Syntax Highlighting)؟',
                    a: 'لا. يظهر الكود بلون واحد حسب المظهر المختار.',
                },
                {
                    q: 'هل يُرفَع الكود الذي ألصقه؟',
                    a: 'لا. تُرسم الصورة داخل متصفحك ولا يُرسَل الكود إلى خادم.',
                },
                {
                    q: 'لماذا قُصّ جزء من سطر طويل؟',
                    a: 'لأن عرض الصورة يُحسب من أطول سطر بعرض ثابت لكل حرف. إن كان السطر طويلًا جدًا أو فيه علامات جدولة فاستبدلها بمسافات واختصر السطر.',
                },
                {
                    q: 'هل أستطيع تغيير الخط أو الخلفية؟',
                    a: 'لا، المتاح مظهران فقط: داكن وفاتح، مع عنوان اختياري للنافذة.',
                },
            ],
        },
        en: {
            title: 'Code to Image Converter: Make a PNG Snippet Online | Adawaty',
            description: 'Paste a code snippet and get a PNG in an editor-style window, dark or light, with an optional title. Monospace font, no upload; made in your browser.',
            h1: 'Turn Code into an Image',
            introHeading: 'How the tool makes an image from code',
            intro: [
                'Paste your code in the box, type a window title if you like (such as a file name like app.js), choose a dark or light theme and click the button. A PNG is drawn that looks like an editor window: a top bar with three colored dots and the title, and the code below it in a 16-pixel monospace font. The result is saved as code-snippet.png and shown as a preview.',
                'The image is drawn on a canvas inside your browser, so the code is not uploaded. The image width follows the longest line and its height follows the number of lines. The code is one color, with no syntax highlighting.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Paste the code in the Code box.',
                        'Type a Window title if you want one; it is optional.',
                        'Choose the Theme: dark or light.',
                        'Click the button and download the PNG.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Share a snippet in a post, a slide deck or a blog.',
                        'Add a short example to documentation or teaching material.',
                        'Save a picture of code without taking a screenshot.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'There is no syntax highlighting; all the code is one color.',
                        'The font is monospace and the image is 1x resolution; you cannot change the font, its size or the background.',
                        'Character width is calculated as a fixed value, so very long lines or non-monospace fonts can be cut off at the edge. Use spaces rather than tab characters so indentation appears as you intend.',
                        'The image is not transparent, and the only export format is PNG.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I turn code into an image?',
                    a: 'Paste the code into the tool, pick a theme and click the button. You get a PNG showing the code in an editor-style window, and you can download it as code-snippet.png.',
                },
                {
                    q: 'Does it color the words of the code (syntax highlighting)?',
                    a: 'No. The code appears in one color, set by the theme you choose.',
                },
                {
                    q: 'Is the code I paste uploaded?',
                    a: 'No. The image is drawn in your browser and the code is not sent to a server.',
                },
                {
                    q: 'Why was part of a long line cut off?',
                    a: 'Because the image width is worked out from the longest line using a fixed width per character. If a line is very long or contains tab characters, replace the tabs with spaces and shorten the line.',
                },
                {
                    q: 'Can I change the font or background?',
                    a: 'No. You get two themes only, dark and light, plus an optional window title.',
                },
            ],
        },
    },

    'css-linear-gradient-generator': {
        ar: {
            title: 'مولّد تدرج CSS الخطي بلونين وزاوية (linear-gradient) | أدواتي',
            description: 'أدخل لونين بصيغة HEX وزاوية من 0 إلى 360 درجة واحصل على سطر background: linear-gradient جاهز للنسخ، مع تحويل HEX المختصر إلى 6 خانات.',
            h1: 'مولّد تدرج CSS الخطي',
            introHeading: 'ماذا يفعل المولّد',
            intro: [
                'اكتب اللون الأول واللون الثاني بصيغة HEX (مثل #06B6D4 و#8B5CF6)، وحدّد الزاوية بين 0 و360 درجة، ثم اضغط الزر. يظهر سطر CSS جاهز مثل background: linear-gradient(135deg, #06B6D4, #8B5CF6); تنسخه إلى ملف الأنماط. العلامة # اختيارية، والأرقام تُكتب بخانات 3 أو 6.',
                'يحوّل المولّد الألوان إلى حروف كبيرة، ويوسّع الصيغة المختصرة؛ فاللون #8b5 يصبح #88BB55. يدعم تدرجًا خطيًا بلونين فقط. للأسماء مثل red أو الصيغ rgb() وhsl() أو أكثر من لونين استخدم مولّد تدرج CSS الأعم.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب اللون الأول بصيغة HEX.',
                        'اكتب اللون الثاني بصيغة HEX.',
                        'حدّد الزاوية: 0 تجعل التدرج من الأسفل إلى الأعلى، و90 من اليسار إلى اليمين، و180 من الأعلى إلى الأسفل، و135 قطري.',
                        'انسخ السطر الناتج إلى CSS.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'لونان فقط، فلا توجد نقاط توقف إضافية ولا نسب مواضع للألوان.',
                        'صيغة HEX فقط (3 أو 6 خانات)؛ غير ذلك تظهر رسالة «أدخل لون HEX صالحًا.»',
                        'حقل الزاوية يعرض 135 كمثال فقط، فاكتب رقمًا بين 0 و360.',
                        'لا تعرض الأداة معاينة للتدرج، فجرّب السطر على عنصر في صفحتك.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أصنع تدرجًا لونيًا في CSS؟',
                    a: 'استخدم background: linear-gradient(الزاوية, لون1, لون2). أدخل اللونين والزاوية في المولّد وانسخ السطر الجاهز.',
                },
                {
                    q: 'ماذا تعني الزاوية في التدرج؟',
                    a: 'هي اتجاه التدرج بالدرجات: 90 من اليسار إلى اليمين، و180 من الأعلى إلى الأسفل، و135 قطري من الزاوية العليا اليسرى.',
                },
                {
                    q: 'هل أستطيع استخدام أسماء الألوان أو rgb()؟',
                    a: 'لا، هذه الأداة تقبل HEX فقط. استخدم مولّد تدرج CSS الأعم لبقية الصيغ.',
                },
                {
                    q: 'ما الفرق بين #8b5 و#88BB55؟',
                    a: 'لا فرق في اللون؛ #8b5 صيغة مختصرة تُوسَّع إلى #88BB55 في الناتج.',
                },
                {
                    q: 'هل يمكن إضافة لون ثالث؟',
                    a: 'لا، هذه الأداة بلونين فقط. أضف اللون الثالث يدويًا في السطر الناتج إن احتجت.',
                },
            ],
        },
        en: {
            title: 'CSS Linear Gradient Generator: 2 HEX Colors and Angle | Adawaty',
            description: 'Enter two HEX colors and an angle from 0 to 360 degrees and get a ready background: linear-gradient line to copy. Short HEX codes are expanded to 6 digits.',
            h1: 'CSS Linear Gradient Generator',
            introHeading: 'What the generator does',
            intro: [
                'Type the First color and Second color in HEX (such as #06B6D4 and #8B5CF6), set the angle between 0 and 360 degrees and click the button. A ready CSS line appears, like background: linear-gradient(135deg, #06B6D4, #8B5CF6); for you to copy into your stylesheet. The # sign is optional and codes can be 3 or 6 digits.',
                'The generator uppercases the colors and expands the short form, so #8b5 becomes #88BB55. It supports a linear gradient with exactly two colors. For color names such as red, rgb() and hsl() values or more than two colors, use the more general CSS Gradient Generator.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Type the first color in HEX.',
                        'Type the second color in HEX.',
                        'Set the angle: 0 runs bottom to top, 90 left to right, 180 top to bottom, and 135 is diagonal.',
                        'Copy the resulting line into your CSS.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Two colors only: there are no extra color stops or position percentages.',
                        'HEX only (3 or 6 digits); anything else shows an "Enter a valid HEX color" message.',
                        'The angle field shows 135 only as an example, so type a number from 0 to 360.',
                        'The tool shows no preview of the gradient, so try the line on an element in your page.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I make a color gradient in CSS?',
                    a: 'Use background: linear-gradient(angle, color1, color2). Enter the two colors and the angle in the generator and copy the finished line.',
                },
                {
                    q: 'What does the angle mean in a gradient?',
                    a: 'It is the direction of the gradient in degrees: 90 goes left to right, 180 goes top to bottom, and 135 is a diagonal from the top-left corner.',
                },
                {
                    q: 'Can I use color names or rgb()?',
                    a: 'No, this tool accepts HEX only. Use the more general CSS Gradient Generator for the other formats.',
                },
                {
                    q: 'What is the difference between #8b5 and #88BB55?',
                    a: 'There is no difference in color; #8b5 is the short form and is expanded to #88BB55 in the output.',
                },
                {
                    q: 'Can I add a third color?',
                    a: 'No, this tool has two colors only. Add the third color by hand to the generated line if you need it.',
                },
            ],
        },
    },

    'hash-generator': {
        ar: {
            title: 'مولّد Hash: MD5 وSHA-1 وSHA-256 وSHA-512 للنصوص أونلاين | أدواتي',
            description: 'احسب بصمة نص بخوارزمية MD5 أو SHA-1 أو SHA-256 أو SHA-384 أو SHA-512 بصيغة hex. يعمل في متصفحك دون إرسال النص إلى أي خادم.',
            h1: 'مولّد Hash للنصوص (MD5 وSHA)',
            introHeading: 'كيف يحسب المولّد البصمة',
            intro: [
                'اكتب النص أو الصقه، واختر الخوارزمية من MD5 وSHA-1 وSHA-256 وSHA-384 وSHA-512، ثم اضغط الزر. تظهر البصمة بأحرف hex صغيرة: طولها 32 حرفًا لـ MD5 و40 لـ SHA-1 و64 لـ SHA-256 و96 لـ SHA-384 و128 لـ SHA-512. يُرمَّز النص بصيغة UTF-8 قبل الحساب، فالنص العربي يعطي نتيجة ثابتة ومعروفة.',
                'خوارزميات SHA تُحسب بواجهة Web Crypto في متصفحك، وMD5 بتنفيذ برمجي داخل الصفحة، ولا يغادر النص جهازك. الأداة للنصوص فقط ولا تحسب بصمة ملف.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب النص في الحقل (أي تغيير بسيط يغيّر البصمة كلها).',
                        'اختر «الخوارزمية».',
                        'اضغط الزر وانسخ الناتج.',
                    ],
                },
                {
                    heading: 'متى تستخدمه',
                    items: [
                        'مقارنة بصمة نص أو بيانات بقيمة مرجعية للتأكد أنها لم تتغير.',
                        'توليد بصمة لاختبار مكتبة أو API يتوقع MD5 أو SHA.',
                        'تعليم الفرق بين الخوارزميات وأطوال ناتجها.',
                    ],
                },
                {
                    heading: 'تنبيهات وحدود',
                    items: [
                        'MD5 وSHA-1 لا يصلحان للأغراض الأمنية مثل حماية كلمات المرور أو التوقيعات، لأن تصادمات معروفة لهما. استخدم SHA-256 أو أعلى للتحقق من السلامة.',
                        'لتخزين كلمات المرور استخدم خوارزمية مخصصة مثل bcrypt، وهي متاحة في أداة مولّد bcrypt على الموقع.',
                        'الأداة لا تدعم HMAC (استخدم مولّد HMAC) ولا بصمات الملفات (استخدم حاسبة CRC32 أو مولد بصمة SRI حسب الحاجة).',
                        'البصمة ليست تشفيرًا ولا يمكن عكسها للحصول على النص.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحسب MD5 أو SHA-256 لنص؟',
                    a: 'اكتب النص، واختر MD5 أو SHA-256 من «الخوارزمية»، واضغط الزر. تظهر البصمة بصيغة hex جاهزة للنسخ.',
                },
                {
                    q: 'هل يمكن فك البصمة والحصول على النص؟',
                    a: 'لا. البصمة دالة في اتجاه واحد وليست تشفيرًا، فلا تُفك. يمكن فقط تخمين نص ومقارنة بصمته.',
                },
                {
                    q: 'هل MD5 آمن؟',
                    a: 'لا للأغراض الأمنية. صالح للتحقق من سلامة غير حساسة فقط. استخدم SHA-256 أو أعلى، وللكلمات السرية استخدم bcrypt.',
                },
                {
                    q: 'هل النص الذي أكتبه يُرسَل إلى خادم؟',
                    a: 'لا. يُحسب كل شيء داخل متصفحك.',
                },
                {
                    q: 'هل يمكنني حساب بصمة ملف؟',
                    a: 'هذه الأداة للنصوص فقط. لبصمات الملفات استخدم الأدوات الأخرى مثل حاسبة CRC32.',
                },
            ],
        },
        en: {
            title: 'Hash Generator: MD5, SHA-1, SHA-256, SHA-512 for Text | Adawaty',
            description: 'Hash text with MD5, SHA-1, SHA-256, SHA-384 or SHA-512 and get a hex digest. Runs in your browser; your text is never sent to a server.',
            h1: 'Text Hash Generator (MD5 and SHA)',
            introHeading: 'How the generator computes the hash',
            intro: [
                'Type or paste your text, pick an algorithm from MD5, SHA-1, SHA-256, SHA-384 and SHA-512, and click the button. The digest appears in lowercase hex: 32 characters for MD5, 40 for SHA-1, 64 for SHA-256, 96 for SHA-384 and 128 for SHA-512. The text is encoded as UTF-8 before hashing, so non-English text gives a consistent, well-defined result.',
                'The SHA algorithms are computed with your browser\'s Web Crypto API and MD5 with a script inside the page, so the text never leaves your device. The tool is for text only and does not hash files.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Type the text in the box (any small change alters the whole digest).',
                        'Choose the Algorithm.',
                        'Click the button and copy the result.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Compare the hash of some text or data with a reference value to check it has not changed.',
                        'Produce a hash to test a library or API that expects MD5 or SHA.',
                        'Learn the difference between algorithms and their output lengths.',
                    ],
                },
                {
                    heading: 'Cautions and limits',
                    items: [
                        'MD5 and SHA-1 are not suitable for security purposes such as protecting passwords or signatures, because practical collisions are known for them. Use SHA-256 or stronger for integrity checks.',
                        'To store passwords, use a purpose-built algorithm such as bcrypt, available in the bcrypt Hash Generator on this site.',
                        'The tool does not do HMAC (use the HMAC Generator) or file hashes (use the CRC32 Calculator or SRI Hash Generator as needed).',
                        'A hash is not encryption and cannot be reversed to get the text back.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I calculate the MD5 or SHA-256 of some text?',
                    a: 'Type the text, choose MD5 or SHA-256 under Algorithm, and click the button. The hex digest appears ready to copy.',
                },
                {
                    q: 'Can a hash be decoded to get the text back?',
                    a: 'No. A hash is a one-way function, not encryption, so it cannot be decoded. You can only guess a text and compare its hash.',
                },
                {
                    q: 'Is MD5 secure?',
                    a: 'Not for security purposes. It is fine only for non-sensitive integrity checks. Use SHA-256 or stronger, and bcrypt for passwords.',
                },
                {
                    q: 'Is the text I type sent to a server?',
                    a: 'No. Everything is computed inside your browser.',
                },
                {
                    q: 'Can I hash a file?',
                    a: 'This tool is for text only. For file checksums use other tools, such as the CRC32 Calculator.',
                },
            ],
        },
    },

    'aes-key-generator': {
        ar: {
            title: 'مولّد مفتاح AES عشوائي 128 و192 و256 بت (hex أو base64) | أدواتي',
            description: 'ولّد مفتاح AES عشوائيًا بحجم 128 أو 192 أو 256 بت بصيغة hex أو base64 عبر Web Crypto في متصفحك. لا يُحفظ المفتاح ولا يُرسَل إلى أي خادم.',
            h1: 'مولّد مفاتيح AES العشوائية',
            introHeading: 'ماذا يولّد هذا المولّد',
            intro: [
                'اختر حجم المفتاح: 128 أو 192 أو 256 بت (16 أو 24 أو 32 بايت)، واختر صيغة الإخراج hex أو base64، ثم اضغط الزر. يُولَّد المفتاح عشوائيًا بواسطة Web Crypto في متصفحك، ويظهر hex بطول 32 أو 48 أو 64 حرفًا، أو base64 بطول 24 أو 32 أو 44 حرفًا.',
                'المفتاح الناتج مفتاح خام عشوائي جاهز لتمريره إلى مكتبة تستخدم AES (مثل AES-GCM). لا يُحفظ في الموقع ولا يُرسَل إلى خادم، لكنه يظهر على شاشتك فاحفظه في مدير أسرار مناسب. هذا ليس تشفيرًا بكلمة مرور؛ لتشفير نص أو فك تشفيره استخدم أداة تشفير AES.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر «حجم المفتاح»: 256 بت هو الأقوى بين الخيارات الثلاثة وأكثرها شيوعًا.',
                        'اختر «صيغة الإخراج»: hex أو base64.',
                        'اضغط الزر وانسخ المفتاح إلى مكان آمن.',
                    ],
                },
                {
                    heading: 'الأحجام والصيغ',
                    items: [
                        '128 بت = 16 بايت = 32 حرف hex أو 24 حرف base64.',
                        '192 بت = 24 بايت = 48 حرف hex أو 32 حرف base64.',
                        '256 بت = 32 بايت = 64 حرف hex أو 44 حرف base64.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'يولّد مفتاحًا فقط؛ لا يشفّر ولا يفك التشفير ولا يولّد متجه التهيئة (IV).',
                        'لا يُشتق المفتاح من كلمة مرور. لكلمات المرور استخدم مولد كلمات مرور آمنة.',
                        'لا يحتفظ الموقع بالمفتاح، فإن فقدته فلن تستطيع استرجاعه.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أولّد مفتاح AES-256؟',
                    a: 'اختر 256 من «حجم المفتاح» ثم اضغط الزر. تحصل على 32 بايت عشوائيًا بصيغة hex (64 حرفًا) أو base64.',
                },
                {
                    q: 'هل المفتاح عشوائي وآمن؟',
                    a: 'يُولَّد بواسطة مولّد الأعداد العشوائية الآمن تشفيريًا في متصفحك (Web Crypto). لكن أمانه بعد ذلك يعتمد على حفظك له.',
                },
                {
                    q: 'هل يُحفَظ المفتاح أو يُرسَل إلى الموقع؟',
                    a: 'لا. يُولَّد ويُعرض في متصفحك فقط ولا يُخزَّن ولا يُرسَل.',
                },
                {
                    q: 'ما الفرق بين hex وbase64؟',
                    a: 'هما تمثيلان للبايتات نفسها؛ hex أطول (64 حرفًا لـ 256 بت) وbase64 أقصر (44 حرفًا).',
                },
                {
                    q: 'هل يمكنني تشفير نص بهذه الأداة؟',
                    a: 'لا، تولّد مفتاحًا فقط. لتشفير نص بكلمة مرور استخدم أداة تشفير AES.',
                },
            ],
        },
        en: {
            title: 'AES Key Generator: Random 128/192/256-bit Key (hex, base64) | Adawaty',
            description: 'Generate a random AES key of 128, 192 or 256 bits as hex or base64 using Web Crypto in your browser. The key is not stored or sent to any server.',
            h1: 'Random AES Key Generator',
            introHeading: 'What this generator produces',
            intro: [
                'Choose the key size, 128, 192 or 256 bits (16, 24 or 32 bytes), pick hex or base64 as the output format, and click the button. The key is generated at random by Web Crypto in your browser and appears as hex of 32, 48 or 64 characters, or base64 of 24, 32 or 44 characters.',
                'The result is a raw random key ready to pass to a library that uses AES (such as AES-GCM). It is not saved on the site and not sent to a server, but it is shown on your screen, so store it in a suitable secrets manager. This is not password-based encryption; to encrypt or decrypt text, use the AES Encryption tool.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the Key size: 256 bits is the strongest of the three and the most common.',
                        'Choose the Output format: hex or base64.',
                        'Click the button and copy the key to a safe place.',
                    ],
                },
                {
                    heading: 'Sizes and formats',
                    items: [
                        '128 bits = 16 bytes = 32 hex characters or 24 base64 characters.',
                        '192 bits = 24 bytes = 48 hex characters or 32 base64 characters.',
                        '256 bits = 32 bytes = 64 hex characters or 44 base64 characters.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'It only generates a key: it does not encrypt, decrypt or create an initialization vector (IV).',
                        'The key is not derived from a password. For passwords use the Secure Password Generator.',
                        'The site does not keep the key, so if you lose it you cannot recover it.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I generate an AES-256 key?',
                    a: 'Choose 256 under Key size and click the button. You get 32 random bytes as hex (64 characters) or base64.',
                },
                {
                    q: 'Is the key random and secure?',
                    a: 'It is produced by your browser\'s cryptographically secure random generator (Web Crypto). How safe it stays afterwards depends on how you store it.',
                },
                {
                    q: 'Is the key stored or sent to the site?',
                    a: 'No. It is generated and shown in your browser only, and is neither stored nor sent.',
                },
                {
                    q: 'What is the difference between hex and base64?',
                    a: 'They are two ways of writing the same bytes; hex is longer (64 characters for 256 bits) and base64 is shorter (44 characters).',
                },
                {
                    q: 'Can I encrypt text with this tool?',
                    a: 'No, it only generates a key. To encrypt text with a password use the AES Encryption tool.',
                },
            ],
        },
    },

    'pin-generator': {
        ar: {
            title: 'مولّد رقم PIN عشوائي من 3 إلى 12 رقمًا أونلاين | أدواتي',
            description: 'ولّد رقم PIN عشوائيًا من 3 إلى 12 رقمًا باستخدام مولّد الأرقام العشوائية الآمن في متصفحك. مع خيار لتجنب 1111 و1234 والتكرار. لا يُحفظ ولا يُرسل.',
            h1: 'مولّد رقم PIN عشوائي',
            introHeading: 'كيف تولّد الأداة رقم PIN',
            intro: [
                'حدّد عدد الأرقام من 3 إلى 12 واضغط الزر، فيظهر رقم PIN مكوّن من أرقام عشوائية. يعتمد التوليد على crypto.getRandomValues، وهو مولّد الأعداد العشوائية الآمن تشفيريًا في متصفحك، وتُختار كل خانة بتوزيع منتظم بين 0 و9. تتم العملية على جهازك، ولا يُحفظ الرقم ولا يُرسَل.',
                'الخيار الافتراضي عشوائي بحت، فقد يخرج رقم مثل 1111 أو 1234 بنفس احتمال أي رقم آخر. وإن اخترت «تجنّب 1111 و1212 و1234 و4321» فتستبعد الأداة كل رقم يتكرر فيه المقطع نفسه (1111 و1212 و123123) أو يسير تسلسلًا صاعدًا أو هابطًا بخطوة واحدة (1234 و4321 و7890)، وتُولّد غيره، وتبقى بقية الأرقام متساوية الاحتمال.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب «عدد الأرقام»: من 3 إلى 12.',
                        'اختر «الأنماط الضعيفة»: بدون فلترة، أو تجنّب التكرار والتسلسل.',
                        'اضغط الزر.',
                        'انسخ الرقم، وأعد التوليد إن أردت رقمًا آخر.',
                    ],
                },
                {
                    heading: 'اختيار الطول',
                    items: [
                        'أرقام PIN المعتادة للبطاقات والهواتف 4 أو 6 أرقام.',
                        'كلما زاد الطول زادت التخمينات اللازمة: 4 أرقام تعني 10 آلاف احتمال، و6 أرقام مليون، و8 أرقام مئة مليون.',
                        'لحساب أو خدمة مهمة يُفضَّل استخدام مدير كلمات مرور وكلمة مرور طويلة بدل PIN قصير.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'أرقام فقط (0 إلى 9)، فلا حروف ولا رموز. لهذه استخدم مولّد كلمات المرور.',
                        'الفلتر الاختياري يستبعد التكرار (1111 و1212 و123123) والتسلسل الصاعد والهابط (1234 و4321 و7890) فقط. لا يستبعد تواريخ الميلاد ولا أرقامًا مثل 1122 أو 2580 أو أي قائمة «أرقام شائعة»، فلا يعني اجتيازه أن الرقم قوي.',
                        'الأداة لا تعرف سياسة الجهة التي ستستخدم الرقم فيها، فتأكد أنها تقبل الطول المناسب.',
                        'لا تُخزَّن الأرقام؛ احفظ الرقم الذي تختاره بنفسك.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أولّد رقم PIN عشوائيًا؟',
                    a: 'حدّد عدد الأرقام (من 3 إلى 12) واضغط الزر. يظهر رقم عشوائي جاهز للنسخ.',
                },
                {
                    q: 'هل الأرقام عشوائية فعلًا؟',
                    a: 'تُولَّد بمولّد الأعداد العشوائية الآمن تشفيريًا في المتصفح، وبتوزيع منتظم لكل رقم.',
                },
                {
                    q: 'هل يمكن أن يخرج رقم مثل 1234 أو 0000؟',
                    a: 'في الخيار الافتراضي نعم، لأنه عشوائي بحت ولكل رقم الاحتمال نفسه. اختر «تجنّب 1111 و1212 و1234 و4321» لاستبعاد التكرار والتسلسل الصاعد والهابط.',
                },
                {
                    q: 'ماذا يستبعد فلتر الأنماط الضعيفة بالضبط؟',
                    a: 'الأرقام التي يتكرر فيها مقطع قصير حتى تكتمل الخانات (مثل 1111 و1212 و123123)، والأرقام التي تسير صعودًا أو هبوطًا بخطوة واحدة (مثل 1234 و4321 و7890 و0987). ما عدا ذلك يبقى ممكنًا.',
                },
                {
                    q: 'هل يُحفظ الرقم أو يُرسل؟',
                    a: 'لا. يظهر في متصفحك فقط.',
                },
                {
                    q: 'كم رقمًا أختار؟',
                    a: 'يعتمد على ما تتطلبه الجهة. إن كان لك الخيار فالأطول أصعب تخمينًا، لكن لا يغني PIN عن كلمة مرور قوية.',
                },
            ],
        },
        en: {
            title: 'Random PIN Generator: 3 to 12 Digits, Made in Your Browser | Adawaty',
            description: 'Generate a random PIN of 3 to 12 digits with your browser\'s secure random number generator. Optionally skips 1111, 1234 and repeats. Nothing is stored or sent.',
            h1: 'Random PIN Generator',
            introHeading: 'How the tool generates a PIN',
            intro: [
                'Set the number of digits, from 3 to 12, and click the button to see a PIN made of random digits. It uses crypto.getRandomValues, your browser\'s cryptographically secure random number generator, and each position is picked with an even chance across 0 to 9. It all runs on your device, and the PIN is neither stored nor sent.',
                'The default option is purely random, so a PIN like 1111 or 1234 can come up with the same chance as any other. If you choose "Avoid 1111, 1212, 1234 and 4321", the tool throws away any PIN made of a short block repeated (1111, 1212, 123123) or a straight run up or down by one (1234, 4321, 7890) and draws another, and every remaining PIN stays equally likely.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Enter the Number of digits: 3 to 12.',
                        'Choose Weak patterns: no filter, or avoid repeats and straight runs.',
                        'Click the button.',
                        'Copy the PIN, or generate again for another one.',
                    ],
                },
                {
                    heading: 'Choosing a length',
                    items: [
                        'Typical card and phone PINs are 4 or 6 digits.',
                        'More digits means more guesses needed: 4 digits give 10,000 possibilities, 6 give a million and 8 give a hundred million.',
                        'For a real account or service, a password manager and a long password are better than a short PIN.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Digits only (0 to 9): no letters or symbols. For those use the Password Generator.',
                        'The optional filter only excludes repeats (1111, 1212, 123123) and straight runs up or down (1234, 4321, 7890). It does not exclude birthdays, numbers like 1122 or 2580, or any list of "common PINs", so passing the filter does not make a PIN strong.',
                        'The tool does not know the rules of the place where you will use the PIN, so check that it accepts the length you pick.',
                        'Nothing is stored; keep the PIN you choose yourself.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I generate a random PIN?',
                    a: 'Set the number of digits (3 to 12) and click the button. A random number appears ready to copy.',
                },
                {
                    q: 'Are the numbers really random?',
                    a: 'They come from your browser\'s cryptographically secure random generator, with an even chance for every digit.',
                },
                {
                    q: 'Can it produce a PIN like 1234 or 0000?',
                    a: 'With the default option yes, because it is purely random and every PIN has the same chance. Choose "Avoid 1111, 1212, 1234 and 4321" to exclude repeats and straight runs up or down.',
                },
                {
                    q: 'Exactly what does the weak-pattern filter exclude?',
                    a: 'PINs where a short block repeats until the digits are used up (such as 1111, 1212 and 123123), and PINs that run up or down by one (such as 1234, 4321, 7890 and 0987). Everything else is still possible.',
                },
                {
                    q: 'Is the PIN saved or sent anywhere?',
                    a: 'No. It appears in your browser only.',
                },
                {
                    q: 'How many digits should I pick?',
                    a: 'It depends on what the service requires. If you have a choice, longer is harder to guess, but a PIN is no substitute for a strong password.',
                },
            ],
        },
    },

    'vowel-consonant-counter': {
        ar: {
            title: 'عداد حروف العلة والحروف الساكنة في النص (عربي وإنجليزي) | أدواتي',
            description: 'الصق نصًا واعرف عدد حروف العلة (a e i o u وا و ي أ إ آ) وعدد باقي الحروف. يعمل مع العربية والإنجليزية داخل متصفحك دون رفع النص.',
            h1: 'عداد حروف العلة والحروف الأخرى',
            introHeading: 'ماذا يعدّ هذا العدّاد',
            intro: [
                'الصق النص أو اكتبه واضغط الزر. تحسب الأداة عدد الحروف التي تعدّها حروف علة، وعدد الحروف الأخرى في النص. الحروف التي تُعدّ علة هي a وe وi وo وu في الإنجليزية (بلا فرق بين الكبيرة والصغيرة)، وفي العربية الألف والواو والياء والألف المهموزة: ا و ي أ إ آ.',
                'مثال: النص Adawaty free tools فيه 7 حروف علة و9 حروف أخرى. الأرقام وعلامات الترقيم والمسافات لا تُحسب، ولا تُحسب الحركات (التشكيل) كذلك. تعمل المعالجة داخل متصفحك دون إرسال النص.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'الصق النص في حقل «النص».',
                        'اضغط الزر.',
                        'تظهر قيمة كبيرة بعدد حروف العلة، وتحتها عدد الحروف الأخرى.',
                    ],
                },
                {
                    heading: 'ما الذي يُحسب وما لا يُحسب',
                    items: [
                        'تُعدّ حروف علة: a e i o u (أي حالة) وا و ي أ إ آ.',
                        'لا تُعدّ علة: الحرف y الإنجليزي، والألف المقصورة ى، والتاء المربوطة ة، والهمزة على واو ؤ أو على ياء ئ، فهي تدخل ضمن «الحروف الأخرى».',
                        'الحرف و والياء ي يُحسبان علة دائمًا في العربية حتى حين يكونان حرفًا صحيحًا مثل «ولد»، فالأداة تعدّ الحرف ولا تحلّل نطقه.',
                        'أي حرف آخر، ومنه الحروف اللاتينية المشكّلة مثل é، يدخل في «الحروف الأخرى».',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'العدّ بحسب شكل الحرف لا بالنطق: ليست أداة نحوية أو صوتية.',
                        'الكلمات الإنجليزية التي يُنطق فيها y كعلة (مثل gym) لا يُحتسب علة.',
                        'لا تعرض الأداة عدد الكلمات؛ لذلك استخدم عداد الكلمات والحروف لهذا الغرض.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحسب عدد حروف العلة في نص؟',
                    a: 'الصق النص واضغط الزر. تظهر القيمة الكبيرة بعدد حروف العلة (a e i o u وا و ي أ إ آ)، وتحتها عدد باقي الحروف.',
                },
                {
                    q: 'ما حروف العلة التي تحسبها الأداة بالعربية؟',
                    a: 'الألف (ا) والواو (و) والياء (ي) والألف المهموزة (أ، إ، آ). أما ى وة وؤ وئ فلا تُعدّ.',
                },
                {
                    q: 'هل يُحسب الحرف y في الإنجليزية علة؟',
                    a: 'لا، تُعدّ العلة a e i o u فقط، ويدخل y في الحروف الأخرى.',
                },
                {
                    q: 'هل تُحسب المسافات والأرقام؟',
                    a: 'لا، تُعدّ الحروف فقط. تُهمل المسافات والأرقام والعلامات والحركات.',
                },
                {
                    q: 'هل الناتج هو عدد الحروف الساكنة بالضبط؟',
                    a: 'الرقم الثاني هو «الحروف الأخرى»، أي كل حرف غير محسوب علة، وفيه حروف مثل ى وة وؤ وئ وy، فهو قريب من عدد الحروف الساكنة لكن ليس تحليلًا لغويًا.',
                },
            ],
        },
        en: {
            title: 'Vowel and Consonant Counter for English and Arabic Text | Adawaty',
            description: 'Paste text and see how many vowels it has (a e i o u and the Arabic alef, waw, yaa and hamza-alef) and how many other letters. Runs in your browser.',
            h1: 'Vowel and Other-Letter Counter',
            introHeading: 'What this counter counts',
            intro: [
                'Paste or type the text and click the button. The tool counts the letters it treats as vowels, and the other letters in the text. The vowels are a, e, i, o and u in English (upper or lower case), and in Arabic the letters alef, waw and yaa and the hamza-on-alef forms.',
                'For example, the text "Adawaty free tools" has 7 vowels and 9 other letters. Digits, punctuation and spaces are not counted, and neither are Arabic diacritics. The work happens in your browser and the text is not sent anywhere.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Paste the text into the Text box.',
                        'Click the button.',
                        'A large number shows the vowel count, and below it the count of other letters.',
                    ],
                },
                {
                    heading: 'What is and is not counted',
                    items: [
                        'Counted as vowels: a e i o u (either case) and the Arabic alef, waw, yaa and hamza-on-alef letters.',
                        'Not counted as vowels: the English letter y, the Arabic alef maqsura and taa marbuta, and hamza written on waw or on yaa. They go in "other letters".',
                        'The Arabic waw and yaa are always counted as vowels, even where they act as consonants; the tool counts the letter and does not analyse pronunciation.',
                        'Any other letter, including accented Latin letters such as é, goes into "other letters".',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'It counts by letter shape, not sound, so it is not a grammar or phonetics tool.',
                        'English words where y sounds like a vowel (such as "gym") are not counted as having a vowel there.',
                        'It does not show a word count; use a word and character counter for that.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I count the vowels in some text?',
                    a: 'Paste the text and click the button. The large number is the vowel count (a e i o u and the Arabic alef, waw, yaa and hamza-on-alef), and below it is the count of other letters.',
                },
                {
                    q: 'Which Arabic letters does it count as vowels?',
                    a: 'Alef, waw, yaa and the hamza-on-alef forms. Alef maqsura, taa marbuta and hamza on waw or yaa are not counted.',
                },
                {
                    q: 'Is the English letter y counted as a vowel?',
                    a: 'No. Only a e i o u count as vowels, and y goes into the other letters.',
                },
                {
                    q: 'Are spaces and digits counted?',
                    a: 'No, only letters are counted. Spaces, digits, punctuation and diacritics are ignored.',
                },
                {
                    q: 'Is the second number exactly the consonant count?',
                    a: 'The second number is "other letters": every letter not counted as a vowel, including alef maqsura, taa marbuta, hamza on waw or yaa, and y. It is close to a consonant count but not a linguistic analysis.',
                },
            ],
        },
    },
};
