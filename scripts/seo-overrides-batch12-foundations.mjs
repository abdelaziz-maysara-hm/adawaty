/** Independently written Arabic/English guides with verified examples. */
export const SEO_OVERRIDES_BATCH12_FOUNDATIONS = {
  "twitter-card-generator": {
    "ar": {
      "title": "مولّد وسوم بطاقة X بصورة كبيرة | أدواتي",
      "description": "اكتب عنوان المشاركة ووصفها ورابط الصورة والحساب للحصول على وسوم Twitter Card من نوع الصورة الكبيرة.",
      "h1": "إعداد بيانات بطاقة مشاركة على X",
      "introHeading": "طريقة العمل",
      "intro": [
        "استخدم النموذج لتجهيز وسوم عنوان الرابط ووصفه وصورته عندما يُشارك على المنصة.",
        "ينتج المولد وسوم Twitter Card كنص؛ لا ينشر الصفحة ولا يجلب الصورة ليتأكد منها."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل العنوان والوصف كما تريد ظهورهما.",
            "اكتب رابط الصورة الكامل واسم الحساب، ثم راجع الوسوم."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "نوع البطاقة الناتج هو summary_large_image.",
            "عنوان A & B يظهر في الخاصية على شكل A &amp; B."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يتأكد المولد من مقاس الصورة أو إمكانية الوصول إليها.",
            "الوسوم لا تضمن أن المنصة ستعرض المعاينة كما هي."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل اسم الوسم يبدأ بـ X؟",
          "a": "لا، الناتج يستخدم الأسماء التي تبدأ بـ twitter:."
        },
        {
          "q": "هل أستطيع رفع ملف صورة؟",
          "a": "أدخل رابطًا كاملًا للصورة بدل رفع ملف."
        },
        {
          "q": "هل المولد ينشر على الحساب؟",
          "a": "لا، يعطي شيفرة الوسوم فقط."
        },
        {
          "q": "هل يغير نوع البطاقة؟",
          "a": "النوع في هذه الأداة ثابت للصورة الكبيرة."
        }
      ]
    },
    "en": {
      "title": "Generate a Large-Image Card for X | Adawaty",
      "description": "Build the Twitter Card meta tags for a large-image link preview from a title, description, image URL and site handle.",
      "h1": "Prepare share metadata for a large-image card",
      "introHeading": "What this tool does",
      "intro": [
        "Fill in what the page should suggest for its link preview on X. The generator returns HTML text that you can review and place in the page head.",
        "The generated markup uses the twitter: namespace and the large-image card type. No social account is connected."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the text shown in the example card.",
            "Supply an absolute image URL and your site handle, then copy the output."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The card type is summary_large_image.",
            "A & B becomes A &amp; B inside the title attribute."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The generator does not inspect image dimensions or fetch the image.",
            "The platform decides whether and how to show a preview."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why are tags named twitter rather than X?",
          "a": "The output follows the Twitter Card tag names."
        },
        {
          "q": "Can I upload an image here?",
          "a": "No, enter its complete URL."
        },
        {
          "q": "Does it share a post?",
          "a": "No. It generates meta tags only."
        },
        {
          "q": "Can I choose a smaller card?",
          "a": "Not with this generator; its card type is fixed."
        }
      ]
    }
  },
  "meta-tag-generator": {
    "ar": {
      "title": "توليد وسوم HTML للعنوان والوصف وrobots | أدواتي",
      "description": "جهّز وسوم عنوان الصفحة ووصفها وkeywords وrobots، واقرأ عدّاد أحرف العنوان والوصف قبل نسخها.",
      "h1": "إنشاء مقتطف بيانات الصفحة",
      "introHeading": "طريقة العمل",
      "intro": [
        "اكتب عنوانًا يصف صفحة واحدة ووصفًا موجزًا لها. تُرتّب الأداة هذه القيم في وسوم نصية للنسخ.",
        "راجع اختيار robots بعناية؛ هو جزء من المقتطف ولا يغير إعدادًا في موقعك تلقائيًا."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل العنوان والوصف والكلمات المفتاحية.",
            "اختر صيغة robots ثم انسخ المقتطف بعد مراجعته."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "العنوان A & B يُرمّز داخل الوسم إلى A &amp; B.",
            "اختيار noindex,follow يضعه بقيمة وسم robots."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "العدّاد يعرض أحرف المدخل ولا يحاكي العرض بالبكسل.",
            "لا يعني إنشاء keywords أو أي وسم ضمان الفهرسة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يغيّر عنوان صفحتي تلقائيًا؟",
          "a": "لا، انسخ الكود إلى قالب الصفحة بنفسك."
        },
        {
          "q": "هل يمكن إبقاء الروابط مع noindex؟",
          "a": "يتوفر اختيار noindex,follow."
        },
        {
          "q": "لماذا تظهر &amp;؟",
          "a": "لتمثيل & داخل HTML."
        },
        {
          "q": "هل يكتب نص الوصف بدلًا مني؟",
          "a": "لا، يضع المدخل الذي كتبته داخل الوسم."
        }
      ]
    },
    "en": {
      "title": "Generate Title, Description and Robots Tags | Adawaty",
      "description": "Create a title element and description, keywords and robots meta tags. Read input character counts alongside the snippets.",
      "h1": "Generate page metadata from your own text",
      "introHeading": "What this tool does",
      "intro": [
        "Write a page title and description first. The tool places them inside markup and escapes special characters for the generated HTML.",
        "The form also includes keywords and a small set of robots directives. Review the result before using it in a page template."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the title, description and optional wording for keywords according to your template.",
            "Choose a robots directive and copy the generated text."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A & B becomes A &amp; B inside the title element.",
            "Selecting noindex,follow writes that value in the robots tag."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The character counter does not assess available visual width.",
            "The snippet does not modify your site or guarantee search indexing."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does this draft the description?",
          "a": "No, it formats your input as a tag."
        },
        {
          "q": "Can I use noindex with follow?",
          "a": "Yes, that option is available."
        },
        {
          "q": "Why are ampersands escaped?",
          "a": "So they are represented literally in HTML."
        },
        {
          "q": "Does it publish changes automatically?",
          "a": "No. You add the snippet yourself."
        }
      ]
    }
  },
  "open-graph-generator": {
    "ar": {
      "title": "مولّد وسوم Open Graph لمشاركة رابط | أدواتي",
      "description": "أنشئ og:title وog:description وog:url وog:image باستخدام عنوان الصفحة ووصفها ورابطي الصفحة والصورة.",
      "h1": "إعداد بيانات المشاركة باستخدام Open Graph",
      "introHeading": "طريقة العمل",
      "intro": [
        "عند تجهيز معاينة مشاركة لرابط، يمكنك وضع نصها وصورتها في مجموعة وسوم Open Graph.",
        "تعرض الأداة الوسوم كنص قابل للنسخ، وتعيّن النوع website في كل نتيجة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب عنوان المشاركة ووصفها.",
            "ألصق عنوان الصفحة ورابط الصورة كاملين ثم ولّد المقتطف."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "العنوان A & B ينتج A &amp; B داخل og:title.",
            "الرابط الذي يحتوي x=1&y=2 يُكتب بقيمة HTML مرمّزة داخل og:url."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الأداة لا تتحقق من عرض المعاينة على منصة معينة.",
            "لا يمكن تغيير نوع og:type من هذا النموذج."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يشترط رابط صورة مطلق؟",
          "a": "أدخل رابطًا كاملًا مثل HTTPS."
        },
        {
          "q": "هل المولد يرفع الصورة؟",
          "a": "لا، يستخدم عنوانها فقط."
        },
        {
          "q": "أين أضع الوسوم؟",
          "a": "راجعها ثم ضعها في بيانات رأس الصفحة."
        },
        {
          "q": "هل تضمن حجم المعاينة؟",
          "a": "لا، شكلها يتبع المنصة."
        }
      ]
    },
    "en": {
      "title": "Open Graph Meta Tag Generator for Link Previews | Adawaty",
      "description": "Generate Open Graph metadata from a page title, description, absolute URL and image URL. The result is HTML text.",
      "h1": "Prepare Open Graph metadata for a shared page",
      "introHeading": "What this tool does",
      "intro": [
        "Enter how you want the page described when a link is shared. Supply both the destination URL and the URL of its social image.",
        "The generator returns website-type Open Graph markup for review without posting anything."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter a title and description for the preview.",
            "Paste full page and image URLs and copy the generated tags."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A & B is escaped to A &amp; B in og:title.",
            "A page URL with x=1&y=2 is escaped inside its og:url attribute."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The og:type value is fixed to website.",
            "It does not test image delivery or guarantee that a social service will use the tags."
          ]
        }
      ],
      "faq": [
        {
          "q": "Do I give the image file itself?",
          "a": "No, supply an absolute URL."
        },
        {
          "q": "Where do I put the markup?",
          "a": "Review it before placing it in the document head."
        },
        {
          "q": "Does it change my website?",
          "a": "No. It only generates text."
        },
        {
          "q": "Can I choose a different type?",
          "a": "Not with this form."
        }
      ]
    }
  },
  "robots-txt-generator": {
    "ar": {
      "title": "توليد ملف robots.txt لمسارات تختارها | أدواتي",
      "description": "جهّز قواعد زحف عامة ومسارات Disallow مع عنوان خريطة الموقع. راجع الملف قبل نشره.",
      "h1": "تجهيز مسودة robots.txt",
      "introHeading": "طريقة العمل",
      "intro": [
        "اكتب أصل موقعك ثم المسارات التي تريد منع برامج الزحف المتوافقة من طلبها. يجمع المولد القواعد في نص واحد.",
        "لا تعتبر robots.txt تصريحًا بالحماية أو آليةً لمنع وصول الزائر إلى مسار حساس."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل رابط أصل الموقع واتركه بلا مسار فرعي لخريطة الجذر.",
            "اكتب مسارًا في كل سطر وراجع عنوان Sitemap."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "السطر admin/ يصبح Disallow: /admin/.",
            "أصل https://example.test/ يولّد https://example.test/sitemap.xml."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "خريطة الموقع تُحسب بالنسبة للرابط المدخل؛ تحقق من المسار المنشور.",
            "هذا الملف لا يحمي صفحات خاصة أو يحذفها من نتائج البحث تلقائيًا."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يجب بدء كل مسار بشرطة مائلة؟",
          "a": "المولد يضيفها عند غيابها."
        },
        {
          "q": "هل يحمي المسار من الزوار؟",
          "a": "لا. استخدم صلاحيات الوصول لذلك."
        },
        {
          "q": "هل تظهر قاعدة لكل برامج الزحف؟",
          "a": "نعم، User-agent: * في هذا النموذج."
        },
        {
          "q": "هل يرفع الملف؟",
          "a": "لا، يعطي مسودة نصية فقط."
        }
      ]
    },
    "en": {
      "title": "Robots.txt Generator with Disallow Paths | Adawaty",
      "description": "Draft general crawler rules and a sitemap location. Enter one disallowed path per line, then check the text before publishing.",
      "h1": "Draft robots.txt rules for a website",
      "introHeading": "What this tool does",
      "intro": [
        "Start with your site origin and list the paths you want cooperating crawlers to avoid. The generator places them under one wildcard user-agent group.",
        "Review the output carefully: crawl instructions are not access restrictions and do not make paths private."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Use the site origin for a root sitemap URL.",
            "Enter one exclusion per line and check the generated text."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Entering admin/ creates Disallow: /admin/.",
            "Entering https://example.test/ produces a sitemap at /sitemap.xml on that host."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The sitemap URL is resolved relative to the supplied URL.",
            "Disallow is not a substitute for authentication or a guarantee of removal from search."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does each path need a leading slash?",
          "a": "The generator adds one when it is missing."
        },
        {
          "q": "Does it privatize a path?",
          "a": "No. Access control is separate."
        },
        {
          "q": "Can I configure separate crawler groups?",
          "a": "Not in this form; it uses User-agent: *."
        },
        {
          "q": "Does it upload the file?",
          "a": "No. Review and publish the text yourself."
        }
      ]
    }
  },
  "canonical-tag-generator": {
    "ar": {
      "title": "مولّد وسم Canonical لعنوان الصفحة | أدواتي",
      "description": "أنشئ سطر rel=canonical من عنوان كامل، مع ترميز علامات الاستعلام داخل HTML. لا تعدّل الأداة الصفحة.",
      "h1": "صياغة رابط Canonical لنسخة مفضلة",
      "introHeading": "طريقة العمل",
      "intro": [
        "أدخل عنوان النسخة المعتمدة من صفحة، وسيكتب المولد عنصر الرابط الذي يشير إليها.",
        "المولد لا يقارن الصفحات ولا يختار النسخة نيابة عنك؛ قد تختلف الصفحة المستهدفة باختلاف تصميم الموقع."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق الرابط المطلق المراد الإشارة إليه.",
            "انسخ وسم الرابط بعد التأكد من عنوان الوجهة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "المعاملان x=1&y=2 يظهر بينهما &amp; في الخاصية.",
            "رابط HTTPS بمنفذ 443 لا يحتاج ظهور المنفذ في المقتطف."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يزيل المولد معاملات الاستعلام تلقائيًا.",
            "وجود الوسم لا يحول الزائر إلى العنوان الآخر."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يختار العنوان الأفضل؟",
          "a": "لا، أنت تقدم العنوان المعتمد."
        },
        {
          "q": "هل يسقط كل المعاملات؟",
          "a": "لا؛ يمكن أن تبقى في رابط الإدخال."
        },
        {
          "q": "هل هو تحويل 301؟",
          "a": "لا، الناتج عنصر رابط في HTML."
        },
        {
          "q": "هل يمكن إدخال مسار فقط؟",
          "a": "استخدم عنوانًا مطلقًا."
        }
      ]
    },
    "en": {
      "title": "Canonical Link Tag Generator | Adawaty",
      "description": "Create one rel=canonical link element from an absolute URL. The result escapes special characters for the href attribute.",
      "h1": "Write a canonical hint for a preferred URL",
      "introHeading": "What this tool does",
      "intro": [
        "Use this generator once you have chosen the preferred address for a page. It formats that address as an HTML canonical link.",
        "It does not decide which URLs are equivalent, test the destination or edit your site."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the full preferred URL.",
            "Copy the link element after verifying the destination."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A query with x=1&y=2 appears with &amp; inside the HTML attribute.",
            "An explicit standard HTTPS port may be omitted during URL normalization."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The generator does not strip query parameters for you.",
            "A canonical link is not an HTTP redirect."
          ]
        }
      ],
      "faq": [
        {
          "q": "Will it select a canonical URL?",
          "a": "No, pass the URL you already selected."
        },
        {
          "q": "Does it remove tracking parameters?",
          "a": "No. Review the URL before entering it."
        },
        {
          "q": "Can I supply only a path?",
          "a": "Use an absolute URL."
        },
        {
          "q": "Does the output redirect visitors?",
          "a": "No. It is metadata, not a redirect."
        }
      ]
    }
  },
  "serp-snippet-preview": {
    "ar": {
      "title": "معاينة عنوان ووصف نتيجة البحث كنص | أدواتي",
      "description": "راجع عنوان الصفحة والرابط والوصف مع عدد المحارف. النموذج معاينة نصية ولا يتنبأ بما سيظهر في Google.",
      "h1": "مراجعة نص مقتطف البحث قبل نشره",
      "introHeading": "طريقة العمل",
      "intro": [
        "إذا أردت قراءة العنوان والرابط والوصف معًا، يعرضها النموذج في ثلاثة أسطر لتلاحظ التكرار أو النقص.",
        "الأرقام بجانب العنوان والوصف مرجع للتحرير، وليست قياسًا لعرض النتيجة على شاشة معينة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب العنوان والوصف كما تريد مراجعتهما.",
            "أدخل رابطًا كاملًا وشغّل المعاينة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "Tool guide يظهر في سطر مستقل قبل عنوان الصفحة.",
            "Simple notes. مسجل بـ13 محرفًا في العداد."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يعاين البكسلات أو الخط الفعلي في نتائج البحث.",
            "لا يضمن أن محرّك البحث يستخدم العنوان أو الوصف المكتوب."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يعرض بيانات من صفحتي المنشورة؟",
          "a": "لا، يستعمل النص الذي أدخلته."
        },
        {
          "q": "هل يقيس عرض البكسل؟",
          "a": "لا، يعرض عدد المحارف."
        },
        {
          "q": "هل يجبر محرك البحث على استخدام النص؟",
          "a": "لا؛ المعاينة للتدقيق فقط."
        },
        {
          "q": "هل أكتب رابطًا نسبيًا؟",
          "a": "أدخل عنوانًا مطلقًا."
        }
      ]
    },
    "en": {
      "title": "Search Snippet Text Preview and Character Counts | Adawaty",
      "description": "Review a title, URL and description as a text snippet with character counts. This is not a live Google rendering.",
      "h1": "Read your proposed search snippet together",
      "introHeading": "What this tool does",
      "intro": [
        "Enter the three parts you are reviewing to get a simple text layout. It makes it easier to read the title and description as a pair.",
        "The counters give editorial reference lengths. The tool does not replicate a search results page or measure rendered pixels."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter your proposed title and description.",
            "Add the full page URL, then generate the preview."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Tool guide is shown on its own line above the URL.",
            "Simple notes. registers 13 description characters."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It is not a prediction of search-engine wording.",
            "Reference character counts are not device-specific display limits."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it read my live website?",
          "a": "No, it uses what you type."
        },
        {
          "q": "Does it predict truncation on mobile?",
          "a": "No; it does not measure pixel width."
        },
        {
          "q": "Will the search result look exactly like it?",
          "a": "No, this is an editing preview."
        },
        {
          "q": "Does it support a relative URL?",
          "a": "Use the full URL."
        }
      ]
    }
  },
  "wcag-contrast-checker": {
    "ar": {
      "title": "حساب نسبة تباين لونين للنص العادي | أدواتي",
      "description": "قارن لون النص والخلفية من قيم HEX. تعرض الأداة نسبة التباين وتصنيفًا مبدئيًا للنص العادي لا تدقيقًا للموقع كله.",
      "h1": "التحقق من التباين بين لون النص والخلفية",
      "introHeading": "طريقة العمل",
      "intro": [
        "اكتب لونين ثابتين لحساب التباين بينهما بدل تقديره من مظهر شاشة واحدة.",
        "يُحسب تقييم النص العادي من النسبة قبل تقريب عرضها إلى منزلتين عشريتين؛ ولا يقيس التصميم كله."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل رمز لون النص ورمز الخلفية.",
            "اقرأ النسبة والتقييم ثم اختبر اللون في التصميم."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الأسود #000 على الأبيض #fff يعطي 21.00:1.",
            "الرمادي #777777 على الأبيض يعطي 4.48:1 ويُعلّم كغير ناجح للنص العادي."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تستنتج مطابقة صفحة كاملة من لونين منفردين.",
            "خلفيات الصور والشفافية تحتاج معرفة اللون النهائي خلف النص."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يقيّم النص الكبير مستقلاً؟",
          "a": "لا، التصنيف في هذه الأداة للنص العادي."
        },
        {
          "q": "هل أحتاج إلى وصف اللون كتابة؟",
          "a": "أدخل رمز HEX لكل لون."
        },
        {
          "q": "هل تتغيّر النسبة بتبديل اللونين؟",
          "a": "لا، تعتمد على فرق الإضاءة النسبية."
        },
        {
          "q": "ماذا عن الخلفية المتدرجة؟",
          "a": "اختبر المناطق الفعلية التي يظهر عليها النص."
        }
      ]
    },
    "en": {
      "title": "Check Contrast Between Two HEX Colors | Adawaty",
      "description": "Measure the contrast ratio between foreground and background colors. See the tool’s normal-text label without assuming whole-page compliance.",
      "h1": "Measure foreground and background contrast",
      "introHeading": "What this tool does",
      "intro": [
        "Enter the two solid colors you want to compare. The result shows the ratio and the calculator’s plain-text rating.",
        "The label uses the unrounded ratio while the display is rounded to two decimal places. A passing pair does not certify the whole page."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the foreground and background HEX colors.",
            "Read the ratio and check the actual design where the colors appear."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Black #000 on white #fff gives 21.00:1.",
            "Gray #777777 on white gives 4.48:1, flagged for normal text."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The rating is for normal text, not every use case.",
            "Photos and translucent overlays may require measuring the final composited color."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it separately score large text?",
          "a": "No; it labels normal-text contrast only."
        },
        {
          "q": "Are named colors accepted?",
          "a": "Enter HEX values in this checker."
        },
        {
          "q": "Does swapping the colors change the ratio?",
          "a": "No, the ratio uses brighter versus darker luminance."
        },
        {
          "q": "Is this an accessibility audit?",
          "a": "No, it checks only the two colors you provide."
        }
      ]
    }
  },
  "color-tint-shade-generator": {
    "ar": {
      "title": "تفتيح أو تغميق لون HEX بنسبة تحددها | أدواتي",
      "description": "امزج لون HEX مع الأبيض للتفتيح أو الأسود للتغميق، واحصل على اللون الناتج لدرجات لوحة الألوان.",
      "h1": "صنع درجة أفتح أو أغمق من لون",
      "introHeading": "طريقة العمل",
      "intro": [
        "اختر التفتيح لتحريك القنوات نحو الأبيض أو التغميق لتحريكها نحو الأسود.",
        "تحدد النسبة المسافة التي يقطعها اللون نحو الطرف المختار. الناتج رمز لون بسيط للنسخ."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل اللون الأساسي بصيغة HEX.",
            "اختر تفتيحًا أو تغميقًا واضبط النسبة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "تفتيح #000000 بنسبة 50% يعطي #808080.",
            "تغميق #ffffff بنسبة 25% يعطي #BFBFBF."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "هذه مزاوجة للقنوات وليست ضبطًا لتباين النص.",
            "النتيجة ليست مجموعة ألوان تلقائية أو لونًا شفافًا."
          ]
        }
      ],
      "faq": [
        {
          "q": "ماذا تفعل 0%؟",
          "a": "لا تقرب اللون من الأبيض أو الأسود."
        },
        {
          "q": "هل يضيف شفافية؟",
          "a": "لا، الناتج لون HEX عادي."
        },
        {
          "q": "ما الفرق بين الخيارين؟",
          "a": "التفتيح نحو الأبيض والتغميق نحو الأسود."
        },
        {
          "q": "هل يفحص ملاءمة اللون لنص صغير؟",
          "a": "لا؛ افحص تباين اللون مع خلفيته على حدة."
        }
      ]
    },
    "en": {
      "title": "Create a Lighter Tint or Darker Shade from HEX | Adawaty",
      "description": "Blend a HEX color toward white or black by a chosen percentage. Copy the new shade or tint value for a palette.",
      "h1": "Adjust a color toward white or black",
      "introHeading": "What this tool does",
      "intro": [
        "Choose a tint to move the color toward white, or a shade to move it toward black. The percentage controls how far to move each channel.",
        "The tool returns one hex color suitable for copying alongside the original in a design palette."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the starting HEX color.",
            "Choose tint or shade, enter a percentage, and copy the output."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Tinting #000000 by 50% yields #808080.",
            "Shading #ffffff by 25% yields #BFBFBF."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The calculation blends RGB channels, not perceived brightness.",
            "It does not verify contrast or generate a whole palette."
          ]
        }
      ],
      "faq": [
        {
          "q": "What does zero percent do?",
          "a": "It leaves the starting color unchanged."
        },
        {
          "q": "Does it add transparency?",
          "a": "No, it returns a plain HEX color."
        },
        {
          "q": "Which mode uses black?",
          "a": "Shade moves toward black."
        },
        {
          "q": "Does it check text readability?",
          "a": "No. Compare the colors with a contrast checker separately."
        }
      ]
    }
  },
  "css-glassmorphism-generator": {
    "ar": {
      "title": "مولد CSS لخلفية زجاجية ضبابية | أدواتي",
      "description": "أنشئ قاعدة لخلفية بيضاء شبه شفافة مع ضبابية وراء العنصر وتدوير الحواف. راجع الشيفرة قبل لصقها.",
      "h1": "إعداد تأثير زجاجي بلوحة شبه شفافة",
      "introHeading": "طريقة العمل",
      "intro": [
        "يجمع المولد لونًا خلفيًا أبيض ذا شفافية مع ضبابية خلف العنصر وحواف مستديرة.",
        "من الأفضل اختبار التأثير على الخلفية الفعلية، لأن شكل الضبابية يتوقف على ما يظهر وراء اللوحة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل نسبة شفافية الخلفية ومقدار الضبابية بالبكسل.",
            "حدد تدوير الحافة وانسخ قاعدة CSS الناتجة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "القيم 20% و12px و16px تعطي alpha بقيمة 0.20 وضبابية 12px.",
            "عند 50% و0px و8px تظهر الخلفية بألفا 0.50 دون ضبابية فعلية."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "القاعدة تستخدم أبيض ثابتًا للخلفية ولون حد محددًا.",
            "تحتاج تطبيق الصنف على العنصر وفحص دعم المتصفح."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يطمس النص داخل اللوحة؟",
          "a": "الخاصية تُطبّق على ما وراء العنصر، لا النص ذاته."
        },
        {
          "q": "هل يغير لون الحد؟",
          "a": "لا، الحد في القاعدة ثابت."
        },
        {
          "q": "هل ينتج صفحة كاملة؟",
          "a": "لا، قاعدة CSS فقط."
        },
        {
          "q": "هل يمكن جعل الضبابية صفرًا؟",
          "a": "نعم، يمكن إدخال صفر للضبابية."
        }
      ]
    },
    "en": {
      "title": "Glassmorphism CSS Generator for Frosted Panels | Adawaty",
      "description": "Generate CSS for a translucent white panel with backdrop blur, rounded corners and a border. Copy the rule into your stylesheet.",
      "h1": "Build a frosted panel style",
      "introHeading": "What this tool does",
      "intro": [
        "Use the form to set the panel background opacity, how much the backdrop is blurred, and the roundness of the panel’s corners.",
        "The snippet assumes a white translucent panel. Apply its class or adapt the selector, then inspect the actual background and text."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Set the opacity percentage and blur in pixels.",
            "Set the corner radius in pixels and generate the CSS."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "20% opacity, 12px blur and 16px radius write alpha 0.20 and blur(12px).",
            "50% opacity with zero blur gives alpha 0.50 and blur(0px)."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The border and base color are fixed in the generated rule.",
            "The look depends on what sits behind the element and browser support."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does backdrop blur blur the text in the panel?",
          "a": "No, it applies behind the element."
        },
        {
          "q": "Can I tune the border in this form?",
          "a": "No, the generator uses a fixed border."
        },
        {
          "q": "Does it create an HTML page?",
          "a": "No, it returns CSS only."
        },
        {
          "q": "Can I set blur to zero?",
          "a": "Yes, zero is entered as blur(0px)."
        }
      ]
    }
  },
  "css-gradient-generator": {
    "ar": {
      "title": "مولد تدرّج خطي بلونين في CSS | أدواتي",
      "description": "اختر لونين وزاوية للحصول على تعبير linear-gradient جاهز للنسخ. الأداة تولد سطر CSS لا صورة.",
      "h1": "تصميم خلفية بتدرّج خطي",
      "introHeading": "طريقة العمل",
      "intro": [
        "استخدم هذا المولد للحصول على سطر لخلفية تنتقل بين لونين على اتجاه تختاره.",
        "يحفظ المولد قيم اللون التي أدخلتها ويحوّل الزاوية إلى دورة معتادة بين 0 وأقل من 360 درجة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل لون البداية والنهاية بقيم CSS.",
            "حدد الزاوية وانسخ سطر background."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "زاوية 90 مع الأسود والأبيض تنتج linear-gradient(90deg, #000000, #ffffff).",
            "زاوية 360 تظهر على هيئة 0deg في الكود."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "النموذج يتيح لونين فقط دون نقاط إضافية.",
            "ليس مولدًا لتدرج دائري أو ملف صورة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يمكن أن أستخدم RGB بدل HEX؟",
          "a": "يمكن إدخال قيمة لون CSS المدعومة مثل rgb()."
        },
        {
          "q": "هل يضيف لونًا ثالثًا تلقائيًا؟",
          "a": "لا، الناتج مبني على لونين."
        },
        {
          "q": "ما ناتج تغيير الاتجاه؟",
          "a": "يتغير عدد الدرجات في الوسيط الأول."
        },
        {
          "q": "هل أنزّل الصورة الناتجة؟",
          "a": "لا؛ انسخ سطر CSS."
        }
      ]
    },
    "en": {
      "title": "Two-Color CSS Linear Gradient Generator | Adawaty",
      "description": "Enter an angle and two colors to generate a CSS linear-gradient background declaration. Copy the code rather than downloading an image.",
      "h1": "Create a simple angled gradient background",
      "introHeading": "What this tool does",
      "intro": [
        "Choose the start and end colors and the direction to blend them. The generator writes a single CSS background line.",
        "The angle is normalized to a turn for the output. Copy the declaration into a rule on the element you want to style."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the two CSS colors.",
            "Set the direction in degrees, then copy the background line."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "At 90 degrees, black and white give linear-gradient(90deg, #000000, #ffffff).",
            "Entering 360 degrees outputs 0deg."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The form does not add a third color stop.",
            "It produces a linear CSS gradient, not a raster image or radial gradient."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I enter RGB values?",
          "a": "Yes, supported CSS color notation such as rgb() can be used."
        },
        {
          "q": "Does it save a PNG?",
          "a": "No; it returns a CSS line."
        },
        {
          "q": "Why does 360 become zero?",
          "a": "Both angles complete the same turn."
        },
        {
          "q": "Can I add more stops?",
          "a": "Add them yourself in CSS after copying; the tool exposes two colors."
        }
      ]
    }
  },
  "arc-length-calculator": {
    "ar": {
      "title": "حساب طول قوس من نصف القطر والزاوية | أدواتي",
      "description": "حوّل زاوية مركزية بالدرجات ونصف قطر إلى طول القوس على محيط الدائرة. لا تخلط بينه وبين الوتر.",
      "h1": "قياس الجزء المنحني من محيط الدائرة",
      "introHeading": "طريقة العمل",
      "intro": [
        "القوس يتبع محيط الدائرة بدل أن يصل بين الطرفين بخط مستقيم.",
        "تُحوّل الزاوية من درجات إلى راديان داخليًا، ثم تُضرب في نصف القطر."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب نصف القطر بوحدتك المختارة.",
            "أدخل الزاوية المركزية بالدرجات واحسب الطول."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "نصف قطر 10 وزاوية 90° يعطيان طولًا يقارب 15.707963.",
            "نصف قطر 5 وزاوية 180° يعطيان الطول نفسه."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "أدخل نصف القطر لا القطر.",
            "الناتج طول بالوحدة المدخلة، وليس مساحة القطاع."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تُدخل الزاوية بالراديان؟",
          "a": "لا، أدخل الدرجات."
        },
        {
          "q": "كيف أحصل على طول الوتر؟",
          "a": "استخدم حاسبة الوتر للخط المستقيم."
        },
        {
          "q": "هل يحوّل وحدات الطول؟",
          "a": "لا، الناتج بوحدة نصف القطر."
        },
        {
          "q": "هل يعرض مساحة القطاع؟",
          "a": "لا، الناتج طول القوس."
        }
      ]
    },
    "en": {
      "title": "Circle Arc Length from Radius and Angle | Adawaty",
      "description": "Find the length along a circle from its radius and central angle in degrees. The result uses the radius unit.",
      "h1": "Measure distance along a circular arc",
      "introHeading": "What this tool does",
      "intro": [
        "The arc stays on the circle. It differs from a straight chord that joins the same endpoints.",
        "The calculator converts your degree input to radians before multiplying by the radius."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the circle radius.",
            "Enter the central angle in degrees and calculate."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Radius 10 and angle 90° give about 15.707963 units.",
            "Radius 5 and angle 180° give the same arc length."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Use radius, not diameter, as the distance input.",
            "The result measures length, not sector area."
          ]
        }
      ],
      "faq": [
        {
          "q": "Do I enter radians?",
          "a": "No. Enter degrees; the tool converts internally."
        },
        {
          "q": "Will it give chord length?",
          "a": "No, the arc follows the curved path."
        },
        {
          "q": "Which unit is returned?",
          "a": "The unit used for the radius."
        },
        {
          "q": "Does it compute area?",
          "a": "No, it computes arc length only."
        }
      ]
    }
  },
  "arithmetic-sequence-calculator": {
    "ar": {
      "title": "حساب الحد رقم n في متتالية حسابية | أدواتي",
      "description": "أوجد حدًا محددًا من الحد الأول والفرق الثابت ورقم الحد. يصلح للمتتاليات التصاعدية والتنازلية.",
      "h1": "إيجاد حد مفرد من متتالية حسابية",
      "introHeading": "طريقة العمل",
      "intro": [
        "المتتالية الحسابية تزيد أو تنقص بمقدار ثابت بين كل حد والذي يليه.",
        "تعرف الأداة الحد المطلوب دون سرد الحدود السابقة، بإضافة الفرق بعدد الخطوات إلى ما بعد الحد الأول."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب الحد الأول والفرق بين حدين متتاليين.",
            "أدخل موضع الحد المطلوب ابتداءً من 1."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الحد الأول 3 والفرق 4 يعطيان الحد العاشر 39.",
            "الحد الأول 10 والفرق -2 يعطيان الحد الرابع 4."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تجمع الحاسبة الحدود؛ تعطي حدًا واحدًا.",
            "إذا كانت القيم تتغير بعامل ضرب ثابت، فهذه ليست متتالية حسابية."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يمكن أن يكون الفرق سالبًا؟",
          "a": "نعم، لتناقص الحدود."
        },
        {
          "q": "كيف أعيد الحد الأول؟",
          "a": "اكتب 1 لرقم الحد."
        },
        {
          "q": "هل يطبع كل الحدود؟",
          "a": "لا، يعطي الحد تحت الرقم المدخل فقط."
        },
        {
          "q": "هل يطبق على المتتالية الهندسية؟",
          "a": "لا، يجب أن يكون الفرق ثابتًا."
        }
      ]
    },
    "en": {
      "title": "Find the nth Term of an Arithmetic Sequence | Adawaty",
      "description": "Calculate one term from the first term, constant difference and term number. Negative differences are supported.",
      "h1": "Calculate a single term without listing the sequence",
      "introHeading": "What this tool does",
      "intro": [
        "An arithmetic sequence adds a fixed difference at each step. Use this tool when you know the starting term and that difference.",
        "The requested index starts at one, so the first term has no difference added."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the first term and the common difference.",
            "Enter the position of the term you want."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "With first term 3 and difference 4, term 10 is 39.",
            "With first term 10 and difference -2, term 4 is 4."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This is not the sum of the first n terms.",
            "A sequence based on repeated multiplication needs a different formula."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can the difference be negative?",
          "a": "Yes, for a decreasing sequence."
        },
        {
          "q": "Is the index zero-based?",
          "a": "No. The first term has index one."
        },
        {
          "q": "Can it list every term?",
          "a": "No, it returns the requested term."
        },
        {
          "q": "Is a common ratio accepted?",
          "a": "Use a geometric sequence tool for a common ratio."
        }
      ]
    }
  },
  "arithmetic-series-sum-calculator": {
    "ar": {
      "title": "حاسبة مجموع متسلسلة حسابية | أدواتي",
      "description": "اجمع أول عدد من حدود متتالية ذات فرق ثابت بدل جمعها واحدًا واحدًا. أدخل الحد الأول والفرق وعدد الحدود.",
      "h1": "مجموع أول عدد من الحدود الحسابية",
      "introHeading": "طريقة العمل",
      "intro": [
        "هذا حساب مجموع الحدود من البداية. لا يعطي الحد الأخير وحده، حتى إذا كان رقم الحد الأخير هو نفسه عدد الحدود.",
        "يتحدد المجموع من الحد الأول والزيادة أو النقصان الثابت وعدد القيم في المجموع."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب الحد الأول والفرق الثابت.",
            "اكتب عدد الحدود التي تريد جمعها."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "أول عشرة حدود من 3 بفرق 4 مجموعها 210.",
            "الحدود 10 و8 و6 و4 مجموعها 28."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الحاسبة تفترض فرقًا واحدًا بين كل زوج متجاور.",
            "لإيجاد حد معين دون جمع، استخدم حاسبة المتتالية."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يمكن جمع متتالية تنازلية؟",
          "a": "نعم، اكتب فرقًا سالبًا."
        },
        {
          "q": "ماذا لو أريد حدًا واحدًا؟",
          "a": "أدخل عدد حدود 1 أو استخدم حاسبة الحد المطلوب."
        },
        {
          "q": "هل يُحتسب الحد الأول؟",
          "a": "نعم، تبدأ به عملية الجمع."
        },
        {
          "q": "هل يمكن جمع متسلسلة هندسية؟",
          "a": "لا، تحتاج حاسبة أخرى."
        }
      ]
    },
    "en": {
      "title": "Sum the First n Terms of an Arithmetic Series | Adawaty",
      "description": "Calculate the total from the first term, common difference and number of terms. This is the sum, not the nth term.",
      "h1": "Get an arithmetic series total",
      "introHeading": "What this tool does",
      "intro": [
        "When the difference between successive values is fixed, the first term, the difference and the number of terms are enough to compute the sum.",
        "The calculator adds the terms conceptually without making you type each one. It starts at the first term you supply."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the first term and constant difference.",
            "Enter the number of terms to include in the total."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The first ten terms from 3 with difference 4 sum to 210.",
            "For 10, 8, 6 and 4 the sum is 28."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The calculation assumes a single common difference.",
            "Use the sequence calculator when you want one term rather than the sum."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does a negative difference work?",
          "a": "Yes, the series may decrease."
        },
        {
          "q": "Does the sum include the first term?",
          "a": "Yes, start at the first term supplied."
        },
        {
          "q": "Is the last term itself the answer?",
          "a": "No, all selected terms contribute."
        },
        {
          "q": "Can this sum a geometric series?",
          "a": "No, this formula needs a common difference."
        }
      ]
    }
  },
  "chord-length-calculator": {
    "ar": {
      "title": "طول وتر الدائرة من نصف القطر والزاوية | أدواتي",
      "description": "احسب طول الخط المستقيم بين نقطتين على المحيط من نصف القطر والزاوية المركزية التي تقابله.",
      "h1": "قياس الوتر المستقيم في دائرة",
      "introHeading": "طريقة العمل",
      "intro": [
        "الوتر يصل نقطتين من المحيط مباشرة؛ لذلك لا يستخدم نفس حساب المسافة المنحنية على القوس.",
        "تعتمد النتيجة على نصف القطر وجيب نصف الزاوية المركزية."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل نصف القطر.",
            "أدخل الزاوية عند مركز الدائرة بالدرجات."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "نصف قطر 10 وزاوية 60° ينتجان وترًا طوله 10.",
            "نصف قطر 5 وزاوية 180° ينتجان قطرًا طوله 10."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الحاسبة لا تحتاج المسافة على القوس.",
            "أدخل الزاوية المركزية، لا زاوية عند طرف الوتر."
          ]
        }
      ],
      "faq": [
        {
          "q": "ماذا يحدث عند 180 درجة؟",
          "a": "الوتر يمر بالمركز وطوله يساوي القطر."
        },
        {
          "q": "هل النتيجة مساحة؟",
          "a": "لا، طول مستقيم."
        },
        {
          "q": "هل معنى الوتر هو القوس؟",
          "a": "لا، الوتر مستقيم والقوس منحنٍ."
        },
        {
          "q": "هل أدخل الراديان؟",
          "a": "لا، الزاوية بالدرجات."
        }
      ]
    },
    "en": {
      "title": "Circle Chord Length from Radius and Angle | Adawaty",
      "description": "Calculate the straight-line distance between two points on a circle from its radius and the central angle in degrees.",
      "h1": "Find the straight span across a circular arc",
      "introHeading": "What this tool does",
      "intro": [
        "A chord joins two points on the circle directly. It does not follow the curved boundary.",
        "The formula uses twice the radius times the sine of half the central angle."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the radius of the circle.",
            "Enter the angle at the center in degrees and calculate."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Radius 10 at 60° gives a chord of 10 units.",
            "Radius 5 at 180° gives a diameter-length chord of 10 units."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The input angle must be at the center.",
            "The result is not arc length or curved distance."
          ]
        }
      ],
      "faq": [
        {
          "q": "What if the angle is 180 degrees?",
          "a": "The chord passes through the center and equals the diameter."
        },
        {
          "q": "Do I need the arc length?",
          "a": "No, radius and central angle are enough."
        },
        {
          "q": "Will it output an area?",
          "a": "No, chord length is a distance."
        },
        {
          "q": "Do I enter radians?",
          "a": "No. The input uses degrees."
        }
      ]
    }
  },
  "herons-formula-calculator": {
    "ar": {
      "title": "مساحة المثلث بصيغة هيرون من الأضلاع | أدواتي",
      "description": "احسب مساحة مثلث من أطوال أضلاعه الثلاثة دون إدخال ارتفاع أو زاوية. يظهر نصف المحيط بجانب المساحة.",
      "h1": "حساب مساحة مثلث بأطوال أضلاعه فقط",
      "introHeading": "طريقة العمل",
      "intro": [
        "تبدأ صيغة هيرون من نصف المحيط، ثم تحسب المساحة باستخدام الفروق بينه وبين كل ضلع.",
        "تعرض الأداة المساحة ونصف المحيط لتتمكن من مراجعة الحساب."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب أطوال الأضلاع بوحدة واحدة.",
            "احسب واقرأ المساحة بوحدات مربعة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الأضلاع 3 و4 و5 تعطي مساحة 6 ونصف محيط 6.",
            "الأضلاع 6 و8 و10 تعطي مساحة 24 ونصف محيط 12."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يكفي أن يساوي مجموع ضلعين الضلع الثالث.",
            "يجب أن تكون الأطوال موجبة وبنفس الوحدة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل أحتاج قاعدة وارتفاعًا؟",
          "a": "لا؛ الحاسبة تستخدم الأضلاع الثلاثة."
        },
        {
          "q": "ما معنى s؟",
          "a": "نصف مجموع الأطوال."
        },
        {
          "q": "هل ناتج المساحة بالمتر أم بالمتر المربع؟",
          "a": "إذا أدخلت الأضلاع بالمتر، تكون المساحة بالمتر المربع."
        },
        {
          "q": "هل ترتيب الأضلاع يهم؟",
          "a": "لا، الصيغة تعالجها دون ترتيب."
        }
      ]
    },
    "en": {
      "title": "Heron’s Formula Triangle Area Calculator | Adawaty",
      "description": "Find triangle area from three side lengths. The calculator shows the semiperimeter as a cross-check.",
      "h1": "Find triangle area with no height measurement",
      "introHeading": "What this tool does",
      "intro": [
        "Heron’s formula uses the three sides and their semiperimeter. There is no need to choose a triangle base or enter a height.",
        "The result gives the area and lists the semiperimeter separately so you can check your input."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the three side lengths in a common unit.",
            "Calculate and read the area in squared units."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Sides 3, 4 and 5 give area 6 and semiperimeter 6.",
            "Sides 6, 8 and 10 give area 24 and semiperimeter 12."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Use positive lengths that satisfy the triangle inequality.",
            "Measurements in mixed units need converting before entry."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is s?",
          "a": "The semiperimeter, half the perimeter."
        },
        {
          "q": "Do I need to know the angles?",
          "a": "No, the three sides are enough."
        },
        {
          "q": "Can I enter lengths in any order?",
          "a": "Yes, the formula is symmetric."
        },
        {
          "q": "What are the result units?",
          "a": "They are the square of your chosen length unit."
        }
      ]
    }
  },
  "geometric-mean-calculator": {
    "ar": {
      "title": "حساب المتوسط الهندسي لقائمة أعداد موجبة | أدواتي",
      "description": "احسب المتوسط الهندسي لعدة قيم موجبة. راجع أمثلة بسيطة واعرف لماذا لا يقبل الإدخال الصفر.",
      "h1": "متوسط هندسي لا يعتمد على الجمع المعتاد",
      "introHeading": "طريقة العمل",
      "intro": [
        "المتوسط الهندسي لقائمة موجبة هو الجذر الموافق لعدد القيم من حاصل ضربها؛ تفيد هذه القراءة عند مقارنة عوامل متضاعفة.",
        "الأداة تحسب القيمة من اللوغاريتمات داخليًا، وتمثل النتيجة متوسطًا هندسيًا لا حسابيًا."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل قيمًا موجبة مفصولة بفواصل أو أسطر.",
            "شغّل الحساب واقرأ المتوسط."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "4 و9 تعطيان متوسطًا هندسيًا قدره 6.",
            "2 و8 تعطيان 4."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الأداة ترفض الصفر والقيم السالبة.",
            "لا يضيف النموذج أوزانًا مختلفة للقيم."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل أستطيع استخدام صفر؟",
          "a": "لا، هذا النموذج يشترط قيمًا موجبة."
        },
        {
          "q": "هل الناتج متوسط حسابي؟",
          "a": "لا، لا يجمع القيم ثم يقسمها."
        },
        {
          "q": "هل يمكن إدخال كل قيمة في سطر؟",
          "a": "نعم."
        },
        {
          "q": "هل يقبل نسبًا مختلفة الأوزان؟",
          "a": "لا؛ كل قيمة تُعامل بنفس الوزن."
        }
      ]
    },
    "en": {
      "title": "Geometric Mean Calculator for Positive Values | Adawaty",
      "description": "Calculate the geometric mean of a list of positive values. Enter values separated by commas or new lines and check two worked examples.",
      "h1": "Calculate an average for positive factors",
      "introHeading": "What this tool does",
      "intro": [
        "The geometric mean corresponds to the root of the product of the entries. It is not the result of adding the entries and dividing by their count.",
        "The implementation computes through logarithms and treats each supplied value equally."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter positive values separated by commas or new lines.",
            "Run the calculation and read the mean."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The geometric mean of 4 and 9 is 6.",
            "The geometric mean of 2 and 8 is 4."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Zero and negative values are rejected.",
            "There is no weight input."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I enter a factor smaller than one?",
          "a": "Yes, if it is positive."
        },
        {
          "q": "Does it compute the arithmetic average?",
          "a": "No; use an arithmetic mean for that."
        },
        {
          "q": "May I paste one value per line?",
          "a": "Yes, newline separators are accepted."
        },
        {
          "q": "Does it accept zero?",
          "a": "No, the tool expects strictly positive entries."
        }
      ]
    }
  },
  "harmonic-mean-calculator": {
    "ar": {
      "title": "حساب المتوسط التوافقي من قائمة أعداد | أدواتي",
      "description": "أدخل قائمة أعداد لحساب المتوسط التوافقي من مقلوباتها. الصفر غير مقبول، ويفيد الحساب في بعض مقارنات المعدلات.",
      "h1": "متوسط يعتمد على مقلوبات القيم",
      "introHeading": "طريقة العمل",
      "intro": [
        "تجمع الأداة مقلوبات القيم ثم تقسم عدد القيم على ذلك المجموع، بدل جمع القيم الأصلية.",
        "عند التعامل مع معدلات موجبة، تأكد من أن طريقة التجميع تناسب السؤال؛ ليست كل المعدلات بحاجة لهذا المتوسط."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق الأعداد المفصولة بفواصل أو أسطر.",
            "احسب المتوسط وقارنه بالقيم الأصلية."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "القيمتان 2 و6 تعطيان 3.",
            "قيمتان متساويتان عند 4 تعطيان 4."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تدخل صفرًا لأنه لا يمكن حساب مقلوبه.",
            "للتفسير المعتاد استخدم معدلات موجبة من نفس النوع."
          ]
        }
      ],
      "faq": [
        {
          "q": "ما الفرق عن المتوسط الحسابي؟",
          "a": "يعتمد هذا الحساب على المقلوبات لا جمع القيم مباشرة."
        },
        {
          "q": "هل يقبل الصفر؟",
          "a": "لا."
        },
        {
          "q": "هل يوجد حقل للوزن؟",
          "a": "لا، كل قيمة مُدخلة لها نفس الوزن."
        },
        {
          "q": "هل يمكن وضع القيم في سطور؟",
          "a": "نعم."
        }
      ]
    },
    "en": {
      "title": "Harmonic Mean Calculator from a List | Adawaty",
      "description": "Calculate a harmonic mean from numerical inputs using their reciprocals. Zero is rejected; see two verified examples.",
      "h1": "Find a mean based on reciprocal values",
      "introHeading": "What this tool does",
      "intro": [
        "A harmonic mean divides the count by the sum of the reciprocals. It is often useful for comparing positive rates in situations with equal numerator amounts.",
        "It is not the arithmetic mean, and the calculator does not decide whether a harmonic mean suits your data."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste numeric values separated by commas or new lines.",
            "Calculate and compare the result with the original values."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The harmonic mean of 2 and 6 is 3.",
            "A pair of 4 and 4 yields 4."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Zero is invalid because it has no reciprocal.",
            "Use comparable positive inputs for the typical rate interpretation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it accept zero?",
          "a": "No."
        },
        {
          "q": "Does it accept weights?",
          "a": "No, each list entry is treated equally."
        },
        {
          "q": "Can I separate values by line breaks?",
          "a": "Yes."
        },
        {
          "q": "Is it the same as an arithmetic mean?",
          "a": "No, the calculation works on reciprocals."
        }
      ]
    }
  },
  "logarithm-calculator": {
    "ar": {
      "title": "حاسبة اللوغاريتم لأي أساس موجب غير 1 | أدواتي",
      "description": "احسب قيمة اللوغاريتم من العدد والأساس. راجع نتائج الأساس 10 أو الأساسي الثنائي بدل افتراض أساس ثابت.",
      "h1": "معرفة الأس الذي يحقق القيمة المطلوبة",
      "introHeading": "طريقة العمل",
      "intro": [
        "اللوغاريتم يبحث عن الأس الذي إذا رُفع إليه الأساس أعطى العدد المدخل.",
        "توفر الأداة خانة الأساس مستقلّة عن العدد، فلا تحتاج إلى تحويل يدوي بين الأسس."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل عددًا موجبًا.",
            "أدخل أساسًا موجبًا مختلفًا عن 1 واضغط الحساب."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "لوغاريتم 1000 للأساس 10 يساوي 3.",
            "لوغاريتم 8 للأساس 2 يساوي 3."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الأساس 1 مرفوض.",
            "النموذج للأعداد الحقيقية الموجبة وليس للوغاريتم المركب."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل الأساس ثابت؟",
          "a": "لا، اختر أساسًا صالحًا."
        },
        {
          "q": "هل 1 أساس صالح؟",
          "a": "لا، لا يمكن استخدامه."
        },
        {
          "q": "هل اللوغاريتم هو الجذر؟",
          "a": "لا؛ الناتج أس لا جذر."
        },
        {
          "q": "ماذا أدخل للوغاريتم الثنائي؟",
          "a": "اكتب 2 للأساس."
        }
      ]
    },
    "en": {
      "title": "Logarithm Calculator with a Custom Base | Adawaty",
      "description": "Find the real logarithm of a positive number using a positive base other than one. Try base 2 or base 10.",
      "h1": "Find the exponent behind a number",
      "introHeading": "What this tool does",
      "intro": [
        "A logarithm asks what exponent would turn the supplied base into your target number.",
        "Enter that base explicitly instead of relying on a calculator’s default notation."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the positive target number.",
            "Choose a positive base other than 1 and run the calculation."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Log base 10 of 1000 is 3.",
            "Log base 2 of 8 is also 3."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The base cannot equal 1.",
            "The form is for real logarithms with positive inputs, not complex values."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is the base chosen by the tool?",
          "a": "No, enter it in the base field."
        },
        {
          "q": "What do I choose for binary logarithms?",
          "a": "Use base 2."
        },
        {
          "q": "Is the answer a root?",
          "a": "No; it is the exponent."
        },
        {
          "q": "Can the base equal one?",
          "a": "No."
        }
      ]
    }
  },
  "number-base-converter": {
    "ar": {
      "title": "تحويل عدد صحيح بين الثنائي والعشري وHEX | أدواتي",
      "description": "انقل كتابة عدد صحيح بين الأسس 2 و8 و10 و16. أدخل الرموز المناسبة للأساس الأصلي دون بادئة.",
      "h1": "تغيير نظام كتابة الأعداد الصحيحة",
      "introHeading": "طريقة العمل",
      "intro": [
        "اختيار أساس جديد يغيّر كتابة العدد نفسه. يفيد ذلك في مراجعة الأرقام الثنائية أو الست عشرية.",
        "اكتب الأرقام وحدها؛ النموذج يعرف الأساس من القائمة وليس من بادئات مثل 0x."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر الأساس الذي كُتب به العدد.",
            "الصق العدد الصحيح واختر أساس الناتج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "1010 من الثنائي إلى العشري يعطي 10.",
            "255 من العشري إلى الست عشري يعطي FF."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تحوّل الأداة الكسور.",
            "اختر الرموز التي يسمح بها الأساس؛ لا تضع بادئات الأنظمة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل الناتج الست عشري كبير الأحرف؟",
          "a": "نعم، مثل FF."
        },
        {
          "q": "هل يمكن إدخال 2 كثنائي؟",
          "a": "لا، الثنائي يقبل 0 و1 فقط."
        },
        {
          "q": "هل أدخل 0x قبل العدد؟",
          "a": "لا، اختر الأساس 16 دون إدخال البادئة."
        },
        {
          "q": "هل يغيّر قيمة العدد؟",
          "a": "لا، يغيّر طريقة كتابته."
        }
      ]
    },
    "en": {
      "title": "Convert Integers Between Binary, Octal, Decimal and Hex | Adawaty",
      "description": "Convert an integer among bases 2, 8, 10 and 16. Choose the source and target bases and enter the digits without a radix prefix.",
      "h1": "Rewrite an integer in a different base",
      "introHeading": "What this tool does",
      "intro": [
        "A number with the same mathematical value can have different digits in different bases. Choose the bases rather than relying on prefixes.",
        "Useful for checking representations from examples or transferring a decimal integer into a hexadecimal one."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose the base of the digits you already have.",
            "Enter the integer and select the output base."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Binary 1010 is decimal 10.",
            "Decimal 255 is hexadecimal FF."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This form handles integers rather than fractional parts.",
            "The digits must be valid in the selected source base, without a 0x-style prefix."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does hex output use uppercase letters?",
          "a": "Yes, for example FF."
        },
        {
          "q": "Is 2 a valid binary digit?",
          "a": "No, use zeroes and ones."
        },
        {
          "q": "Should I include a radix prefix?",
          "a": "No. Select the source base and type only its digits."
        },
        {
          "q": "Does conversion change the number’s value?",
          "a": "No, it changes its representation."
        }
      ]
    }
  },
  "percentage-error-calculator": {
    "ar": {
      "title": "احسب نسبة الخطأ المطلق بين قياس ومرجع | أدواتي",
      "description": "قارن قيمة مقيسة بقيمة مرجعية غير صفرية واعرف الفرق المطلق ونسبته إلى مقدار المرجع.",
      "h1": "نسبة خطأ القياس مقارنة بقيمة مرجعية",
      "introHeading": "طريقة العمل",
      "intro": [
        "تستخدم هذه الحاسبة مقدار الفرق بين القياس والمرجع ثم تنسبه إلى مقدار المرجع.",
        "هذا خطأ مطلق؛ الناتج لا يبين أن القياس أعلى أو أقل، وإنما يوضح حجم الانحراف."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب القيمة المقيسة.",
            "أدخل المرجع غير الصفري بالوحدة نفسها واقرأ النسبة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "قياس 9.5 ومرجع 10 ينتجان فرقًا مطلقًا 0.5 ونسبة 5%.",
            "قياس 12 ومرجع 10 ينتجان فرقًا 2 ونسبة 20%."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الصفر غير مسموح كقيمة مرجعية.",
            "وحّد الوحدات ولا تستعمله لحساب تغير موقّع."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل النتيجة تحمل إشارة سالبة؟",
          "a": "لا، هذه نسبة خطأ مطلق."
        },
        {
          "q": "ماذا لو المرجع صفر؟",
          "a": "العملية غير معرفة ويُرفض الإدخال."
        },
        {
          "q": "هل يظهر فرق في نفس الوحدة؟",
          "a": "نعم، الفرق المطلق يظهر منفصلًا."
        },
        {
          "q": "هل يعني الانحراف الأكبر من صفر أن القياس كان أعلى؟",
          "a": "لا، لا تحدد النسبة المطلقة الاتجاه."
        }
      ]
    },
    "en": {
      "title": "Absolute Percentage Error Calculator | Adawaty",
      "description": "Compare an observed result with a nonzero reference. Get the absolute difference and percentage error relative to the reference magnitude.",
      "h1": "Measure error against a reference value",
      "introHeading": "What this tool does",
      "intro": [
        "The calculator takes the size of the difference between what you observed and what you expected, then divides it by the reference magnitude.",
        "Because the calculation uses an absolute difference, it reports error size but not whether the observation was above or below."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the observed value.",
            "Enter the reference value in the same units and calculate."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "An observation of 9.5 against 10 gives difference 0.5 and error 5%.",
            "An observation of 12 against 10 gives difference 2 and error 20%."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The reference value cannot be zero.",
            "This is not signed percent change; convert units consistently before comparison."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can error be negative?",
          "a": "No, this is an absolute percentage."
        },
        {
          "q": "Where is the denominator taken from?",
          "a": "It is the magnitude of the reference value."
        },
        {
          "q": "What if the reference is zero?",
          "a": "The calculation is undefined and the input is rejected."
        },
        {
          "q": "Does the result show the direction of error?",
          "a": "No, compare the two inputs directly to get that direction."
        }
      ]
    }
  }
};
