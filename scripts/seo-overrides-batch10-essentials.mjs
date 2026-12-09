/** Independently written Arabic/English guides with verified examples. */
export const SEO_OVERRIDES_BATCH10_ESSENTIALS = {
  "query-string-builder": {
    "ar": {
      "title": "بناء Query String من كائن JSON | أدواتي",
      "description": "كوّن معاملات الرابط من مفاتيح كائن JSON. المصفوفة تكرر اسم المعامل، وnull يعطي قيمة فارغة، ولا يُرسل الناتج إلى أي عنوان.",
      "h1": "بناء معاملات الرابط من JSON",
      "introHeading": "طريقة العمل",
      "intro": [
        "إذا كانت البيانات منظمة في كائن، يحوّل المولد كل مفتاح إلى اسم في الاستعلام بدل ترميز المسافات والرموز يدويًا.",
        "يمكن استخدام مصفوفة تحت مفتاح واحد لتكرار ذلك المفتاح بقيم متعددة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق كائن JSON بسيطًا.",
            "شغّل الأداة وألحق الناتج بعنوان مناسب بعد مراجعته."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "المفتاح q بالقيمة two words يعطي q=two+words.",
            "القيم red وblue تحت tag تنتج tag=red&tag=blue."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تدخل مصفوفة في المستوى الأعلى.",
            "الكائنات المتداخلة لا تتحول إلى بنية معاملات متداخلة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يبدأ الناتج بعلامة استفهام؟",
          "a": "نعم."
        },
        {
          "q": "ماذا تفعل null؟",
          "a": "تنتج قيمة فارغة بعد =."
        },
        {
          "q": "هل يحذف false أو الصفر؟",
          "a": "لا، يظهران false و0."
        },
        {
          "q": "هل يختبر صحة الرابط؟",
          "a": "لا، ينتج الاستعلام فقط."
        }
      ]
    },
    "en": {
      "title": "Query String Builder from JSON | Adawaty",
      "description": "Turn object keys into URL query parameters. Arrays become repeated keys, null becomes an empty value, and spaces are encoded for you.",
      "h1": "Build URL query parameters from an object",
      "introHeading": "What this tool does",
      "intro": [
        "Paste a small JSON object if you already know the names and values to send as URL parameters.",
        "The output includes the leading question mark. Arrays are useful when a service expects the same parameter name more than once."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter a JSON object rather than a top-level array.",
            "Generate the query and review it before adding it to a URL."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A q value of two words produces q=two+words.",
            "A tag array containing red and blue becomes tag=red&tag=blue."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Use scalar values and lists of those values for predictable results.",
            "Nested objects are not flattened into their own keys."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does null disappear?",
          "a": "No. It becomes a key with an empty value."
        },
        {
          "q": "Are zero and false preserved?",
          "a": "Yes, as 0 and false."
        },
        {
          "q": "Does it make a request?",
          "a": "No. The output is a text snippet."
        },
        {
          "q": "Can a query contain repeated names?",
          "a": "Yes; provide an array under that key."
        }
      ]
    }
  },
  "date-difference-calculator": {
    "ar": {
      "title": "حساب الفرق بين تاريخين بالأيام والأسابيع | أدواتي",
      "description": "اعرف المسافة بين تاريخين بالأيام والأسابيع. لا يضيف الحساب يومًا للنهاية، وتبديل ترتيب التاريخين لا يغير الفرق.",
      "h1": "المدة بين تاريخين في التقويم",
      "introHeading": "طريقة العمل",
      "intro": [
        "استخدم هذه الأداة لقياس الأيام التي تفصل بين تاريخين، دون عدّ تاريخي البداية والنهاية كأيام مشمولة.",
        "يظهر الفارق بالأيام مع قيمته المكافئة بالأسابيع، ويظل موجبًا أو صفرًا."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "حدد أول تاريخ في الحقل الأول.",
            "حدد التاريخ الآخر واقرأ القيمتين."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "من 28 فبراير 2024 إلى 1 مارس 2024: يومان.",
            "التبديل بينهما يعرض اليومين نفسيهما."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يشمل الحساب كلًا من الطرفين كأيام في النطاق.",
            "لا توجد إعدادات للعطلات أو أيام العمل."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يدخل 29 فبراير في الفرق؟",
          "a": "نعم في السنة الكبيسة عند عبوره."
        },
        {
          "q": "هل يتغير الناتج إذا عكست التاريخين؟",
          "a": "لا، تحسب الأداة مقدار الفرق."
        },
        {
          "q": "هل يحسب ساعات اليوم؟",
          "a": "لا، الإدخال تاريخ فقط."
        },
        {
          "q": "متى أستخدم الحاسبة الشاملة؟",
          "a": "إذا أردت عدّ تاريخي البداية والنهاية نفسيهما."
        }
      ]
    },
    "en": {
      "title": "Days and Weeks Between Two Dates | Adawaty",
      "description": "Measure the gap between calendar dates in days and weeks. Reversing the date order does not change the size of the gap.",
      "h1": "Calculate how far apart two dates are",
      "introHeading": "What this tool does",
      "intro": [
        "The gap between two dates measures elapsed calendar days rather than counting both endpoints as days in a set.",
        "A week equivalent appears alongside the day count. Use an inclusive count if both endpoint dates should be counted."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select the two calendar dates.",
            "Read the number of days and the equivalent number of weeks."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "February 28 to March 1, 2024 is two days apart.",
            "Reversing those same inputs still gives two days."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The result is unsigned; it does not indicate direction.",
            "It does not discard weekends or public holidays."
          ]
        }
      ],
      "faq": [
        {
          "q": "Are leap days counted?",
          "a": "Yes when they fall in the elapsed span."
        },
        {
          "q": "Are both endpoints counted?",
          "a": "No, the end date does not add an extra day."
        },
        {
          "q": "Does this calculate business days?",
          "a": "No. It uses calendar days."
        },
        {
          "q": "Can I add clock times?",
          "a": "No, both fields are dates."
        }
      ]
    }
  },
  "date-add-subtract-calculator": {
    "ar": {
      "title": "إضافة أو طرح أيام وأسابيع وشهور من تاريخ | أدواتي",
      "description": "احسب تاريخًا بعد مدة أو قبلها. اختر الأيام أو الأسابيع أو الأشهر أو السنوات وراجع انتقال التواريخ عند نهاية الشهر.",
      "h1": "إضافة مدة تقويمية إلى تاريخ البداية",
      "introHeading": "طريقة العمل",
      "intro": [
        "اختر تاريخًا ثابتًا ثم حدد هل تريد التحرك للأمام أو للخلف.",
        "عند التعامل مع الأشهر، قد تنتقل أيام آخر الشهر إلى الشهر اللاحق بدل تثبيتها عند آخر يوم فيه."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر تاريخ البداية والإضافة أو الطرح.",
            "اكتب العدد وحدد الوحدة واقرأ التاريخ الناتج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "إضافة يومين إلى 28 فبراير 2024 تعطي 1 مارس 2024.",
            "إضافة شهر إلى 31 يناير 2024 تعطي 2 مارس 2024."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الأسابيع تحسب بمضاعفات سبعة أيام.",
            "لا تُستبعد عطلات نهاية الأسبوع، ولا تُثبّت التواريخ تلقائيًا بآخر الشهر."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل أستطيع طرح أسابيع؟",
          "a": "نعم؛ اختر الطرح والأسابيع."
        },
        {
          "q": "لماذا تخطت إضافة الشهر فبراير؟",
          "a": "لأن اليوم 31 غير موجود فيه وتنتقل الزيادة إلى مارس."
        },
        {
          "q": "هل يظهر تنسيق يسهل نسخه؟",
          "a": "نعم، يظهر التاريخ الرقمي بجانب النص المحلي."
        },
        {
          "q": "هل يحسب الاستحقاق الفعلي للعمل؟",
          "a": "لا. يعامل كل يوم على أنه يوم تقويمي."
        }
      ]
    },
    "en": {
      "title": "Add or Subtract Days, Weeks, Months or Years | Adawaty",
      "description": "Shift a date forward or backward in calendar units and check how month-end dates roll over.",
      "h1": "Calculate a date before or after a starting date",
      "introHeading": "What this tool does",
      "intro": [
        "Choose your date, direction and unit to find a calendar offset. For example, use days for an exact number of midnights or weeks for multiples of seven days.",
        "Checking the target date is especially important when adding months to a date near the end of its month."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose the starting date and Add or Subtract.",
            "Enter an amount, pick a calendar unit and read the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "February 28, 2024 plus two days gives March 1, 2024.",
            "January 31, 2024 plus one month rolls over to March 2, 2024."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "It does not clamp missing dates to the end of the target month.",
            "The result does not adjust for public holidays."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I move back by weeks?",
          "a": "Yes, select Subtract and weeks."
        },
        {
          "q": "Why did one month move into March?",
          "a": "February cannot hold day 31, so the excess rolls over."
        },
        {
          "q": "Can I copy a numeric date?",
          "a": "Yes; the result includes a year-month-day value."
        },
        {
          "q": "Is it a workday calculator?",
          "a": "No; its arithmetic uses ordinary calendar days."
        }
      ]
    }
  },
  "inclusive-date-range-calculator": {
    "ar": {
      "title": "عد أيام الفترة مع يوم البداية والنهاية | أدواتي",
      "description": "اعرف عدد الأيام داخل نطاق تاريخين شاملًا الطرفين. تصلح للجدول الذي تُحسب فيه كل التواريخ المحددة.",
      "h1": "حساب أيام فترة تقويمية شاملة",
      "introHeading": "طريقة العمل",
      "intro": [
        "استخدم هذه الحاسبة إذا كان المطلوب عدد التواريخ الموجودة في فترة، وليس فرق الأيام بين طرفيها.",
        "تشمل النتيجة التاريخ الأول والأخير، ولذلك يُحسب التاريخ الواحد يومًا إذا كان في الحقلين."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل بداية النطاق.",
            "اختر نهايةً في اليوم نفسه أو بعده واقرأ العدد."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "من 28 فبراير 2024 إلى 1 مارس 2024: ثلاثة أيام.",
            "من 1 مارس 2024 إلى اليوم نفسه: يوم واحد."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "ترفض الحاسبة نهايةً أسبق من البداية.",
            "تُحسب كل الأيام، ولا تُحذف الإجازات."
          ]
        }
      ],
      "faq": [
        {
          "q": "لماذا تعطي يومًا لتاريخين متساويين؟",
          "a": "لأن هناك تاريخًا واحدًا مشمولًا."
        },
        {
          "q": "هل تتجاوز عطلة الأسبوع؟",
          "a": "لا؛ تعد كل تاريخ."
        },
        {
          "q": "هل تعكس التاريخين بدل رفضهما؟",
          "a": "لا. اجعل البداية أولًا."
        },
        {
          "q": "ما الفرق عن حاسبة المدة؟",
          "a": "هذه تزيد التاريخ الأخير كجزء مشمول."
        }
      ]
    },
    "en": {
      "title": "Inclusive Date Range: Count Both Endpoints | Adawaty",
      "description": "Count each calendar date in a range, including both start and end. A same-day range counts as one day.",
      "h1": "Count dates in a range inclusively",
      "introHeading": "What this tool does",
      "intro": [
        "For calendar coverage, both the first and last date belong to the range. This differs from the elapsed time separating those dates.",
        "Choose this count when a same-day interval should contain one date rather than return zero."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select the first date to include.",
            "Select the last included date and calculate."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "February 28 through March 1, 2024 contains three dates.",
            "March 1 through March 1 contains one date."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "An end date earlier than the start is rejected.",
            "Weekends and holidays are included."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why does a one-date range count as one?",
          "a": "The date itself is part of the inclusive range."
        },
        {
          "q": "Are weekends excluded?",
          "a": "No. Every calendar day counts."
        },
        {
          "q": "May I enter the later date first?",
          "a": "No, enter the dates in order."
        },
        {
          "q": "Where do I get elapsed days instead?",
          "a": "Use the regular date difference tool."
        }
      ]
    }
  },
  "decimal-hours-to-time-calculator": {
    "ar": {
      "title": "تحويل الساعات العشرية إلى ساعات ودقائق وثوانٍ | أدواتي",
      "description": "حوّل 7.75 ساعة ونحوها إلى تنسيق ساعات ودقائق وثوانٍ. يحسب الموقع مدة لا وقتًا على الساعة.",
      "h1": "تحويل كسور الساعات إلى مدة قابلة للقراءة",
      "introHeading": "طريقة العمل",
      "intro": [
        "الجزء العشري من الساعة ليس عدد دقائق مكتوبًا بعد الفاصلة؛ 0.75 ساعة تساوي 45 دقيقة.",
        "تحوّل الأداة القيمة إلى عدد ثوانٍ مقرب ثم تعرض مكونات المدة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب المدة بالساعات العشرية.",
            "اضغط التحويل واقرأ الساعات والدقائق والثواني."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "7.75 ساعة تعطي 7:45:00.",
            "1.1 ساعة تعطي 1:06:00 لا ساعة وعشر دقائق."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الناتج مدة، ولا يعود إلى الصفر عند منتصف الليل.",
            "لا يحوّل قيمة على شكل ساعة:دقيقة في الاتجاه المعاكس."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل 1.1 تعني ساعة وعشر دقائق؟",
          "a": "لا؛ تعني ساعة وست دقائق."
        },
        {
          "q": "هل يحافظ على الثواني الكسرية؟",
          "a": "لا، يقرب إلى أقرب ثانية."
        },
        {
          "q": "هل يجب إدخال تاريخ؟",
          "a": "لا، أدخل عدد الساعات فقط."
        },
        {
          "q": "هل الناتج موعد؟",
          "a": "لا، هو مدة."
        }
      ]
    },
    "en": {
      "title": "Decimal Hours to Hours, Minutes and Seconds | Adawaty",
      "description": "Convert fractional hours to an hours:minutes:seconds duration. See why 1.1 hours is one hour and six minutes.",
      "h1": "Convert a decimal hour value to a duration",
      "introHeading": "What this tool does",
      "intro": [
        "Time reports sometimes store durations as a decimal fraction of an hour instead of separate minute and second fields.",
        "The calculator converts decimal hours to seconds, rounds to a whole second and displays the three parts."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter an hour value with its fractional part.",
            "Read the hours, two-digit minutes and two-digit seconds."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "7.75 hours becomes 7:45:00.",
            "1.1 hours becomes 1:06:00, not 1:10:00."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This is a duration and does not wrap after 24 hours.",
            "It does not take a clock time as input."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why is .1 hour six minutes?",
          "a": "One tenth of 60 minutes is six minutes."
        },
        {
          "q": "Does it keep fractions of seconds?",
          "a": "No, it rounds to the nearest second."
        },
        {
          "q": "Is it a time-zone converter?",
          "a": "No, there is no time zone or date input."
        },
        {
          "q": "Can it convert back to decimal hours?",
          "a": "Not in this tool."
        }
      ]
    }
  },
  "age-calculator": {
    "ar": {
      "title": "حساب العمر بين تاريخ الميلاد وتاريخ محدد | أدواتي",
      "description": "احسب السنوات المكتملة والأشهر والأيام من الميلاد، أو اختر تاريخًا مرجعيًا سابقًا أو لاحقًا للمقارنة.",
      "h1": "العمر في يوم تختاره",
      "introHeading": "طريقة العمل",
      "intro": [
        "يمكن أن يكون السؤال عن العمر اليوم أو في يوم حدث محدد. اكتب تاريخ الميلاد وأضف تاريخ الحساب عند الحاجة.",
        "يظهر عدد السنوات المكتملة مع تفاصيل الشهور والأيام وإجمالي الأيام منذ الميلاد."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر تاريخ الميلاد.",
            "اترك المرجع فارغًا لليوم أو اختر تاريخًا محددًا للحساب عنده."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "من 15 يناير 2000 إلى 20 مارس 2024: 24 سنة وإجمالي 8,831 يومًا.",
            "من 10 فبراير 2024 إلى 5 مارس 2024: 24 يومًا إجمالًا."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يجوز أن يسبق المرجع الميلاد.",
            "لا يُدخل وقت الميلاد أو الساعة المرجعية."
          ]
        }
      ],
      "faq": [
        {
          "q": "ماذا يحدث إذا تركت المرجع فارغًا؟",
          "a": "يُستخدم تاريخ اليوم."
        },
        {
          "q": "هل يمكن الحساب لتاريخ مستقبلي؟",
          "a": "نعم، اختر المرجع الذي تريده."
        },
        {
          "q": "هل يكتفي بطرح السنتين؟",
          "a": "لا، يفحص الأشهر والأيام أيضًا."
        },
        {
          "q": "هل يعطي العمر بالدقائق؟",
          "a": "لا؛ يعرض مكونات التقويم وإجمالي الأيام."
        }
      ]
    },
    "en": {
      "title": "Age Calculator as of a Chosen Date | Adawaty",
      "description": "Find completed years, remaining months and days, and total days since birth. Choose an optional date to calculate age as of that day.",
      "h1": "Find age on a reference date",
      "introHeading": "What this tool does",
      "intro": [
        "Enter a birth date and optionally the date you want the result to describe, such as an anniversary or a past event.",
        "The calculator gives the completed years plus calendar details and the total days elapsed."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose the birth date.",
            "Choose a reference date, or leave it blank for today."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "January 15, 2000 to March 20, 2024 is 24 completed years and 8,831 total days.",
            "February 10 to March 5, 2024 is 24 total days."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The reference cannot precede the birth date.",
            "Time of birth and individual hours are not inputs."
          ]
        }
      ],
      "faq": [
        {
          "q": "What if the reference date is blank?",
          "a": "The calculator uses today’s date."
        },
        {
          "q": "Can I use a future reference?",
          "a": "Yes. Set the date explicitly."
        },
        {
          "q": "Does it report total days as well?",
          "a": "Yes, along with the year, month and day breakdown."
        },
        {
          "q": "Does it calculate your age to the minute?",
          "a": "No. Both fields represent calendar dates."
        }
      ]
    }
  },
  "rgb-to-hex-converter": {
    "ar": {
      "title": "تحويل RGB إلى كود اللون HEX | أدواتي",
      "description": "أدخل القنوات الحمراء والخضراء والزرقاء لتحصل على رمز HEX من ست خانات صالح للنسخ إلى CSS أو ملف تصميم.",
      "h1": "من قنوات RGB إلى كتابة HEX",
      "introHeading": "طريقة العمل",
      "intro": [
        "تحدد ثلاث قنوات مقدار الأحمر والأخضر والأزرق في اللون. التحويل يغير طريقة كتابة القيم لا اللون نفسه.",
        "الناتج يبدأ بعلامة # وتحتفظ كل قناة بخانتين حتى لو كانت القيمة صغيرة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب القنوات بالترتيب أحمر ثم أخضر ثم أزرق.",
            "شغّل التحويل وانسخ رمز اللون."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "64 و128 و255 تعطي #4080FF.",
            "0 و15 و16 تعطي #000F10."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "المجال من 0 إلى 255 لكل قناة.",
            "لا يوجد حقل لقيمة الشفافية."
          ]
        }
      ],
      "faq": [
        {
          "q": "لماذا تبقى الأصفار؟",
          "a": "لتحتفظ كل قناة بخانتين."
        },
        {
          "q": "هل يتغير اللون؟",
          "a": "لا، التمثيل فقط هو الذي يتغير."
        },
        {
          "q": "هل أستطيع إدخال RGBA؟",
          "a": "لا، الأداة تقبل ثلاث قنوات."
        },
        {
          "q": "هل يحول HEX بالعكس؟",
          "a": "هذه الصفحة تستقبل RGB وتنتج HEX فقط."
        }
      ]
    },
    "en": {
      "title": "RGB to HEX Color Converter | Adawaty",
      "description": "Convert red, green and blue channels to a six-digit hex code. Copy the result for CSS or a design palette.",
      "h1": "Get a hexadecimal color code from RGB",
      "introHeading": "What this tool does",
      "intro": [
        "Convert numeric red, green and blue values to the shorter notation used by many design and web tools.",
        "Each channel is written with two hex digits. The leading hash is included in the result."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the red, green and blue channel values.",
            "Convert and copy the six-digit color code."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "RGB 64, 128, 255 produces #4080FF.",
            "RGB 0, 15, 16 produces #000F10."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Keep each channel between 0 and 255.",
            "The output does not contain an alpha channel."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why does 15 appear as 0F?",
          "a": "A single digit is padded to keep the channel two digits wide."
        },
        {
          "q": "Can it accept an alpha value?",
          "a": "No. Only RGB channels are entered."
        },
        {
          "q": "Is a # included?",
          "a": "Yes, before the six hex digits."
        },
        {
          "q": "Will the shade change when I convert?",
          "a": "No. It is the same color expressed differently."
        }
      ]
    }
  },
  "rgb-to-hsl-converter": {
    "ar": {
      "title": "تحويل RGB إلى درجة اللون والتشبع والإضاءة HSL | أدواتي",
      "description": "حوّل قنوات RGB إلى صيغة hsl جاهزة لـCSS، واقرأ تشبع اللون وإضاءته كنسبتين مئويتين.",
      "h1": "قراءة اللون بصيغة HSL",
      "introHeading": "طريقة العمل",
      "intro": [
        "تعرض HSL درجة اللون والتشبع والإضاءة بدل ثلاثة مقادير للأحمر والأخضر والأزرق.",
        "يساعد هذا التمثيل على رؤية الفرق بين درجة اللون ودرجة تشبعه قبل تعديل لوحة ألوان."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل قنوات RGB الثلاث.",
            "انسخ دالة hsl بعد قراءة قيمها."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "255 و0 و0 تعطي hsl(0, 100.0%, 50.0%).",
            "128 في القنوات كلها تعطي hsl(0, 0.0%, 50.2%)."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "القنوات بين 0 و255.",
            "الناتج يقرب درجة اللون إلى عدد صحيح والتشبع والإضاءة إلى منزلة عشرية."
          ]
        }
      ],
      "faq": [
        {
          "q": "ما معنى تشبع 0%؟",
          "a": "لون رمادي لا يعتمد على درجة اللون."
        },
        {
          "q": "هل يدعم الشفافية؟",
          "a": "لا؛ لا توجد قناة ألفا."
        },
        {
          "q": "هل الناتج رمز HEX؟",
          "a": "لا، هو دالة hsl."
        },
        {
          "q": "هل يمكن استخدام الدالة في CSS؟",
          "a": "نعم، أدخلها حيث تقبل الخاصية لونًا."
        }
      ]
    },
    "en": {
      "title": "RGB to HSL: Hue, Saturation and Lightness | Adawaty",
      "description": "Convert three RGB values into an HSL function with hue and percentages for saturation and lightness.",
      "h1": "See hue and saturation separately from brightness",
      "introHeading": "What this tool does",
      "intro": [
        "Translate a color from additive red, green and blue channels to HSL so its saturation and lightness are easier to read.",
        "The output is a callable CSS hsl value with rounded numbers, not a new color picked by the tool."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the three RGB channels.",
            "Read or copy the generated hsl expression."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "RGB 255, 0, 0 yields hsl(0, 100.0%, 50.0%).",
            "RGB 128, 128, 128 yields hsl(0, 0.0%, 50.2%)."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Use RGB channels between 0 and 255.",
            "Hue is rounded to a whole number; percentages show one decimal place."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why does the gray example have zero saturation?",
          "a": "Equal RGB channels have no hue saturation."
        },
        {
          "q": "Does the result contain opacity?",
          "a": "No. The tool does not accept alpha."
        },
        {
          "q": "Is lightness the blue channel?",
          "a": "No. It is calculated from the RGB values."
        },
        {
          "q": "Does it generate a CSS file?",
          "a": "No. Copy the hsl value into a declaration."
        }
      ]
    }
  },
  "html-entity-encoder-decoder": {
    "ar": {
      "title": "ترميز وفك رموز HTML الأساسية | أدواتي",
      "description": "حوّل علامات مثل < و& إلى كيانات HTML أو استعد النص الأصلي. يدعم خمسة رموز فقط ولا ينفذ شيفرة HTML.",
      "h1": "تحويل العلامات بين النص وكيانات HTML",
      "introHeading": "طريقة العمل",
      "intro": [
        "ترميز علامات HTML الأساسية يجعل مثالًا قصيرًا قابلًا للعرض كنص بدلاً من معاملته كوسوم في السياق المناسب.",
        "الوضع العكسي يعيد الرموز الخمسة التي تتعرف عليها الأداة؛ فليس كل كيان HTML مدعومًا."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر الترميز أو الفك.",
            "الصق النص وانسخ الناتج بعد فحصه."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "ترميز <a>& يعطي &lt;a&gt;&amp;.",
            "في وضع الفك يبقى &nbsp; دون تغيير."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "يدعم الترميز علامات & و< و> والاقتباسين.",
            "ليس منقيًا عامًا لمدخلات HTML غير موثوقة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يفك &nbsp;؟",
          "a": "لا، ليس ضمن المجموعة المدعومة."
        },
        {
          "q": "هل ينفذ الوسوم؟",
          "a": "لا، يعرض الناتج كنص."
        },
        {
          "q": "كيف يمثل الاقتباس المفرد؟",
          "a": "بالكيان &#39;."
        },
        {
          "q": "هل يمكن فك الناتج ثانية؟",
          "a": "نعم، اختر وضع الفك للرموز المدعومة."
        }
      ]
    },
    "en": {
      "title": "Encode or Decode Five Basic HTML Entities | Adawaty",
      "description": "Convert ampersands, angle brackets and quotes into HTML entities, or decode those basic entities back into text.",
      "h1": "Escape or restore common HTML marks",
      "introHeading": "What this tool does",
      "intro": [
        "Use Encode to turn common markup punctuation into entity notation when preparing a snippet to show as text.",
        "Decode performs the inverse mapping for the same small set. It is not a full HTML parser or an input sanitizer."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose Encode or Decode.",
            "Paste a short snippet and inspect the result before copying."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Encoding <a>& gives &lt;a&gt;&amp;.",
            "Decoding leaves &nbsp; intact."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The tool handles ampersands, angle brackets and both quote marks.",
            "Do not use it as general security sanitization."
          ]
        }
      ],
      "faq": [
        {
          "q": "What does it use for an apostrophe?",
          "a": "It produces &#39;."
        },
        {
          "q": "Will it decode every named entity?",
          "a": "No. Only the supported set is recognized."
        },
        {
          "q": "Does it render HTML?",
          "a": "No, it returns text."
        },
        {
          "q": "Are ampersands encoded too?",
          "a": "Yes, as &amp;."
        }
      ]
    }
  },
  "csv-to-json-converter": {
    "ar": {
      "title": "تحويل نص CSV إلى مصفوفة JSON | أدواتي",
      "description": "حوّل جدول CSV ملصوقًا إلى JSON. يصبح الصف الأول أسماء حقول وتظل قيم الصفوف نصوصًا.",
      "h1": "تحويل جدول نصي إلى سجلات JSON",
      "introHeading": "طريقة العمل",
      "intro": [
        "يستخدم المحول أول صف في CSV لاستخراج أسماء الحقول ثم ينشئ كائنًا من كل صف بيانات.",
        "هذا المسار يقرأ النص الملصوق، وتحفظ النتيجة القيم كنصوص حتى عندما تظهر أرقامًا."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق CSV مع صف عناوين وصف بيانات واحد على الأقل.",
            "شغّل التحويل وانسخ مصفوفة JSON."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "العنوانان name وscore مع صف Ali,95 يعطيان score بقيمة نصية \"95\".",
            "الحقل \"hot, dry\" يبقى قيمة واحدة رغم الفاصلة."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "أسماء الحقول غير فارغة ولا تتكرر.",
            "الخلايا الناقصة تتحول إلى نص فارغ، لا إلى قيمة null."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل الرقم 95 يصبح عددًا؟",
          "a": "لا، القيم الناتجة نصوص."
        },
        {
          "q": "هل أضع الحقول ذات الفواصل بين اقتباسين؟",
          "a": "نعم، استخدم اقتباسات CSV."
        },
        {
          "q": "هل يصلح بدون عناوين؟",
          "a": "لا، الصف الأول مخصص للعناوين."
        },
        {
          "q": "هل يقرأ ملفًا من قائمة التنزيلات؟",
          "a": "هذه الصفحة تأخذ نصًا ملصوقًا فقط."
        }
      ]
    },
    "en": {
      "title": "Pasted CSV to JSON Records | Adawaty",
      "description": "Paste CSV with unique headers and convert each row into a JSON object. Quoted commas stay inside the field.",
      "h1": "Turn spreadsheet-like text into a JSON array",
      "introHeading": "What this tool does",
      "intro": [
        "Copy a small comma-separated table into the input. The first row becomes property names, and each remaining row becomes one JSON object.",
        "The converter preserves values as strings. A score written as 95 therefore does not automatically become a JSON number."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste CSV containing headers and at least one record.",
            "Convert and copy the JSON output."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "The row Ali,95 under name,score produces a score of \"95\".",
            "A quoted value \"hot, dry\" stays a single property value."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Use distinct, nonempty header names.",
            "A missing value becomes an empty string; the tool does not infer data types."
          ]
        }
      ],
      "faq": [
        {
          "q": "Do quoted commas work?",
          "a": "Yes, put a field containing commas in double quotes."
        },
        {
          "q": "Will numbers be inferred?",
          "a": "No. Output values remain strings."
        },
        {
          "q": "Can two columns share a name?",
          "a": "No, the tool rejects duplicate headers."
        },
        {
          "q": "Do I upload a file?",
          "a": "No, this page accepts pasted CSV text."
        }
      ]
    }
  },
  "json-to-csv-converter": {
    "ar": {
      "title": "تحويل مصفوفة كائنات JSON إلى نص CSV | أدواتي",
      "description": "حوّل سجلات JSON إلى صفوف مفصولة بفواصل. تظهر المفاتيح المختلفة كأعمدة وتبقى الحقول غير الموجودة فارغة.",
      "h1": "ترتيب سجلات JSON في جدول CSV",
      "introHeading": "طريقة العمل",
      "intro": [
        "عندما تكون لديك مصفوفة كائنات، يضع المحول لكل مفتاح عمودًا ولكل كائن صفًا.",
        "إذا ظهر مفتاح في كائن متأخر، يضيفه المحول إلى العناوين ويترك خاناته الناقصة فارغة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق مصفوفة كائنات JSON غير فارغة.",
            "شغّل التحويل وانسخ نص الجدول."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "سجل يحتوي name وscore، وآخر يحتوي name وcity، يعطي أعمدة name,score,city.",
            "القيمة hot, dry تظهر بين اقتباسين في CSV."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يقبل كائنًا منفردًا بدل المصفوفة.",
            "لا تفترض أنه يوزع البنية المتداخلة على أعمدة مستقلة."
          ]
        }
      ],
      "faq": [
        {
          "q": "ماذا يحدث إن غاب مفتاح؟",
          "a": "تبقى خانة ذلك العمود فارغة."
        },
        {
          "q": "هل يقبل مصفوفة أرقام؟",
          "a": "لا، العناصر يجب أن تكون كائنات."
        },
        {
          "q": "كيف تظهر الفاصلة داخل قيمة؟",
          "a": "تُحاط القيمة بعلامتي اقتباس."
        },
        {
          "q": "هل ينتج ورقة Excel؟",
          "a": "لا، ينتج نص CSV."
        }
      ]
    },
    "en": {
      "title": "JSON Array of Objects to CSV Text | Adawaty",
      "description": "Convert JSON objects to CSV rows. The converter adds columns for distinct keys and leaves missing values blank.",
      "h1": "Make a table from JSON records",
      "introHeading": "What this tool does",
      "intro": [
        "Paste a nonempty array of objects. The converter builds a shared heading row from the keys it encounters, then outputs one row for each object.",
        "It escapes commas in cell values rather than splitting those values into extra columns."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste a JSON array whose elements are objects.",
            "Convert and copy the resulting CSV text."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Objects with name and score, then name and city, produce name,score,city.",
            "The cell hot, dry becomes \"hot, dry\" in the CSV."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "A bare object or an array of numbers is not accepted.",
            "The tool is not a nested data flattener."
          ]
        }
      ],
      "faq": [
        {
          "q": "What if a key is missing from one object?",
          "a": "Its cell is empty in that row."
        },
        {
          "q": "Can the headers come from different objects?",
          "a": "Yes, distinct top-level keys are combined."
        },
        {
          "q": "Are commas inside values preserved?",
          "a": "Yes, with CSV quoting."
        },
        {
          "q": "Does this produce an Excel workbook?",
          "a": "No, it produces CSV text."
        }
      ]
    }
  },
  "unicode-code-point-converter": {
    "ar": {
      "title": "تحويل النص إلى نقاط Unicode بصيغة U+ والعكس | أدواتي",
      "description": "اعرف نقطة Unicode لكل محرف، بما في ذلك الرموز التعبيرية، أو حوّل رموز U+ إلى نص مرة أخرى.",
      "h1": "قراءة نقاط الترميز في النص",
      "introHeading": "طريقة العمل",
      "intro": [
        "يحصل كل محرف على قيمة Unicode مكتوبة بالست عشري بعد U+. يمكن استخدام الأداة عند مقارنة رموز متشابهة في الشكل.",
        "لفك الرموز، الصق نقاط Unicode مفصولة بمسافات لتحصل على المحارف المقابلة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر تحويل النص إلى نقاط أو فك النقاط.",
            "اكتب المدخل بصيغة الوضع المختار."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "A🚀 تعطي U+0041 U+1F680.",
            "U+0628 U+0041 تعيد الباء متبوعة بالحرف A."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "تسلسل رمز تعبيري مركب قد يظهر كنقاط متعددة.",
            "وضع الفك يتطلب بادئة U+ وليس بايتات UTF-8."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يدعم العربية؟",
          "a": "نعم، للباء مثلًا النقطة U+0628."
        },
        {
          "q": "هل تظهر المسافات؟",
          "a": "تُحوَّل المحارف بما فيها المسافة إلى نقاط."
        },
        {
          "q": "هل الناتج UTF-8؟",
          "a": "لا؛ هذه نقاط ترميز وليست بايتات."
        },
        {
          "q": "كيف أفصل نقاطًا متعددة؟",
          "a": "استخدم مسافات بينها في وضع الفك."
        }
      ]
    },
    "en": {
      "title": "Convert Text to Unicode Code Points and Back | Adawaty",
      "description": "Inspect U+ code-point notation for text and emoji, or decode space-separated Unicode points into text.",
      "h1": "Read the code-point values behind text",
      "introHeading": "What this tool does",
      "intro": [
        "The tool lists the hexadecimal Unicode code point of each character. Use it to distinguish similar-looking marks or inspect text containing emoji.",
        "In decode mode, enter code points with a U+ prefix separated by whitespace."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Select text-to-points or decode mode.",
            "Paste text or the corresponding U+ notation and convert."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A🚀 becomes U+0041 U+1F680.",
            "U+0628 U+0041 decodes to the Arabic letter beh followed by A."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "A visible symbol can be a sequence of several code points.",
            "This tool does not output UTF-8 byte sequences."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does emoji take multiple output entries?",
          "a": "A single code-point emoji gives one; composed emoji can give several."
        },
        {
          "q": "Can I enter plain hexadecimal without U+?",
          "a": "Use the U+ prefix for each token."
        },
        {
          "q": "Is a space encoded?",
          "a": "Yes; it is a character too."
        },
        {
          "q": "Is this a byte encoder?",
          "a": "No, it reports Unicode code points."
        }
      ]
    }
  },
  "url-domain-extractor": {
    "ar": {
      "title": "استخراج أسماء المضيفين من قائمة روابط | أدواتي",
      "description": "استخرج اسم المضيف مرة واحدة لكل رابط صالح. يحافظ الناتج على النطاقات الفرعية دون المسارات والمنافذ.",
      "h1": "قائمة فريدة لأسماء المضيفين في الروابط",
      "introHeading": "طريقة العمل",
      "intro": [
        "ألصق روابط كاملة إذا أردت مقارنة المواقع المذكورة دون النظر إلى مسارات الصفحات أو معاملاتها.",
        "يظهر اسم المضيف مرة واحدة، ويظل اسم النطاق الفرعي مختلفًا عن الاسم الأساسي."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق الروابط مفصولة بالمسافات أو الأسطر.",
            "نزّل قائمة الأسماء الناتجة بعد المعالجة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "رابطان على example.test يعطيان اسمًا واحدًا.",
            "sub.example.test يبقى مستقلًا، ومدخل broken لا يظهر."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "تجاهل الرابط غير الصالح قد يقلل الناتج.",
            "النطاق الفرعي لا يُختزل إلى اسم النطاق المسجّل."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يضم رقم المنفذ؟",
          "a": "لا، الناتج اسم المضيف فقط."
        },
        {
          "q": "هل يتصل بالموقع؟",
          "a": "لا، يحلل نص الرابط فقط."
        },
        {
          "q": "هل يحذف النطاقات الفرعية؟",
          "a": "لا، يحتفظ بها كما هي في اسم المضيف."
        },
        {
          "q": "هل أحتاج رابطًا كاملًا؟",
          "a": "نعم، استخدم عنوانًا مطلقًا مثل HTTPS."
        }
      ]
    },
    "en": {
      "title": "Extract Unique Hostnames from a URL List | Adawaty",
      "description": "Read the hostname from each valid URL, remove duplicate hostnames, and download the list without paths or port numbers.",
      "h1": "Turn full links into a hostname inventory",
      "introHeading": "What this tool does",
      "intro": [
        "For a spreadsheet or quick comparison, pass in absolute URLs to get the distinct hostnames without the rest of each link.",
        "Subdomains remain separate. Different pages or explicit ports on the same host do not count as new hostnames."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste whitespace-separated absolute URLs.",
            "Run the tool and download the resulting list."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Two paths at example.test return just example.test.",
            "sub.example.test stays separate; broken is skipped."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Invalid URLs are skipped, so compare the output against your input if every item matters.",
            "The tool does not reduce subdomains to registered domains."
          ]
        }
      ],
      "faq": [
        {
          "q": "Are port numbers included?",
          "a": "No, only hostnames are returned."
        },
        {
          "q": "Will it contact the websites?",
          "a": "No. It parses the pasted text."
        },
        {
          "q": "Are subdomains kept?",
          "a": "Yes when they are present in the hostname."
        },
        {
          "q": "Can I enter only paths?",
          "a": "No, use full URLs."
        }
      ]
    }
  },
  "url-parser": {
    "ar": {
      "title": "تحليل عنوان URL إلى مكوناته في JSON | أدواتي",
      "description": "اقرأ البروتوكول واسم المضيف والمنفذ والمسار والمعاملات والجزء الأخير من رابط كامل في نتيجة منظمة.",
      "h1": "تفكيك رابط كامل إلى حقول",
      "introHeading": "طريقة العمل",
      "intro": [
        "تُظهر الأداة الأجزاء التي قد تتداخل عند قراءة رابط طويل، مثل معامل الاستعلام والجزء بعد #.",
        "يعرض الناتج كائن JSON للمراجعة، ولا يفتح الرابط أو يتأكد من أن الصفحة تعمل."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق رابطًا مطلقًا كاملًا.",
            "شغّل التحليل واقرأ الحقول الناتجة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "رابط HTTPS بمنفذ 8080 ومسار /tools يظهرهما في حقلين مستقلين.",
            "عند تكرار x=1 ثم x=2، يحتوي كائن الاستعلام على x بالقيمة \"2\"."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "قد يختفي المنفذ الافتراضي من الناتج، مثل 443 مع HTTPS.",
            "لا يستخدم التحليل كومة قيم متعددة تحت اسم المعامل نفسه."
          ]
        }
      ],
      "faq": [
        {
          "q": "ماذا يظهر بعد #؟",
          "a": "الجزء الأخير في حقل fragment دون علامة #."
        },
        {
          "q": "هل يختبر الوصول؟",
          "a": "لا؛ التحليل محلي ونصي."
        },
        {
          "q": "هل يقبل /tools فقط؟",
          "a": "لا، أدخل رابطًا مطلقًا."
        },
        {
          "q": "كيف يتعامل مع المعامل المتكرر؟",
          "a": "يحتفظ كائن JSON بآخر قيمة للاسم."
        }
      ]
    },
    "en": {
      "title": "Parse a URL into Structured JSON Fields | Adawaty",
      "description": "Read protocol, hostname, port, path, query parameters and fragment from an absolute URL. The parser does not fetch that URL.",
      "h1": "Inspect a URL without loading the page",
      "introHeading": "What this tool does",
      "intro": [
        "Paste a full URL to separate its path from its search parameters and fragment. The result is formatted as a JSON object.",
        "Use it to inspect what the browser’s URL parser sees, not to test if a site or endpoint works."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the complete URL.",
            "Run the parser and inspect each labeled property."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A URL with port 8080 and path /tools lists them separately.",
            "For x=1 followed by x=2, the query object stores x as \"2\"."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Explicit default ports such as HTTPS 443 can normalize away.",
            "Repeated query keys are not kept as a list."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it load the destination?",
          "a": "No; only the URL text is processed."
        },
        {
          "q": "Do relative paths work?",
          "a": "No, provide an absolute URL."
        },
        {
          "q": "Which key contains the hash?",
          "a": "The fragment property, without its leading hash."
        },
        {
          "q": "Are all repeated query values kept?",
          "a": "No, the last value becomes the object property."
        }
      ]
    }
  },
  "url-query-parameter-remover": {
    "ar": {
      "title": "إزالة معاملات الرابط والجزء بعد # | أدواتي",
      "description": "نظّف روابط كاملة بإزالة جميع معاملات الاستعلام والجزء بعد # مع الإبقاء على المضيف والمسار.",
      "h1": "حذف الاستعلام والجزء الأخير من الروابط",
      "introHeading": "طريقة العمل",
      "intro": [
        "تزيل الأداة كل ما ينتمي إلى معاملات الاستعلام وإشارة الجزء الأخير، وليس وسوم التتبع وحدها.",
        "يمكن لصق مجموعة روابط ثم تنزيلها، مع الحفاظ على المسارات في العناوين الناتجة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق روابط كاملة مفصولة بالمسافات أو بالأسطر.",
            "شغّل المعالجة ونزّل قائمة الروابط النظيفة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "https://example.test/a?utm_source=x#top تصبح https://example.test/a.",
            "عنوان بمنفذ 8080 ومسار /a%20b يحافظ عليهما عند حذف المعاملات."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "قد يحتاج الرابط الموقّع إلى معاملاته ليظل صالحًا.",
            "رابط غير صالح في القائمة قد يوقف المحاولة كلها."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يمكن إبقاء معامل معين؟",
          "a": "لا، يحذف الاختيار الحالي الاستعلام كله."
        },
        {
          "q": "هل يبقى المسار؟",
          "a": "نعم، بعد تنسيق محلل الروابط."
        },
        {
          "q": "هل يحذف الجزء بعد #؟",
          "a": "نعم."
        },
        {
          "q": "هل ينبغي تغيير رابط تنزيل موقّع؟",
          "a": "لا تستبدله قبل التأكد من أن المعاملات غير مطلوبة."
        }
      ]
    },
    "en": {
      "title": "Remove Query Strings and Fragments from URLs | Adawaty",
      "description": "Remove all query parameters and fragments from pasted links while keeping their paths. Download the cleaned list.",
      "h1": "Strip the query and hash from a batch of URLs",
      "introHeading": "What this tool does",
      "intro": [
        "Use this when comparing the path portions of links and you do not need the original query strings.",
        "It removes every query parameter and the hash fragment. Check that the removed parts are not essential before reusing the links."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste absolute URLs separated by spaces or line breaks.",
            "Run the tool and download the resulting text list."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "https://example.test/a?utm_source=x#top becomes https://example.test/a.",
            "A non-default port 8080 and path /a%20b stay after the query is removed."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "There is no way to preserve an individual key.",
            "An invalid URL in a batch can cause the operation to fail."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it remove just tracking parameters?",
          "a": "No, it removes the whole query."
        },
        {
          "q": "Does it keep the page path?",
          "a": "Yes, subject to URL parser normalization."
        },
        {
          "q": "What happens to a fragment?",
          "a": "It is removed as well."
        },
        {
          "q": "Is it safe for signed download links?",
          "a": "Check first: removing a signature query can invalidate the link."
        }
      ]
    }
  },
  "line-prefix-adder": {
    "ar": {
      "title": "إضافة نص ثابت في بداية كل سطر | أدواتي",
      "description": "ضع بادئة واحدة قبل كل سطر في قائمة أو فقرة. نزّل الناتج كنص، وراجع طريقة التعامل مع الأسطر الفارغة.",
      "h1": "إضافة بادئة للأسطر دفعة واحدة",
      "introHeading": "طريقة العمل",
      "intro": [
        "ضع رمزًا نقطيًا أو سلسلة قصيرة في بداية كل سطر من النص بدل التعديل على الأسطر واحدًا واحدًا.",
        "تُضاف البادئة أيضًا للسطر الفارغ، فيظل ضمن البنية لكنه قد لا يكون خاليًا بعد المعالجة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق النص في خانة الأسطر.",
            "اكتب البادئة، بما فيها المسافات المرغوبة، ثم نزّل النتيجة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "البادئة \"- \" قبل First تنتج \"- First\".",
            "السطر الفارغ بين First وThird يصبح سطرًا يحتوي البادئة فقط."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يضيف أرقامًا متسلسلة.",
            "المدخل والناتج نص عادي، وتحول نهايات الأسطر إلى فاصل موحد."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل أضع مسافة بعد الشرطة؟",
          "a": "نعم، اكتبها في البادئة إذا أردتها."
        },
        {
          "q": "هل تتغير الأسطر الفارغة؟",
          "a": "تظل موجودة ولكن تُضاف البادئة إليها."
        },
        {
          "q": "هل يضيفها إلى السطر الأول؟",
          "a": "نعم، إلى كل الأسطر."
        },
        {
          "q": "هل يدعم التنزيل؟",
          "a": "نعم، الناتج ملف نصي."
        }
      ]
    },
    "en": {
      "title": "Add a Fixed Prefix to Every Text Line | Adawaty",
      "description": "Insert the same text at the start of every line and download the result. Even an empty input line receives the prefix.",
      "h1": "Prefix a batch of plain-text lines",
      "introHeading": "What this tool does",
      "intro": [
        "Use a short prefix to add list markers, indentation or a repeated label without opening a spreadsheet.",
        "The content of each line is kept after the prefix. Empty input lines remain in position and get the same prefix."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste your lines.",
            "Type the exact prefix including any spaces, then process and download."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "With \"- \" as prefix, First becomes \"- First\".",
            "An empty line between First and Third becomes a prefix-only line."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "This tool does not generate sequential numbering.",
            "It normalizes line breaks while processing plain text."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I include trailing spaces in the prefix?",
          "a": "Yes, include the space after a marker if needed."
        },
        {
          "q": "Are empty lines dropped?",
          "a": "No, they are kept and receive the prefix."
        },
        {
          "q": "Will it affect the first line as well?",
          "a": "Yes, it works on every line."
        },
        {
          "q": "Does the output remain plain text?",
          "a": "Yes, with a downloadable text result."
        }
      ]
    }
  },
  "line-suffix-adder": {
    "ar": {
      "title": "إضافة نص ثابت في نهاية كل سطر | أدواتي",
      "description": "ضع فاصلة أو لاحقة تختارها في نهاية كل سطر من النص. احفظ القائمة كنص بعد مراجعة الأسطر الفارغة والأخيرة.",
      "h1": "إلحاق نص بكل سطر من القائمة",
      "introHeading": "طريقة العمل",
      "intro": [
        "تصلح الأداة لإضافة فاصل أو علامة ثابتة بعد كل عنصر مكتوب على سطر منفصل.",
        "تُضاف اللاحقة لكل سطر، بما في ذلك آخر سطر، وليست فاصلًا بين العناصر فقط."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق الأسطر الأصلية.",
            "اكتب اللاحقة وشغّل الأداة ثم نزّل الناتج."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "مع لاحقة الفاصلة، السطران a وb يصبحان a, وb,.",
            "مع اللاحقة !، يصبح السطر الفارغ بين a وb سطرًا فيه ! فقط."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "تصل اللاحقة إلى السطر الأخير كذلك.",
            "ليست أداة ترميز CSV؛ راجع علامات الاقتباس والفواصل داخل البيانات بنفسك."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تضيف فاصلة إلى آخر عنصر؟",
          "a": "نعم، إذا اخترت الفاصلة كلاحقة."
        },
        {
          "q": "هل تتجاهل الأسطر الفارغة؟",
          "a": "لا، تلحق بها النص أيضًا."
        },
        {
          "q": "هل يمكن استخدام أكثر من حرف؟",
          "a": "نعم، يمكنك كتابة سلسلة قصيرة."
        },
        {
          "q": "هل تنتج ملفًا نصيًا؟",
          "a": "نعم، يمكن تنزيل النتيجة كنص."
        }
      ]
    },
    "en": {
      "title": "Append a Fixed Suffix to Every Text Line | Adawaty",
      "description": "Add a separator or label after each text line, including the last line, then download the new list as plain text.",
      "h1": "Append the same ending to all lines",
      "introHeading": "What this tool does",
      "intro": [
        "Use this when every line needs the same punctuation or closing marker. The ending is appended to each input line.",
        "Unlike joining lines with a separator, the operation also appends the suffix to the last line."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the lines to edit.",
            "Enter the exact suffix, run the operation and download the output."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A comma suffix turns separate lines a and b into a, and b,.",
            "A blank line between a and b receives ! if that is the suffix."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The last and any empty lines also receive the suffix.",
            "This does not perform CSV quoting for field data."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I omit the suffix from the last result?",
          "a": "Not in this operation; edit that line afterward if required."
        },
        {
          "q": "Can a suffix have several characters?",
          "a": "Yes, enter them together."
        },
        {
          "q": "Are line breaks kept?",
          "a": "Yes, after normalizing their style."
        },
        {
          "q": "What kind of file is returned?",
          "a": "A plain-text download."
        }
      ]
    }
  },
  "list-frequency-table": {
    "ar": {
      "title": "حساب تكرار عناصر القائمة وفرز النتيجة | أدواتي",
      "description": "اعرف عدد مرات ظهور كل سطر غير فارغ. تُرتَّب العناصر حسب العدد ويُنزّل الجدول كنص مفصول بعلامات تبويب.",
      "h1": "عدّ تكرار كل عنصر في قائمة نصية",
      "introHeading": "طريقة العمل",
      "intro": [
        "ضع عنصرًا واحدًا في كل سطر. تُجمع السطور المتطابقة بعد إزالة المسافات المحيطة، وتُهمل السطور الفارغة.",
        "يظهر العدد ثم العنصر، وتأتي العناصر الأكثر تكرارًا في أول الملف."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق القائمة سطرًا لكل عنصر.",
            "نزّل جدول التكرار وافتحه كنص أو جدوله بعلامات تبويب."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "Apple مرتين وBanana مرة تجعل العدد 2 أمام Apple.",
            "apple لا تندمج مع Apple لاختلاف حالة الأحرف."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا يقسم السطر إلى كلمات منفردة.",
            "تمييز الكبير والصغير في النص اللاتيني قائم."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تهمل الأسطر الفارغة؟",
          "a": "نعم."
        },
        {
          "q": "هل يدخل الفراغ حول العنصر في المقارنة؟",
          "a": "لا؛ تزال المسافات المحيطة أولًا."
        },
        {
          "q": "ما الفاصل بين العدد والعنصر؟",
          "a": "علامة تبويب."
        },
        {
          "q": "كيف تُرتب القائمة؟",
          "a": "بالعدد تنازليًا، ثم وفق ترتيب الاسم عند التعادل."
        }
      ]
    },
    "en": {
      "title": "Count and Rank Duplicate Items in a Line List | Adawaty",
      "description": "Count occurrences of each nonempty line and download a TSV frequency table sorted by count. Upper and lower case stay separate.",
      "h1": "Build a frequency table from one item per line",
      "introHeading": "What this tool does",
      "intro": [
        "The input is a line list, not a paragraph. Surrounding whitespace is trimmed before labels are counted.",
        "The downloadable result places the count first and the item second, ordered by frequency."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the rows to compare.",
            "Run the count and open the TSV file."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Two Apple lines place a count of 2 beside Apple.",
            "Lowercase apple is a separate row from Apple."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "A whole line represents one item even if it contains several words.",
            "Blank lines are skipped, not counted as a category."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it ignore case?",
          "a": "No, case can distinguish records."
        },
        {
          "q": "Do spaces at the ends matter?",
          "a": "Surrounding spaces are trimmed."
        },
        {
          "q": "Are count and label separated by a comma?",
          "a": "No, a tab separates them."
        },
        {
          "q": "What happens if two counts are equal?",
          "a": "The labels determine their relative order."
        }
      ]
    }
  },
  "list-chunker": {
    "ar": {
      "title": "تقسيم قائمة إلى مجموعات بعدد عناصر محدد | أدواتي",
      "description": "قسّم القائمة إلى دفعات من الحجم الذي تختاره، مع سطر فارغ بين المجموعات وبقاء ترتيب العناصر.",
      "h1": "تقسيم السطور إلى دفعات متتابعة",
      "introHeading": "طريقة العمل",
      "intro": [
        "ضع عنصرًا واحدًا في كل سطر. يُنشئ الموقع مجموعات متتالية بدل إعادة خلط العناصر.",
        "قد تكون المجموعة الأخيرة أقصر إذا لم يقبل عدد العناصر القسمة بالتساوي."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق قائمة العناصر.",
            "اختر العدد لكل مجموعة ونزّل الناتج النصي."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "A وB وC وD وE بحجم 2 تعطي A/B ثم C/D ثم E.",
            "الأسطر الفارغة تُهمل قبل التقسيم."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "سطر فارغ يفصل كل مجموعتين.",
            "ليس توزيعًا عشوائيًا أو موازنةً بين المجموعات."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يظل الترتيب؟",
          "a": "نعم، لا يعيد الموقع ترتيب العناصر."
        },
        {
          "q": "هل يمكن أن تقصر الأخيرة؟",
          "a": "نعم، تأخذ ما تبقى فقط."
        },
        {
          "q": "هل يقسم بالفواصل؟",
          "a": "لا، اجعل كل عنصر على سطر."
        },
        {
          "q": "ماذا يفصل الدفعات؟",
          "a": "سطر فارغ في الملف النصي."
        }
      ]
    },
    "en": {
      "title": "Split a Line List into Fixed-Size Groups | Adawaty",
      "description": "Set the number of items per group. Keep the original order and download groups separated by a blank line.",
      "h1": "Group consecutive items without shuffling",
      "introHeading": "What this tool does",
      "intro": [
        "This is useful for making copy-ready batches from a plain-text list. Each nonempty line becomes one item.",
        "The tool takes the next items in order. If there are fewer items left than the requested size, the final group is shorter."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste one item on each line.",
            "Enter a group size and download the grouped text file."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Five lines A, B, C, D and E with size 2 give groups A/B, C/D and E.",
            "Blank input lines do not consume a position."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "A blank line separates groups in the output.",
            "Groups are not randomized or balanced by content."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it preserve ordering?",
          "a": "Yes, it uses consecutive items as entered."
        },
        {
          "q": "Can the last group be smaller?",
          "a": "Yes, it contains the remainder."
        },
        {
          "q": "Should I use comma-separated items?",
          "a": "Put one item on each line instead."
        },
        {
          "q": "What happens to empty lines?",
          "a": "They are discarded before grouping."
        }
      ]
    }
  },
  "anagram-checker": {
    "ar": {
      "title": "التحقق من تطابق الحروف بعد إعادة ترتيبها | أدواتي",
      "description": "قارن عبارتين لمعرفة هل تحتويان الحروف والأرقام نفسها مع التكرار. لا تؤثر المسافات أو علامات الترقيم في النتيجة.",
      "h1": "مقارنة الحروف والأرقام دون اعتبار ترتيبها",
      "introHeading": "طريقة العمل",
      "intro": [
        "تجيب الأداة هل يمكن إعادة ترتيب حروف وأرقام النص الأول للحصول على النص الثاني بعد التطبيع.",
        "لا تُحتسب المسافات أو الترقيم، وتُحوّل حالة الأحرف اللاتينية قبل المقارنة."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب العبارة الأولى ثم الثانية.",
            "اضغط المقارنة واقرأ النتيجة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "Listen وSilent! تتطابقان رغم حالة الحرف وعلامة التعجب.",
            "باب وتاب غير متطابقتين لأن أحد الحروف مختلف."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "يجب أن تتطابق مرات تكرار كل حرف أو رقم.",
            "لا يدل التطابق على تشابه معنى الكلمتين."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تحسب هذه الأداة الأرقام؟",
          "a": "نعم، تدخل الأرقام في المقارنة."
        },
        {
          "q": "هل يلزم أن تكون الحروف بنفس الترتيب؟",
          "a": "لا، الترتيب هو ما يتم تجاهله."
        },
        {
          "q": "هل تدخل علامات الترقيم؟",
          "a": "لا، تزال مع المسافات."
        },
        {
          "q": "هل يقبل النص العربي؟",
          "a": "نعم، وتدخل الحروف العربية في المقارنة."
        }
      ]
    },
    "en": {
      "title": "Anagram Checker for Letters and Digits | Adawaty",
      "description": "Compare phrases using the same letters and digits in any order. Punctuation, spaces and letter case are ignored.",
      "h1": "Check whether exact character counts can be rearranged",
      "introHeading": "What this tool does",
      "intro": [
        "An anagram uses the same character counts in a different order. This tool normalizes both strings before comparing their letters and digits.",
        "Numbers count, but spaces and punctuation are not part of the comparison."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter a word or phrase in each box.",
            "Run the comparison and read whether they match."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Listen and Silent! match, even with the exclamation mark.",
            "Changing a letter can make a pair fail; both strings must use the same character counts."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The number of copies of each letter or digit must agree.",
            "The comparison does not know the meanings of the words."
          ]
        }
      ],
      "faq": [
        {
          "q": "Do digits affect the check?",
          "a": "Yes; they are counted."
        },
        {
          "q": "Are repeated letters counted?",
          "a": "Yes, each repeated occurrence matters."
        },
        {
          "q": "Are spaces kept for comparison?",
          "a": "No, spaces and punctuation are ignored."
        },
        {
          "q": "Does the tool check spelling or meaning?",
          "a": "No, it compares normalized character counts."
        }
      ]
    }
  }
};
