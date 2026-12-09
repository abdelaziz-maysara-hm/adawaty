/** Independently written Arabic/English guides with verified examples. */
export const SEO_OVERRIDES_BATCH16_IMAGE_GUIDES = {
  "image-color-inverter": {
    "ar": {
      "title": "عكس ألوان الصورة جزئيًا أو بالكامل | أدواتي",
      "description": "اعكس الألوان بنسبة تختارها لإنشاء تأثير الصورة السالبة. نزّل نسخة جديدة بعد المعالجة في المتصفح.",
      "h1": "عمل نسخة سالبة من ألوان الصورة",
      "introHeading": "طريقة العمل",
      "intro": [
        "عند العكس الكامل، تُقلب قنوات اللون: تصبح القيم العالية منخفضة والعكس. النسبة الأقل تمزج التأثير مع الأصل.",
        "يعمل هذا المرشح على الصورة المختارة ويصدر نسخة منفصلة، ولا يبدل محتوى الملف الأصلي."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر صورة قابلة للعرض في المتصفح.",
            "حدد نسبة العكس وعاين النتيجة قبل تنزيلها."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "في صورة اختبار، تحولت قيمة RGB من 32، 64، 128 إلى 223، 191، 127 عند 100%.",
            "صورة الاختبار بقي مقاسها 32×24 بكسل."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "قد يعيد المتصفح ترميز الصورة عند التصدير.",
            "لا يتضمن النموذج تحديد منطقة من الصورة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يلزم استخدام 100%؟",
          "a": "لا، يمكن اختيار عكس جزئي."
        },
        {
          "q": "هل هو مرشح أبيض وأسود؟",
          "a": "لا، يقلب قنوات اللون."
        },
        {
          "q": "هل يتغير الملف الأصلي؟",
          "a": "لا، ينشئ نسخة."
        },
        {
          "q": "هل يعمل دون رفع الصورة؟",
          "a": "نعم، يطبق المتصفح الفلتر على الصورة محليًا."
        }
      ]
    },
    "en": {
      "title": "Invert Image Colors at Adjustable Strength | Adawaty",
      "description": "Create a negative-color copy with adjustable inversion strength. The filter runs in your browser and saves a separate file.",
      "h1": "Make a negative-color version of an image",
      "introHeading": "What this tool does",
      "intro": [
        "Full inversion reverses the light and dark values of each color channel. A lower setting blends in part of the original color.",
        "The browser generates a new image and preview without writing to the source file."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select an image that your browser can read.",
            "Set inversion strength, run the filter and download the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "At 100%, test RGB 32, 64, 128 became 223, 191, 127.",
            "The tested PNG kept its 32 by 24 pixel dimensions."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Export re-encodes the image.",
            "The filter applies to the whole image, not a selected area."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I apply only part of the effect?",
          "a": "Yes, use a lower percentage."
        },
        {
          "q": "Is this grayscale?",
          "a": "No, it inverts color channels."
        },
        {
          "q": "Does it replace the original?",
          "a": "No, it creates a copy."
        },
        {
          "q": "Does it send the image to a server?",
          "a": "The filter runs on the browser canvas."
        }
      ]
    }
  },
  "image-grayscale-converter": {
    "ar": {
      "title": "تحويل الصورة إلى درجات رمادية بنسبة محددة | أدواتي",
      "description": "حوّل صورة ملونة إلى درجات رمادية كاملة أو خفف ألوانها تدريجيًا. عاين الصورة ونزّل نسخة جديدة.",
      "h1": "تحويل الألوان إلى تدرجات رمادية",
      "introHeading": "طريقة العمل",
      "intro": [
        "قوة 100% تجعل قنوات اللون متساوية في البكسل بدلاً من تلوينه. ليست العملية حصر كل البكسلات في الأبيض والأسود فقط.",
        "استخدم نسبة جزئية إذا أردت الاحتفاظ ببعض اللون في النسخة الناتجة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر الصورة من جهازك.",
            "حدد قوة التأثير وشغّل التحويل ثم نزّل النسخة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "أصبحت القنوات الحمراء والخضراء والزرقاء متساوية في البكسل المختبر عند 100%.",
            "ظل مقاس ملف PNG المختبر 32×24 بكسل."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الناتج ليس بالضرورة ملفًا بعمق لوني رمادي في نوع الملف.",
            "لا يضبط النموذج حدًا لتقسيم الصورة إلى أبيض أو أسود."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يمكن إبقاء جزء من اللون؟",
          "a": "نعم، قلّل قوة التأثير."
        },
        {
          "q": "هل تظل درجات الرمادي؟",
          "a": "نعم، ليست صورة ثنائية اللون."
        },
        {
          "q": "هل يحفظ فوق الصورة الأصلية؟",
          "a": "لا، ينشئ تنزيلًا مستقلًا."
        },
        {
          "q": "هل تُرسل الصورة؟",
          "a": "الفلتر يُطبق داخل المتصفح."
        }
      ]
    },
    "en": {
      "title": "Convert an Image to Grayscale at Chosen Strength | Adawaty",
      "description": "Remove color fully or apply partial grayscale. Preview the browser-generated copy before downloading it.",
      "h1": "Turn colors into shades of gray",
      "introHeading": "What this tool does",
      "intro": [
        "At full strength, the RGB channels of a color pixel should match. This is not a threshold that turns each pixel either black or white.",
        "Choose a partial effect if the look you want retains some original color."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose the image you want to process.",
            "Set grayscale strength, run and download a separate copy."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The tested color pixel had equal red, green and blue channels at 100%.",
            "The PNG output retained its 32 by 24 pixel size."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The file may still use an RGB representation even when it looks gray.",
            "The tool is not a black-and-white threshold selector."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I leave some color?",
          "a": "Yes, choose partial strength."
        },
        {
          "q": "Is the result just black or white?",
          "a": "No, it can contain shades of gray."
        },
        {
          "q": "Does it overwrite my file?",
          "a": "No, the output is separate."
        },
        {
          "q": "Where does the filter run?",
          "a": "On your device in the browser."
        }
      ]
    }
  },
  "image-sepia-filter": {
    "ar": {
      "title": "فلتر سيبيا دافئ للصورة بقوة قابلة للتعديل | أدواتي",
      "description": "طبّق تأثير سيبيا على الصورة لمظهر دافئ، واضبط قوة المرشح ثم عاين الناتج ونزّله من المتصفح.",
      "h1": "تلوين الصورة بمظهر سيبيا",
      "introHeading": "طريقة العمل",
      "intro": [
        "سيبيا مرشح لوني يضيف طابعًا دافئًا إلى الصورة، ويختلف عن تحويلها إلى رمادي خالص.",
        "تستطيع تحديد مقدار التأثير وإخراج نسخة مستقلة، دون تعديل ملفاتك الأصلية."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر صورة قابلة للقراءة.",
            "حدد نسبة سيبيا وشغّل المرشح ثم نزّل النتيجة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "عند 100% صار الأحمر أعلى من الأخضر والأزرق في البكسل الأزرق المختبر.",
            "بقي مقاس النسخة التجريبية 32×24 بكسل."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا توجد إعدادات لتدرج الألوان منفصلة عن قوة سيبيا.",
            "قد يُعاد ترميز الصورة خلال التصدير."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل سيبيا هي التدرجات الرمادية؟",
          "a": "لا، تبقي لونًا دافئًا."
        },
        {
          "q": "هل أستطيع تقليل التأثير؟",
          "a": "نعم، اضبط القوة."
        },
        {
          "q": "هل ينشئ نسخة؟",
          "a": "نعم، بلا استبدال الملف الأصلي."
        },
        {
          "q": "هل يلزم رفع الصورة؟",
          "a": "لا، يطبق المتصفح التأثير محليًا."
        }
      ]
    },
    "en": {
      "title": "Adjustable Sepia Filter for Images | Adawaty",
      "description": "Apply a warm sepia treatment and choose its strength. Preview and download a new copy processed in your browser.",
      "h1": "Add a warm sepia cast to an image",
      "introHeading": "What this tool does",
      "intro": [
        "Unlike plain grayscale, sepia changes the color balance as well as the overall look. Use the strength value to choose how obvious the cast will be.",
        "The browser renders a preview and exports a separate image."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose the source image.",
            "Set sepia strength and download after reviewing the preview."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "At full strength, the tested blue pixel’s red channel became higher than green and blue.",
            "The exported test image retained its 32 by 24 pixel size."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "There are no separate controls for the tone of each channel.",
            "Export creates newly encoded image data."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is this the same as grayscale?",
          "a": "No, sepia keeps a warm color cast."
        },
        {
          "q": "Can I make the effect subtler?",
          "a": "Yes, lower the strength."
        },
        {
          "q": "Will it replace my original?",
          "a": "No, the result is separate."
        },
        {
          "q": "Does my image upload to a server?",
          "a": "No, the filter runs in the browser."
        }
      ]
    }
  },
  "image-metadata-remover": {
    "ar": {
      "title": "إزالة EXIF بإنشاء نسخة جديدة من الصورة | أدواتي",
      "description": "أعد تصدير بكسلات الصورة دون نقل EXIF الأصلي في ملف الاختبار. راجع النسخة قبل نشرها بدل افتراض إزالة كل معلومة.",
      "h1": "إعادة تصدير الصورة دون بيانات EXIF الأصلية",
      "introHeading": "طريقة العمل",
      "intro": [
        "يُنشئ المتصفح نسخة من البكسلات بدل تعديل هيكل الملف الأصلي. يُسقط إعادة التصدير بيانات EXIF التي كانت موجودة في صورة الاختبار.",
        "قد يحتوي المشهد نفسه على كتابة أو معالم أو معلومات ظاهرة؛ لا يطمسها هذا الإجراء."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر الصورة من جهازك.",
            "أعد تصديرها ونزّل النسخة، ثم افحصها قبل المشاركة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "في JPEG اختباري اختفت حقول EXIF الأصلية من النسخة المعاد تصديرها.",
            "ظل مقاس الملف المختبر 32×24 بكسل."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "ليست العملية تنقيحًا لعناصر الصورة الظاهرة أو ضمانًا للخصوصية.",
            "إعادة الترميز قد تغير حجم الملف أو بعض قيم البكسلات."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يتم تعديل الأصل؟",
          "a": "لا، ينشأ ملف آخر."
        },
        {
          "q": "ماذا عن المعلومات المكتوبة على الصورة؟",
          "a": "لا تُطمس؛ تعامل معها منفصلة."
        },
        {
          "q": "هل ينتج الملف بنفس الحجم؟",
          "a": "ليس بالضرورة."
        },
        {
          "q": "كيف أتحقق من النسخة؟",
          "a": "افتحها بأداة قراءة بيانات مناسبة قبل إرسالها."
        }
      ]
    },
    "en": {
      "title": "Remove EXIF by Re-exporting an Image Copy | Adawaty",
      "description": "Create a newly encoded image copy from its pixels. The tested JPEG lost its original EXIF; check your exported copy before sharing.",
      "h1": "Make a copy without the source EXIF fields",
      "introHeading": "What this tool does",
      "intro": [
        "The tool redraws the picture and saves a separate image rather than editing the source file’s metadata in place.",
        "Dropping EXIF cannot hide information visible in the picture, such as names, signs or recognizable locations."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose an image from your device.",
            "Create a clean copy, download it and check the result before sharing."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The sample JPEG lost its original EXIF fields on export.",
            "Its tested dimensions remained 32 by 24 pixels."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Re-encoding can change file size and pixel values.",
            "It is not visual redaction or a guarantee of anonymity."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is the original changed?",
          "a": "No, a separate image is exported."
        },
        {
          "q": "Does it blur text in the photo?",
          "a": "No, visible content remains."
        },
        {
          "q": "Will the byte size stay the same?",
          "a": "Not necessarily."
        },
        {
          "q": "How can I check the result?",
          "a": "Inspect it with an appropriate metadata viewer first."
        }
      ]
    }
  },
  "view-exif": {
    "ar": {
      "title": "عرض بيانات EXIF المضمنة في صورة JPEG | أدواتي",
      "description": "اعرض الحقول المقروءة من JPEG، مثل اسم الكاميرا وتاريخ التصوير إن وُجدا. تُحمّل أداة القراءة أولًا.",
      "h1": "قراءة معلومات محفوظة داخل صورة JPEG",
      "introHeading": "طريقة العمل",
      "intro": [
        "يقرأ النموذج حقول EXIF التي يتعرّف عليها من صورة JPEG. قد تشمل مُصنّع الكاميرا وطرازها وبعض معلومات الالتقاط.",
        "تُحمّل مكتبة القراءة إلى المتصفح عند الحاجة؛ قراءة الملف نفسه تتم محليًا. لا تعرض النتائج الحساسة دون مراجعة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر ملف JPEG.",
            "اضغط عرض EXIF وراجع الحقول التي ظهرت."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "عرض ملف اختباري قيمتي Fixture Maker وFixture Camera.",
            "ملف JPEG اختباري دون EXIF أعطى صفرًا."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تدعم هذه الصفحة كل أنواع الصور أو البيانات الخفية.",
            "نتيجة صفر تعني أن الأداة لم تعرض حقولًا، ولا تثبت خلو الملف من كل البيانات."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تقبل PNG؟",
          "a": "لا؛ قارئ EXIF هذا لصور JPEG."
        },
        {
          "q": "هل ينشئ بيانات مفقودة؟",
          "a": "لا، يقرأ الحقول الموجودة التي يتعرف عليها."
        },
        {
          "q": "هل يزيل EXIF؟",
          "a": "لا، القراءة فقط."
        },
        {
          "q": "هل قد تظهر إحداثيات؟",
          "a": "نعم إذا وُجدت ضمن الحقول المقروءة."
        }
      ]
    },
    "en": {
      "title": "View Embedded EXIF Fields in a JPEG | Adawaty",
      "description": "Read recognized JPEG EXIF fields like camera make and model when present. The browser loads its reader on demand.",
      "h1": "Read camera information stored in a JPEG",
      "introHeading": "What this tool does",
      "intro": [
        "JPEG photos may include fields for camera make, model and capture settings. This viewer displays recognized entries from your chosen file.",
        "It loads a reader library into the browser when needed; the selected file is read locally. Review the result before sharing it."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select a JPEG file.",
            "Open its EXIF report and check the fields displayed."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The fixture reported Fixture Maker and Fixture Camera.",
            "A second JPEG without EXIF yielded zero fields."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Other formats and every possible metadata field are not covered.",
            "An empty result is not proof that all metadata is absent."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I read a PNG here?",
          "a": "No, this viewer is for JPEG."
        },
        {
          "q": "Does it look up details not in the file?",
          "a": "No."
        },
        {
          "q": "Can it remove entries?",
          "a": "No, this is the reader."
        },
        {
          "q": "Can location appear?",
          "a": "Yes, if supported EXIF location fields are present."
        }
      ]
    }
  },
  "image-to-base64": {
    "ar": {
      "title": "تحويل ملف صورة إلى رابط بيانات Base64 | أدواتي",
      "description": "أنشئ ملفًا نصيًا يحوي رابط البيانات الكامل لصورة. لا تُضغط الصورة عند تحويل محتواها إلى Base64.",
      "h1": "كتابة بايتات الصورة على هيئة نص",
      "introHeading": "طريقة العمل",
      "intro": [
        "يعيد Base64 تمثيل محتوى الصورة كنص. تضيف الأداة بادئة نوع الصورة ورمز Base64 إلى ملف نصي يسهل نسخه.",
        "هذا ليس ضغطًا أو إعادة تحجيم. استخدمه لتمثيل صورة صغيرة عندما تحتاجها داخل مصدر نصي."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر ملف الصورة.",
            "حوّله ونزّل ملف النص ثم راجع البادئة قبل النسخ."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "صورة PNG الاختبارية أعطت بادئة data:image/png;base64, متبوعة بترميز بايتاتها.",
            "كان الملف النصي باسم adawaty-image-base64.txt."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "ترميز Base64 يُطيل التمثيل عادةً.",
            "ليس حماية تشفيرية أو طريقة لخفض الحجم."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يتغير نوع الصورة؟",
          "a": "لا؛ يُمثَّل الملف الذي اخترته كنص."
        },
        {
          "q": "هل يظهر النص مع البادئة؟",
          "a": "نعم في الملف الناتج."
        },
        {
          "q": "هل يصلح لضغط صورة؟",
          "a": "لا."
        },
        {
          "q": "هل يرجع الملف نصًا فقط؟",
          "a": "نعم، التنزيل نص رابط البيانات."
        }
      ]
    },
    "en": {
      "title": "Image File to Base64 Data URL | Adawaty",
      "description": "Convert an image into a full Base64 data URL and download it as a text file. This represents the original bytes, not a smaller image.",
      "h1": "Represent an image as text",
      "introHeading": "What this tool does",
      "intro": [
        "Base64 makes the bytes of an image usable as a text value. This tool includes the data-URL prefix and media type in its download.",
        "It is best for a small image when a text representation is useful, not for making a large file smaller."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select the image file.",
            "Convert and open the downloaded text to check the prefix."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The PNG test produced data:image/png;base64, followed by the image’s encoded bytes.",
            "The text file was named adawaty-image-base64.txt."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Base64 usually increases the representation size.",
            "It does not encrypt, resize or recompress the image."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it include the data-URL prefix?",
          "a": "Yes."
        },
        {
          "q": "Is the download an image?",
          "a": "No, it is a text file."
        },
        {
          "q": "Can it compress the image?",
          "a": "No."
        },
        {
          "q": "Does it modify the original file?",
          "a": "No, it encodes the bytes in a separate representation."
        }
      ]
    }
  },
  "base64-to-image": {
    "ar": {
      "title": "استعادة ملف صورة من نص Base64 | أدواتي",
      "description": "حوّل رابط بيانات صورة أو ترميز PNG الخام إلى ملف قابل للتنزيل. يدعم النموذج فك الترميز لا تخمين صيغة الملف.",
      "h1": "من تمثيل Base64 إلى ملف صورة",
      "introHeading": "طريقة العمل",
      "intro": [
        "إذا حصلت على نص يضم بايتات صورة بترميز Base64، تفكه الأداة إلى ملف دون إعادة معالجة البكسلات.",
        "تستخدم البادئة لتحديد نوع التنزيل. عند غياب البادئة، يفترض البرنامج أن الترميز يخص PNG."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق رابط بيانات الصورة أو Base64 لملف PNG معروف.",
            "شغّل الفك ونزّل الملف ثم راجع نوعه."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "عند فك بيانات PNG الاختبارية، طابقت بايتات التنزيل الملف الأصلي.",
            "حمل التنزيل دون البادئة اسم adawaty-decoded-image.png."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يغير فك الترميز صيغة البايتات.",
            "استخدم بيانات صورة مصدرها موثوق؛ ليس فحصًا لاكتمال الصورة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يقبل البادئة كاملة؟",
          "a": "نعم، يقرأ نوع الملف منها."
        },
        {
          "q": "ما الافتراض دون بادئة؟",
          "a": "PNG."
        },
        {
          "q": "هل يحول JPEG إلى PNG؟",
          "a": "لا، يفك البايتات فقط."
        },
        {
          "q": "هل يثبت أن الصورة سليمة؟",
          "a": "لا، افحص التنزيل بأداة عرض مناسبة."
        }
      ]
    },
    "en": {
      "title": "Decode Base64 into an Image File | Adawaty",
      "description": "Decode an image data URL or raw PNG Base64 to a download. It restores bytes; it does not detect formats from raw text.",
      "h1": "Restore an image from its encoded representation",
      "introHeading": "What this tool does",
      "intro": [
        "The tool decodes Base64 and makes the resulting bytes available as a downloadable file.",
        "A data-URL prefix supplies the media type; raw unprefixed input defaults to PNG labeling."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste a known image data URL or the raw Base64 of a PNG.",
            "Decode, download and check the format in an image viewer."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The downloaded PNG test matched the original image bytes.",
            "The default output name was adawaty-decoded-image.png."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The decoder does not transcode the image.",
            "Successful Base64 decoding is not proof that the file is a valid or complete image."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it accept the full data URL?",
          "a": "Yes."
        },
        {
          "q": "What if I omit its prefix?",
          "a": "The download is assumed to be PNG."
        },
        {
          "q": "Does it convert JPEG into PNG?",
          "a": "No, the underlying bytes are simply decoded."
        },
        {
          "q": "Should I inspect the download?",
          "a": "Yes, particularly if you do not know its origin or type."
        }
      ]
    }
  },
  "dominant-color": {
    "ar": {
      "title": "استخراج اللون الغالب تقريبيًا من صورة | أدواتي",
      "description": "اعرف المجموعة اللونية الأكثر تكرارًا من الصورة، واحصل على رمز HEX وقيم RGB. النتيجة تقدير لا قراءة بكسل.",
      "h1": "تجميع الألوان للعثور على مجموعة غالبة",
      "introHeading": "طريقة العمل",
      "intro": [
        "يجمع البرنامج قيم RGB المتقاربة داخل مجموعات، ويختار المجموعة الأكثر ظهورًا بدل البحث عن تطابق دقيق بين كل البكسلات.",
        "هذا مفيد لبدء اختيار لون خلفية أو لوحة، لكنه لا يحدد تلقائيًا لون العنصر المهم للعين."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر صورة يعمل قارئ المتصفح معها.",
            "اقرأ اللون الغالب بصيغتي HEX وRGB."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الصورة التجريبية بلون RGB 32، 64، 128 أعطت #204080.",
            "اختيار مجموعة اللون ينظر إلى الصورة كاملة لا إلى موضع واحد."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "قد يختلف رمز المجموعة عن القيم الدقيقة لكل بكسل.",
            "لا تنتج الأداة لوحة ألوان متعددة أو مؤشر تباين."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل هو متوسط الصورة؟",
          "a": "لا، يختار مجموعة اللون الأكثر تكرارًا."
        },
        {
          "q": "هل يقرأ بكسلًا محددًا؟",
          "a": "لا، استخدم منتقي لون البكسل لذلك."
        },
        {
          "q": "هل يخرج RGB؟",
          "a": "نعم بجانب HEX."
        },
        {
          "q": "هل يحدد لون العنصر الأهم؟",
          "a": "لا، يعتمد على الحضور داخل الصورة."
        }
      ]
    },
    "en": {
      "title": "Find the Approximate Dominant Color in an Image | Adawaty",
      "description": "Find the most common approximate color group and read its HEX and RGB values. A grouped result is not a pixel sample.",
      "h1": "Find the most frequent color group",
      "introHeading": "What this tool does",
      "intro": [
        "Nearby RGB values are grouped together, then the largest group is returned as the dominant color estimate.",
        "This can suggest a palette starting point, but a small, prominent subject may not be the most frequent color."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select an image, then start the extraction.",
            "Read the returned HEX code and RGB channels."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A uniform RGB 32, 64, 128 fixture gave #204080.",
            "The estimate describes the most frequent group across the image."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The group representative can differ from an exact pixel.",
            "This tool does not produce a palette or verify text contrast."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is this the mathematical average?",
          "a": "No, it selects a frequent group."
        },
        {
          "q": "Does it sample one point?",
          "a": "No, use the image color picker for that."
        },
        {
          "q": "Is RGB shown?",
          "a": "Yes, with the HEX value."
        },
        {
          "q": "Does it find the most important subject?",
          "a": "No, it works from color frequency."
        }
      ]
    }
  },
  "noise-detector": {
    "ar": {
      "title": "مؤشر اختلاف السطوع بين بكسلات الصورة | أدواتي",
      "description": "اقرأ مقياس فرق السطوع الأفقي. قد ترتفع القيمة بسبب الحواف والنقوش دون وجود تشويش من مستشعر الكاميرا.",
      "h1": "كيف تقرأ مؤشر اختلاف السطوع",
      "introHeading": "طريقة العمل",
      "intro": [
        "تحسب الأداة متوسط الفرق المطلق في السطوع بين بكسلات أفقية متجاورة داخل الصورة.",
        "الواجهة تسمي النتيجة مستوى التشويش، لكن الحواف والأنماط ترفع المقياس نفسه، لذلك لا يعد قياسًا مستقلًا لحبيبات المستشعر."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر صورة صغيرة قابلة للعرض.",
            "شغّل الأداة وفسّر الرقم حسب محتوى الصورة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الصورة التجريبية المتجانسة أعطت 0.0.",
            "خطوط سوداء وبيضاء مولدة رقميًا أعطت 255.0 دون أي تشويش من كاميرا."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يقيس حساسية ISO أو جودة الجهاز.",
            "لا يزيل التشويش أو يعدّل الصورة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل كل رقم مرتفع يعني حبيبات؟",
          "a": "لا، قد ينتج عن خطوط أو حواف واضحة."
        },
        {
          "q": "هل يكشف نوع الكاميرا؟",
          "a": "لا."
        },
        {
          "q": "هل يختلف عن مزيل التشويش؟",
          "a": "نعم، لا يغير الملف."
        },
        {
          "q": "كيف أستخدم النتيجة؟",
          "a": "كقراءة تقريبية لفروق أفقية لا كتقييم للجودة."
        }
      ]
    },
    "en": {
      "title": "Image Brightness Difference and Noise Proxy | Adawaty",
      "description": "Read the horizontal brightness-difference score. Edges and patterns can raise it even without sensor noise.",
      "h1": "Interpret the image brightness score",
      "introHeading": "What this tool does",
      "intro": [
        "The algorithm averages absolute brightness differences between horizontally adjacent pixels inside the image.",
        "Although the interface calls it a noise level, it also measures real patterns and edges. It cannot isolate noise from the camera sensor."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select an image that the browser can decode.",
            "Run the tool and interpret the number in the context of the picture."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A uniform color fixture produced 0.0.",
            "Digitally drawn black and white stripes scored 255.0 without any camera noise."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The number does not measure camera quality or ISO.",
            "It does not repair or denoise the image."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does a high value prove there is grain?",
          "a": "No, patterns can also create large differences."
        },
        {
          "q": "Does it identify the camera?",
          "a": "No."
        },
        {
          "q": "Does it denoise the file?",
          "a": "No, it only reports a score."
        },
        {
          "q": "What should I use it for?",
          "a": "Exploring horizontal brightness variation, not a sensor verdict."
        }
      ]
    }
  },
  "image-color-picker": {
    "ar": {
      "title": "قراءة لون بكسل من صورة بإحداثيات نسبية | أدواتي",
      "description": "اختر موضعًا أفقيًا ورأسيًا بالنسب المئوية، واعرف لون البكسل بصيغ HEX وRGB وHSL مع الشفافية.",
      "h1": "اختيار نقطة واحدة وقراءة لونها",
      "introHeading": "طريقة العمل",
      "intro": [
        "يمثل كل حقل موضعًا داخل الصورة انطلاقًا من أعلى اليسار. الأداة تقرأ بكسلًا واحدًا لا متوسط المنطقة حوله.",
        "يظهر لون HEX مع قيم إضافية مثل RGB والشفافية، وموضع النقطة بالبكسل."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر الصورة وأدخل النسب على المحورين.",
            "شغّل القراءة ثم انسخ القيمة التي تحتاجها."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "عند 50% أفقيًا ورأسيًا في صورة 32×24 كان الموضع 16،12.",
            "أعطت نقطة الاختبار #204080 وقيمة Alpha تساوي 1.00."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الحواف عند 100% تبقى داخل آخر بكسل صالح.",
            "يختلف الناتج باختلاف النقطة؛ ليس لون الصورة الغالب."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل النسب تبدأ من منتصف الصورة؟",
          "a": "لا، من أعلى اليسار."
        },
        {
          "q": "هل يقرأ مربعًا من البكسلات؟",
          "a": "لا، بكسلًا واحدًا."
        },
        {
          "q": "هل يعرض الشفافية؟",
          "a": "نعم، ضمن معلومات Alpha."
        },
        {
          "q": "هل يعيد تصدير الصورة؟",
          "a": "لا، يقرأ اللون فقط."
        }
      ]
    },
    "en": {
      "title": "Sample One Image Pixel as HEX, RGB and HSL | Adawaty",
      "description": "Read the pixel at a chosen horizontal and vertical percentage. See HEX, RGB, HSL, alpha and the sampled position.",
      "h1": "Read the color at a specified point",
      "introHeading": "What this tool does",
      "intro": [
        "Choose horizontal and vertical positions as percentages measured from the top-left corner. The result describes one pixel, not the area around it.",
        "The output includes the sampled coordinates and transparency alongside several color formats."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose your image and set both percentages.",
            "Run the picker and copy the color information you need."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "At 50% on both axes of the 32 by 24 fixture, the sampled position was 16, 12.",
            "That test returned #204080 with Alpha 1.00."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The 100% end of an axis is clamped to its last pixel.",
            "The result is local to the selected point, not an image-wide average."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where do percentages start?",
          "a": "At the top-left corner."
        },
        {
          "q": "Does it average nearby pixels?",
          "a": "No, it reads one pixel."
        },
        {
          "q": "Does it show alpha?",
          "a": "Yes, next to RGB."
        },
        {
          "q": "Does it recolor or export the image?",
          "a": "No, it only reports the sampled color."
        }
      ]
    }
  }
};
