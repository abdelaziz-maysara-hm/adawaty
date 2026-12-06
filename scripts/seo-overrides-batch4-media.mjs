/**
 * Page copy for the image, PDF, video and audio tools that have real search
 * demand (Search Console, Jul-Dec 2026), added in 0.5.165. Same rules as
 * scripts/seo-overrides.mjs: every sentence describes what the tool's own code
 * does (checked against src/product/definitions), and the Arabic and English
 * texts are written separately, not translated.
 *
 * Extra field used here: `sections`, a list of { heading, ordered?, items[] }
 * rendered under the intro (steps, use cases, formats and limits).
 */
export const SEO_OVERRIDES_BATCH4_MEDIA = {
    'image-format-converter': {
        ar: {
            title: 'محول صور أونلاين: JPG وPNG وWebP وGIF وBMP وAVIF وTIFF | أدواتي',
            description: 'حوّل أي صورة إلى JPG أو PNG أو WebP أو BMP أو GIF داخل متصفحك. يقرأ أيضًا AVIF وJFIF وTIFF، ويحوّل الشفافية إلى أبيض عند JPG، ولا يرفع ملفك.',
            h1: 'محول صيغ الصور: أي صيغة إلى أي صيغة',
            introHeading: 'ماذا يفعل محول الصور',
            intro: [
                'اختر صورة بصيغة JPG أو PNG أو WebP أو GIF أو BMP أو AVIF أو JFIF أو TIFF، ثم اختر صيغة الإخراج: JPG أو PNG أو WebP أو BMP أو GIF. بعد الضغط على «حوّل الصورة» تظهر معاينة وأبعاد الصورة وحجم الملف الجديد، ثم تنزّله باسم الأصل متبوعًا بـ converted. صفحة واحدة تغني عن صفحات منفصلة مثل PNG إلى JPG وWebP إلى PNG وAVIF إلى JPG وTIFF إلى PNG، وكل تلك الروابط القديمة تحوّلك الآن إلى هنا.',
                'التحويل يتم داخل متصفحك دون رفع الصورة إلى أي خادم، وأبعاد الصورة لا تتغير. أما الجودة فتؤثر على JPG وWebP فقط، لأن PNG وBMP وGIF لا يحتاجان لها. وإذا كان للصورة خلفية شفافة فستصبح بيضاء عند الحفظ بصيغة JPG أو BMP لأنهما لا يدعمان الشفافية.',
            ],
            sections: [
                {
                    heading: 'طريقة التحويل خطوة بخطوة',
                    ordered: true,
                    items: [
                        'اضغط «اختر صورة» وحدّد الملف من جهازك. صيغته تُعرَف من امتداده، فلا تحتاج إلى اختيار صيغة الإدخال.',
                        'اختر «صيغة الإخراج»: JPG أو PNG أو WebP أو BMP أو GIF.',
                        'إذا اخترت JPG أو WebP فاضبط الجودة من 1 إلى 100 (القيمة الافتراضية 90). كلما نقصت قلّ حجم الملف وظهر فقدان في التفاصيل.',
                        'اضغط «حوّل الصورة» وانتظر ثوانٍ قليلة، ثم راجع المعاينة والحجم.',
                        'اضغط «تنزيل الملف» لحفظ الصورة المحوّلة.',
                    ],
                },
                {
                    heading: 'متى تستخدمه',
                    items: [
                        'تحويل PNG إلى JPG لنموذج تسجيل أو موقع يقبل JPG فقط، أو لتصغير حجم صورة فوتوغرافية.',
                        'فتح صور WebP أو AVIF المحمّلة من الإنترنت في برنامج لا يقرؤهما، بتحويلها إلى JPG أو PNG.',
                        'تصغير ملفات BMP أو TIFF الكبيرة القادمة من ماسح ضوئي أو برنامج قديم بتحويلها إلى PNG أو JPG.',
                        'تحويل JPG أو PNG إلى WebP لتسريع صفحات موقعك.',
                        'أخذ لقطة ثابتة من GIF متحرك: يُقرأ الإطار الأول ويُحفظ صورةً عادية.',
                    ],
                },
                {
                    heading: 'الصيغ والحدود',
                    items: [
                        'تُقرأ: JPG وJPEG وJFIF وPNG وWebP وGIF وBMP وAVIF وTIFF. من GIF يُؤخذ الإطار الأول، ومن TIFF الصفحة الأولى فقط.',
                        'تُنتَج: JPG وPNG وWebP وBMP (24 بت غير مضغوط) وGIF بإطار واحد وبحد أقصى 256 لونًا.',
                        'يقرأ المتصفح صور AVIF بنفسه، فيلزمك متصفح حديث. أما TIFF وإخراج GIF فيعملان بمحرك وسائط يُنزَّل من شبكة jsDelivr عند أول استخدام، ويتطلب اتصالًا بالإنترنت لتحميل المحرك فقط، وتبقى صورتك على جهازك.',
                        'لا يدعم الإخراج صور GIF المتحركة، ولا يقرأ HEIC أو SVG: لهما أداتان منفصلتان هنا (HEIC إلى JPG وSVG إلى PNG).',
                        'يُحوَّل ملف واحد في كل مرة، وحجم الملف الأقصى يحدده حجم الذاكرة المتاحة في متصفحك.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحوّل PNG إلى JPG؟',
                    a: 'اختر ملف PNG، واختر JPG في «صيغة الإخراج»، واضبط الجودة (90 افتراضيًا) ثم اضغط «حوّل الصورة» ونزّل النتيجة. المناطق الشفافة في PNG ستظهر بيضاء في JPG.',
                },
                {
                    q: 'هل يقلل التحويل من جودة الصورة؟',
                    a: 'يعتمد على الصيغة الناتجة. PNG وBMP لا يفقدان شيئًا عند الحفظ، أما JPG وWebP فيضغطان الصورة بفقدان بسيط يتحكم فيه مؤشر الجودة. وتحويل صورة JPG قديمة إلى PNG لا يعيد التفاصيل التي فُقدت سابقًا، ويكبّر الملف فقط.',
                },
                {
                    q: 'ماذا يحدث للخلفية الشفافة؟',
                    a: 'عند الحفظ بصيغة PNG أو WebP تبقى الشفافية. وعند الحفظ بصيغة JPG أو BMP تصبح المناطق الشفافة بيضاء لأن هاتين الصيغتين لا تدعمان الشفافية. وفي GIF تبقى المناطق الشفافة شفافة، لكن الصيغة لا تعرف الشفافية الجزئية، فتصبح كل نقطة شفافة تمامًا أو معتمة.',
                },
                {
                    q: 'هل يمكن تحويل WebP أو AVIF إلى JPG؟',
                    a: 'نعم. اختر ملف WebP أو AVIF وصيغة JPG أو PNG. يقرأ المتصفح الصيغتين بنفسه، لذلك يعمل التحويل دون رفع الملف، بشرط أن يكون متصفحك حديثًا بما يكفي لفتح AVIF.',
                },
                {
                    q: 'هل يحوّل الملفات المتعددة الصفحات أو المتحركة؟',
                    a: 'لا. من GIF المتحرك يُقرأ الإطار الأول، ومن TIFF متعدد الصفحات تُقرأ الصفحة الأولى فقط، ويكون إخراج GIF إطارًا واحدًا. لتحويل كل صفحات PDF إلى صور استخدم أداة «تحويل PDF إلى صور».',
                },
                {
                    q: 'أين ذهبت صفحات PNG إلى JPG وWebP إلى PNG وغيرها؟',
                    a: 'دُمجت كلها في هذه الصفحة بعد أن كانت كل واحدة صفحة مستقلة بنفس الوظيفة. روابطها القديمة تعيد التوجيه إلى هنا تلقائيًا، وكل ثنائي صيغ كان متاحًا سابقًا ما زال متاحًا.',
                },
            ],
        },
        en: {
            title: 'Image Converter: JPG, PNG, WebP, GIF, BMP, AVIF, TIFF | Adawaty',
            description: 'Convert any image to JPG, PNG, WebP, BMP or GIF in your browser. Also reads AVIF, JFIF and TIFF, turns transparency white for JPG, and never uploads your file.',
            h1: 'Image Format Converter: Any Format to Any Format',
            introHeading: 'What this image converter does',
            intro: [
                'Pick an image in JPG, PNG, WebP, GIF, BMP, AVIF, JFIF or TIFF format, choose the output format (JPG, PNG, WebP, BMP or GIF), and click Convert image. You get a preview, the new width and height, and the file size, then download the result named after the original with -converted added. One page replaces what used to be separate pages for PNG to JPG, WebP to PNG, AVIF to JPG, TIFF to PNG and the rest; the old links now redirect here.',
                'The conversion runs in your browser, so the image is not uploaded anywhere, and the pixel dimensions stay the same. Quality only matters for JPG and WebP; PNG, BMP and GIF have nothing to adjust. If the picture has a transparent background, the transparent areas turn white when you save as JPG or BMP, because those formats have no transparency.',
            ],
            sections: [
                {
                    heading: 'How to convert an image',
                    ordered: true,
                    items: [
                        'Click Choose an image and select the file. The input format is detected from the file itself, so there is nothing to pick for it.',
                        'Choose the Output format: JPG, PNG, WebP, BMP or GIF.',
                        'For JPG or WebP, set the quality from 1 to 100 (90 by default). Lower values make a smaller file and lose more detail.',
                        'Click Convert image, wait a few seconds, and check the preview and file size.',
                        'Click Download file to save the converted image.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Turn a PNG into a JPG for a form or website that only accepts JPG, or to shrink a photo.',
                        'Open WebP or AVIF images saved from the web in software that cannot read them, by converting to JPG or PNG.',
                        'Cut the size of large BMP or TIFF files from a scanner or an old program by saving them as PNG or JPG.',
                        'Convert JPG or PNG to WebP to make web pages load faster.',
                        'Pull a still picture out of an animated GIF: the first frame is read and saved as a normal image.',
                    ],
                },
                {
                    heading: 'Formats and limits',
                    items: [
                        'Read: JPG, JPEG, JFIF, PNG, WebP, GIF, BMP, AVIF and TIFF. From a GIF the first frame is used, and from a TIFF the first page only.',
                        'Written: JPG, PNG, WebP, BMP (24-bit, uncompressed) and GIF (a single frame, at most 256 colors).',
                        'AVIF is decoded by the browser itself, so you need a reasonably recent browser. TIFF input and GIF output use a media engine that is downloaded from jsDelivr the first time; that needs an internet connection for the engine only, and your image stays on your device.',
                        'Animated GIF output is not supported, and HEIC and SVG are not read here: they have their own tools on this site (HEIC to JPG and SVG to PNG).',
                        'One file is converted at a time, and the largest file you can use depends on the memory your browser has available.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I convert PNG to JPG?',
                    a: 'Choose the PNG file, pick JPG as the Output format, set the quality (90 by default), click Convert image and download the result. Transparent areas in the PNG will be white in the JPG.',
                },
                {
                    q: 'Does converting reduce image quality?',
                    a: 'It depends on the output. PNG and BMP lose nothing when saved, while JPG and WebP compress with a small loss that the quality setting controls. Converting an old JPG to PNG does not bring back detail that was already lost; it only makes the file bigger.',
                },
                {
                    q: 'What happens to a transparent background?',
                    a: 'PNG and WebP keep transparency. JPG and BMP cannot, so transparent areas become white. GIF keeps transparent areas transparent, but the format has no partial transparency, so each pixel ends up fully transparent or fully opaque.',
                },
                {
                    q: 'Can I convert WebP or AVIF to JPG?',
                    a: 'Yes. Choose the WebP or AVIF file and pick JPG or PNG. The browser reads both formats itself, so nothing is uploaded, as long as your browser is recent enough to open AVIF.',
                },
                {
                    q: 'Does it handle multi-page or animated files?',
                    a: 'No. From an animated GIF the first frame is read, from a multi-page TIFF the first page, and GIF output is a single frame. To turn every page of a PDF into images, use the PDF to Images tool.',
                },
                {
                    q: 'What happened to the PNG to JPG, WebP to PNG and other converter pages?',
                    a: 'They were merged into this page, because each of them did the same job for one pair of formats. The old links redirect here automatically, and every pair that was available before is still available.',
                },
            ],
        },
    },

    'image-compressor': {
        ar: {
            title: 'ضغط الصور أونلاين: تصغير حجم JPG وWebP وPNG | أدواتي',
            description: 'صغّر حجم صور JPG وWebP بتحديد الجودة من 1 إلى 100 مع بقاء الأبعاد كما هي. يعمل داخل متصفحك دون رفع الصورة، ويعرض نسبة التغيير في الحجم.',
            h1: 'ضغط الصور وتصغير حجمها أونلاين',
            introHeading: 'كيف تعمل أداة ضغط الصور',
            intro: [
                'اختر صورة JPG أو PNG أو WebP أو GIF أو BMP، وحدّد الجودة من 1 إلى 100 (القيمة الافتراضية 75)، ثم اضغط «اضغط الصورة». تُعاد كتابة الصورة بالجودة التي اخترتها وبنفس أبعادها بالبكسل، ثم يظهر لك مقاسها وحجم الملف الجديد ونسبة التغيير في الحجم مقارنة بالأصل، مع زر للتنزيل باسم الأصل متبوعًا بـ compressed.',
                'تحتفظ الأداة بصيغة الملف: JPG يبقى JPG وWebP يبقى WebP. أما GIF وBMP فتُحفظ نتيجتهما بصيغة JPG. وPNG صيغة بلا فقدان، فتعيد الأداة حفظه كما هو ولا يتأثر بمؤشر الجودة ولن يصغر كثيرًا؛ لتصغير صورة PNG أكثر حوّلها إلى WebP أو JPG بأداة محول صيغ الصور. كل ذلك يتم على جهازك دون رفع الصورة.',
            ],
            sections: [
                {
                    heading: 'طريقة ضغط الصورة',
                    ordered: true,
                    items: [
                        'اختر الصورة من جهازك.',
                        'اضبط «جودة الصورة» (75 افتراضيًا). للصور الفوتوغرافية تعطي القيم بين 60 و80 غالبًا توازنًا جيدًا بين الحجم والتفاصيل.',
                        'اضغط «اضغط الصورة».',
                        'قارن حجم الملف ونسبة التغيير التي تظهر، ثم نزّل الصورة. إن لم يعجبك الناتج جرّب جودة أخرى على الملف الأصلي.',
                    ],
                },
                {
                    heading: 'استخدامات شائعة',
                    items: [
                        'تصغير صور الكاميرا والهاتف قبل إرسالها بالبريد أو رفعها إلى نموذج له حد للحجم.',
                        'تخفيف صور المقالات والمتاجر لتسريع تحميل الصفحة.',
                        'تقليل المساحة التي تشغلها مجلدات الصور.',
                    ],
                },
                {
                    heading: 'الصيغ والحدود',
                    items: [
                        'المدخلات: JPG وPNG وWebP وGIF وBMP. المخرجات: JPG لصور JPG وGIF وBMP، وWebP لصور WebP، وPNG لصور PNG.',
                        'الأداة لا تغيّر أبعاد الصورة. لتصغير الأبعاد استخدم أداة تغيير مقاس الصورة، ولبلوغ حجم محدد بالكيلوبايت استخدم أداة ضغط الصورة إلى حجم محدد.',
                        'من GIF المتحرك يُؤخذ الإطار الأول فقط.',
                        'تُعالَج صورة واحدة في كل مرة، ويحدد حجم ذاكرة المتصفح أكبر صورة يمكن فتحها.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أصغّر حجم صورة دون تغيير أبعادها؟',
                    a: 'اختر الصورة وخفّض قيمة الجودة (مثلًا إلى 60-75) ثم اضغط «اضغط الصورة». تبقى الأبعاد بالبكسل كما هي ويقل حجم الملف، وتعرض الأداة نسبة التغيير في الحجم.',
                },
                {
                    q: 'لماذا لا يصغر ملف PNG كثيرًا؟',
                    a: 'PNG صيغة بلا فقدان، فلا يؤثر فيها مؤشر الجودة. لتحقيق تصغير كبير حوّل الصورة إلى WebP أو JPG بأداة محول صيغ الصور، أو غيّر أبعادها بأداة تغيير المقاس.',
                },
                {
                    q: 'ما الجودة المناسبة لضغط الصور؟',
                    a: 'للصور الفوتوغرافية تكفي عادةً قيمة بين 60 و80 لتصغير الملف مع تفاصيل مقبولة، وتناسب القيم الأعلى الصور التي ستُطبع أو تُكبَّر. جرّب عدة قيم وقارن الحجم بنفسك لأن النتيجة تختلف من صورة إلى أخرى.',
                },
                {
                    q: 'هل أحصل على صورة بصيغة أخرى عند ضغط GIF أو BMP؟',
                    a: 'نعم، تُحفظ نتيجة ضغط GIF وBMP بصيغة JPG، ويؤخذ من GIF المتحرك إطاره الأول. أما JPG وWebP وPNG فتبقى بصيغتها.',
                },
                {
                    q: 'هل يمكن ضغط عدة صور معًا؟',
                    a: 'لا، تعالج الأداة صورة واحدة في كل مرة. كرر الخطوات لكل صورة.',
                },
            ],
        },
        en: {
            title: 'Image Compressor: Shrink JPG, WebP and PNG Online | Adawaty',
            description: 'Reduce the file size of JPG and WebP images with a quality value from 1 to 100 while keeping the pixel size. Runs in your browser, no upload; shows the size change.',
            h1: 'Compress Images Online',
            introHeading: 'How the image compressor works',
            intro: [
                'Choose a JPG, PNG, WebP, GIF or BMP image, set the quality from 1 to 100 (75 by default) and click Compress image. The picture is re-saved at that quality with exactly the same width and height, and you see its dimensions, the new file size and how much the size changed compared with the original, plus a download button for a file named after the original with -compressed added.',
                'The tool keeps the file format: a JPG stays a JPG and a WebP stays a WebP, while a GIF or BMP is saved as a JPG. PNG is a lossless format, so it is re-saved as PNG, the quality setting does not apply and the file will not shrink much; to make a PNG much smaller, convert it to WebP or JPG with the Image Format Converter. Everything runs on your device and nothing is uploaded.',
            ],
            sections: [
                {
                    heading: 'How to compress an image',
                    ordered: true,
                    items: [
                        'Choose the image from your device.',
                        'Set the Image quality (75 by default). For photographs, values between 60 and 80 often give a good balance of size and detail.',
                        'Click Compress image.',
                        'Compare the file size and the size change shown, then download the result. If you do not like it, try another quality on the original file.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Shrink camera and phone photos before emailing them or uploading them to a form with a size limit.',
                        'Make blog and shop images lighter so pages load faster.',
                        'Free up space taken by folders of pictures.',
                    ],
                },
                {
                    heading: 'Formats and limits',
                    items: [
                        'Input: JPG, PNG, WebP, GIF and BMP. Output: JPG for JPG, GIF and BMP input, WebP for WebP input, PNG for PNG input.',
                        'The tool does not change the pixel dimensions. To make the picture smaller in pixels use the Image Resizer, and to reach a specific size in kilobytes use Compress Image to Target Size.',
                        'For an animated GIF, only the first frame is used.',
                        'One image is processed at a time, and your browser\'s memory limits the largest picture it can open.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I reduce an image\'s file size without changing its dimensions?',
                    a: 'Choose the image, lower the quality value (for example to 60-75) and click Compress image. The pixel dimensions stay the same, the file gets smaller, and the tool shows how much the size changed.',
                },
                {
                    q: 'Why does my PNG not get much smaller?',
                    a: 'PNG is lossless, so the quality setting has no effect on it. For a big reduction, convert the picture to WebP or JPG with the Image Format Converter, or reduce its dimensions with the Image Resizer.',
                },
                {
                    q: 'What quality setting should I use?',
                    a: 'For photographs, 60 to 80 usually shrinks the file while keeping acceptable detail; higher values suit pictures that will be printed or enlarged. Try a few values and compare the sizes, because the result differs from image to image.',
                },
                {
                    q: 'Will compressing a GIF or BMP give me a different format?',
                    a: 'Yes. A GIF or BMP is saved as a JPG, and for an animated GIF the first frame is used. JPG, WebP and PNG files keep their format.',
                },
                {
                    q: 'Can I compress several images at once?',
                    a: 'No, the tool processes one image at a time. Repeat the steps for each picture.',
                },
            ],
        },
    },

    'pdf-compressor': {
        ar: {
            title: 'ضغط ملف PDF أونلاين: تصغير حجم PDF بدون رفعه | أدواتي',
            description: 'قلّل حجم ملف PDF بإعادة رسم صفحاته كصور مضغوطة بثلاثة مستويات. فعّال للمستندات الممسوحة ضوئيًا، ويعمل داخل متصفحك دون رفع الملف.',
            h1: 'ضغط ملف PDF وتصغير حجمه',
            introHeading: 'كيف تضغط الأداة ملف PDF',
            intro: [
                'اختر ملف PDF ثم مستوى الضغط: «جودة عالية» أو «متوازن» أو «أصغر حجم ممكن»، واضغط «اضغط PDF». تعرض الأداة كل صفحة على لوحة رسم في متصفحك، وتحفظها صورة JPG مضغوطة، ثم تبني منها ملف PDF جديدًا. المستويات الثلاثة تستخدم دقة ×2 وجودة 85% للعالي، ودقة ×1.5 وجودة 70% للمتوازن، ودقة ×1 وجودة 50% للأصغر. وبعد الانتهاء تظهر نسبة التقليل في الحجم ويمكنك تنزيل الملف باسم الأصل متبوعًا بـ compressed.',
                'هذه الطريقة تعطي أفضل نتيجة مع المستندات الممسوحة ضوئيًا والملفات الثقيلة بالصور. ولأن كل صفحة تتحول إلى صورة، فإن النص داخل الصفحات لن يمكن تحديده أو نسخه أو البحث فيه بعد الضغط، وتزول الروابط والحقول القابلة للتعبئة. لذلك احتفظ بالنسخة الأصلية.',
            ],
            sections: [
                {
                    heading: 'طريقة ضغط ملف PDF',
                    ordered: true,
                    items: [
                        'اضغط «اختر ملف PDF» وحدّد الملف.',
                        'اختر «مستوى الضغط»: جودة عالية، أو متوازن، أو أصغر حجم ممكن.',
                        'اضغط «اضغط PDF» وانتظر حتى تُعالَج كل الصفحات، فقد يستغرق ذلك وقتًا مع الملفات الطويلة.',
                        'اقرأ نسبة التقليل في الحجم ثم نزّل الملف. افتحه وتأكد أن النص مقروء قبل استعماله.',
                    ],
                },
                {
                    heading: 'متى يناسبك',
                    items: [
                        'مستند ممسوح ضوئيًا أكبر من حد الرفع في موقع حكومي أو جامعي أو في البريد الإلكتروني.',
                        'ملف عروض أو كتالوج مليء بالصور تريد إرساله بحجم أصغر.',
                        'نسخة خفيفة من ملف للقراءة على الهاتف.',
                    ],
                },
                {
                    heading: 'الحدود التي يجب أن تعرفها',
                    items: [
                        'يفقد الملف النص القابل للتحديد والبحث والروابط والحقول القابلة للتعبئة، لأن الصفحات تصبح صورًا.',
                        'ملفات PDF النصية الخفيفة أصلًا قد لا تصغر، وقد يخرج الملف بحجم قريب من الأصل أو أكبر. إن حدث ذلك فاحتفظ بالأصل.',
                        'تُحفظ كل صفحة بنفس نسبة أبعادها، لكن مقاس الصفحة المخزَّن في الملف الناتج يتبع دقة المستوى المختار (×1 أو ×1.5 أو ×2)، فقد تبدو الصفحات أكبر عند العرض بنسبة 100%.',
                        'لا يعمل مع ملف يطلب كلمة مرور لفتحه. افتح قفله أولًا بأداة فك حماية PDF.',
                        'لا يوجد حد لعدد الصفحات في الأداة، وتحدد ذاكرة المتصفح وجهازك حجم الملف الذي يمكن معالجته.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أصغّر حجم ملف PDF مجانًا دون رفعه؟',
                    a: 'افتح الأداة واختر الملف ومستوى الضغط ثم اضغط «اضغط PDF». تتم المعالجة بالكامل داخل المتصفح، فلا يُرسل الملف إلى أي خادم، وتنزّل النتيجة في النهاية.',
                },
                {
                    q: 'ما الفرق بين مستويات الضغط الثلاثة؟',
                    a: '«جودة عالية» ترسم الصفحات بدقة ×2 وجودة 85%، و«متوازن» بدقة ×1.5 وجودة 70%، و«أصغر حجم ممكن» بدقة ×1 وجودة 50%. كلما انخفض المستوى صغر الملف وقلّت حدة النص والصور.',
                },
                {
                    q: 'هل يبقى النص قابلًا للتحديد والنسخ بعد الضغط؟',
                    a: 'لا. تتحول كل صفحة إلى صورة، فيزول النص القابل للتحديد وللبحث، وكذلك الروابط والحقول. إن كنت تحتاج النص المقروء فاستعمل نسخة الأصل.',
                },
                {
                    q: 'لماذا خرج الملف أكبر من الأصل أو بنفس حجمه؟',
                    a: 'الملفات التي يغلب عليها النص وهي صغيرة أصلًا تكون مضغوطة جيدًا، وتحويل صفحاتها إلى صور قد لا يوفر شيئًا. الأداة تعطي أفضل نتيجة مع المستندات الممسوحة ضوئيًا والملفات الغنية بالصور. جرّب مستوى «أصغر حجم ممكن» أو احتفظ بالأصل.',
                },
                {
                    q: 'هل يعمل مع ملف PDF محمي بكلمة مرور؟',
                    a: 'لا يمكن ضغط ملف يطلب كلمة مرور لفتحه. أزل الحماية أولًا باستخدام أداة فك حماية PDF ثم اضغطه.',
                },
            ],
        },
        en: {
            title: 'Compress PDF Online: Reduce PDF File Size, No Upload | Adawaty',
            description: 'Make a PDF smaller by re-rendering its pages as compressed images, in three levels. Best for scanned documents. Runs in your browser; the file is not uploaded.',
            h1: 'Compress a PDF and Reduce Its File Size',
            introHeading: 'How the PDF compressor works',
            intro: [
                'Choose a PDF, pick a compression level (High quality, Balanced or Smallest size) and click Compress PDF. The tool draws each page on a canvas in your browser, saves it as a compressed JPG and builds a new PDF from those images. The three levels use 2x resolution at 85% quality for High, 1.5x at 70% for Balanced and 1x at 50% for Smallest. When it finishes, you see the percentage by which the size was reduced and can download the file, named after the original with -compressed added.',
                'This approach works best on scanned documents and image-heavy files. Because every page becomes a picture, the text inside the pages can no longer be selected, copied or searched after compression, and links and fillable form fields are gone. Keep your original file.',
            ],
            sections: [
                {
                    heading: 'How to compress a PDF',
                    ordered: true,
                    items: [
                        'Click Choose a PDF file and select your document.',
                        'Pick the Compression level: High quality, Balanced or Smallest size.',
                        'Click Compress PDF and wait while every page is processed; long files take longer.',
                        'Read the percentage saved, then download the file. Open it and check that the text is readable before you use it.',
                    ],
                },
                {
                    heading: 'When it helps',
                    items: [
                        'A scanned document that is over the upload limit of a government, university or email system.',
                        'A slide deck or catalogue full of pictures that you want to send at a smaller size.',
                        'A lighter copy of a file for reading on a phone.',
                    ],
                },
                {
                    heading: 'Limits you should know',
                    items: [
                        'The output has no selectable or searchable text, no links and no fillable fields, because the pages become images.',
                        'A text-based PDF that is already small may not shrink, and the result can be about the same size as the original or larger. If that happens, keep the original.',
                        'Each page keeps its proportions, but the page size stored in the new file follows the resolution of the level you chose (1x, 1.5x or 2x), so pages may look larger at 100% zoom.',
                        'It cannot open a PDF that asks for a password. Unlock it first with the Unlock PDF tool.',
                        'The tool sets no page limit; the memory of your browser and device decides how large a file it can handle.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I reduce the size of a PDF for free without uploading it?',
                    a: 'Open the tool, choose the file and a compression level, and click Compress PDF. Everything runs in your browser, so the file is not sent to a server, and you download the result at the end.',
                },
                {
                    q: 'What is the difference between the three compression levels?',
                    a: 'High quality renders pages at 2x with 85% JPG quality, Balanced at 1.5x with 70%, and Smallest size at 1x with 50%. The lower the level, the smaller the file and the softer the text and images.',
                },
                {
                    q: 'Can I still select and copy text after compressing?',
                    a: 'No. Each page becomes an image, so selectable and searchable text is lost, along with links and form fields. If you need the real text, use the original file.',
                },
                {
                    q: 'Why is the result the same size as my original, or bigger?',
                    a: 'Small, text-heavy PDFs are already stored efficiently, and turning their pages into images may save nothing. The tool works best on scanned and image-heavy files. Try the Smallest size level, or keep the original.',
                },
                {
                    q: 'Does it work on a password-protected PDF?',
                    a: 'It cannot compress a file that asks for a password to open. Remove the protection with the Unlock PDF tool first, then compress it.',
                },
            ],
        },
    },

    'video-compressor': {
        ar: {
            title: 'ضغط الفيديو أونلاين: تصغير حجم MP4 وMOV وMKV | أدواتي',
            description: 'قلّل حجم الفيديو بتحويله إلى MP4 مضغوط مع اختيار مستوى الضغط وأقصى دقة (1080p أو 720p أو 480p). يعمل داخل متصفحك دون رفع الفيديو.',
            h1: 'ضغط الفيديو وتقليل حجمه',
            introHeading: 'كيف يضغط الفيديو في متصفحك',
            intro: [
                'اختر فيديو بصيغة MP4 أو WebM أو MOV أو AVI أو MKV، ثم اختر «مستوى الضغط» و«أقصى عرض»، واضغط «اضغط الفيديو». تعيد الأداة ترميز الفيديو بصيغة H.264 والصوت بصيغة AAC بمعدل 128 كيلوبت في الثانية، وتحفظه ملف MP4 باسم adawaty-compressed-video.mp4. مستويات الضغط الثلاثة هي: جودة أعلى (CRF 28) ومتوازن (CRF 32) وحجم أصغر (CRF 36)، وكلما ارتفع الرقم صغر الملف وقلّت الجودة.',
                'أقصى عرض يمكن أن يكون 1920 (1080p) أو 1280 (720p) أو 854 (480p). تصغر الأداة الفيديو إذا كان أعرض من الحد المختار مع الحفاظ على نسبة الأبعاد، ولا تكبّر فيديو أصغر منه أبدًا. المعالجة تتم على جهازك بمحرك FFmpeg يعمل داخل المتصفح، فلا يُرفع الفيديو إلى أي خادم.',
            ],
            sections: [
                {
                    heading: 'طريقة ضغط الفيديو',
                    ordered: true,
                    items: [
                        'اضغط «اختر فيديو» وحدّد الملف.',
                        'اختر «مستوى الضغط»: جودة أعلى أو متوازن أو حجم أصغر.',
                        'اختر «أقصى عرض»: 1080p أو 720p أو 480p. اختيار دقة أقل يقلل الحجم كثيرًا.',
                        'اضغط «اضغط الفيديو» وانتظر؛ قد تطول المدة مع الفيديوهات الطويلة أو على الهاتف.',
                        'نزّل ملف MP4 الناتج وقارن حجمه بالأصل.',
                    ],
                },
                {
                    heading: 'متى تستخدمه',
                    items: [
                        'إرسال فيديو عبر البريد أو تطبيق مراسلة أو نموذج له حد للحجم.',
                        'تحويل فيديو MOV أو MKV أو AVI ثقيل إلى MP4 أخف يعمل على أغلب الأجهزة.',
                        'تقليل الدقة من 1080p إلى 720p أو 480p لتوفير المساحة.',
                    ],
                },
                {
                    heading: 'الصيغ والحدود',
                    items: [
                        'المدخلات: MP4 وWebM وMOV وAVI وMKV. المخرج دائمًا MP4 (H.264 مع صوت AAC).',
                        'يُنزَّل محرك المعالجة من شبكة jsDelivr عند أول استخدام، وبعدها يُعالَج الفيديو على جهازك دون رفعه.',
                        'يعمل المحرك بإعدادات سريعة (preset ultrafast)، فتكون المعالجة أسرع لكن الضغط أقل كفاءة مما تعطيه برامج سطح المكتب بإعدادات أبطأ.',
                        'الضغط يعيد الترميز، فيقل شيء من الجودة حتى في أعلى مستوى. لا تحذف الأصل قبل أن تراجع الناتج.',
                        'لا يوجد حد ثابت لحجم الملف، لكن الفيديوهات الكبيرة قد تستهلك ذاكرة المتصفح وقد تفشل على الأجهزة الضعيفة.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أصغّر حجم فيديو دون رفعه إلى موقع؟',
                    a: 'اختر الفيديو في هذه الأداة، واختر مستوى الضغط وأقصى عرض، ثم اضغط «اضغط الفيديو». يُعالَج الملف داخل المتصفح على جهازك، ولا يُرسل إلى أي خادم.',
                },
                {
                    q: 'ما أفضل إعداد لتصغير الحجم؟',
                    a: 'اختر «حجم أصغر» (CRF 36) مع أقصى عرض 720p أو 480p للحصول على أصغر ملف. إذا ظهرت الصورة رديئة فارفع إلى «متوازن» أو إلى دقة أعلى. التجربة على الملف نفسه أدق من أي قاعدة عامة.',
                },
                {
                    q: 'هل يغيّر الضغط صيغة الفيديو؟',
                    a: 'نعم، الناتج دائمًا ملف MP4 بترميز H.264 وصوت AAC بغض النظر عن صيغة الأصل (MP4 أو WebM أو MOV أو AVI أو MKV).',
                },
                {
                    q: 'هل تكبّر الأداة الفيديو إذا اخترت 1080p وكان فيديوي 720p؟',
                    a: 'لا. «أقصى عرض» حد أعلى فقط: تصغّر الأداة الفيديو الأعرض منه، وتترك الأصغر على حاله.',
                },
                {
                    q: 'لماذا تستغرق المعالجة وقتًا طويلًا؟',
                    a: 'يُرمَّز الفيديو داخل متصفحك بمحرك FFmpeg مكتوب بـ WebAssembly، وهو أبطأ من البرامج المثبتة، خاصة على الهواتف والفيديوهات الطويلة. أبقِ الصفحة مفتوحة حتى ينتهي.',
                },
                {
                    q: 'هل يحذف الأصل أو يعدّله؟',
                    a: 'لا. يبقى ملفك الأصلي كما هو على جهازك، وتحصل على ملف جديد للتنزيل.',
                },
            ],
        },
        en: {
            title: 'Video Compressor: Reduce MP4, MOV and MKV Size Online | Adawaty',
            description: 'Shrink a video into a smaller MP4 with a compression level and a maximum resolution (1080p, 720p or 480p). Runs in your browser; the video is not uploaded.',
            h1: 'Compress a Video and Reduce Its Size',
            introHeading: 'How the video compressor works in your browser',
            intro: [
                'Choose a video in MP4, WebM, MOV, AVI or MKV format, pick a Compression level and a Maximum width, and click Compress video. The tool re-encodes the video as H.264 and the sound as AAC at 128 kbps and saves an MP4 named adawaty-compressed-video.mp4. The three levels are Higher quality (CRF 28), Balanced (CRF 32) and Smaller file (CRF 36); the higher the number, the smaller the file and the lower the quality.',
                'The maximum width can be 1920 (1080p), 1280 (720p) or 854 (480p). A video wider than the limit is scaled down with its aspect ratio kept, and a video that is already smaller is never enlarged. Processing happens on your device with an FFmpeg engine running inside the browser, so the video is not uploaded to any server.',
            ],
            sections: [
                {
                    heading: 'How to compress a video',
                    ordered: true,
                    items: [
                        'Click Choose a video and select the file.',
                        'Pick the Compression level: Higher quality, Balanced or Smaller file.',
                        'Pick the Maximum width: 1080p, 720p or 480p. A lower resolution cuts the size a lot.',
                        'Click Compress video and wait. A long video, or a phone, takes longer.',
                        'Download the MP4 and compare its size with the original.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Send a video by email, in a messaging app or through a form with a size limit.',
                        'Turn a heavy MOV, MKV or AVI into a lighter MP4 that plays on almost any device.',
                        'Drop the resolution from 1080p to 720p or 480p to save space.',
                    ],
                },
                {
                    heading: 'Formats and limits',
                    items: [
                        'Input: MP4, WebM, MOV, AVI and MKV. The output is always MP4 (H.264 video with AAC audio).',
                        'The processing engine is downloaded from jsDelivr the first time; after that the video is processed on your device and never uploaded.',
                        'The engine runs with fast settings (the ultrafast preset), which makes processing quicker but compresses less efficiently than desktop software on slower settings.',
                        'Compression re-encodes the video, so some quality is lost even at the highest level. Keep the original until you have checked the result.',
                        'There is no fixed file-size limit, but large videos can use a lot of browser memory and may fail on weak devices.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I reduce a video\'s size without uploading it to a website?',
                    a: 'Choose the video in this tool, pick a compression level and a maximum width, and click Compress video. The file is processed inside your browser on your own device and is not sent to any server.',
                },
                {
                    q: 'What is the best setting for the smallest file?',
                    a: 'Pick Smaller file (CRF 36) with a maximum width of 720p or 480p. If the picture looks poor, step up to Balanced or a higher resolution. Trying it on your own video is more reliable than any general rule.',
                },
                {
                    q: 'Does compressing change the video format?',
                    a: 'Yes. The result is always an MP4 with H.264 video and AAC audio, whatever the original was (MP4, WebM, MOV, AVI or MKV).',
                },
                {
                    q: 'Will it enlarge my 720p video if I choose 1080p?',
                    a: 'No. Maximum width is only an upper limit: a wider video is scaled down, and a smaller one is left as it is.',
                },
                {
                    q: 'Why does it take so long?',
                    a: 'The video is encoded inside your browser by FFmpeg compiled to WebAssembly, which is slower than installed software, especially on phones and with long videos. Keep the page open until it finishes.',
                },
                {
                    q: 'Does it change or delete my original file?',
                    a: 'No. Your original stays untouched on your device, and you download a new file.',
                },
            ],
        },
    },

    'audio-compressor-dynamics': {
        ar: {
            title: 'ضاغط الصوت (Audio Compressor): ضغط النطاق الديناميكي | أدواتي',
            description: 'قلّل الفرق بين الأجزاء العالية والخافتة في تسجيلك بتحديد Threshold وRatio وMakeup Gain، ثم نزّل ملف WAV. مناسب للمحادثة والبودكاست ويعمل داخل متصفحك.',
            h1: 'ضاغط الصوت: ضغط النطاق الديناميكي',
            introHeading: 'ما الذي يفعله ضاغط الصوت هنا',
            intro: [
                'هذه الأداة ضاغط نطاق ديناميكي (Dynamic Range Compressor)، وليست أداة لتصغير حجم الملف. أي جزء من الصوت يتجاوز حد البدء (Threshold) يُخفَّض مستواه بحسب نسبة الضغط (Ratio): فمع نسبة 4:1 مثلًا كل 4 ديسيبل فوق الحد تصبح 1 ديسيبل فقط. ثم يمكنك رفع المستوى العام بتعويض المستوى (Makeup Gain) فيقترب الجزء الخافت من العالي ويبدو التسجيل أكثر توازنًا.',
                'اختر ملفًا صوتيًا، واضبط Threshold بين -60 و0 ديسيبل (مثال: -18)، وRatio بين 1 و20 (مثال: 4)، وMakeup Gain بين 0 و24 ديسيبل، ثم اضغط «اضغط النطاق الديناميكي». تنفَّذ العملية على جهازك، والناتج ملف WAV باسم adawaty-compressed-audio.wav. الضغط يُطبَّق على كل عينة صوت مباشرة دون زمن هجوم أو إفلات (Attack/Release).',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر الملف الصوتي (MP3 أو WAV أو OGG أو M4A أو AAC أو FLAC أو OPUS أو WebM) بشرط أن يستطيع متصفحك فك ترميزه.',
                        'اضبط «حد البدء (Threshold)». كلما كان أقل شمل الضغط أجزاء أكثر من التسجيل.',
                        'اضبط «نسبة الضغط (Ratio)». القيمة 2 إلى 4 تعطي ضغطًا لطيفًا، والقيم الأعلى تقارب سقفًا صوتيًا للمستوى.',
                        'أضف «تعويض المستوى (Makeup Gain)» إذا أصبح الصوت أخفض بعد الضغط، ثم اضغط الزر ونزّل ملف WAV.',
                        'نزّل الملف واستمع إليه، وإن لم يعجبك فعدّل القيم وأعد المحاولة على الملف الأصلي.',
                    ],
                },
                {
                    heading: 'استخدامات شائعة',
                    items: [
                        'توحيد مستوى صوت المتحدث في تسجيلات المحادثة والبودكاست والشروحات.',
                        'تهدئة الأجزاء العالية المفاجئة في تسجيل صوتي أو مقطع غنائي.',
                        'تهيئة الصوت قبل رفعه، ثم تدقيق مستواه بأداة توحيد مستوى الصوت.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'الناتج دائمًا WAV بدقة 16 بت وبقناتين كحد أقصى، وبمعدل العينة الأصلي. ملف WAV أكبر عادةً من MP3، فلا تستخدم الأداة لتصغير الحجم.',
                        'ضغط ثابت بلا Attack وRelease، ويتصرف بصورة أخشن من ضواغط الاستوديو. لسقف صارم للقمم استخدم أداة المحدد (Limiter).',
                        'يعتمد فك الترميز على متصفحك، وقد لا تُفتح بعض الصيغ أو الترميزات.',
                        'إذا رفع Makeup Gain الصوت فوق أقصى مستوى فسيُقصّ عند الحفظ ويظهر تشويه، فقلّل التعويض في هذه الحالة.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'ما هو ضاغط الصوت (Audio Compressor)؟',
                    a: 'هو معالج يقلل الفرق بين أعلى وأخفض مستوى في التسجيل بخفض الأجزاء التي تتجاوز حدًا معينًا. لا علاقة له بتصغير حجم الملف؛ هذا الضغط يخص مستوى الصوت لا بيانات الملف.',
                },
                {
                    q: 'ما القيم المناسبة لتسجيل صوت متحدث؟',
                    a: 'نقطة بداية شائعة: Threshold نحو -18 ديسيبل وRatio بين 3 و4 وMakeup Gain بين 3 و6 ديسيبل. اضبطها بالاستماع، فالقيم المثالية تختلف حسب التسجيل.',
                },
                {
                    q: 'هل تصغّر الأداة حجم ملف الصوت؟',
                    a: 'لا. الناتج ملف WAV غير مضغوط، وهو عادةً أكبر من MP3. لتغيير الصيغة استخدم أداة تحويل صيغ الملفات الصوتية.',
                },
                {
                    q: 'ما الفرق بين الضاغط والمحدد (Limiter)؟',
                    a: 'الضاغط يخفض الأجزاء العالية بنسبة، فيبقى الجزء العالي أعلى من الخافت. أما المحدد فيمنع المستوى من تجاوز سقف محدد. إن أردت سقفًا صارمًا فاستخدم أداة المحدد هنا.',
                },
                {
                    q: 'لماذا يظهر تشويه في الصوت بعد المعالجة؟',
                    a: 'غالبًا لأن تعويض المستوى (Makeup Gain) رفع الصوت فوق أقصى مستوى فتم قصه. خفّض Makeup Gain وأعد المحاولة. والأداة تطبق الضغط دون زمن هجوم وإفلات، فقد يظهر أثره بوضوح عند النسب العالية.',
                },
            ],
        },
        en: {
            title: 'Audio Compressor: Dynamic Range Compression Online | Adawaty',
            description: 'Even out loud and quiet parts of a recording with Threshold, Ratio and Makeup Gain, then download a WAV file. Made for speech and podcasts; runs in your browser.',
            h1: 'Audio Compressor: Dynamic Range Compression',
            introHeading: 'What this audio compressor does',
            intro: [
                'This is a dynamic range compressor, not a tool for making the file smaller. Any part of the audio that goes above the Threshold is turned down according to the Ratio: at 4:1, every 4 dB above the threshold becomes just 1 dB. You can then raise the overall level with Makeup Gain, so the quiet parts sit closer to the loud ones and the recording sounds more even.',
                'Choose an audio file, set the Threshold between -60 and 0 dB (for example -18), the Ratio between 1 and 20 (for example 4) and the Makeup gain between 0 and 24 dB, then click Compress dynamics. The work happens on your device, and the result is a WAV file named adawaty-compressed-audio.wav. The compression is applied to each audio sample directly, with no attack or release time.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the audio file (MP3, WAV, OGG, M4A, AAC, FLAC, OPUS or WebM), as long as your browser can decode it.',
                        'Set the Threshold. The lower it is, the more of the recording gets compressed.',
                        'Set the Compression ratio. 2 to 4 is gentle; higher values come close to a volume ceiling.',
                        'Add Makeup gain if the audio is quieter after compression, then click the button and download the WAV.',
                        'Download the file and listen to it; if you do not like it, change the values and try again on the original file.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Even out a speaker\'s level in interviews, podcasts and tutorials.',
                        'Calm sudden loud peaks in a voice recording or a vocal take.',
                        'Prepare audio before publishing, then check its level with the Audio Normalizer.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The output is always a 16-bit WAV with at most two channels, at the original sample rate. A WAV is usually bigger than an MP3, so do not use this to shrink a file.',
                        'The compression is static, with no attack or release, so it behaves more bluntly than a studio compressor. For a hard ceiling on peaks, use the Audio Limiter.',
                        'Decoding depends on your browser, so some formats or codecs may not open.',
                        'If Makeup gain pushes the sound above the maximum level, it is clipped when saved and sounds distorted; lower the makeup gain in that case.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'What is an audio compressor?',
                    a: 'It is a processor that narrows the gap between the loudest and quietest parts of a recording by turning down whatever goes over a set level. It has nothing to do with making the file smaller; this kind of compression is about volume, not file data.',
                },
                {
                    q: 'What settings suit a voice recording?',
                    a: 'A common starting point is a threshold around -18 dB, a ratio of 3 to 4 and 3 to 6 dB of makeup gain. Adjust by ear, because the right values depend on the recording.',
                },
                {
                    q: 'Does this make my audio file smaller?',
                    a: 'No. The output is an uncompressed WAV, which is usually larger than an MP3. To change the format, use the Audio Format Converter.',
                },
                {
                    q: 'What is the difference between a compressor and a limiter?',
                    a: 'A compressor turns loud parts down by a ratio, so loud stays louder than quiet. A limiter stops the level from passing a set ceiling at all. If you want a hard ceiling, use the Audio Limiter on this site.',
                },
                {
                    q: 'Why does my audio sound distorted afterwards?',
                    a: 'Most likely makeup gain pushed the sound over the maximum level and it was clipped. Lower the makeup gain and try again. The tool applies compression with no attack or release, so high ratios can sound obvious.',
                },
            ],
        },
    },

    'pdf-scanned-look': {
        ar: {
            title: 'تحويل PDF إلى مظهر ممسوح ضوئيًا (Scanned PDF) أونلاين | أدواتي',
            description: 'اجعل ملف PDF الرقمي يبدو كمستند ممسوح بالماسح الضوئي: ميل بسيط لكل صفحة وتدرج رمادي وتباين وتحبب خفيف. يعمل في متصفحك دون رفع الملف.',
            h1: 'جعل ملف PDF يبدو ممسوحًا ضوئيًا',
            introHeading: 'ما الذي تفعله هذه الأداة بملف PDF',
            intro: [
                'ترسم الأداة كل صفحة من ملف PDF بدقة ×2، وتدير الصفحة بزاوية عشوائية صغيرة، وتحوّلها إلى تدرج رمادي، وتزيد التباين بنسبة 15%، وتضيف تحببًا خفيفًا، ثم تحفظها صورة JPG بجودة 82% وتبني منها ملف PDF جديدًا باسم الأصل متبوعًا بـ scanned. النتيجة ملف يشبه ورقة مرّت على ماسح ضوئي: خلفية بيضاء، ونص أسود رمادي، وميل طفيف يختلف من صفحة إلى أخرى.',
                'تتحكم بشيئين: «أقصى درجة ميل» من 0 إلى 5 درجات (مثال: 1.2)، و«شدة التحبب» من 0 إلى 30 بالمئة (مثال: 8). تُحسَب زاوية كل صفحة عشوائيًا بين سالب القيمة وموجبها، لذلك تختلف النتيجة في كل مرة تشغّل فيها الأداة. وتتم العملية كلها داخل متصفحك دون رفع الملف.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر ملف PDF من جهازك.',
                        'حدّد «أقصى درجة ميل» (القيمة 0 تعني بلا ميل) و«شدة التحبب (%)».',
                        'اضغط الزر وانتظر حتى تُعالَج كل الصفحات.',
                        'نزّل الملف وافتحه. إن لم يعجبك المظهر فأعد التشغيل، فالميل عشوائي ويتغير في كل مرة.',
                    ],
                },
                {
                    heading: 'متى تستخدمها',
                    items: [
                        'جهة تطلب مستندًا «ممسوحًا ضوئيًا» وعندك نسخة رقمية نظيفة من الملف.',
                        'تجهيز نماذج وأمثلة لمستندات ممسوحة لأغراض العرض والتصميم والاختبار.',
                        'إعطاء مستند مطبوع رقميًا مظهر ورقة حقيقية.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'كل صفحة تتحول إلى صورة، فيضيع النص القابل للتحديد والبحث والنسخ، وتزول الروابط. هذا مقصود لمحاكاة المسح الضوئي.',
                        'الصورة رمادية بالكامل، فتفقد الصفحات الملونة ألوانها.',
                        'الميل يُدير الصفحة حول مركزها، فقد يُقصّ جزء صغير من أطراف المحتوى عند الزوايا الكبيرة.',
                        'الملف الناتج يكون غالبًا أكبر من الأصل النصي. لتصغيره استخدم أداة ضغط PDF.',
                        'الأداة تحاكي المظهر فقط، ولا تغيّر المحتوى، ولا تجعل الملف بديلًا قانونيًا لأي وثيقة أصلية. لا تستخدمها لتزوير مستندات.',
                        'لا تعمل مع ملف يطلب كلمة مرور لفتحه.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أجعل ملف PDF يبدو كأنه ممسوح ضوئيًا؟',
                    a: 'اختر الملف، وحدّد أقصى ميل (مثلًا 1.2 درجة) وشدة التحبب (مثلًا 8%) ثم اضغط الزر. تُحوَّل كل صفحة إلى صورة رمادية بتباين أعلى وتحبب خفيف وميل بسيط، ويُبنى منها ملف PDF جديد.',
                },
                {
                    q: 'هل يمكن تحديد النص في الملف الناتج؟',
                    a: 'لا. كل صفحة صورة، فلا يمكن تحديد النص أو نسخه أو البحث فيه. هذا يحاكي مستندًا ممسوحًا فعلًا لم يُطبَّق عليه التعرف الضوئي على الحروف.',
                },
                {
                    q: 'لماذا تختلف النتيجة في كل مرة؟',
                    a: 'لأن زاوية ميل كل صفحة تُختار عشوائيًا بين سالب أقصى ميل وموجبه، والتحبب كذلك عشوائي. أعد التشغيل للحصول على نتيجة مختلفة.',
                },
                {
                    q: 'هل تبقى الصفحات ملونة؟',
                    a: 'لا. تتحول كل صفحة إلى تدرج رمادي، وهذا جزء من المظهر الممسوح.',
                },
                {
                    q: 'كيف أصغّر حجم الملف الناتج؟',
                    a: 'الصفحات تُحفظ بدقة ×2 بجودة 82%، فقد يكون الملف كبيرًا. مرّره على أداة ضغط PDF لتصغيره، أو خفّض التحبب لأن الضجيج يزيد حجم صور JPG.',
                },
            ],
        },
        en: {
            title: 'Make a PDF Look Scanned Online (Scanned Effect) | Adawaty',
            description: 'Give a clean digital PDF the look of a scanned document: slight skew on each page, grayscale, more contrast and light grain. Runs in your browser; no upload.',
            h1: 'Make a PDF Look Scanned',
            introHeading: 'What this tool does to your PDF',
            intro: [
                'The tool renders every page of the PDF at 2x resolution, rotates it by a small random angle, converts it to grayscale, raises the contrast by 15%, adds light grain, saves the page as a JPG at 82% quality and builds a new PDF from the images, named after the original with -scanned added. The result looks like a sheet that went through a scanner: white background, grayish ink and a slight tilt that differs from page to page.',
                'You control two things: Max skew, from 0 to 5 degrees (for example 1.2), and Grain intensity, from 0 to 30 percent (for example 8). Each page\'s angle is picked at random between minus and plus the value you set, so the result is different every time you run it. The whole job runs inside your browser and the file is not uploaded.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose a PDF file from your device.',
                        'Set Max skew (0 means no tilt) and Grain intensity (%).',
                        'Click the button and wait while every page is processed.',
                        'Download the file and open it. If you do not like the look, run it again: the tilt is random and changes each time.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'A form or office asks for a "scanned" document and you have a clean digital copy.',
                        'Preparing sample scanned documents for demos, design mock-ups and testing.',
                        'Giving a digitally produced document the look of a real sheet of paper.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Every page becomes an image, so selectable, searchable and copyable text is lost and links disappear. That is intentional, to imitate a scan.',
                        'The pages are fully grayscale, so colored pages lose their colors.',
                        'The tilt rotates the page around its center, so a small part of the content near the edges can be cropped at larger angles.',
                        'The output is often larger than a text-based original. Use the PDF Compressor to make it smaller.',
                        'The tool only imitates the look. It does not change what the document says, and the result is not a legal substitute for an original. Do not use it to forge documents.',
                        'It does not work on a PDF that asks for a password to open.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I make a PDF look like it was scanned?',
                    a: 'Choose the file, set Max skew (for example 1.2 degrees) and Grain intensity (for example 8%), and click the button. Each page becomes a grayscale image with more contrast, light grain and a slight tilt, and a new PDF is built from them.',
                },
                {
                    q: 'Can I select the text in the result?',
                    a: 'No. Each page is an image, so the text cannot be selected, copied or searched. That matches a real scan that has not been through OCR.',
                },
                {
                    q: 'Why is the result different every time?',
                    a: 'Because each page\'s tilt is chosen at random between minus and plus the Max skew you set, and the grain is random too. Run it again for a different result.',
                },
                {
                    q: 'Do the pages stay in color?',
                    a: 'No. Every page is converted to grayscale, which is part of the scanned look.',
                },
                {
                    q: 'How can I make the output file smaller?',
                    a: 'Pages are saved at 2x resolution at 82% quality, so the file can be large. Pass it through the PDF Compressor, or lower the grain, since noise makes JPG images bigger.',
                },
            ],
        },
    },

    'video-merge-with-audio': {
        ar: {
            title: 'دمج فيديوهين في ملف واحد مع الصوت أونلاين | أدواتي',
            description: 'اربط مقطعي فيديو بالترتيب في ملف MP4 واحد مع الحفاظ على صوت المقطعين. شرطه أن يكون للمقطعين الدقة نفسها ومسار صوت. يعمل في متصفحك دون رفع.',
            h1: 'دمج فيديوهين مع الحفاظ على الصوت',
            introHeading: 'كيف تدمج الأداة مقطعين',
            intro: [
                'اختر «الفيديو الأول» و«الفيديو الثاني» بصيغة MP4 أو WebM أو MOV أو AVI أو MKV، ثم اضغط «ادمج مع الصوت». يُضاف الثاني بعد انتهاء الأول مباشرة، ويُحفظ الناتج ملف MP4 باسم adawaty-merged-video-with-audio.mp4 يضم صورة المقطعين وصوتهما بالترتيب نفسه.',
                'تستخدم الأداة مرشح الدمج (concat) في FFmpeg داخل متصفحك، وهو يعيد ترميز الفيديو، فلا يُرفع أي شيء إلى خادم. هذا المرشح لا يغيّر مقاس أي مقطع، لذلك يجب أن يكون للمقطعين الدقة نفسها (مثل 1280×720 لكليهما)، وأن يحتوي كلاهما على مسار صوت. تفحص الأداة المقطعين قبل الدمج، فإن لم يصلحا تخبرك الرسالة بالسبب الفعلي بدل رسالة عامة.',
            ],
            sections: [
                {
                    heading: 'طريقة الدمج',
                    ordered: true,
                    items: [
                        'اختر «الفيديو الأول»: المقطع الذي يظهر في البداية.',
                        'اختر «الفيديو الثاني»: المقطع الذي يأتي بعده.',
                        'اضغط «ادمج مع الصوت» وانتظر انتهاء المعالجة، فقد تطول مع المقاطع الكبيرة.',
                        'نزّل ملف MP4 وراجع نقطة الوصل بين المقطعين.',
                    ],
                },
                {
                    heading: 'متى تستخدمها',
                    items: [
                        'ضم مقطعين صُوّرا بالهاتف نفسه في فيديو واحد.',
                        'إضافة مقطع ختامي أو مقدمة جاهزة إلى فيديو، بشرط تطابق الدقة.',
                        'جمع جزأين من تسجيل شاشة أو محاضرة مقسوم إلى ملفين.',
                    ],
                },
                {
                    heading: 'الشروط والحدود',
                    items: [
                        'يجب أن يحتوي المقطعان على مسار صوت. إن كان أحدهما بلا صوت فسيفشل الدمج؛ استخدم أداة «دمج مقطعي فيديو» العادية التي لا تحتفظ بالصوت.',
                        'يجب أن تتطابق دقة المقطعين. المقاسان المختلفان (مثل 1920×1080 مع 1280×720) يجعلان الدمج يفشل، ولا تحاول الأداة تغيير المقاس. غيّر مقاس أحدهما أولًا. اختلاف معدل الإطارات مقبول.',
                        'الناتج دائمًا MP4، ويُدمج مقطعان فقط في كل مرة. لدمج أكثر كرر العملية على الناتج.',
                        'عند الفشل تفحص الأداة المقطعين وتذكر السبب: أي المقطعين بلا صوت أو بلا فيديو، أو الدقتين المختلفتين بالأرقام. وإن كان للمقطعين صوت ودقة واحدة وفشل الدمج، فالسبب غالبًا ترميز أو إعدادات صوت غير متوافقة.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أدمج فيديوهين في فيديو واحد مع الصوت؟',
                    a: 'اختر الفيديو الأول ثم الثاني واضغط «ادمج مع الصوت». يأتي الثاني بعد الأول في ملف MP4 واحد بصوتهما معًا.',
                },
                {
                    q: 'لماذا فشل الدمج؟',
                    a: 'تفحص الأداة المقطعين وتخبرك بالسبب في الرسالة: غياب الصوت في الأول أو الثاني، أو اختلاف الدقة (مع ذكر الدقتين). وإن كان الاثنان سليمين فالسبب ترميز غير متوافق، فأعد ترميز أحدهما.',
                },
                {
                    q: 'هل يمكن دمج مقطعين بدقتين مختلفتين؟',
                    a: 'ليس مباشرة. الأداة لا تغيّر مقاس المقاطع، فيفشل الدمج إذا اختلفت الدقة. غيّر مقاس أحد المقطعين ليطابق الآخر ثم أعد المحاولة.',
                },
                {
                    q: 'ماذا لو كان أحد المقطعين بلا صوت؟',
                    a: 'لن ينجح الدمج بهذه الأداة لأنها تتطلب مسار صوت في الاثنين. استخدم أداة دمج مقطعي الفيديو العادية، لكنها لا تحافظ على الصوت.',
                },
                {
                    q: 'هل يمكن دمج أكثر من مقطعين؟',
                    a: 'تدمج الأداة مقطعين في كل مرة. ادمج أول اثنين ثم ادمج الناتج مع الثالث وهكذا.',
                },
            ],
        },
        en: {
            title: 'Merge Two Videos into One With Audio, Online | Adawaty',
            description: 'Join two video clips in order into one MP4 and keep the sound of both. Both clips need the same resolution and an audio track. Runs in your browser; no upload.',
            h1: 'Merge Two Videos and Keep the Audio',
            introHeading: 'How the video merger joins two clips',
            intro: [
                'Choose a First video and a Second video in MP4, WebM, MOV, AVI or MKV format and click Merge with audio. The second clip plays right after the first, and the result is saved as an MP4 named adawaty-merged-video-with-audio.mp4 holding the picture and sound of both clips in that order.',
                'The tool uses FFmpeg\'s concat filter inside your browser. It re-encodes the video, so nothing is uploaded to a server. That filter does not resize either clip, so both clips must have the same resolution (for example 1280x720 for both) and both must contain an audio track. The tool checks both clips before merging, and if they do not fit, the message tells you the actual reason instead of a generic one.',
            ],
            sections: [
                {
                    heading: 'How to merge the clips',
                    ordered: true,
                    items: [
                        'Choose the First video: the clip that plays at the start.',
                        'Choose the Second video: the clip that follows it.',
                        'Click Merge with audio and wait for processing to finish; large clips take longer.',
                        'Download the MP4 and check the point where the two clips join.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Join two clips shot on the same phone into one video.',
                        'Add an outro or a ready-made intro to a video, as long as the resolutions match.',
                        'Put together two halves of a screen recording or lecture that was split into two files.',
                    ],
                },
                {
                    heading: 'Requirements and limits',
                    items: [
                        'Both clips must have an audio track. If one has none, the merge fails; use the regular Video Merger, which does not keep the audio.',
                        'The two clips must have the same resolution. Different sizes (for example 1920x1080 and 1280x720) make the merge fail, and the tool does not try to resize them. Resize one clip first. A different frame rate is fine.',
                        'The output is always MP4, and only two clips are merged at a time. To join more, repeat the process on the result.',
                        'When it fails, the tool checks both clips and names the cause: which clip has no audio or no video, or the two different sizes as numbers. If both clips have sound and the same size and the merge still fails, the cause is most likely an incompatible codec or audio setup.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I merge two videos into one with sound?',
                    a: 'Choose the first video, then the second, and click Merge with audio. The second follows the first in a single MP4 with the sound of both.',
                },
                {
                    q: 'Why did the merge fail?',
                    a: 'The tool checks both clips and the message gives the reason: no audio in the first or second clip, or different sizes (with both sizes shown). If both are fine, the cause is an incompatible codec, so re-encode one of them.',
                },
                {
                    q: 'Can I merge two clips with different resolutions?',
                    a: 'Not directly. The tool does not resize clips, so the merge fails if the resolutions differ. Resize one clip to match the other, then try again.',
                },
                {
                    q: 'What if one of the clips has no sound?',
                    a: 'This tool will not merge them, because it needs an audio track in both. Use the regular Video Merger, but note that it does not keep the audio.',
                },
                {
                    q: 'Can I merge more than two clips?',
                    a: 'The tool merges two clips at a time. Merge the first two, then merge that result with the third, and so on.',
                },
            ],
        },
    },

    'audio-reverser': {
        ar: {
            title: 'عكس الصوت أونلاين: تشغيل التسجيل بالمقلوب وتنزيل WAV | أدواتي',
            description: 'اعكس تسجيلًا صوتيًا من النهاية إلى البداية ونزّله بصيغة WAV. يقبل MP3 وWAV وOGG وM4A وAAC وFLAC وOPUS، ويعمل داخل متصفحك دون رفع الملف.',
            h1: 'عكس التسجيل الصوتي',
            introHeading: 'ماذا يفعل عاكس الصوت',
            intro: [
                'اختر ملفًا صوتيًا واضغط «اعكس الصوت». تقلب الأداة ترتيب العينات الصوتية في الملف كله، فيُسمع التسجيل من آخره إلى أوله، ثم تنزّله بصيغة WAV باسم adawaty-reversed-audio.wav. نفس الشيء يحدث للقناتين اليسرى واليمنى معًا.',
                'تستعمل الأداة قدرة المتصفح على فك ترميز الصوت، وكل شيء يتم على جهازك دون رفع الملف. الناتج WAV بدقة 16 بت وبقناتين كحد أقصى، وبمعدل العينة الأصلي نفسه.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اضغط «اختر ملفًا صوتيًا» وحدّد التسجيل.',
                        'اضغط «اعكس الصوت».',
                        'اضغط «تنزيل الملف» حين تظهر النتيجة، ثم استمع إلى الملف على جهازك.',
                    ],
                },
                {
                    heading: 'استخدامات شائعة',
                    items: [
                        'مؤثرات صوتية ومقاطع تُسمع بالمقلوب في المونتاج والموسيقى.',
                        'ألعاب وتحديات تتطلب نطق جملة بالمقلوب ثم عكس تسجيلها.',
                        'تجارب في تصميم الصوت: عكس ضربة طبل أو رنين لصنع صعود تدريجي.',
                    ],
                },
                {
                    heading: 'الصيغ والحدود',
                    items: [
                        'المدخلات: MP3 وWAV وOGG وM4A وAAC وFLAC وOPUS وWebM، بشرط أن يتمكن متصفحك من فك ترميزها.',
                        'الناتج ملف WAV غير مضغوط، لذلك يكون أكبر من MP3 بالمدة نفسها. لتغيير الصيغة استخدم أداة تحويل صيغ الملفات الصوتية.',
                        'يُعكس الملف كله، ولا يمكن اختيار جزء منه. لقص جزء أولًا استخدم أداة قص الملفات الصوتية.',
                        'يقرأ الملف كله في الذاكرة، فالتسجيلات الطويلة جدًا قد تثقل المتصفح.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أعكس ملفًا صوتيًا أونلاين؟',
                    a: 'اختر الملف واضغط «اعكس الصوت»، ثم نزّل ملف WAV الناتج. يُعكس التسجيل بالكامل من النهاية إلى البداية.',
                },
                {
                    q: 'ما الصيغ التي يقبلها عاكس الصوت؟',
                    a: 'MP3 وWAV وOGG وM4A وAAC وFLAC وOPUS وWebM، بشرط أن يستطيع متصفحك فك ترميزها.',
                },
                {
                    q: 'لماذا الناتج WAV وليس MP3؟',
                    a: 'تكتب الأداة الصوت المعكوس بصيغة WAV غير المضغوطة. إن أردت MP3 فحوّل الناتج بأداة تحويل صيغ الملفات الصوتية.',
                },
                {
                    q: 'هل يمكن عكس جزء من التسجيل فقط؟',
                    a: 'الأداة تعكس الملف كاملًا. قص الجزء الذي تريده أولًا بأداة قص الملفات الصوتية ثم اعكسه.',
                },
                {
                    q: 'هل تتأثر جودة الصوت بالعكس؟',
                    a: 'لا يتغير الصوت نفسه، لكن الملف يُحفظ WAV بدقة 16 بت، فقد يختلف قليلًا عن ملف أصلي بدقة أعلى.',
                },
            ],
        },
        en: {
            title: 'Reverse Audio Online: Play a Recording Backwards (WAV) | Adawaty',
            description: 'Reverse an audio recording from end to start and download it as a WAV file. Accepts MP3, WAV, OGG, M4A, AAC, FLAC and OPUS. Runs in your browser; no upload.',
            h1: 'Reverse an Audio Recording',
            introHeading: 'What the audio reverser does',
            intro: [
                'Choose an audio file and click Reverse audio. The tool flips the order of the audio samples across the whole file, so the recording plays from its last moment to its first, and you download it as a WAV named adawaty-reversed-audio.wav. The left and right channels are both reversed.',
                'It relies on your browser\'s ability to decode audio, and everything happens on your device with no upload. The output is a 16-bit WAV with at most two channels, at the same sample rate as the original.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Click Choose audio file and select the recording.',
                        'Click Reverse audio.',
                        'Click Download file when the result appears, then listen to the file on your device.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Reversed sound effects and clips for video editing and music.',
                        'Games and challenges where a phrase is spoken backwards and then reversed.',
                        'Sound-design experiments, such as reversing a drum hit or a chime to make a gradual swell.',
                    ],
                },
                {
                    heading: 'Formats and limits',
                    items: [
                        'Input: MP3, WAV, OGG, M4A, AAC, FLAC, OPUS and WebM, as long as your browser can decode them.',
                        'The output is an uncompressed WAV, so it is larger than an MP3 of the same length. To change the format, use the Audio Format Converter.',
                        'The whole file is reversed; you cannot pick a part. To work on a section, trim it first with the Audio Trimmer.',
                        'The whole file is read into memory, so very long recordings can strain the browser.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I reverse an audio file online?',
                    a: 'Choose the file, click Reverse audio, and download the WAV. The entire recording is reversed from end to start.',
                },
                {
                    q: 'Which formats does the audio reverser accept?',
                    a: 'MP3, WAV, OGG, M4A, AAC, FLAC, OPUS and WebM, as long as your browser can decode them.',
                },
                {
                    q: 'Why is the result a WAV and not an MP3?',
                    a: 'The tool writes the reversed audio as an uncompressed WAV. If you want an MP3, convert the result with the Audio Format Converter.',
                },
                {
                    q: 'Can I reverse only part of a recording?',
                    a: 'The tool reverses the whole file. Trim the part you want first with the Audio Trimmer, then reverse it.',
                },
                {
                    q: 'Does reversing affect the sound quality?',
                    a: 'The sound itself is unchanged, but the file is saved as a 16-bit WAV, so it can differ slightly from an original with a higher bit depth.',
                },
            ],
        },
    },

    'audio-cutter': {
        ar: {
            title: 'حذف جزء من تسجيل صوتي أونلاين وربط الباقي (WAV) | أدواتي',
            description: 'احذف مقطعًا بين وقتين بالثواني من أي تسجيل صوتي ويُربط الجزءان المتبقيان في ملف WAV واحد. يعمل في متصفحك دون رفع الملف.',
            h1: 'حذف جزء من التسجيل الصوتي',
            introHeading: 'كيف تحذف الأداة جزءًا من التسجيل',
            intro: [
                'هذه الأداة عكس «القص» العادي: القص يحتفظ بالجزء المحدد، أما هنا فتحدد بداية الجزء الذي تريد حذفه ونهايته بالثواني، فيُزال هذا الجزء ويُربط ما قبله بما بعده في ملف واحد. مثال: بداية 5 ونهاية 10 تحذف الثواني من الخامسة إلى العاشرة، وتبقي بقية التسجيل متصلة.',
                'اختر الملف الصوتي، واكتب الوقتين (الخطوة 0.1 ثانية، والحد الأعلى 86400 ثانية)، ثم اضغط «احذف مقطعًا». ينفَّذ كل شيء داخل متصفحك، والناتج ملف WAV باسم adawaty-cut-audio.wav. إن كنت تريد الاحتفاظ بجزء بدل حذفه فاستخدم أداة قص الملفات الصوتية.',
            ],
            sections: [
                {
                    heading: 'طريقة الحذف',
                    ordered: true,
                    items: [
                        'اختر الملف الصوتي.',
                        'اكتب «بداية الجزء المطلوب حذفه» بالثواني، فإذا أردت الحذف من الثانية 5 اكتب 5.',
                        'اكتب «نهاية الجزء المطلوب حذفه» بالثواني.',
                        'اضغط «احذف مقطعًا»، ثم نزّل الملف واستمع إليه.',
                    ],
                },
                {
                    heading: 'متى تستخدمه',
                    items: [
                        'حذف فقرة خاطئة أو سعال أو فترة صمت طويلة من منتصف تسجيل.',
                        'إزالة إعلان أو مقدمة في وسط ملف صوتي.',
                        'تنظيف تسجيل صوتي لمحاضرة أو بودكاست قبل نشره.',
                    ],
                },
                {
                    heading: 'الصيغ والحدود',
                    items: [
                        'المدخلات: MP3 وWAV وOGG وM4A وAAC وFLAC وOPUS وWebM، بشرط أن يفك متصفحك ترميزها. الناتج WAV غير مضغوط.',
                        'تُرفض القيم إذا كانت النهاية قبل البداية أو بعد مدة الملف، وتظهر رسالة بمدة الملف الفعلية. ولا يمكن حذف التسجيل بالكامل.',
                        'يُحذف جزء واحد في كل مرة؛ كرر العملية لحذف أجزاء أخرى.',
                        'لا يوجد تلاشٍ (Fade) عند نقطة الوصل، فقد تُسمع نقرة خفيفة. لإضافة تلاشٍ استخدم أداة Fade In وFade Out.',
                        'الأوقات تُكتب بالثواني (مثل 62.5)، وليس بصيغة دقائق:ثواني.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحذف جزءًا من منتصف ملف صوتي؟',
                    a: 'اختر الملف، واكتب بداية الجزء ونهايته بالثواني، ثم اضغط «احذف مقطعًا». يُزال الجزء ويُربط ما قبله بما بعده في ملف WAV واحد.',
                },
                {
                    q: 'ما الفرق بين هذه الأداة وأداة القص؟',
                    a: 'القص يحتفظ بالجزء الذي تحدده ويحذف الباقي، أما هذه الأداة فتحذف الجزء الذي تحدده وتبقي الباقي متصلًا.',
                },
                {
                    q: 'بأي وحدة أكتب الوقت؟',
                    a: 'بالثواني، ويمكن استخدام كسر عشري بخطوة 0.1 مثل 12.5. لا تكتب الوقت بصيغة دقائق:ثواني، بل حوّله إلى ثوانٍ (1:05 تعني 65).',
                },
                {
                    q: 'لماذا ظهرت رسالة أن مدة الملف أقل؟',
                    a: 'لأن وقت النهاية الذي كتبته بعد نهاية التسجيل. تذكر الرسالة المدة الفعلية بالثواني فاضبط النهاية عليها.',
                },
                {
                    q: 'هل أسمع نقرة عند نقطة الوصل؟',
                    a: 'قد يحدث ذلك لأن الأداة تربط الجزءين مباشرة دون تلاشٍ. إن ظهرت نقرة فاختر نقطتي قص عند لحظة صمت، أو أضف تلاشيًا بأداة Fade In وFade Out.',
                },
            ],
        },
        en: {
            title: 'Cut Out Part of an Audio File Online and Join the Rest | Adawaty',
            description: 'Remove the section between two times, in seconds, from any audio recording and join what remains into one WAV file. Runs in your browser; the file is not uploaded.',
            h1: 'Cut a Section Out of an Audio Recording',
            introHeading: 'How the audio cutter removes a section',
            intro: [
                'This is the opposite of ordinary trimming. Trimming keeps the part you select; here you enter the start and end, in seconds, of the part you want removed, and the tool deletes it and joins what came before with what came after into one file. For example, a start of 5 and an end of 10 removes seconds 5 to 10 and leaves the rest of the recording continuous.',
                'Choose the audio file, type the two times (in steps of 0.1 second, up to 86400 seconds), and click Cut a segment. Everything runs inside your browser, and the result is a WAV file named adawaty-cut-audio.wav. If you want to keep a section instead of removing it, use the Audio Trimmer.',
            ],
            sections: [
                {
                    heading: 'How to cut a section out',
                    ordered: true,
                    items: [
                        'Choose the audio file.',
                        'Type the Start of the part to remove, in seconds. To start at 5 seconds, type 5.',
                        'Type the End of the part to remove, in seconds.',
                        'Click Cut a segment, then download the file and listen to it.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Remove a wrong sentence, a cough or a long silence from the middle of a recording.',
                        'Cut an ad or an intro out of the middle of an audio file.',
                        'Clean up a lecture or podcast recording before publishing it.',
                    ],
                },
                {
                    heading: 'Formats and limits',
                    items: [
                        'Input: MP3, WAV, OGG, M4A, AAC, FLAC, OPUS and WebM, as long as your browser can decode them. The output is an uncompressed WAV.',
                        'The values are rejected if the end is before the start or past the length of the file, with a message that shows the file\'s real length. You also cannot remove the whole recording.',
                        'One section is removed per run; repeat the process to remove more.',
                        'There is no fade at the join, so you may hear a faint click. To add a fade, use the Audio Fade In and Fade Out tool.',
                        'Times are typed in seconds (such as 62.5), not as minutes:seconds.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I delete a part from the middle of an audio file?',
                    a: 'Choose the file, type the start and end of the part in seconds and click Cut a segment. The part is removed and what came before it is joined to what came after it in one WAV file.',
                },
                {
                    q: 'What is the difference between this tool and the Audio Trimmer?',
                    a: 'Trimming keeps the part you select and discards the rest. This tool discards the part you select and keeps the rest joined together.',
                },
                {
                    q: 'What unit do I use for the time?',
                    a: 'Seconds, with decimals in steps of 0.1 such as 12.5. Do not use minutes:seconds; convert it to seconds first (1:05 is 65).',
                },
                {
                    q: 'Why does it say the file is only a certain number of seconds long?',
                    a: 'Because the end time you typed is after the end of the recording. The message gives the real length in seconds, so set the end to that or less.',
                },
                {
                    q: 'Will I hear a click at the join?',
                    a: 'Possibly, because the two parts are joined directly with no fade. If you hear a click, choose cut points at a moment of silence, or add a fade with the Audio Fade In and Fade Out tool.',
                },
            ],
        },
    },

    'gif-compressor': {
        ar: {
            title: 'ضغط صور GIF المتحركة أونلاين وتقليل حجمها | أدواتي',
            description: 'قلّل حجم GIF متحرك بخفض معدل الإطارات من 5 إلى 30 إطارًا في الثانية وتقليل الألوان إلى 128 لونًا مع بقاء الحركة. يعمل في متصفحك دون رفع الملف.',
            h1: 'ضغط GIF المتحرك وتقليل حجمه',
            introHeading: 'كيف تضغط الأداة ملف GIF',
            intro: [
                'اختر ملف GIF متحركًا واضبط «الإطارات في الثانية» بين 5 و30 (القيمة الافتراضية 15)، ثم اضغط «اضغط GIF». تعيد الأداة بناء الصورة بعدد الإطارات الذي اخترته وبلوحة ألوان من 128 لونًا كحد أقصى مع تمويه نقطي (Bayer dithering) يخفف ظهور التدرجات، وتجعل الحركة تتكرر بلا نهاية. الناتج ملف GIF باسم الأصل متبوعًا بـ compressed، ويعرض لك حجمه بالكيلوبايت.',
                'كلما قلّ عدد الإطارات في الثانية صغر الملف لكن الحركة صارت أقل سلاسة. أبعاد الصورة بالبكسل لا تتغير، فإن أردت تقليلها أكثر استخدم أداة تغيير أبعاد GIF. المعالجة تتم داخل متصفحك بمحرك FFmpeg، ولا يُرفع الملف.',
            ],
            sections: [
                {
                    heading: 'طريقة الضغط',
                    ordered: true,
                    items: [
                        'اختر ملف GIF (امتداده .gif).',
                        'حدّد «الإطارات في الثانية»: 10 إلى 15 تعطي توازنًا جيدًا بين السلاسة والحجم لأغلب الصور.',
                        'اضغط «اضغط GIF» وانتظر، فقد تطول المعالجة مع الصور الطويلة.',
                        'قارن الحجم الظاهر بالأصل ثم نزّل الملف.',
                    ],
                },
                {
                    heading: 'متى تستخدمها',
                    items: [
                        'تصغير GIF لإرساله في تطبيق مراسلة أو بريد أو رفعه إلى موقع له حد للحجم.',
                        'تخفيف صور GIF المستخدمة في صفحة ويب لتسريع تحميلها.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'المدخل ملف بامتداد .gif فقط، والناتج GIF.',
                        'تُقلَّل الألوان إلى 128 لونًا، فقد تظهر حبيبات أو تدرجات متقطعة في الصور الغنية بالألوان.',
                        'لا يُغيَّر مقاس الصورة، فالوفر يأتي من خفض الإطارات والألوان فقط.',
                        'إن كان ملف GIF محسّنًا مسبقًا بشدة، فقد يخرج الناتج أكبر منه أو بنفس حجمه؛ قارن قبل الاستبدال.',
                        'ملفات GIF الطويلة جدًا أو كبيرة الأبعاد قد تستهلك ذاكرة المتصفح وتستغرق وقتًا.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أصغّر حجم ملف GIF؟',
                    a: 'اختر الملف، وخفّض «الإطارات في الثانية» (مثلًا إلى 10-15)، ثم اضغط «اضغط GIF». تعاد كتابة الملف بإطارات أقل ولوحة من 128 لونًا، فيصغر حجمه.',
                },
                {
                    q: 'هل تتوقف الحركة بعد الضغط؟',
                    a: 'لا. تبقى الصورة متحركة وتتكرر بلا نهاية، لكن قد تقل سلاسة الحركة إذا خفضت عدد الإطارات.',
                },
                {
                    q: 'هل تتغير أبعاد الصورة؟',
                    a: 'لا، تبقى الأبعاد كما هي. لتصغيرها استخدم أداة تغيير أبعاد GIF ثم اضغط الناتج.',
                },
                {
                    q: 'ما أقل عدد إطارات يمكن اختياره؟',
                    a: 'القيمة بين 5 و30 إطارًا في الثانية، والافتراضية 15. القيمة 5 تعطي أصغر حجم لكن حركة متقطعة.',
                },
                {
                    q: 'لماذا لم يصغر الملف أو كبر؟',
                    a: 'قد يكون الـ GIF محسّنًا بالفعل، أو أن معدل إطاراته الأصلي أقل من القيمة التي اخترتها. جرّب خفض عدد الإطارات أو غيّر الأبعاد بأداة تغيير أبعاد GIF.',
                },
            ],
        },
        en: {
            title: 'GIF Compressor: Reduce Animated GIF File Size Online | Adawaty',
            description: 'Make an animated GIF smaller by lowering the frame rate (5 to 30 fps) and cutting colors to 128, while keeping the animation. Runs in your browser; no upload.',
            h1: 'Compress an Animated GIF',
            introHeading: 'How the GIF compressor works',
            intro: [
                'Choose an animated GIF, set Frames per second between 5 and 30 (15 by default) and click Compress GIF. The tool rebuilds the animation at the frame rate you picked with a palette of at most 128 colors and Bayer dithering to soften banding, and makes it loop forever. The result is a GIF named after the original with -compressed added, and its size in kilobytes is shown.',
                'The fewer frames per second, the smaller the file, but the less smooth the motion. The width and height in pixels are not changed; to reduce them as well, use the GIF Resizer. Processing runs inside your browser with FFmpeg, and the file is not uploaded.',
            ],
            sections: [
                {
                    heading: 'How to compress a GIF',
                    ordered: true,
                    items: [
                        'Choose a GIF file (it must end in .gif).',
                        'Set Frames per second: 10 to 15 balances smoothness and size for most animations.',
                        'Click Compress GIF and wait; long animations take longer.',
                        'Compare the size shown with your original and download the file.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Shrink a GIF to send in a messaging app or email, or to upload where there is a size limit.',
                        'Make GIFs on a web page lighter so it loads faster.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The input must be a file ending in .gif, and the output is a GIF.',
                        'Colors are cut to 128, so color-rich animations can show graininess or banding.',
                        'The pixel dimensions are not changed, so the saving comes only from fewer frames and fewer colors.',
                        'If the GIF was already heavily optimized, the result can be the same size or larger; compare before replacing it.',
                        'Very long or very large GIFs can use a lot of browser memory and take a while.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I reduce the size of a GIF?',
                    a: 'Choose the file, lower Frames per second (for example to 10-15) and click Compress GIF. The file is rebuilt with fewer frames and a 128-color palette, which makes it smaller.',
                },
                {
                    q: 'Does the animation stop after compressing?',
                    a: 'No. It stays animated and loops forever, but the motion may look less smooth if you lowered the frame rate.',
                },
                {
                    q: 'Does it change the image dimensions?',
                    a: 'No, the width and height stay the same. To shrink them, use the GIF Resizer and then compress the result.',
                },
                {
                    q: 'What is the lowest frame rate I can choose?',
                    a: 'The value runs from 5 to 30 frames per second, with 15 as the default. 5 gives the smallest file but choppy motion.',
                },
                {
                    q: 'Why did my GIF not get smaller, or even get bigger?',
                    a: 'It may already be optimized, or its original frame rate may be lower than the value you chose. Try a lower frame rate, or change the dimensions with the GIF Resizer.',
                },
            ],
        },
    },

    'image-color-adjuster': {
        ar: {
            title: 'ضبط سطوع وتباين وتشبع الصورة أونلاين | أدواتي',
            description: 'عدّل سطوع الصورة وتباينها وتشبع ألوانها من 0 إلى 200% ونزّل الناتج بصيغة الأصل. يدعم JPG وPNG وWebP ويعمل داخل متصفحك دون رفع الصورة.',
            h1: 'ضبط ألوان وإضاءة الصور',
            introHeading: 'كيف تعدّل الأداة ألوان صورتك',
            intro: [
                'اختر صورة JPG أو PNG أو WebP، وعدّل ثلاث قيم، كل منها من 0 إلى 200 بالمئة: السطوع والتباين وتشبع الألوان. القيمة 100% تعني الصورة الأصلية بلا تغيير. فمثلًا السطوع 120% يفتّح الصورة، والتباين 130% يزيد الفرق بين الفاتح والداكن، والتشبع 0% يحوّل الصورة إلى أبيض وأسود، والتشبع 150% يجعل الألوان أقوى.',
                'بعد الضغط على «طبّق التعديلات» تظهر معاينة الصورة وأبعادها وحجم الملف، وتنزّلها بصيغتها الأصلية باسم الأصل متبوعًا بـ adjusted. تبقى الأبعاد كما هي، والمعالجة تتم داخل متصفحك دون رفع الصورة.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اختر الصورة.',
                        'اكتب قيمة السطوع والتباين والتشبع (100 لكل منها تترك الصورة كما هي).',
                        'اضغط «طبّق التعديلات» وراجع المعاينة.',
                        'إن لم تعجبك النتيجة فعدّل القيم وأعد التطبيق على الصورة الأصلية، ثم نزّل الناتج.',
                    ],
                },
                {
                    heading: 'متى تستخدمها',
                    items: [
                        'تفتيح صورة التُقطت في إضاءة ضعيفة.',
                        'زيادة حيوية ألوان صورة باهتة قبل نشرها.',
                        'تحويل صورة إلى أبيض وأسود بجعل التشبع 0%.',
                    ],
                },
                {
                    heading: 'الصيغ والحدود',
                    items: [
                        'المدخلات: JPG وPNG وWebP. يُحفظ الناتج بصيغة الصورة الأصلية نفسها.',
                        'التعديل بقيم ثابتة تُطبّق على الصورة كلها، فلا يوجد تعديل لمنطقة محددة أو منحنيات أو تعديل للون واحد.',
                        'تعديل الصورة المضغوطة بصيغة JPG يعيد ضغطها، فقد يتغير حجمها قليلًا.',
                        'لتغيير أكثر تفصيلًا استخدم محرر الصور في الموقع.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أزيد سطوع صورة أونلاين؟',
                    a: 'اختر الصورة واكتب قيمة السطوع أعلى من 100 (مثلًا 120) ثم اضغط «طبّق التعديلات». القيمة 100% تعني الصورة الأصلية، والحد الأقصى 200%.',
                },
                {
                    q: 'كيف أحوّل صورة إلى أبيض وأسود بهذه الأداة؟',
                    a: 'اجعل «تشبع الألوان» 0% واترك السطوع والتباين 100%. تفقد الصورة ألوانها وتبقى تدرجات الرمادي.',
                },
                {
                    q: 'ما معنى القيمة 100%؟',
                    a: 'تعني أن الخاصية كما هي في الصورة الأصلية بلا تغيير. أقل من 100 يخفضها وأعلى منها يرفعها، حتى 200%.',
                },
                {
                    q: 'هل تتغير أبعاد الصورة أو صيغتها؟',
                    a: 'لا. تبقى الأبعاد كما هي ويُحفظ الناتج بصيغة JPG أو PNG أو WebP نفسها.',
                },
                {
                    q: 'هل يمكن تعديل جزء من الصورة فقط؟',
                    a: 'لا، التعديلات تُطبَّق على الصورة كلها. لتعديلات موضعية استخدم محرر الصور.',
                },
            ],
        },
        en: {
            title: 'Adjust Image Brightness, Contrast and Saturation Online | Adawaty',
            description: 'Change a picture\'s brightness, contrast and color saturation from 0 to 200% and download it in its original format. JPG, PNG and WebP. Runs in your browser.',
            h1: 'Image Color and Brightness Adjuster',
            introHeading: 'How the tool adjusts your picture',
            intro: [
                'Choose a JPG, PNG or WebP image and set three values, each from 0 to 200 percent: Brightness, Contrast and Saturation. A value of 100% keeps the original. Brightness at 120% lightens the picture, contrast at 130% widens the gap between light and dark, saturation at 0% turns the picture black and white, and saturation at 150% makes colors stronger.',
                'After you click Apply adjustments you see a preview with the dimensions and file size, and you download the picture in its original format, named after the original with -adjusted added. The dimensions stay the same, and the work happens in your browser with no upload.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Choose the image.',
                        'Type the Brightness, Contrast and Saturation values (100 for each leaves the picture as it is).',
                        'Click Apply adjustments and check the preview.',
                        'If you do not like it, change the values and apply again on the original image, then download the result.',
                    ],
                },
                {
                    heading: 'Common uses',
                    items: [
                        'Lighten a photo taken in poor light.',
                        'Add life to the colors of a dull picture before you publish it.',
                        'Turn a picture black and white by setting Saturation to 0%.',
                    ],
                },
                {
                    heading: 'Formats and limits',
                    items: [
                        'Input: JPG, PNG and WebP. The result is saved in the same format as the original.',
                        'The adjustments are fixed values applied to the whole image: there is no local adjustment, curve or single-color control.',
                        'Editing a JPG re-compresses it, so its file size can change a little.',
                        'For more detailed changes, use the Photo Editor on this site.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I make a picture brighter online?',
                    a: 'Choose the image, enter a Brightness value above 100 (for example 120) and click Apply adjustments. 100% is the original, and the maximum is 200%.',
                },
                {
                    q: 'How do I make a picture black and white with this tool?',
                    a: 'Set Saturation to 0% and leave Brightness and Contrast at 100%. The picture loses its colors and keeps only shades of gray.',
                },
                {
                    q: 'What does 100% mean?',
                    a: 'It means the property is the same as in the original image. Below 100 lowers it and above 100 raises it, up to 200%.',
                },
                {
                    q: 'Does it change the picture\'s size or format?',
                    a: 'No. The dimensions stay the same, and the result is saved in the same JPG, PNG or WebP format.',
                },
                {
                    q: 'Can I adjust only part of the picture?',
                    a: 'No, the adjustments apply to the whole image. For local changes use the Photo Editor.',
                },
            ],
        },
    },
};
