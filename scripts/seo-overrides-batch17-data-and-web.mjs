/** Independently written Arabic/English guides with verified examples. */
export const SEO_OVERRIDES_BATCH17_DATA_AND_WEB = {
  "months-between-dates-calculator": {
    "ar": {
      "title": "حساب الشهور المكتملة بين تاريخين | أدواتي",
      "description": "احسب عدد الشهور الكاملة من تاريخ البداية إلى النهاية، مع قراءة مكافئة بالسنوات والشهور.",
      "h1": "مدة الفترة بالشهور التي اكتملت",
      "introHeading": "طريقة العمل",
      "intro": [
        "تحسب الأداة المسافة بين شهري البداية والنهاية، وتطرح شهرًا إذا لم يصل يوم النهاية إلى رقم يوم البداية.",
        "تعرض قراءة أخرى تقسم العدد الكامل إلى سنوات من اثني عشر شهرًا وبقية الشهور."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر التاريخ الأول.",
            "حدد تاريخًا نهائيًا يليه أو يساويه."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "من 15 يناير إلى 14 مارس 2024: شهر مكتمل واحد.",
            "من 15 يناير 2024 إلى 15 مارس 2025: 14 شهرًا."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "هذا العدّ حسب يوم الشهر، ولا يثبت نهاية الشهر تلقائيًا.",
            "لا تظهر بقية الأيام ككسر من الشهر."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يحسب الشهر الجزئي؟",
          "a": "لا."
        },
        {
          "q": "هل يشترط ترتيب التاريخين؟",
          "a": "نعم."
        },
        {
          "q": "ما معنى 14 شهرًا؟",
          "a": "سنة وشهران وفق تقسيم الناتج."
        },
        {
          "q": "هل يمكن إدخال تاريخين متساويين؟",
          "a": "نعم، الفرق صفر."
        }
      ]
    },
    "en": {
      "title": "Complete Months Between Two Calendar Dates | Adawaty",
      "description": "Count complete months between dates, with an equivalent years-and-months breakdown. Partial months are not counted.",
      "h1": "Count completed month intervals",
      "introHeading": "What this tool does",
      "intro": [
        "The calculation starts with the month difference and subtracts one if the end day of the month is before the start day.",
        "The result also divides the completed months into sets of twelve and the remaining months."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose the earlier date first.",
            "Select the end date and read the completed months."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "January 15 to March 14, 2024 counts one complete month.",
            "January 15, 2024 to March 15, 2025 counts 14 months."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This uses the numeric day of month, not special month-end anniversaries.",
            "It does not show fractional months."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it count an incomplete month?",
          "a": "No."
        },
        {
          "q": "Can I reverse the dates?",
          "a": "No, use chronological order."
        },
        {
          "q": "How are years obtained?",
          "a": "Every twelve completed months count as one year."
        },
        {
          "q": "Can the two dates match?",
          "a": "Yes, for a result of zero."
        }
      ]
    }
  },
  "week-number-calculator": {
    "ar": {
      "title": "حساب رقم الأسبوع حسب ISO من تاريخ | أدواتي",
      "description": "استخرج رقم أسبوع ISO لتاريخ ميلادي. قرب يناير وديسمبر قد يختلف عام الأسبوع عن السنة الميلادية الظاهرة.",
      "h1": "رقم الأسبوع وفق ترقيم ISO",
      "introHeading": "طريقة العمل",
      "intro": [
        "تساعد الأداة على قراءة رقم الأسبوع عند ترتيب جدول يستعمل الأسابيع بدل الأشهر.",
        "قد يقع أول يناير في الأسبوع الأخير من عام الأسبوع السابق؛ السنة المعروضة أسفل الرقم هي السنة الميلادية للتاريخ المدخل."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر تاريخًا ميلاديًا.",
            "اقرأ رقم الأسبوع وراجع عامه عند حد السنة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "1 يناير 2021 يعطي الأسبوع 53.",
            "4 يناير 2021 يعطي الأسبوع 1."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الجدول يعرض رقم الأسبوع، لا تاريخ بدايته ونهايته.",
            "السنة الملحقة ليست بالضرورة عام أسبوع ISO."
          ]
        }
      ],
      "faq": [
        {
          "q": "لماذا يظهر الأسبوع 53 في يناير؟",
          "a": "قد ينتمي هذا اليوم إلى الأسبوع السابق عبر حد السنة."
        },
        {
          "q": "هل يمكن اختيار طريقة عد أخرى؟",
          "a": "لا، هذا النموذج لرقم ISO."
        },
        {
          "q": "هل يحدد نهاية الأسبوع؟",
          "a": "لا."
        },
        {
          "q": "ماذا تعني السنة المعروضة؟",
          "a": "السنة الميلادية للمدخل."
        }
      ]
    },
    "en": {
      "title": "Find the ISO Week Number for a Date | Adawaty",
      "description": "Read the ISO week number of a Gregorian date. Around New Year, the displayed calendar year can differ from the ISO week year.",
      "h1": "Read a date’s ISO week number",
      "introHeading": "What this tool does",
      "intro": [
        "Use the calculator when a schedule refers to weeks by number instead of by named months.",
        "The result shows the week number. Its small year detail is the calendar year of the date, not necessarily the ISO week-numbering year."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select the Gregorian date.",
            "Read the week number and check the associated year near New Year."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "January 1, 2021 returns week 53.",
            "January 4, 2021 returns week 1."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not output the week’s start and end dates.",
            "Do not treat the displayed calendar year as the ISO week year."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why can January show week 53?",
          "a": "A date near New Year can belong to the last ISO week of the preceding week year."
        },
        {
          "q": "Can I select a different convention?",
          "a": "No, this tool calculates the ISO week number."
        },
        {
          "q": "Will it show seven dates?",
          "a": "No."
        },
        {
          "q": "Which year is shown below?",
          "a": "The input date’s calendar year."
        }
      ]
    }
  },
  "html-tag-counter": {
    "ar": {
      "title": "عد وسوم الفتح في نص HTML | أدواتي",
      "description": "اعرف مرات ظهور وسوم HTML حسب الاسم في النص الملصوق. لا تُحسب وسوم الإغلاق أو عناصر الصفحة المضافة بعد التشغيل.",
      "h1": "عدّ الوسوم الظاهرة في المصدر",
      "introHeading": "طريقة العمل",
      "intro": [
        "تبحث الأداة في النص عن الأنماط التي تشبه وسوم الفتح، ثم تجمعها تحت أسماء أحرفها صغيرة.",
        "هذا العدّ سريع لمراجعة مقتطف، وليس نتيجة بناء شجرة DOM أو إنشاء الصفحة في المتصفح."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق مقتطف HTML.",
            "شغّل العد واقرأ الإجمالي وكائن الأعداد."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "وجود P وp في المثال يعطي p بقيمة 2.",
            "ظهور img وbr مرة يعطي عدًّا واحدًا لكل منهما."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تُحسب وسوم الإغلاق.",
            "النص الذي يشبه الوسوم في تعليق أو سلسلة قد يؤثر؛ لا تعدّه فاحص صحة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يميز P وp؟",
          "a": "لا، يجمعهما."
        },
        {
          "q": "هل يطلب رابطًا؟",
          "a": "لا، ألصق المصدر."
        },
        {
          "q": "هل يحسب العناصر المضافة عبر JavaScript؟",
          "a": "لا، يقرأ النص فقط."
        },
        {
          "q": "هل يفحص صحة HTML؟",
          "a": "لا."
        }
      ]
    },
    "en": {
      "title": "Count Opening HTML Tags by Name | Adawaty",
      "description": "Count opening-tag patterns in pasted HTML and see totals per tag. It is a source-text count, not a DOM audit.",
      "h1": "Tally tag-like text in an HTML snippet",
      "introHeading": "What this tool does",
      "intro": [
        "The counter searches source text for opening-tag patterns and groups the detected names in lower case.",
        "It does not render the page or reconstruct the DOM, so use the result as a quick inventory of a snippet."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the HTML fragment.",
            "Run the count and inspect the total and per-name counts."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "An uppercase P and lowercase p count together as two p tags.",
            "A single img and br give one count for each."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Closing tags are not counted.",
            "Tag-like text can affect a pattern-based count; this is not validation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it treat P and p differently?",
          "a": "No."
        },
        {
          "q": "Will it fetch a page URL?",
          "a": "No, paste the input."
        },
        {
          "q": "Does it count tags JavaScript adds later?",
          "a": "No."
        },
        {
          "q": "Does it check markup correctness?",
          "a": "No, only matching tag-like text."
        }
      ]
    }
  },
  "html-heading-extractor": {
    "ar": {
      "title": "استخراج عناوين H1 إلى H6 من HTML | أدواتي",
      "description": "استخرج مستوى العنوان ونصه من HTML بالترتيب، ونزّل القائمة النصية للمراجعة.",
      "h1": "قائمة بعناوين الصفحة دون باقي عناصرها",
      "introHeading": "طريقة العمل",
      "intro": [
        "يقرأ المتصفح النص ثم يجمع عناوين H1 إلى H6 في ترتيب ظهورها. تظهر علامات التنسيق الداخلية كنصها المقروء.",
        "يفيد الناتج في مراجعة البنية، لكنه لا يقرر تلقائيًا هل ترتيب العناوين صحيح أو مناسب."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق HTML.",
            "شغّل الاستخراج ونزّل قائمة العناوين."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "العنوان First مع كلمة section داخل em يُخرج H2 ثم First section.",
            "النص A &amp; B في عنوان H1 يظهر على هيئة A & B."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يشغّل النصوص البرمجية لإنشاء عناوين جديدة.",
            "لا يُدرج الفقرات أو الروابط التي ليست داخل عناوين."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يضم مستوى العنوان؟",
          "a": "نعم، مع النص."
        },
        {
          "q": "هل يبقى ترتيب الظهور؟",
          "a": "نعم."
        },
        {
          "q": "هل يقبل رابط صفحة بدلا من المصدر؟",
          "a": "ألصق HTML نفسه."
        },
        {
          "q": "هل يطلق حكمًا على SEO؟",
          "a": "لا، يعرض القائمة فقط."
        }
      ]
    },
    "en": {
      "title": "Extract H1 Through H6 Text from HTML | Adawaty",
      "description": "List heading levels and readable text in document order. Download a text table for reviewing a page’s outline.",
      "h1": "Read a heading outline without the rest of the page",
      "introHeading": "What this tool does",
      "intro": [
        "The browser parses pasted HTML and lists H1 through H6 elements in document order with their text content.",
        "The tool gives an outline inventory. It does not decide whether the heading hierarchy is useful or correct."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the page fragment or source markup.",
            "Run extraction and download the heading list."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "An H2 with nested emphasis around section still gives H2 then First section.",
            "A &amp; B becomes A & B as readable heading text."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not run scripts to generate extra headings.",
            "Ordinary paragraphs are not included."
          ]
        }
      ],
      "faq": [
        {
          "q": "Are heading levels included?",
          "a": "Yes, with the text."
        },
        {
          "q": "Is the source order preserved?",
          "a": "Yes."
        },
        {
          "q": "Can I submit only a URL?",
          "a": "Paste the HTML markup itself."
        },
        {
          "q": "Does it score the outline?",
          "a": "No, it lists the detected headings."
        }
      ]
    }
  },
  "markdown-link-extractor": {
    "ar": {
      "title": "استخراج الروابط المباشرة من Markdown | أدواتي",
      "description": "استخرج عنوان كل رابط ونصه من صيغة Markdown المباشرة. تتجاوز الأداة صيغ الصور.",
      "h1": "قائمة روابط Markdown للمراجعة",
      "introHeading": "طريقة العمل",
      "intro": [
        "تلتقط الأداة روابط النص من نمط [اسم](عنوان)، وتضع العنوان والنص في عمودين.",
        "تتجاوز صورة Markdown التي تبدأ بعلامة تعجب. الناتج قائمة نصية للمراجعة، وليس تقريرًا عن الروابط المكسورة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق مسودة Markdown.",
            "نزّل قائمة الروابط بعد الاستخراج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "رابط Guide إلى example.test/start يعطي العنوان ثم Guide.",
            "رابط Local إلى /docs يبقى مسارًا نسبيًا في الناتج."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تتحقق الأداة أن الوجهة تفتح.",
            "لا تعتمد عليها لاستخراج صيغ المراجع وكل اختلافات Markdown."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تدرج روابط الصور؟",
          "a": "لا، النمط المستخرج يخص روابط النص."
        },
        {
          "q": "هل تحول المسارات النسبية؟",
          "a": "لا، تبقى بالنص المدخل."
        },
        {
          "q": "هل تتحقق من عمل الروابط؟",
          "a": "لا."
        },
        {
          "q": "ما الفاصل بين الحقلين؟",
          "a": "علامة تبويب."
        }
      ]
    },
    "en": {
      "title": "Extract Inline Links from Markdown | Adawaty",
      "description": "Collect destinations and label text from inline Markdown links. Image notation is skipped, and relative paths stay relative.",
      "h1": "List inline links in a Markdown draft",
      "introHeading": "What this tool does",
      "intro": [
        "The extractor looks for ordinary inline link syntax and outputs each destination followed by the link text.",
        "It skips the corresponding image notation. The list is for inspection and does not test destinations."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste Markdown text.",
            "Extract and download the list for review."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Guide linked to example.test/start produces the URL and Guide.",
            "A Local link to /docs retains its relative destination."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The tool does not request the links.",
            "Reference links and more complicated Markdown may fall outside the pattern."
          ]
        }
      ],
      "faq": [
        {
          "q": "Are image URLs included?",
          "a": "No, image notation is skipped."
        },
        {
          "q": "Does it resolve relative links?",
          "a": "No."
        },
        {
          "q": "Does it find broken destinations?",
          "a": "No, it does not visit them."
        },
        {
          "q": "What separates label from URL?",
          "a": "The two fields are tab-separated."
        }
      ]
    }
  },
  "csv-column-extractor": {
    "ar": {
      "title": "استخراج عمود واحد من CSV إلى نص | أدواتي",
      "description": "اختر رقم عمود وفاصل الجدول لتصدير الخانات لسطور نصية. يُحفظ عنوان العمود إذا كان في أول صف.",
      "h1": "استخراج حقل موضعي من كل صف",
      "introHeading": "طريقة العمل",
      "intro": [
        "تقرأ الأداة البيانات حسب الفاصل المختار وتجمع الخانة من الموضع نفسه في كل صف.",
        "ليست عملية حذف لبقية الأعمدة في الملف الأصلي، بل تصدير منفصل للعمود المحدد."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق البيانات واختر الفاصل.",
            "أدخل رقم العمود بدءًا من 1 ونزّل الملف."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "العمود الثاني من name,city مع Cairo وGiza يعطي city ثم القيمتين.",
            "خلية North;West المقتبسة تبقى قيمة واحدة مع فاصل الفاصلة المنقوطة."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "تظهر الخانة غير الموجودة فارغة.",
            "لا يمكن اختيار أعمدة متعددة دفعة واحدة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يبقى رأس العمود؟",
          "a": "نعم، لأنه جزء من الصف الأول."
        },
        {
          "q": "هل يمكن ترقيم العمود من الصفر؟",
          "a": "لا، الأول رقمه 1."
        },
        {
          "q": "ما صيغة الخرج؟",
          "a": "نص بسطر لكل خانة."
        },
        {
          "q": "هل يقبل فاصلة منقوطة؟",
          "a": "نعم، اخترها صراحة."
        }
      ]
    },
    "en": {
      "title": "Extract One CSV Column as Text Lines | Adawaty",
      "description": "Read one column from pasted delimited data and download its cells as lines. The first row’s selected header is included.",
      "h1": "Collect cells from one numbered field",
      "introHeading": "What this tool does",
      "intro": [
        "Pick a delimiter and the same column is read from every row. The output is a standalone text list of the selected cells.",
        "When the first row is a header, that selected header also appears in the download."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the CSV and select the delimiter.",
            "Set the column number, starting at one, and download the text."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Column 2 in a name,city table gives city, then Cairo and Giza from the sample rows.",
            "A quoted North;West stays one cell with a semicolon delimiter."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "A missing column value becomes empty.",
            "The form extracts one column per run."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is the header included?",
          "a": "Yes, the first row is treated like the others here."
        },
        {
          "q": "Where do indexes start?",
          "a": "One."
        },
        {
          "q": "Is the result a complete table?",
          "a": "No, it is text with one output line per cell."
        },
        {
          "q": "Can I use semicolon input?",
          "a": "Yes, select semicolon."
        }
      ]
    }
  },
  "json-flattener": {
    "ar": {
      "title": "تسطيح مفاتيح JSON المتداخلة إلى مسارات | أدواتي",
      "description": "حوّل البنية المتداخلة إلى كائن بمفاتيح منقوطة. تتحول فهارس المصفوفة إلى أقسام في المسار.",
      "h1": "إظهار مواضع القيم في كائن JSON",
      "introHeading": "طريقة العمل",
      "intro": [
        "تعبر الأداة عن القيم المتداخلة بمسارات نصية بدل إبقاء تسلسل الكائنات السابق.",
        "المصفوفة غير الفارغة تدخل فهارسها العددية في المسارات؛ وتبقى البنى الفارغة قيمًا عند نهايات المسار."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق JSON.",
            "شغّل التسطيح وراجع أسماء المسارات."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "user مع name يولّد user.name.",
            "أول قيمة في مصفوفة user.roles تظهر بمسار user.roles.0."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الأسماء التي تحتوي نقاطًا مسبقًا قد تجعل المسار ملتبسًا.",
            "التسطيح ليس ضغطًا أو تحققًا من مخطط."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تدخل فهارس المصفوفة؟",
          "a": "نعم."
        },
        {
          "q": "هل يحذف القيم الفارغة؟",
          "a": "لا، تبقى القيم الفارغة في المثال."
        },
        {
          "q": "هل يصلح لكل دمج للمفاتيح؟",
          "a": "راجع تعارضات النقاط أولًا."
        },
        {
          "q": "هل يغير الملف الأصلي؟",
          "a": "لا، يعطي نصًا منفصلاً."
        }
      ]
    },
    "en": {
      "title": "Flatten Nested JSON into Dot-Separated Keys | Adawaty",
      "description": "Turn nested JSON into a single object of dotted paths. Array positions appear as numeric path segments.",
      "h1": "List nested values alongside their paths",
      "introHeading": "What this tool does",
      "intro": [
        "The flattener labels each nested value with a dotted path instead of keeping its enclosing objects.",
        "Nonempty arrays contribute numeric segments. Empty objects and arrays can remain at leaf paths."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste valid JSON.",
            "Flatten and review the resulting keys."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A nested user name becomes user.name.",
            "The first item under user.roles becomes user.roles.0."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Keys already containing dots can make the resulting paths ambiguous.",
            "This is a structural transformation, not compression."
          ]
        }
      ],
      "faq": [
        {
          "q": "Are array positions included?",
          "a": "Yes, as numeric path segments."
        },
        {
          "q": "Are empty containers always dropped?",
          "a": "No, the tested empty values remain."
        },
        {
          "q": "Does it check a schema?",
          "a": "No."
        },
        {
          "q": "Will it edit my source file?",
          "a": "No, it returns a separate value."
        }
      ]
    }
  },
  "text-file-merger": {
    "ar": {
      "title": "دمج ملفات نصية مع فواصل بالأسماء | أدواتي",
      "description": "اجمع ملفات نصية في تنزيل واحد. يسبق محتوى كل ملف عنوان باسمه حتى يسهل فصل الأقسام.",
      "h1": "دمج مستندات نصية في ملف قابل للقراءة",
      "introHeading": "طريقة العمل",
      "intro": [
        "تقرأ الأداة كل ملف نصي ثم تجمع الأقسام بالترتيب الذي استلمته به، وتضع اسم الملف قبل محتواه.",
        "هذا مناسب لسجل مقتطفات أو ملاحظات، وليس دمجًا ثنائيًا يحافظ على بايتات أنواع الملفات الأخرى."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر الملفات النصية المراد دمجها.",
            "ابدأ الدمج ونزّل الملف الموحّد."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "ملفا one.txt وtwo.txt يعرضان عنوانًا مستقلًا قبل First وSecond.",
            "ملف عربي نصي واحد احتفظ بنص أدواتي في النتيجة."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الخرج يضيف أسطرًا وعناوين فاصلة.",
            "لا تستخدمه لدمج ملفات PDF أو صور."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يمكن اختيار ملف واحد؟",
          "a": "نعم، يظهر قسم واحد."
        },
        {
          "q": "هل يبدل ترتيب الملفات؟",
          "a": "يستخدم ترتيب الملفات كما وصلت للنموذج."
        },
        {
          "q": "هل أستخدمه لجداول بيانات ثنائية؟",
          "a": "لا، هذا دمج نصي."
        },
        {
          "q": "هل يحتفظ بالأصل؟",
          "a": "نعم، ينتج ملفًا منفصلًا."
        }
      ]
    },
    "en": {
      "title": "Merge Text Files with Filename Separators | Adawaty",
      "description": "Combine selected text files into one download, with a filename heading before each section.",
      "h1": "Gather plain-text files into one readable document",
      "introHeading": "What this tool does",
      "intro": [
        "Each file is read as text and placed after a heading with its filename. Blank lines separate groups in the new output.",
        "The merged file is meant for reading or review, not binary concatenation with unchanged bytes."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select the text files.",
            "Run the merge and download the combined text."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "one.txt and two.txt create separate headings before First and Second.",
            "A synthetic Arabic note retained its text under the filename heading."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The export adds headings and separators.",
            "It is not a PDF merge or a binary file joiner."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does one file work?",
          "a": "Yes, it creates one headed section."
        },
        {
          "q": "Are sections reordered?",
          "a": "The tool uses the selection order it receives."
        },
        {
          "q": "Can I merge ZIP files?",
          "a": "No, use plain text."
        },
        {
          "q": "Does it change the originals?",
          "a": "No, the result is separate."
        }
      ]
    }
  },
  "json-path-extractor": {
    "ar": {
      "title": "استخراج قيمة من JSON بمسار نقاط وفهارس | أدواتي",
      "description": "اقرأ قيمة واحدة من JSON بمسار بسيط يدعم نقاط الخصائص وفهارس المصفوفة. تحصل على تنزيل JSON للقيمة.",
      "h1": "قراءة قيمة داخل هيكل JSON",
      "introHeading": "طريقة العمل",
      "intro": [
        "اختر المسار الذي يقود إلى القيمة المطلوبة بدل نسخ الكائن كله. المسار يحدد مفاتيح متتالية وقد يشمل رقم عنصر.",
        "الناتج يمثل القيمة بصيغة JSON، لذلك تبقى علامات الاقتباس حول قيمة نصية."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق بيانات JSON.",
            "أدخل مسارًا بسيطًا ونزّل القيمة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "users[1].name في المثال يعطي \"Sara\".",
            "user.city يعطي \"Cairo\" كقيمة JSON نصية."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يدعم النموذج تعبيرات JSONPath الكاملة مثل المرشحات.",
            "المسار غير الموجود يُرفض."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تبدأ فهارس المصفوفة من صفر؟",
          "a": "نعم."
        },
        {
          "q": "هل تشمل قيمة النص اقتباسين؟",
          "a": "نعم، صيغة الخرج JSON."
        },
        {
          "q": "هل أقدر أبحث في كل القيم مرة واحدة؟",
          "a": "لا، أدخل مسارًا واحدًا."
        },
        {
          "q": "ماذا لو المسار غير موجود؟",
          "a": "يظهر خطأ بدل نتيجة."
        }
      ]
    },
    "en": {
      "title": "Extract a Value from JSON by Simple Path | Adawaty",
      "description": "Read one JSON value with a dotted path and optional array indexes. Download the selected value as JSON.",
      "h1": "Read a single value within JSON data",
      "introHeading": "What this tool does",
      "intro": [
        "Supply an explicit route to a value instead of copying its enclosing object. A route can include a bracketed array index.",
        "The output preserves JSON representation, including quotes around a string."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the JSON document.",
            "Enter the simple path and download the extracted value."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "users[1].name returns \"Sara\" in the two-record example.",
            "user.city returns the JSON string \"Cairo\"."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This is not a full JSONPath query engine.",
            "A path that does not exist cannot be extracted."
          ]
        }
      ],
      "faq": [
        {
          "q": "Do array indexes start at zero?",
          "a": "Yes."
        },
        {
          "q": "Why are string quotes retained?",
          "a": "The output is JSON."
        },
        {
          "q": "Does it extract several values at once?",
          "a": "No, enter one path."
        },
        {
          "q": "What if the path is missing?",
          "a": "The tool reports an error."
        }
      ]
    }
  },
  "json-to-xml-converter": {
    "ar": {
      "title": "تحويل بنية JSON إلى مستند XML باسم جذر | أدواتي",
      "description": "اكتب JSON واختر اسم عنصر الجذر. تنتج الأداة XML منسقًا بعناصر item للمصفوفات.",
      "h1": "إعادة كتابة بيانات JSON في وسوم XML",
      "introHeading": "طريقة العمل",
      "intro": [
        "يضع النموذج المفاتيح والقيم في عناصر XML ضمن اسم الجذر الذي تختاره. تظهر عناصر المصفوفة من خلال عناصر item.",
        "يمكن تنزيل المستند لمراجعته ثم التكيّف مع الصيغة التي يتوقعها نظام الاستقبال."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق JSON صالحًا.",
            "اكتب اسم عنصر جذر صالحًا وشغّل التحويل."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الاسم A & B يُكتب داخل XML على هيئة A &amp; B.",
            "القائمتان من القيمتين a وb تعطيان عنصرَي item تحت items."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "ليس محولًا إلى مخطط XML خاص بخدمتك.",
            "لا يضيف مساحات أسماء أو خصائص مخصصة تلقائيًا."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل أستطيع اختيار الجذر؟",
          "a": "نعم."
        },
        {
          "q": "كيف تخرج المصفوفة؟",
          "a": "بعناصر item."
        },
        {
          "q": "هل أضع & خامًا بعد التحويل؟",
          "a": "اتركه ككيان XML عندما يكون جزءًا من النص."
        },
        {
          "q": "هل يتحقق من مخطط XSD؟",
          "a": "لا."
        }
      ]
    },
    "en": {
      "title": "Convert Nested JSON to XML with a Root Element | Adawaty",
      "description": "Turn a JSON value into formatted XML with a chosen root. Array entries are emitted as item elements.",
      "h1": "Write JSON-shaped data as XML markup",
      "introHeading": "What this tool does",
      "intro": [
        "Enter the source data and a root element name. The tool builds element markup with nested values and item elements for array entries.",
        "Review the output against what the receiving system expects, since XML schemas do not all represent arrays the same way."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste valid JSON.",
            "Choose a valid root name, then generate and download."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A & B is escaped to A &amp; B inside an element.",
            "Two values a and b under items become two item elements."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This converter does not follow a target-specific schema.",
            "It does not infer namespaces or application-specific attributes."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I set the root name?",
          "a": "Yes."
        },
        {
          "q": "How do arrays appear?",
          "a": "As item elements."
        },
        {
          "q": "Is & escaped?",
          "a": "Yes in element text."
        },
        {
          "q": "Does it validate XSD?",
          "a": "No."
        }
      ]
    }
  },
  "css-specificity-calculator": {
    "ar": {
      "title": "تقدير خصوصية محدد CSS بسيط | أدواتي",
      "description": "اعرف تقدير خصوصية محدد واحد من عدد المعرّفات والفئات والعناصر. المحددات المركبة المعقدة تحتاج مراجعة.",
      "h1": "قراءة وزن محدد بسيط",
      "introHeading": "طريقة العمل",
      "intro": [
        "تعدّ الأداة المعرّفات ثم الفئات والخصائص وأشباه الفئات، وتحسب العناصر وأشباه العناصر لتقدير الخصوصية.",
        "يبدأ الناتج بصفر لأن هذا النموذج ليس خاصًا بالأنماط المضمنة داخل العنصر."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق محدد CSS بسيطًا واحدًا.",
            "راجع المجموعات الرقمية التي ظهرت."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "المحدد #app .card:hover > h2::before يعطي 0-1-2-2.",
            "المحدد ul li.active يعطي 0-0-1-2."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "هذا عد تقريبي، ولا يحل قواعد المحددات الوظيفية المعقدة.",
            "لا يقرر الفائز في التدرج CSS كاملًا."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يحلل المحددات المعقدة بدقة؟",
          "a": "لا، راجع القواعد الرسمية لها."
        },
        {
          "q": "هل يدخل الأنماط المضمنة؟",
          "a": "لا."
        },
        {
          "q": "هل تشمل أشباه العناصر في العداد؟",
          "a": "نعم في الأمثلة البسيطة."
        },
        {
          "q": "هل أضع عدة محددات؟",
          "a": "استخدم واحدًا في كل قراءة."
        }
      ]
    },
    "en": {
      "title": "Estimate Specificity of a Simple CSS Selector | Adawaty",
      "description": "Count IDs, classes and element components for one simple selector. Complex functional selector rules are not fully evaluated.",
      "h1": "Read the counts behind a simple selector",
      "introHeading": "What this tool does",
      "intro": [
        "The calculator estimates specificity by counting IDs, class-like components, and elements or pseudo-elements.",
        "Its leading zero does not represent a separate analysis of inline styles. Use a single straightforward selector for a quick check."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste one simple CSS selector.",
            "Read the returned groups of counts."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "#app .card:hover > h2::before gives 0-1-2-2.",
            "ul li.active gives 0-0-1-2."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This is a heuristic, not a full standards-compliant parser.",
            "It does not model all precedence rules in the CSS cascade."
          ]
        }
      ],
      "faq": [
        {
          "q": "Should I combine many selectors?",
          "a": "No, check one at a time."
        },
        {
          "q": "Does it handle every functional pseudo-class?",
          "a": "No, verify complex syntax separately."
        },
        {
          "q": "Does it include inline styles?",
          "a": "No."
        },
        {
          "q": "Will it tell me the final applied style?",
          "a": "No, other cascade conditions matter."
        }
      ]
    }
  },
  "sitemap-entry-generator": {
    "ar": {
      "title": "إنشاء عنصر URL داخل خريطة XML | أدواتي",
      "description": "ولّد عنصرًا لخريطة الموقع من عنوان كامل وتكرار تغيير وأولوية اختيارية في المقتطف. لا ينشر الموقع محتواك.",
      "h1": "صياغة مقتطف URL لخريطة موقع",
      "introHeading": "طريقة العمل",
      "intro": [
        "ينتج النموذج عنصر url واحدًا فيه عنوان الصفحة وقيمتا changefreq وpriority.",
        "هذه بداية لتحرير خريطة موجودة وليست زحفًا للموقع أو تأكيد فهرسة للصفحة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل رابط الصفحة المطلق.",
            "اختر تكرار التغيير والأولوية ثم انسخ المقتطف."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "خيار weekly يظهر في changefreq.",
            "يُكتب & بين معاملات الرابط على هيئة &amp; في loc."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يُخرج النموذج ملف sitemap كاملًا.",
            "القيم الإرشادية لا تضمن معاملة محددة من محرك البحث."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل ينشر ملف الخريطة؟",
          "a": "لا."
        },
        {
          "q": "هل يحسب lastmod؟",
          "a": "لا، غير موجود في هذا المقتطف."
        },
        {
          "q": "هل يجب أن يكون الرابط كاملًا؟",
          "a": "نعم."
        },
        {
          "q": "هل يضمن الفهرسة؟",
          "a": "لا."
        }
      ]
    },
    "en": {
      "title": "Generate One XML Sitemap URL Entry | Adawaty",
      "description": "Create a single sitemap URL fragment from an absolute URL, change frequency and priority. It does not publish or submit a sitemap.",
      "h1": "Prepare a sitemap entry for one URL",
      "introHeading": "What this tool does",
      "intro": [
        "Enter a page address to get one url element with its loc, changefreq and priority children.",
        "The result is a fragment intended for a sitemap you manage. It does not discover other pages or tell a search engine to index this one."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the absolute page URL.",
            "Select frequency and priority, then copy the XML."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Selecting weekly shows weekly in changefreq.",
            "An ampersand in a query is escaped as &amp; in loc."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This is not a complete sitemap file.",
            "Frequency and priority entries do not guarantee indexing behavior."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it submit the sitemap?",
          "a": "No."
        },
        {
          "q": "Does it add lastmod?",
          "a": "No, this fragment does not include it."
        },
        {
          "q": "Can I enter a relative URL?",
          "a": "Supply an absolute URL."
        },
        {
          "q": "Will it guarantee indexing?",
          "a": "No."
        }
      ]
    }
  },
  "url-slug-generator": {
    "ar": {
      "title": "إنشاء جزء رابط من عنوان عربي أو إنجليزي | أدواتي",
      "description": "حوّل عنوانًا قصيرًا إلى جزء رابط يفصل الكلمات بشرطات ويحافظ على الحروف والأرقام، مع خيار تصغير الأحرف.",
      "h1": "كتابة جزء رابط يصلح عنوانًا مختصرًا",
      "introHeading": "طريقة العمل",
      "intro": [
        "تزيل الأداة بعض الترقيم، وتحوّل الفراغات إلى شرطات. تحافظ على النص العربي بدل نقله صوتيًا إلى الإنجليزية.",
        "يمكن توحيد الأحرف اللاتينية إلى صغيرة أو ترك حالتها الأصلية قبل نسخ الناتج."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب عنوان الصفحة.",
            "اختر وضع الأحرف وانسخ الجزء الناتج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "Best 10 Free Tools! يصبح best-10-free-tools عند التصغير.",
            "أفضل أدوات 2026! يصبح أفضل-أدوات-2026."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يضيف نطاقًا أو مسارًا كاملاً.",
            "لا يعرف إن كان الاسم مستخدمًا لديك."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يحول العربية إلى أحرف لاتينية؟",
          "a": "لا، تبقى الحروف العربية."
        },
        {
          "q": "هل يضيف https؟",
          "a": "لا."
        },
        {
          "q": "ماذا عن علامات الترقيم؟",
          "a": "تُزال عدا نمط الشرطات والفواصل النصية المعالجة."
        },
        {
          "q": "هل يتحقق من عدم التكرار؟",
          "a": "لا."
        }
      ]
    },
    "en": {
      "title": "Generate a URL Slug from a Page Title | Adawaty",
      "description": "Turn a title into a hyphenated slug. Keep letters and numbers, with a choice to lowercase or preserve the case.",
      "h1": "Create a readable path fragment from a title",
      "introHeading": "What this tool does",
      "intro": [
        "The form removes unsupported punctuation and joins words with hyphens. It works on text such as Arabic without automatically transliterating it.",
        "Choose lowercase or preserved case depending on how your site handles slugs."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter a page title.",
            "Set the case choice and copy the fragment."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Best 10 Free Tools! becomes best-10-free-tools in lowercase mode.",
            "An Arabic title keeps its original letters with hyphens."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not add a domain or complete URL.",
            "It cannot tell whether your site already uses that slug."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it transliterate Arabic?",
          "a": "No, it keeps Arabic letters."
        },
        {
          "q": "Does it provide a complete link?",
          "a": "No, only the fragment."
        },
        {
          "q": "Can I preserve capital letters?",
          "a": "Yes, choose the keep case setting."
        },
        {
          "q": "Does it check for duplicates?",
          "a": "No."
        }
      ]
    }
  },
  "grade-calculator": {
    "ar": {
      "title": "تحويل النقاط إلى نسبة وتقدير حرفي عام | أدواتي",
      "description": "حوّل الدرجة المحصّلة من مجموع النقاط إلى نسبة، مع قراءة حرفية حسب السلم الثابت في هذه الأداة.",
      "h1": "نسبة درجة من نقاط مكتسبة",
      "introHeading": "طريقة العمل",
      "intro": [
        "أدخل ما حصلت عليه من إجمالي النقاط الممكنة. نسبة الدرجة هي مقياس النتيجة الأساسي في النموذج.",
        "الحرف المرافق تطبيق لسلم داخلي وليس بالضرورة تقدير المدرسة أو الجامعة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب النقاط المكتسبة.",
            "اكتب إجمالي النقاط واحسب."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "18 من 20 تعطي 90% والتقدير A في الأداة.",
            "17 من 20 تعطي 85% والتقدير B."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "تعجز الأداة عن تطبيق منح أو قواعد تقدير محلية.",
            "الدرجة المحصلة لا تتجاوز الإجمالي."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يتبع سلم مدرستي؟",
          "a": "ليس بالضرورة، تحقق منها."
        },
        {
          "q": "هل يظهر كسر النقاط؟",
          "a": "نعم، يظهر المقدار من الإجمالي."
        },
        {
          "q": "هل يقبل درجات إضافية تتجاوز الإجمالي؟",
          "a": "لا."
        },
        {
          "q": "هل النسبة هي تقدير الحرف؟",
          "a": "النسبة حساب مباشر؛ الحرف يتبع سلم الأداة."
        }
      ]
    },
    "en": {
      "title": "Convert Earned Points to a Grade Percentage | Adawaty",
      "description": "Get a percentage and a letter from the calculator’s fixed scale. Your institution may use a different grading policy.",
      "h1": "Calculate a percentage from points earned",
      "introHeading": "What this tool does",
      "intro": [
        "Enter earned and possible points for one assessment. The calculator reports the percentage and assigns a letter on its built-in scale.",
        "Treat the letter as a reference only; the official course rules may not match the tool."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the earned score.",
            "Enter the total possible score and calculate."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "18 out of 20 gives 90% and A on this scale.",
            "17 out of 20 gives 85% and B on this scale."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not apply grading curves or special institutional rules.",
            "Earned points cannot exceed the total."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it use my school’s scale?",
          "a": "Not necessarily."
        },
        {
          "q": "Does it report the original points?",
          "a": "Yes, beside the grade."
        },
        {
          "q": "Can I enter earned points above the total?",
          "a": "No."
        },
        {
          "q": "Which output is directly calculated?",
          "a": "The percentage; the letter comes from the tool’s fixed scale."
        }
      ]
    }
  },
  "xml-formatter": {
    "ar": {
      "title": "تنسيق مسافات وأسطر XML للقراءة | أدواتي",
      "description": "أعد تنسيق مقتطف XML بأسطر ومسافات لتسهيل القراءة. لا يُعد التنسيق تحققًا من صحة المستند.",
      "h1": "ترتيب وسوم XML المتجاورة",
      "introHeading": "طريقة العمل",
      "intro": [
        "تعمل الأداة على إدراج أسطر ومسافات في النص لتظهر مستويات الوسوم بصورة أسهل للقراءة.",
        "العملية تنسيق نصي لا تدقيق نحوي أو تحقق من مخطط. راجع المستند قبل استخدام النسخة الجديدة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق XML قصيرًا.",
            "نسّق وانسخ الناتج للمراجعة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "catalog وentry في سطر واحد يظهران على أسطر متدرجة.",
            "عنصر b الذاتي الإغلاق يبقى داخل a في المثال."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تتحقق الأداة من أسماء الوسوم أو مطابقة نهاياتها بالكامل.",
            "لا تعتمد عليها للحفاظ الحرفي على المسافات المهمة لقيمك."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يضمن أن XML صالح؟",
          "a": "لا."
        },
        {
          "q": "هل يختبر XSD؟",
          "a": "لا."
        },
        {
          "q": "هل يبدل ترتيب العناصر؟",
          "a": "الهدف تنسيق النص، لا فرز العناصر."
        },
        {
          "q": "هل يمكن نسخ النتيجة؟",
          "a": "نعم."
        }
      ]
    },
    "en": {
      "title": "Format XML Indentation for Reading | Adawaty",
      "description": "Lay out compact XML on indented lines. Formatting is not proof of well-formed XML or schema validity.",
      "h1": "Make adjacent XML tags easier to read",
      "introHeading": "What this tool does",
      "intro": [
        "The formatter inserts line breaks and indentation so a compact XML excerpt is easier to scan.",
        "It is a text-layout helper rather than a parser that verifies matching elements against a schema."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the XML fragment.",
            "Format it and inspect the output before copying."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A compact catalog with an entry appears on indented lines.",
            "A self-closing b remains inside a in the second example."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not guarantee well-formed input.",
            "Keep the original if whitespace is significant in your data."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it check XSD?",
          "a": "No."
        },
        {
          "q": "Does formatting validate the XML?",
          "a": "No."
        },
        {
          "q": "Will it sort elements alphabetically?",
          "a": "No, the operation is layout only."
        },
        {
          "q": "Can I copy the result?",
          "a": "Yes."
        }
      ]
    }
  },
  "list-intersection": {
    "ar": {
      "title": "استخراج العناصر المشتركة بين قائمتين نصيتين | أدواتي",
      "description": "اطبع العناصر التي تظهر في القائمتين، مرة لكل عنصر. يبقى ترتيب ورودها في القائمة الأولى.",
      "h1": "تقاطع قائمتين من عناصر على أسطر",
      "introHeading": "طريقة العمل",
      "intro": [
        "يقارن النموذج كل عنصر من الأولى بعناصر الثانية، ويعرض المطابقات دون تكرار.",
        "تُزال المسافات المحيطة وتُستبعد الأسطر الفارغة، لكن حالة الحروف تظل مؤثرة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق كل قائمة في خانتها، عنصرًا لكل سطر.",
            "شغّل التقاطع ونزّل الناتج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "Apple وBanana المشتركان يظهران حسب ورودهما في الأولى.",
            "Apple لا يساوي apple."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "المقارنة حرفية بعد إزالة المسافات المحيطة.",
            "لا يدعم تقريب الأسماء أو المطابقة الجزئية."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يحذف الأسطر المتكررة؟",
          "a": "نعم، تظهر كل مطابقة مرة."
        },
        {
          "q": "هل يغير الترتيب؟",
          "a": "يحتفظ بترتيب الأولى."
        },
        {
          "q": "هل يتجاهل حالة الأحرف؟",
          "a": "لا."
        },
        {
          "q": "هل يقارن الأسطر أم الكلمات؟",
          "a": "كل سطر عنصر."
        }
      ]
    },
    "en": {
      "title": "Find Shared Items in Two Line Lists | Adawaty",
      "description": "Get the unique intersection of two text lists. Keep the first list’s order and treat capitalization as significant.",
      "h1": "See which items both lists contain",
      "introHeading": "What this tool does",
      "intro": [
        "The tool compares line items from the first list against the second. It emits each match once, in first-list order.",
        "Surrounding spaces are trimmed and blank lines skipped, but capitalization still distinguishes items."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste one item per line in both boxes.",
            "Run the intersection and download the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Shared Apple and Banana appear in their order from the first list.",
            "Apple does not match lowercase apple."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This is exact comparison after trimming.",
            "It does not perform fuzzy or substring matching."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can repeated items appear twice in the result?",
          "a": "No."
        },
        {
          "q": "Which input sets the order?",
          "a": "The first list."
        },
        {
          "q": "Does it ignore case?",
          "a": "No."
        },
        {
          "q": "Does it compare whole lines?",
          "a": "Yes, one line is one item."
        }
      ]
    }
  },
  "list-union": {
    "ar": {
      "title": "دمج قائمتين وحذف التكرار | أدواتي",
      "description": "اجمع عناصر قائمتين في قائمة واحدة مع الاحتفاظ بأول ظهور لكل قيمة. المقارنة تراعي حالة الأحرف.",
      "h1": "اتحاد قائمتين دون تكرار العناصر",
      "introHeading": "طريقة العمل",
      "intro": [
        "يقرأ النموذج القائمة الأولى ثم الثانية، ويضيف العناصر التي لم تظهر من قبل.",
        "الفراغات المحيطة تُزال، وتُترك الكتابات ذات الحالة المختلفة كعناصر مستقلة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق القائمتين بأسطر منفصلة للعناصر.",
            "اختر الاتحاد ونزّل النص."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "Apple وOrange مع Orange وBanana تصبح Apple ثم Orange ثم Banana.",
            "Blue وblue تبقيان منفصلتين."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يُرتب الناتج أبجديًا.",
            "ليست مقارنة غير حساسة لحالة الحرف."
          ]
        }
      ],
      "faq": [
        {
          "q": "أين تظهر الإضافات من الثانية؟",
          "a": "بعد عناصر الأولى التي ظهرت قبلها."
        },
        {
          "q": "هل يضم المشترك مرة واحدة؟",
          "a": "نعم."
        },
        {
          "q": "هل يهمل الأسطر الفارغة؟",
          "a": "نعم."
        },
        {
          "q": "هل يعد Orange جزءًا من Blood Orange؟",
          "a": "لا، يقارن العنصر كاملًا."
        }
      ]
    },
    "en": {
      "title": "Combine Two Text Lists Without Duplicates | Adawaty",
      "description": "Build the union of two line lists, keeping each unique value in first-seen order. Case still matters.",
      "h1": "Keep one copy of every item from both lists",
      "introHeading": "What this tool does",
      "intro": [
        "The first list contributes its unique items first. The second list adds items that have not already appeared.",
        "Whitespace around each item is trimmed; differently capitalized spellings remain separate."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste both lists one item per line.",
            "Run the union and download the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Apple, Orange plus Orange, Banana gives Apple, Orange, Banana.",
            "Blue and blue are kept separately."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The union is not alphabetically sorted.",
            "A whole line is one item, not a phrase to search for substrings."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is a shared item included?",
          "a": "Yes, once."
        },
        {
          "q": "Does the order change?",
          "a": "First-seen order is retained."
        },
        {
          "q": "Are blank lines items?",
          "a": "No."
        },
        {
          "q": "Does it fold case?",
          "a": "No, case is significant."
        }
      ]
    }
  },
  "list-difference": {
    "ar": {
      "title": "طرح القائمة الثانية من الأولى | أدواتي",
      "description": "اعرض عناصر القائمة الأولى غير الموجودة في الثانية، دون تكرار. ترتيب القائمتين يؤثر على نتيجة الطرح.",
      "h1": "استبعاد الموجود في قائمة مرجعية",
      "introHeading": "طريقة العمل",
      "intro": [
        "تعمل الثانية كمرشح يستبعد العناصر المطابقة من الأولى. العناصر الموجودة في الثانية فقط لا تظهر في الناتج.",
        "تُزال الفراغات المحيطة والأسطر الفارغة، ولا تُساوى الحالات المختلفة للحروف."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق القائمة الأصلية أولًا.",
            "ألصق قائمة الاستبعاد ثانية ثم نزّل الفرق."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "إذا كانت الثانية Banana وMango، تبقى Apple وOrange من القائمة الأولى المختبرة.",
            "banana في الثانية لا تحذف Banana في الأولى."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "التبديل بين القائمتين يغيّر معنى العملية.",
            "لا يوجد وضع مطابقة جزئية أو غامضة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يظهر الفرق في الاتجاهين؟",
          "a": "لا، الأولى ناقص الثانية."
        },
        {
          "q": "هل يزيل التكرار من الناتج؟",
          "a": "نعم."
        },
        {
          "q": "هل يتجاهل حالة الحروف؟",
          "a": "لا."
        },
        {
          "q": "هل يحتفظ بترتيب الباقي؟",
          "a": "نعم، من القائمة الأولى."
        }
      ]
    },
    "en": {
      "title": "Subtract the Second Line List from the First | Adawaty",
      "description": "Find items unique to the first list relative to the second. Results are deduplicated and case-sensitive.",
      "h1": "Remove entries found on a reference list",
      "introHeading": "What this tool does",
      "intro": [
        "The first list contains the candidate items. The second is an exclusion list, so items only in the second never appear in the output.",
        "The tool trims surrounding spaces, skips blank lines and preserves the order of remaining first-list entries."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the source list first.",
            "Paste the exclusion list second and download."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Excluding Banana and Mango leaves Apple and Orange from the sample source.",
            "Lowercase banana does not remove capitalized Banana."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Swapping the two inputs can change the answer.",
            "This is exact, case-sensitive subtraction."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is it a symmetric difference?",
          "a": "No, the operation is first minus second."
        },
        {
          "q": "Can a retained item repeat?",
          "a": "No, the result is deduplicated."
        },
        {
          "q": "Does it find partial matches?",
          "a": "No."
        },
        {
          "q": "What order is used?",
          "a": "The first list’s order."
        }
      ]
    }
  },
  "text-diff-checker": {
    "ar": {
      "title": "مقارنة نصين سطرًا بسطر | أدواتي",
      "description": "راجع الأسطر المضافة والمحذوفة بين نسختين نصيتين. يعرض النموذج علامات الفرق والعدد لكل اتجاه.",
      "h1": "معرفة ما تغيّر على مستوى الأسطر",
      "introHeading": "طريقة العمل",
      "intro": [
        "ألصق النسخة السابقة والنسخة المعدّلة ليعرض النموذج الأسطر المتطابقة والمزالة والمضافة.",
        "تعديل كلمة في سطر قد يظهر كسطر قديم أزيل وآخر جديد أضيف؛ ليس مقارنة حرفية داخل السطر."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق النص الأصلي أولًا.",
            "ألصق الجديد ثم اقرأ علامات الفرق."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "تغيير old إلى new بعد first أعطى إضافة واحدة وحذفًا واحدًا.",
            "النصان المتساويان في الاختبار أعطيا صفرًا."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الناتج ليس ملف رقعة جاهزًا للتطبيق.",
            "المقارنة على مستوى السطر، لا على مستوى الكلمات."
          ]
        }
      ],
      "faq": [
        {
          "q": "ماذا تعني علامة +؟",
          "a": "سطر مضاف."
        },
        {
          "q": "ماذا تعني -؟",
          "a": "سطر محذوف."
        },
        {
          "q": "هل يعكس المدخلين تلقائيًا؟",
          "a": "لا، الترتيب يحدد الإضافة والحذف."
        },
        {
          "q": "هل يغير ملفاتي؟",
          "a": "لا، يعرض المقارنة فقط."
        }
      ]
    },
    "en": {
      "title": "Compare Two Texts Line by Line | Adawaty",
      "description": "See added and removed lines between two pasted versions, with counts and markers for each change.",
      "h1": "Review edits between two plain-text versions",
      "introHeading": "What this tool does",
      "intro": [
        "Put the previous text first and changed text second. The result lists matching and differing lines with diff-style prefixes.",
        "Editing one word on a line can appear as one removal plus one addition, since the unit of comparison is the whole line."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the original version.",
            "Paste the changed version and inspect the markers."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Changing old to new after first shows one addition and one removal.",
            "Identical sample texts return zero changes."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The display is not an apply-ready patch file.",
            "It compares lines rather than highlighting each changed character."
          ]
        }
      ],
      "faq": [
        {
          "q": "What does plus mean?",
          "a": "The line was added."
        },
        {
          "q": "What does minus mean?",
          "a": "The line was removed."
        },
        {
          "q": "Does input order matter?",
          "a": "Yes; it determines the direction of changes."
        },
        {
          "q": "Does it modify the original?",
          "a": "No, it shows a report."
        }
      ]
    }
  },
  "text-file-line-sorter": {
    "ar": {
      "title": "ترتيب أسطر ملف نصي أبجديًا | أدواتي",
      "description": "رتّب الأسطر غير الفارغة في ملف نصي محليًا. يُنقل الفارغ لنهاية الناتج دون حذف السطور المتكررة.",
      "h1": "فرز السطور داخل نسخة منفصلة",
      "introHeading": "طريقة العمل",
      "intro": [
        "يقرأ المتصفح ملفًا نصيًا ويرتب السطور غير الفارغة حسب لغة العرض، ويضع السطور الفارغة بعد باقي المحتوى.",
        "لا يتعامل مع السطر كعمود جدول أو رقم، ولا يحذف التكرار."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر ملفًا نصيًا.",
            "شغّل الفرز ونزّل الملف الجديد."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "السطور zebra ثم pear ثم apple تظهر apple ثم pear ثم zebra.",
            "السطر الفارغ بين pear وapple ينتهي بعد السطرين."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "ترتيب الأحرف يمكن أن يتأثر باللغة.",
            "تُوحّد نهايات الأسطر إلى فاصل سطر."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يحذف التكرار؟",
          "a": "لا."
        },
        {
          "q": "أين تذهب الأسطر الفارغة؟",
          "a": "إلى آخر النص."
        },
        {
          "q": "هل يحفظ فوق الأصل؟",
          "a": "لا."
        },
        {
          "q": "هل يفرز أرقامًا عدديًا؟",
          "a": "لا، الفرز نصي."
        }
      ]
    },
    "en": {
      "title": "Sort Lines Alphabetically in a Text File | Adawaty",
      "description": "Sort nonempty lines in a plain-text file. Empty lines move to the end and duplicate lines are kept.",
      "h1": "Reorder text lines in a new file",
      "introHeading": "What this tool does",
      "intro": [
        "The tool reads a local text file and sorts nonempty lines using the interface language’s text comparison.",
        "Empty lines are counted and moved after the sorted lines; duplicates are not deduplicated."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select a text file.",
            "Sort and download the new file."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "zebra, pear and apple sort to apple, pear and zebra.",
            "A blank line between pear and apple moves to the end."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Language can affect collation.",
            "Line endings are normalized to newline separators."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it drop repeats?",
          "a": "No."
        },
        {
          "q": "Are blank lines removed?",
          "a": "No, they move to the end."
        },
        {
          "q": "Does it replace the source file?",
          "a": "No."
        },
        {
          "q": "Is sorting numeric?",
          "a": "No, it is text ordering."
        }
      ]
    }
  }
};
