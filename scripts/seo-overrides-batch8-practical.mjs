/** Independently written Arabic/English copy; check reference examples in the integration test. */
export const SEO_OVERRIDES_BATCH8_PRACTICAL = {
  "time-addition-calculator": {
    "ar": {
      "title": "إضافة ساعات ودقائق إلى وقت محدد | أدواتي",
      "description": "احسب وقت الوصول بعد إضافة ساعات ودقائق إلى ساعة البداية. اعرف الوقت الجديد وعدد الأيام التي مرّت إذا تجاوزت منتصف الليل.",
      "h1": "إضافة مدة إلى وقت البداية",
      "introHeading": "طريقة العمل",
      "intro": [
        "أضف وقت الانتظار أو مدة رحلة إلى ساعة بداية معلومة بدل جمع الدقائق يدويًا.",
        "إذا تجاوز الناتج منتصف الليل، تُعرض الساعة الجديدة وعدد الأيام الإضافية بشكل منفصل."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر ساعة البداية.",
            "اكتب الساعات والدقائق التي تريد إضافتها."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "23:30 مع ساعتين و45 دقيقة تصبح 02:15 بعد يوم إضافي.",
            "08:15 مع 24 ساعة تظل 08:15 بعد يوم إضافي."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الإدخال إضافة فقط؛ لا تستخدم قيمًا سالبة.",
            "الأداة تحسب وقتًا على الساعة، ولا تعتمد على تاريخ أو منطقة زمنية."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل أستطيع إضافة دقائق فقط؟",
          "a": "نعم، ضع صفرًا في خانة الساعات."
        },
        {
          "q": "هل تُحسب الأيام؟",
          "a": "نعم، يظهر عدد الأيام الإضافية منفصلًا عن الساعة."
        },
        {
          "q": "هل تعرض صيغة 12 ساعة؟",
          "a": "الناتج في صيغة 24 ساعة."
        },
        {
          "q": "هل تراعي تغيير التوقيت الصيفي؟",
          "a": "لا؛ الحساب لا يستخدم تاريخًا أو منطقة زمنية."
        }
      ]
    },
    "en": {
      "title": "Add Hours and Minutes to a Clock Time | Adawaty",
      "description": "Find the clock time after a duration. Enter a start time and hours or minutes; see the new time and how many day boundaries were crossed.",
      "h1": "Add hours or minutes to a start time",
      "introHeading": "What this tool does",
      "intro": [
        "Use this to find when a timed interval finishes, even when it extends past midnight.",
        "The result separates the clock reading from the day offset. It is clock arithmetic, not a calendar appointment."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose the starting time.",
            "Enter the hours and minutes to add, using zero for an unused unit."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "23:30 plus 2 hours and 45 minutes becomes 02:15 the next day.",
            "Adding 24 hours to 08:15 returns 08:15 with one additional day."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Negative durations are not accepted by the form.",
            "Dates, time zones and daylight saving are not part of the calculation."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I add only minutes?",
          "a": "Yes, enter zero hours."
        },
        {
          "q": "What happens at midnight?",
          "a": "A new day is counted and the clock wraps around."
        },
        {
          "q": "What time format is returned?",
          "a": "The output uses a 24-hour clock."
        },
        {
          "q": "Does it schedule anything?",
          "a": "No. It returns a clock time and a day offset."
        }
      ]
    }
  },
  "time-duration-calculator": {
    "ar": {
      "title": "حساب المدة بين ساعتين حتى بعد منتصف الليل | أدواتي",
      "description": "اعرف الفرق بين وقت البداية والنهاية بالساعات والدقائق وإجمالي الدقائق. تُحسب النهاية المبكرة على أنها في اليوم التالي.",
      "h1": "حساب الفرق بين وقتين",
      "introHeading": "طريقة العمل",
      "intro": [
        "لحساب مدة عمل أو انتظار، أدخل وقت البداية ووقت النهاية كما يظهران على الساعة.",
        "إذا كانت النهاية أبكر من البداية على الساعة، يعتبرها الحساب في اليوم التالي دون أن تختار تاريخًا."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اختر وقت البداية.",
            "حدد وقت النهاية واقرأ المدة بجانب إجمالي الدقائق."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "من 22:30 إلى 01:15: ساعتان و45 دقيقة، أي 165 دقيقة.",
            "من 09:00 إلى 09:00: صفر دقيقة."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "تساوي الوقتين لا يعني مرور 24 ساعة.",
            "لا توجد خانة للتاريخ؛ استخدم طريقة أخرى لفترة تمتد أكثر من يوم."
          ]
        }
      ],
      "faq": [
        {
          "q": "متى يعتبر الوقت في اليوم التالي؟",
          "a": "إذا كان وقت النهاية قبل وقت البداية على الساعة."
        },
        {
          "q": "هل يعطيني إجمالي الدقائق؟",
          "a": "نعم بجانب عرض الساعات والدقائق."
        },
        {
          "q": "هل أستطيع احتساب يوم كامل بوقتين متساويين؟",
          "a": "لا، تساوي الوقتين يعطي صفرًا."
        },
        {
          "q": "هل يخصم فترات الراحة؟",
          "a": "لا، الناتج هو الفرق الكامل بين الوقتين."
        }
      ]
    },
    "en": {
      "title": "Time Duration Calculator Between Two Times | Adawaty",
      "description": "Find elapsed hours and minutes between two clock times. Overnight intervals are handled automatically and total minutes are shown.",
      "h1": "Calculate elapsed time from start to finish",
      "introHeading": "What this tool does",
      "intro": [
        "Enter the two clock readings to find the elapsed time, useful for an overnight shift or a short interval.",
        "A finish earlier than the start is treated as the following day. Equal readings are treated as zero elapsed time."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Choose the clock time when the interval starts.",
            "Choose the finish and read both formats of the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "22:30 to 01:15 is 2:45, or 165 minutes.",
            "09:00 to 09:00 returns 0:00."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The form does not accept dates or multiple days.",
            "Breaks are not deducted."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I use it across midnight?",
          "a": "Yes. An earlier finish is moved to the next day."
        },
        {
          "q": "Does it report total minutes?",
          "a": "Yes, below the main result."
        },
        {
          "q": "Will equal inputs give 24 hours?",
          "a": "No. Both readings being equal gives zero."
        },
        {
          "q": "Can I use it for dates in different time zones?",
          "a": "No. Convert both readings to the same timeline first."
        }
      ]
    }
  },
  "triangle-circumradius-calculator": {
    "ar": {
      "title": "حساب نصف قطر الدائرة المحيطة بالمثلث | أدواتي",
      "description": "احسب نصف قطر الدائرة المارة برؤوس المثلث من أطوال أضلاعه الثلاثة. اعرف الفرق بينها وبين الدائرة الداخلية.",
      "h1": "نصف قطر دائرة تمر برؤوس المثلث",
      "introHeading": "طريقة العمل",
      "intro": [
        "الدائرة المحيطة تمر بالرؤوس الثلاثة، بخلاف الدائرة الداخلية التي تمس الأضلاع.",
        "تحسب الأداة مساحة المثلث من الأطوال، ثم تستخدمها لحساب نصف القطر المحيط."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب الأطوال الثلاثة الموجبة بوحدة واحدة.",
            "اضغط الحساب واقرأ نصف القطر بالوحدة نفسها."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "الأضلاع 3 و4 و5 تعطي 2.5.",
            "الأضلاع 6 و8 و10 تعطي 5."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تخلط وحدات القياس دون تحويل.",
            "يجب أن يكون مجموع كل ضلعين أكبر من الثالث."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل الناتج هو قطر الدائرة؟",
          "a": "لا، إنه نصف القطر."
        },
        {
          "q": "هل أحتاج إلى الزوايا؟",
          "a": "لا، تكفي ثلاثة أطوال صالحة."
        },
        {
          "q": "هل الموقع يحوّل الوحدات؟",
          "a": "لا؛ استخدم وحدة واحدة."
        },
        {
          "q": "هل هي الدائرة المماسة للأضلاع؟",
          "a": "لا، الدائرة المحيطة تمر بالرؤوس."
        }
      ]
    },
    "en": {
      "title": "Triangle Circumradius From Three Sides | Adawaty",
      "description": "Find the radius of the circle through a triangle’s three vertices by entering its side lengths. No height or angles are needed.",
      "h1": "Find a triangle’s circumcircle radius",
      "introHeading": "What this tool does",
      "intro": [
        "The circumcircle passes through all three vertices. The inradius measures a different circle that touches the sides.",
        "The calculator computes the triangle area first and uses it with the three side lengths to obtain the radius."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter three positive side lengths measured in the same unit.",
            "Calculate and read the radius in that unit."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A 3–4–5 triangle gives 2.5.",
            "Doubling each side to 6, 8 and 10 doubles the radius to 5."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Degenerate triangles are rejected; two sides must sum to more than the third.",
            "The result is not the inradius or a diameter."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I enter the sides in any order?",
          "a": "Yes; the calculation is symmetric."
        },
        {
          "q": "Do I enter a triangle height?",
          "a": "No. Only the lengths of its sides are needed."
        },
        {
          "q": "How do I find the diameter?",
          "a": "Double the displayed radius."
        },
        {
          "q": "What if the units differ?",
          "a": "Convert the measurements to a common unit before entering them."
        }
      ]
    }
  },
  "required-final-grade-calculator": {
    "ar": {
      "title": "حساب الدرجة المطلوبة في الاختبار النهائي | أدواتي",
      "description": "أدخل متوسط درجات الأعمال المكتملة ووزنها والهدف النهائي لمعرفة الدرجة المطلوبة في الجزء المتبقي من المقرر.",
      "h1": "الدرجة التي تحتاجها فيما تبقى من المقرر",
      "introHeading": "طريقة العمل",
      "intro": [
        "ضع متوسط أدائك في الجزء المكتمل وليس نقاطه المحتسبة من المجموع النهائي. الأداة تضرب المتوسط في الوزن الذي أدخلته.",
        "الناتج هو متوسط الدرجة اللازم في الوزن المتبقي، سواء كان اختبارًا واحدًا أو أكثر."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب المتوسط الحالي والوزن المكتمل كنسب مئوية.",
            "أدخل الدرجة النهائية المستهدفة واضغط الحساب."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "متوسط 82% ووزن مكتمل 70% وهدف 85% تتطلب 92% في المتبقي.",
            "متوسط 60% ووزن 80% وهدف 85% تتطلب 185%، وهو أعلى من سقف 100%."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تدخل وزنًا مكتملًا قدره 100%؛ الحساب يحتاج إلى جزء متبقٍ.",
            "لا تحسب الأداة قواعد التقريب أو الدرجات الإضافية في مقررك."
          ]
        }
      ],
      "faq": [
        {
          "q": "ما المقصود بالوزن المكتمل؟",
          "a": "نسبة الدرجة النهائية المخصصة للأعمال التي أنجزتها."
        },
        {
          "q": "ماذا تعني نتيجة أكبر من 100%؟",
          "a": "الهدف يتجاوز ما تسمح به الدرجة القصوى العادية."
        },
        {
          "q": "ماذا لو تحقق الهدف بالفعل؟",
          "a": "يعرض الحساب صفرًا كدرجة مطلوبة."
        },
        {
          "q": "هل النتيجة لاختبار واحد فقط؟",
          "a": "هي متوسط ما تحتاجه في الوزن المتبقي كله."
        }
      ]
    },
    "en": {
      "title": "Required Final Grade Calculator by Weight | Adawaty",
      "description": "Enter your average on completed work, its percentage of the course and your target to see the score needed on the work remaining.",
      "h1": "Find the score needed on remaining coursework",
      "introHeading": "What this tool does",
      "intro": [
        "Use a grade average for the finished portion, not the points it already contributes to the final mark. Completed weight is a separate input.",
        "The answer is an average across whatever remains. If a final exam is the only remaining item, it is the score needed on that exam."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter your grade on completed work and its share of the course.",
            "Set your target overall grade and read the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "With 82% on 70% of the course, a target of 85% needs 92% on the remaining 30%.",
            "A 60% average on 80% with an 85% target needs 185%, beyond a 100% ceiling."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Some coursework must remain; completed weight cannot reach 100%.",
            "The calculator does not know your course’s rounding or extra-credit rules."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is completed weight?",
          "a": "It is how much of the overall course grade finished work represents."
        },
        {
          "q": "What does a result over 100% mean?",
          "a": "The target is not reachable under a normal 100% cap."
        },
        {
          "q": "Why might the answer be zero?",
          "a": "Your completed work may already contribute enough to reach the target."
        },
        {
          "q": "Can I use it for several remaining items?",
          "a": "Yes. The output is the required average across their combined weight."
        }
      ]
    }
  },
  "expected-value-calculator": {
    "ar": {
      "title": "حساب القيمة المتوقعة من النتائج والاحتمالات | أدواتي",
      "description": "احسب المتوسط الموزون لنتائج رقمية واحتمالاتها المئوية. اكتب القائمتين بالترتيب نفسه وتأكد أن مجموع الاحتمالات 100%.",
      "h1": "القيمة المتوقعة لتجربة ذات نتائج محددة",
      "introHeading": "طريقة العمل",
      "intro": [
        "القيمة المتوقعة متوسط موزون، وليست وعدًا بأن تجربة واحدة ستعطي هذه القيمة.",
        "لكل نتيجة وزن هو احتمالها؛ تحسب الأداة مجموع حاصل ضرب النتائج في احتمالاتها."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل النتائج الرقمية في القائمة الأولى.",
            "في القائمة الثانية اكتب احتمال كل نتيجة كنسبة مئوية وبالترتيب نفسه."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "النتائج 0 و10 و50 مع احتمالات 50% و40% و10% تعطي 9.",
            "النتيجتان -2 و6 بالتساوي تعطيان 2."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "اجعل كل احتمال غير سالب ومجموع الاحتمالات 100%.",
            "القائمتان يجب أن تتساويا في عدد العناصر."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل أضع 0.5 بدل 50؟",
          "a": "لا، للاحتمال 50% أدخل الرقم 50."
        },
        {
          "q": "هل تقبل النتيجة قيمة سالبة؟",
          "a": "نعم، يمكن أن تكون بعض النتائج سالبة."
        },
        {
          "q": "هل ستظهر القيمة المتوقعة في كل تجربة؟",
          "a": "لا، هي متوسط نظري وليس نتيجة حتمية."
        },
        {
          "q": "ما سبب رفض القوائم غير المتساوية؟",
          "a": "كل نتيجة تحتاج احتمالًا واحدًا يقابلها."
        }
      ]
    },
    "en": {
      "title": "Expected Value Calculator for Discrete Outcomes | Adawaty",
      "description": "Calculate a probability-weighted mean from paired outcomes and percentages. Check the inputs against two examples.",
      "h1": "Compute a discrete expected value",
      "introHeading": "What this tool does",
      "intro": [
        "Expected value is the mean implied by the distribution you enter. A single observation does not have to equal that mean.",
        "The calculator pairs each outcome with the percentage in the same position and adds the weighted values."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "List the possible numeric outcomes in order.",
            "Enter a corresponding nonnegative percentage for each one and calculate."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Outcomes 0, 10 and 50 at 50%, 40% and 10% respectively have expected value 9.",
            "Two equally likely outcomes of -2 and 6 have expected value 2."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Use equal-length lists and percentages that total 100%.",
            "This calculation uses the probabilities you provide; it does not estimate them from data."
          ]
        }
      ],
      "faq": [
        {
          "q": "Should I enter 0.5 for 50%?",
          "a": "No. Enter 50 when you mean 50%."
        },
        {
          "q": "Can an outcome be negative?",
          "a": "Yes, the outcomes themselves may be negative."
        },
        {
          "q": "Is the mean guaranteed on the next trial?",
          "a": "No; the mean summarizes the distribution."
        },
        {
          "q": "Does order matter?",
          "a": "Yes. Each percentage is paired with the outcome at the same position."
        }
      ]
    }
  },
  "standard-error-calculator": {
    "ar": {
      "title": "حساب الخطأ المعياري للمتوسط | أدواتي",
      "description": "احسب الخطأ المعياري بقسمة الانحراف المعياري على الجذر التربيعي لحجم العينة. أدخل القيمتين مباشرة.",
      "h1": "الخطأ المعياري لتقدير المتوسط",
      "introHeading": "طريقة العمل",
      "intro": [
        "إذا كنت تعرف الانحراف المعياري وحجم العينة، تحسب الأداة الخطأ المعياري للمتوسط بقسمة الانحراف على جذر حجم العينة.",
        "لا تخلط بين هذا الناتج وبين تشتت القياسات نفسها، الذي يصفه الانحراف المعياري."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل الانحراف المعياري.",
            "أدخل عدد المشاهدات في العينة واضغط الحساب."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "عند انحراف معياري 12 وحجم 100، الناتج 1.2.",
            "الانحراف نفسه وحجم 25 يعطيان 2.4."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تضع تباين العينة مكان الانحراف المعياري.",
            "الحساب لا يحلل البيانات الخام أو العينات المعقدة."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل الناتج هامش خطأ؟",
          "a": "لا، هامش الخطأ يحتاج عوامل إضافية."
        },
        {
          "q": "هل النتيجة بوحدة القياس نفسها؟",
          "a": "نعم، تحمل وحدة الانحراف المعياري."
        },
        {
          "q": "هل تكبر النتيجة عند زيادة حجم العينة؟",
          "a": "عند ثبات الانحراف، تصغر بزيادة الحجم."
        },
        {
          "q": "هل ألصق القياسات نفسها؟",
          "a": "لا؛ أدخل الانحراف المعياري والحجم فقط."
        }
      ]
    },
    "en": {
      "title": "Standard Error of the Mean Calculator | Adawaty",
      "description": "Find the standard error of a mean from a standard deviation and sample size. Read examples for sample sizes of 25 and 100.",
      "h1": "Calculate standard error from summary values",
      "introHeading": "What this tool does",
      "intro": [
        "The usual standard error of the mean divides the standard deviation by the square root of the sample size. Enter both summary values directly.",
        "This result describes sampling precision under the usual assumptions; it is not the spread of individual observations."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the standard deviation in the measurement’s unit.",
            "Enter the number of observations in the sample and calculate."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "A deviation of 12 and sample size of 100 yield 1.2.",
            "Keeping the deviation at 12 but using 25 observations yields 2.4."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Do not enter variance in place of standard deviation.",
            "The calculator does not account for correlated observations or complex sampling designs."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is this a confidence interval?",
          "a": "No; it produces a standard error, not interval endpoints."
        },
        {
          "q": "Can I supply raw data?",
          "a": "No. Calculate or obtain the standard deviation first."
        },
        {
          "q": "What is the output unit?",
          "a": "It is the same unit as the standard deviation."
        },
        {
          "q": "Does larger sample size lower the result?",
          "a": "Yes, if the standard deviation is held constant."
        }
      ]
    }
  },
  "css-clamp-calculator": {
    "ar": {
      "title": "مولد CSS clamp للأحجام المرنة | أدواتي",
      "description": "أدخل أقل وأكبر حجم وعرض للشاشة لتحصل على تعبير CSS clamp يجمع rem مع vw ويضبط الحجم بين الحدين.",
      "h1": "إنشاء قيمة CSS تتدرج مع عرض الشاشة",
      "introHeading": "طريقة العمل",
      "intro": [
        "حدد الحجم عند أصغر عرض وآخر عند أكبر عرض، ليحسب المولد قيمة تتغير تدريجيًا بينهما.",
        "الناتج تعبير CSS بضوابط ثابتة للحجم الأدنى والأقصى، وبينهما جزء يتناسب مع عرض نافذة المتصفح."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل الحجمين بالبكسل حسب التصميم.",
            "أدخل عرضي النافذة بالبكسل وانسخ الدالة إلى الخاصية المناسبة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "16 و32 بكسل بين 400 و1200 بكسل تعطي clamp(1rem, 0.5rem + 2vw, 2rem).",
            "إذا صار العرض الأدنى 320 بكسل مع نفس الحدود يظهر 0.6364rem + 1.8182vw في الوسط."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "الحد الأقصى يجب أن يتجاوز الأدنى لكل من الحجم والعرض.",
            "تحويل rem في المولد مبني على جذر حجمه 16px؛ راجع الناتج إذا غيرته."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل ينشئ ملف CSS؟",
          "a": "لا، الناتج دالة قابلة للنسخ داخل CSS."
        },
        {
          "q": "هل يمكن استخدامه للمسافات؟",
          "a": "نعم، مع خصائص تقبل أطوال CSS."
        },
        {
          "q": "ماذا يحصل بعد بلوغ الحد الأعلى؟",
          "a": "يتوقف الجزء المتدرج عن تجاوز الحد الأعلى المحدد."
        },
        {
          "q": "ما الوحدة التي تدخلها؟",
          "a": "الحجوم والعروض في الحقول بالبكسل."
        }
      ]
    },
    "en": {
      "title": "CSS Clamp Calculator for Fluid Sizes | Adawaty",
      "description": "Generate a CSS clamp expression from minimum and maximum sizes and two viewport widths. See the rem and vw values ready to copy.",
      "h1": "Build a fluid CSS size between two breakpoints",
      "introHeading": "What this tool does",
      "intro": [
        "Pick the size at a narrow viewport and a larger size at a wider one. The calculator works out the preferred term and bounds it with clamp().",
        "The result combines rem with vw so a size can grow through the design range without continuing outside its limits."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the small and large CSS sizes in pixels.",
            "Enter the corresponding viewport widths, then copy the expression."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "Sizes 16 and 32 px across 400 to 1,200 px give clamp(1rem, 0.5rem + 2vw, 2rem).",
            "Changing the narrow width to 320 gives a preferred term of 0.6364rem + 1.8182vw."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Both maximum inputs must exceed their corresponding minimums.",
            "The conversion assumes 16 px per rem; check the result if your root font size differs."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it generate a whole CSS rule?",
          "a": "No, it returns the value you place after a property name."
        },
        {
          "q": "Can I use this for padding?",
          "a": "Yes, use it with a property that accepts CSS lengths."
        },
        {
          "q": "Do the sizes keep increasing past the wide viewport?",
          "a": "The clamp expression bounds the result at its maximum."
        },
        {
          "q": "Do I enter em or rem?",
          "a": "Enter pixels in the form; the tool generates rem and vw."
        }
      ]
    }
  },
  "text-word-wrapper": {
    "ar": {
      "title": "تقسيم النص إلى أسطر حسب عرض تختاره | أدواتي",
      "description": "أعد التفاف النص العادي عند حدود الكلمات حسب عدد محارف تختاره. الكلمات الأطول من العرض تبقى متصلة.",
      "h1": "التفاف النص العادي بعرض محدد",
      "introHeading": "طريقة العمل",
      "intro": [
        "لترتيب فقرة قبل لصقها في محرر نصوص، يمكنك إدخال عرض تقريبي بعدد المحارف.",
        "الأداة تضع فواصل الأسطر عند حدود الكلمات ولا تقطع كلمة طويلة لمجرد الوصول إلى العرض المحدد."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق النص في الحقل.",
            "اختر العرض المطلوب ثم انسخ الأسطر الناتجة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "العرض 10 للنص one two three four five ينتج ثلاثة أسطر: one two، ثم three four، ثم five.",
            "الكلمة abcdefghijklmn لا تُقطع عند العرض 10."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "العرض المسموح في الحقل من 10 إلى 300.",
            "المحارف ليست بكسلات، فعرض النص المرئي يعتمد أيضًا على الخط."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يحول النص إلى HTML؟",
          "a": "لا، الناتج نص عادي بفواصل أسطر."
        },
        {
          "q": "هل يقسم الكلمات الطويلة؟",
          "a": "لا، وقد يتخطى سطر الحد لهذا السبب."
        },
        {
          "q": "هل أقيس العرض بالسنتيمتر؟",
          "a": "لا، الحقل يعتمد على المحارف."
        },
        {
          "q": "هل يقبل حقل النص نصًا فارغًا؟",
          "a": "لا، أدخل نصًا أولًا."
        }
      ]
    },
    "en": {
      "title": "Plain Text Word Wrap at a Chosen Width | Adawaty",
      "description": "Wrap plain text by character width and copy the new line breaks. Words are kept intact even when one is longer than the width.",
      "h1": "Wrap plain text at word boundaries",
      "introHeading": "What this tool does",
      "intro": [
        "Use this to lay out text for places where lines are explicit, such as a basic text editor or a fixed-width note.",
        "The tool inserts line breaks when the next whole word will not fit. It does not split long words to enforce an exact line length."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the text to wrap.",
            "Choose a width, run the tool and copy the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "At width 10, one two three four five produces lines one two, three four and five.",
            "At the same width, abcdefghijklmn remains unbroken."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The form accepts widths from 10 to 300.",
            "Character width is not the same as pixel width in a proportional font."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I make every line exactly 40 characters?",
          "a": "No; the tool breaks between words, without padding shorter lines."
        },
        {
          "q": "What if a word is too long?",
          "a": "It remains intact and can exceed the selected width."
        },
        {
          "q": "Is the result HTML?",
          "a": "No. It is plain text with line breaks."
        },
        {
          "q": "Does it measure browser layout?",
          "a": "No. It works from text characters, not rendered pixel widths."
        }
      ]
    }
  },
  "hreflang-tag-generator": {
    "ar": {
      "title": "مولد وسوم hreflang للعربية والإنجليزية | أدواتي",
      "description": "أنشئ وسوم alternate للرابط العربي والإنجليزي مع x-default الذي يشير إلى الصفحة الإنجليزية. انسخ الناتج إلى HTML بعد مراجعته.",
      "h1": "وسوم الصفحات العربية والإنجليزية البديلة",
      "introHeading": "طريقة العمل",
      "intro": [
        "إذا كانت لديك نسختان لغويتان متقابلتان، يساعدك المولد في كتابة وسوم الروابط للإشارة إلى كل نسخة.",
        "النتيجة نص HTML جاهز للمراجعة، وليس تغييرًا في صفحاتك أو ضمانًا لفهرستها."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "ألصق الرابط الكامل للنسخة العربية ثم الإنجليزية.",
            "ولّد الوسوم وانسخها إلى موضعها في القالب بعد المراجعة."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "زوج /ar/ و/en/ على example.test ينتج ar وen وx-default.",
            "يشير x-default في هذا المثال إلى /en/؛ ويُمثّل الرمز & داخل الخاصية بـ &amp; عند الحاجة."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "المولد مخصص هنا لزوج العربية والإنجليزية.",
            "لا يتأكد من أن الروابط متاحة أو أن الوسوم المتبادلة موجودة بالفعل."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل يمكن تخصيص x-default في النموذج؟",
          "a": "لا؛ يشير الناتج إلى الرابط الإنجليزي الذي أدخلته."
        },
        {
          "q": "هل ينشر الموقع الوسوم بدلًا مني؟",
          "a": "لا؛ يعطيك نصًا تنسخه بنفسك."
        },
        {
          "q": "هل تُكتب الروابط النسبية فقط؟",
          "a": "أدخل رابطًا مطلقًا للصفحة في كل حقل."
        },
        {
          "q": "هل هذه وسوم canonical؟",
          "a": "لا؛ هي روابط alternate لتحديد النسخ اللغوية."
        }
      ]
    },
    "en": {
      "title": "Arabic and English Hreflang Tag Generator | Adawaty",
      "description": "Generate alternate link tags for an Arabic page and its English equivalent, plus x-default pointing to the supplied English URL.",
      "h1": "Generate alternate links for an Arabic and English pair",
      "introHeading": "What this tool does",
      "intro": [
        "Provide the two fully qualified page URLs to get a plain-text snippet for the relevant HTML head.",
        "The tool writes ar, en and x-default tags. It does not visit either site or test whether search engines already recognize the alternatives."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Paste the Arabic page URL, then its English counterpart.",
            "Generate the snippet and review it before adapting your templates."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "For /ar/ and /en/ on example.test, the output contains tags for ar, en and x-default.",
            "The x-default tag uses /en/; an ampersand in a query is escaped as &amp; inside the attribute."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The form is fixed to two languages and does not let you set another default.",
            "Publishing and verifying reciprocal links remain separate steps."
          ]
        }
      ],
      "faq": [
        {
          "q": "Which URL is used for x-default?",
          "a": "The English URL you supply."
        },
        {
          "q": "Can it publish tags to my site?",
          "a": "No; copy the snippet to your site yourself."
        },
        {
          "q": "Can I enter a relative path?",
          "a": "Use complete absolute URLs."
        },
        {
          "q": "Is this a canonical tag generator?",
          "a": "No. The generated links have rel=\"alternate\"."
        }
      ]
    }
  },
  "acronym-generator": {
    "ar": {
      "title": "مولد اختصار من أوائل الكلمات | أدواتي",
      "description": "حوّل عبارة إلى اختصار من الحروف الأولى. جرّب أمثلة جاهزة ثم انسخ الناتج لمذكرة أو مسودة اسم.",
      "h1": "اختصار الحروف الأولى لعبارة",
      "introHeading": "طريقة العمل",
      "intro": [
        "تساعد الأداة في كتابة اختصار أولي من عبارة متعددة الكلمات بدل استخراج الحروف يدويًا.",
        "الناتج تلخيص حرفي قصير، لا صياغة اسم تجاري جديد ولا شرح لمعنى حروفه."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "الصق العبارة التي تريد اختصارها.",
            "اضغط الزر وانسخ الاختصار الظاهر."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "As Soon As Possible تعطي ASAP.",
            "Single Sign On تعطي SSO."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تتحقق الأداة من أن الاختصار معروف أو متاح كاسم.",
            "راجع الناتج إذا كانت لديك قواعد تحريرية لاستبعاد بعض الكلمات."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل تقترح الأداة شرحًا للاختصار؟",
          "a": "لا، هي تستخرج الأحرف من العبارة التي قدمتها."
        },
        {
          "q": "هل تعطي الاسم الكامل من أحرف مختصرة؟",
          "a": "لا، اتجاهها من العبارة إلى الاختصار."
        },
        {
          "q": "هل النتيجة جاهزة للنسخ؟",
          "a": "نعم؛ تظهر كنص قصير."
        },
        {
          "q": "هل يمكن إدخال حقل فارغ؟",
          "a": "لا، أدخل عبارة أولًا."
        }
      ]
    },
    "en": {
      "title": "Acronym Generator from Initial Letters | Adawaty",
      "description": "Turn a phrase into a short set of initials. See tested examples, then copy the result and adapt it to your style.",
      "h1": "Create an acronym from a phrase",
      "introHeading": "What this tool does",
      "intro": [
        "Start with the full wording and use the calculator to pull out its initial letters.",
        "The result is a starting point for notes or labels. It is not a dictionary of existing acronyms or a search for available names."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the phrase you want to shorten.",
            "Generate the initials and copy the result."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "As Soon As Possible gives ASAP.",
            "Single Sign On gives SSO."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "The tool does not check whether initials are already in use.",
            "Review the result if your style omits certain words or uses custom capitalization."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does it expand an acronym?",
          "a": "No. It goes from the full phrase to initials."
        },
        {
          "q": "Does it check name availability?",
          "a": "No, that is separate."
        },
        {
          "q": "Do I download a file?",
          "a": "No; the short text is ready to copy."
        },
        {
          "q": "Can I submit an empty phrase?",
          "a": "No. Enter text first."
        }
      ]
    }
  },
  "binary-to-ip-address": {
    "ar": {
      "title": "تحويل عنوان IPv4 من الثنائي إلى العشري | أدواتي",
      "description": "حوّل أربع مجموعات ثنائية مفصولة بنقاط إلى عنوان IPv4 عشري. أدخل ثمانية بتات في كل مجموعة.",
      "h1": "تحويل رباعية ثنائية إلى عنوان IPv4",
      "introHeading": "طريقة العمل",
      "intro": [
        "إذا ظهر عنوان IPv4 في تمرين شبكات أو مادة دراسية بصيغة ثنائية، يمكنك عرض أجزائه بقيم عشرية مفصولة بنقاط.",
        "تُحوّل كل مجموعة على حدة؛ لا تفحص الأداة العنوان الناتج ولا تتصل به."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "اكتب أربع مجموعات مفصولة بنقاط.",
            "تأكد من وجود ثمانية أصفار أو آحاد في كل مجموعة ثم شغّل التحويل."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "11000000.10101000.00000001.00000001 تعطي 192.168.1.1.",
            "11000000.00000000.00000010.00000001 تعطي 192.0.2.1."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "لا تحذف الأصفار في بداية المجموعة.",
            "هذه الأداة لا تحول IPv6 أو أقنعة CIDR."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل أكتب سلسلة من 32 بت بلا نقاط؟",
          "a": "قسّمها أولًا إلى أربع مجموعات من ثمانية بتات."
        },
        {
          "q": "هل يمكن إدخال الرقم 2 داخل مجموعة؟",
          "a": "لا؛ الأرقام المسموحة هي 0 و1 فقط."
        },
        {
          "q": "هل يتحقق الموقع من إمكانية الوصول للعنوان؟",
          "a": "لا، يجري تحويلًا نصيًا وحسابيًا فقط."
        },
        {
          "q": "ما صيغة الناتج؟",
          "a": "أربع قيم عشرية مفصولة بنقاط."
        }
      ]
    },
    "en": {
      "title": "Binary to IPv4 Address Converter | Adawaty",
      "description": "Convert four dot-separated 8-bit binary octets to a dotted-decimal IPv4 address. No lookup or network request is needed.",
      "h1": "Convert binary octets to dotted-decimal IPv4",
      "introHeading": "What this tool does",
      "intro": [
        "Use the converter when an IPv4 exercise shows the address as four groups of bits.",
        "It converts each octet into a decimal number. The operation does not contact or identify the device at that address."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter four groups separated by periods.",
            "Keep each group exactly eight bits long and convert."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "11000000.10101000.00000001.00000001 converts to 192.168.1.1.",
            "11000000.00000000.00000010.00000001 converts to 192.0.2.1."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Leading zeroes are required to keep each octet eight bits long.",
            "The format is IPv4 only; IPv6 and CIDR notation are not inputs."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I paste all 32 bits without periods?",
          "a": "Add the three periods to separate the four octets first."
        },
        {
          "q": "Which characters are allowed in an octet?",
          "a": "Only zero and one, exactly eight per group."
        },
        {
          "q": "Does it test the output address?",
          "a": "No. It only performs a numeric conversion."
        },
        {
          "q": "What format is the result?",
          "a": "Four decimal numbers separated by periods."
        }
      ]
    }
  },
  "fuel-economy-calculator": {
    "ar": {
      "title": "حساب استهلاك الوقود باللتر لكل 100 كم | أدواتي",
      "description": "احسب كفاءة الوقود بوحدتي كم لكل لتر ولتر لكل 100 كم من المسافة بالكيلومترات وعدد اللترات المستهلكة.",
      "h1": "حساب كفاءة الوقود من المسافة واللترات",
      "introHeading": "طريقة العمل",
      "intro": [
        "أدخل المسافة المقطوعة والوقود المستهلك خلالها للحصول على متوسط فعلي لهذه المسافة.",
        "يعرض الحساب الكيلومترات لكل لتر، ومعها الاستهلاك باللتر لكل 100 كيلومتر للمقارنة بطريقة أخرى."
      ],
      "sections": [
        {
          "heading": "الخطوات",
          "ordered": true,
          "items": [
            "أدخل المسافة بالكيلومترات.",
            "أدخل اللترات المستهلكة على المسافة نفسها واقرأ المقياسين."
          ]
        },
        {
          "heading": "أمثلة مجرّبة",
          "ordered": false,
          "items": [
            "500 كم مع 40 لترًا تعطي 12.5 كم/لتر، أو 8 لترات لكل 100 كم.",
            "400 كم مع 20 لترًا تعطي 20 كم/لتر، أو 5 لترات لكل 100 كم."
          ]
        },
        {
          "heading": "حدود الأداة",
          "ordered": false,
          "items": [
            "استخدم الكيلومترات واللترات، لا الأميال والجالونات.",
            "الحساب لا يتوقع ظروف القيادة أو يحسب تكلفة الوقود."
          ]
        }
      ],
      "faq": [
        {
          "q": "هل أكتب سعة الخزان؟",
          "a": "لا، أدخل الوقود الذي استُهلك أثناء قطع المسافة المدخلة."
        },
        {
          "q": "هل الأعلى أفضل؟",
          "a": "كم/لتر أعلى يعني كفاءة أعلى، بينما لتر/100 كم الأقل يعني استهلاكًا أقل."
        },
        {
          "q": "هل يصلح لرحلة قصيرة؟",
          "a": "نعم إذا كنت تعرف استهلاك وقود الرحلة الفعلي."
        },
        {
          "q": "هل يحسب تكلفة اللتر؟",
          "a": "لا، لا توجد خانة سعر."
        }
      ]
    },
    "en": {
      "title": "Fuel Economy Calculator: km/L and L/100 km | Adawaty",
      "description": "Enter distance in kilometers and fuel in liters to see kilometers per liter and liters consumed per 100 kilometers.",
      "h1": "Calculate fuel use in two metric units",
      "introHeading": "What this tool does",
      "intro": [
        "Use distance and the amount of fuel consumed over exactly that distance to calculate an observed average.",
        "The result includes distance per liter and the reciprocal consumption measure in liters per 100 kilometers."
      ],
      "sections": [
        {
          "heading": "Steps",
          "ordered": true,
          "items": [
            "Enter the trip distance in kilometers.",
            "Enter liters consumed over that trip and calculate."
          ]
        },
        {
          "heading": "Verified examples",
          "ordered": false,
          "items": [
            "500 km using 40 L returns 12.5 km/L and 8 L/100 km.",
            "400 km using 20 L returns 20 km/L and 5 L/100 km."
          ]
        },
        {
          "heading": "Limits",
          "ordered": false,
          "items": [
            "Convert miles or gallons to the form’s units before using it.",
            "The calculator does not predict future driving conditions or include fuel prices."
          ]
        }
      ],
      "faq": [
        {
          "q": "Should I enter the size of my tank?",
          "a": "Use the amount actually consumed, not tank capacity."
        },
        {
          "q": "Which result should be lower?",
          "a": "Lower L/100 km means less fuel used per distance; higher km/L means more distance per liter."
        },
        {
          "q": "Can I compare different trip lengths?",
          "a": "Yes, if each fuel input matches its own distance."
        },
        {
          "q": "Does it calculate fuel cost?",
          "a": "No; the inputs are distance and volume only."
        }
      ]
    }
  }
};
