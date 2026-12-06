/**
 * Page copy for the calculators and converters that have real search demand
 * (Search Console, Jul-Dec 2026), added in 0.5.165. Same rules as
 * scripts/seo-overrides.mjs: every formula and example below comes from the
 * tool's own code (the worked examples were run through the tools), and the
 * Arabic and English texts are written separately, not translated.
 * `sections` is rendered under the intro (steps, examples, limits).
 */
export const SEO_OVERRIDES_BATCH4_CALC = {
    'fuel-cost-calculator': {
        ar: {
            title: 'حاسبة تكلفة الوقود: كم لترًا وكم تدفع لمسافة محددة | أدواتي',
            description: 'احسب كمية البنزين بالتر وتكلفتها من المسافة بالكيلومتر ومعدل استهلاك سيارتك (لتر لكل 100 كم) وسعر اللتر. حساب فوري في متصفحك.',
            h1: 'حاسبة تكلفة الوقود للرحلة',
            introHeading: 'كيف تحسب الأداة تكلفة الوقود',
            intro: [
                'أدخل ثلاث قيم: المسافة بالكيلومتر، ومعدل استهلاك السيارة بوحدة لتر لكل 100 كم، وسعر اللتر بعملتك. تحسب الأداة عدد اللترات اللازمة بالمعادلة: اللترات = المسافة × المعدل ÷ 100، ثم التكلفة = اللترات × سعر اللتر، وتعرض التكلفة وتحتها عدد اللترات.',
                'مثال: رحلة 350 كم بمعدل 7.5 لتر لكل 100 كم وسعر 15 للتر تحتاج 26.25 لترًا وتكلف 393.75. العملة هي عملة سعر اللتر الذي تدخله، فالأداة لا تحدد عملة. لرحلة ذهاب وإياب اضرب المسافة في اثنين، ولإضافة رسوم الطرق والمواقف استخدم حاسبة تكلفة رحلة السيارة.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب «المسافة» بالكيلومتر.',
                        'اكتب «معدل الاستهلاك» بوحدة لتر/100كم، وستجده في دليل السيارة أو لوحة العدادات.',
                        'اكتب «سعر اللتر» بعملتك.',
                        'اضغط الزر لتظهر التكلفة وعدد اللترات.',
                    ],
                },
                {
                    heading: 'مثال محسوب',
                    items: [
                        '120 كم بمعدل 6 لترات لكل 100 كم وسعر 12 للتر: 7.2 لترات وتكلفة 86.4.',
                        '350 كم بمعدل 7.5 وسعر 15: 26.25 لترًا وتكلفة 393.75.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'المسافة بالكيلومتر والمعدل بلتر لكل 100 كم فقط؛ لا تدعم الأميال ولا ميل للغالون. لتحويل معدل ميل/غالون أو كم/لتر استخدم حاسبة كفاءة الوقود.',
                        'تفترض معدلًا ثابتًا طوال الرحلة؛ والاستهلاك الفعلي يتغير بالسرعة والحمولة والتكييف والزحام.',
                        'تحسب الوقود وحده دون رسوم أو صيانة أو استهلاك السيارة.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحسب تكلفة البنزين لرحلة؟',
                    a: 'اضرب المسافة بالكيلومتر في معدل الاستهلاك (لتر لكل 100 كم) واقسم على 100 لتعرف اللترات، ثم اضرب في سعر اللتر. تفعل الأداة ذلك مباشرة عند إدخال القيم الثلاث.',
                },
                {
                    q: 'من أين آخذ معدل استهلاك سيارتي؟',
                    a: 'من دليل السيارة أو من شاشة العدادات إن كانت تعرضه، أو احسبه بتعبئة الخزان مرتين وقسمة اللترات المضافة على المسافة المقطوعة ثم الضرب في 100.',
                },
                {
                    q: 'ما العملة التي تظهر بها النتيجة؟',
                    a: 'عملة سعر اللتر الذي أدخلته. الأداة لا تضيف رمز عملة.',
                },
                {
                    q: 'هل أستطيع استخدام الأميال أو ميل للغالون؟',
                    a: 'لا، الأداة تعمل بالكيلومتر ولتر لكل 100 كم. حوّل القيم أولًا، أو استخدم حاسبة كفاءة الوقود لتحويل وحدات الاستهلاك.',
                },
                {
                    q: 'هل تحسب رحلة الذهاب والعودة؟',
                    a: 'احسبها بمسافة الذهاب والعودة معًا: أدخل ضعف المسافة.',
                },
            ],
        },
        en: {
            title: 'Fuel Cost Calculator: Litres Needed and Cost for a Trip | Adawaty',
            description: 'Work out how many litres of fuel a trip needs and what it costs from the distance in km, your car\'s consumption (L/100 km) and the price per litre.',
            h1: 'Fuel Cost Calculator for a Trip',
            introHeading: 'How the calculator works out fuel cost',
            intro: [
                'Enter three values: the distance in kilometres, your car\'s consumption in litres per 100 km, and the price per litre in your currency. The tool works out the fuel needed with litres = distance x consumption / 100, then cost = litres x price per litre, and shows the cost with the litres below it.',
                'For example, a 350 km trip at 7.5 L/100 km and a price of 15 per litre needs 26.25 litres and costs 393.75. The currency is whatever currency the litre price is in; the tool does not set one. For a round trip, double the distance, and to add tolls and parking use the Road Trip Cost Calculator.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Type the Distance in kilometres.',
                        'Type the Fuel consumption in L/100 km; you will find it in the car manual or on the dashboard.',
                        'Type the Price per litre in your currency.',
                        'Click the button to see the cost and the litres needed.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        '120 km at 6 L/100 km and a price of 12 per litre: 7.2 litres and a cost of 86.4.',
                        '350 km at 7.5 L/100 km and a price of 15: 26.25 litres and a cost of 393.75.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Kilometres and litres per 100 km only; miles and miles per gallon are not supported. To convert a miles-per-gallon or km/L figure, use the Fuel Economy Calculator.',
                        'It assumes a constant consumption for the whole trip; real consumption changes with speed, load, air conditioning and traffic.',
                        'It calculates fuel only, not tolls, maintenance or wear on the car.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I calculate the fuel cost of a trip?',
                    a: 'Multiply the distance in kilometres by the consumption (litres per 100 km) and divide by 100 to get the litres, then multiply by the price per litre. The tool does this as soon as you enter the three values.',
                },
                {
                    q: 'Where do I find my car\'s consumption?',
                    a: 'In the car manual or on the dashboard display if it shows one, or work it out by filling the tank twice: divide the litres added by the distance driven and multiply by 100.',
                },
                {
                    q: 'What currency is the result in?',
                    a: 'The currency of the price per litre you entered. The tool does not add a currency symbol.',
                },
                {
                    q: 'Can I use miles or miles per gallon?',
                    a: 'No, the tool works in kilometres and litres per 100 km. Convert the values first, or use the Fuel Economy Calculator to convert consumption units.',
                },
                {
                    q: 'Does it work out a round trip?',
                    a: 'Enter the distance for the whole round trip, which is double the one-way distance.',
                },
            ],
        },
    },

    'road-trip-cost-calculator': {
        ar: {
            title: 'حاسبة تكلفة رحلة بالسيارة: وقود ورسوم طرق ومواقف | أدواتي',
            description: 'احسب التكلفة الكلية لرحلة بالسيارة من المسافة ومعدل الاستهلاك وسعر اللتر، مع إضافة رسوم الطرق والمواقف، وتفصيل الوقود والإضافات.',
            h1: 'حاسبة تكلفة رحلة السيارة',
            introHeading: 'ما الذي تحسبه الأداة',
            intro: [
                'أدخل المسافة الكلية بالكيلومتر، ومعدل الاستهلاك بلتر لكل 100 كم، وسعر اللتر، ومبلغ الرسوم والمواقف. تحسب الأداة تكلفة الوقود = المسافة × المعدل ÷ 100 × سعر اللتر، ثم تضيف إليها الرسوم والمواقف وتعرض الإجمالي، ثم تفصّل: كم الوقود وكم الإضافات.',
                'مثال: 700 كم بمعدل 8 لترات لكل 100 كم وسعر 15 للتر مع رسوم ومواقف 100 تعطي إجمالي 940، منها 840 وقود و100 إضافات. العملة هي عملة سعر اللتر والرسوم التي تدخلها. للرحلة ذهابًا وإيابًا أدخل مجموع المسافة والرسوم في الاتجاهين.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب «المسافة الكلية» للرحلة بالكيلومتر (للذهاب والعودة اجمعهما).',
                        'اكتب «معدل الاستهلاك» بلتر/100كم.',
                        'اكتب «سعر اللتر» و«الرسوم والمواقف» بالعملة نفسها.',
                        'اضغط الزر وراجع الإجمالي وتفصيله.',
                    ],
                },
                {
                    heading: 'متى تفيدك',
                    items: [
                        'تقدير ميزانية سفرة بين مدينتين قبل الانطلاق.',
                        'مقارنة تكلفة السفر بالسيارة بالقطار أو الحافلة أو الطيران.',
                        'تقسيم التكلفة على الركاب: اقسم الإجمالي على عددهم بنفسك.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'الوقود والرسوم والمواقف فقط؛ لا تشمل الصيانة ولا الإهلاك ولا الإقامة ولا الطعام.',
                        'معدل الاستهلاك ثابت طوال الرحلة، والواقع يتغير بالسرعة والتضاريس والحمولة.',
                        'المسافة بالكيلومتر ولتر لكل 100 كم فقط. ولا تقسم الأداة التكلفة على الركاب.',
                        'لحساب الوقود وحده استخدم حاسبة تكلفة الوقود.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كيف أحسب تكلفة رحلة بالسيارة؟',
                    a: 'احسب الوقود: المسافة × معدل الاستهلاك ÷ 100 × سعر اللتر، ثم أضف رسوم الطرق والمواقف. الأداة تجمع ذلك وتعرض الإجمالي وتفصيله.',
                },
                {
                    q: 'هل أدخل المسافة ذهابًا فقط أم ذهابًا وإيابًا؟',
                    a: 'أدخل المسافة التي ستقطعها فعلًا. إن كانت الرحلة ذهابًا وإيابًا فاجمع المسافتين، وكذلك الرسوم.',
                },
                {
                    q: 'هل تشمل النتيجة الصيانة أو الإقامة؟',
                    a: 'لا، تحسب الأداة الوقود والرسوم والمواقف فقط.',
                },
                {
                    q: 'كيف أقسم التكلفة على الركاب؟',
                    a: 'اقسم الإجمالي الظاهر على عدد الركاب بنفسك، فالأداة لا تقوم بذلك.',
                },
                {
                    q: 'ما العملة المستخدمة؟',
                    a: 'عملة السعر والرسوم التي تدخلها، ولا تضيف الأداة رمزًا للعملة. استخدم عملة واحدة للحقلين.',
                },
            ],
        },
        en: {
            title: 'Road Trip Cost Calculator: Fuel, Tolls and Parking | Adawaty',
            description: 'Work out the total cost of a car trip from the distance, consumption and fuel price, plus tolls and parking, with a split between fuel and extras.',
            h1: 'Road Trip Cost Calculator',
            introHeading: 'What the calculator works out',
            intro: [
                'Enter the total distance in kilometres, consumption in litres per 100 km, the fuel price per litre, and the amount for tolls and parking. The tool calculates fuel cost = distance x consumption / 100 x price per litre, adds the tolls and parking, shows the total, and breaks it down into how much is fuel and how much is extras.',
                'For example, 700 km at 8 L/100 km with fuel at 15 per litre and 100 for tolls and parking gives a total of 940: 840 for fuel and 100 for extras. The currency is whatever you use for the fuel price and the tolls. For a return journey, enter the distance and tolls for both directions combined.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Type the Total distance of the trip in kilometres (add both directions for a round trip).',
                        'Type the Fuel consumption in L/100 km.',
                        'Type the Fuel price per litre and the Tolls and parking in the same currency.',
                        'Click the button and read the total and its breakdown.',
                    ],
                },
                {
                    heading: 'When it helps',
                    items: [
                        'Budgeting a journey between two cities before you set off.',
                        'Comparing the cost of driving with the train, bus or a flight.',
                        'Splitting the cost between passengers: divide the total by their number yourself.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Fuel, tolls and parking only; it does not include maintenance, wear, accommodation or food.',
                        'Consumption is constant across the trip, while real consumption changes with speed, terrain and load.',
                        'Kilometres and litres per 100 km only. The tool does not split the cost between passengers.',
                        'For fuel alone, use the Fuel Cost Calculator.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How do I calculate the cost of a road trip?',
                    a: 'Work out the fuel: distance x consumption / 100 x price per litre, then add tolls and parking. The tool adds it all up and shows the total and its breakdown.',
                },
                {
                    q: 'Do I enter the distance one way or both ways?',
                    a: 'Enter the distance you will actually drive. For a round trip, add the two distances, and the tolls too.',
                },
                {
                    q: 'Does the result include maintenance or accommodation?',
                    a: 'No, the tool calculates fuel, tolls and parking only.',
                },
                {
                    q: 'How do I split the cost between passengers?',
                    a: 'Divide the total shown by the number of passengers yourself; the tool does not do it.',
                },
                {
                    q: 'What currency does it use?',
                    a: 'The currency of the price and tolls you enter, and the tool adds no currency symbol. Use one currency for both fields.',
                },
            ],
        },
    },

    'speed-converter': {
        ar: {
            title: 'محول السرعة: كم/س وميل/س وعقدة ومتر/ثانية بدقة | أدواتي',
            description: 'حوّل السرعة بين كيلومتر/ساعة وميل/ساعة وعقدة ومتر/ثانية بدقة حتى 8 منازل عشرية، مع أمثلة محسوبة من معاملات التحويل الفعلية.',
            h1: 'محول السرعة',
            introHeading: 'كيف يحوّل المحول بين وحدات السرعة',
            intro: [
                'اكتب القيمة، واختر «من وحدة» و«إلى وحدة» من أربع وحدات: المتر في الثانية (m/s)، والكيلومتر في الساعة (km/h)، والميل في الساعة (mph)، والعقدة (kn). تتحول القيمة أولًا إلى متر في الثانية ثم إلى الوحدة الهدف، وتظهر النتيجة بدقة حتى 8 منازل عشرية مع سطر يلخص التحويل مثل «100 km/h = 62.13711923 mph».',
                'المعاملات المستخدمة: الكيلومتر في الساعة = 0.2777777778 متر/ثانية، والميل في الساعة = 0.44704 متر/ثانية، والعقدة = 0.5144444444 متر/ثانية. القيمة المدخلة يمكن أن تكون سالبة أيضًا (حتى ±10¹²)، فتُحوَّل بالمعامل نفسه.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب «القيمة».',
                        'اختر «من وحدة» ثم «إلى وحدة».',
                        'اضغط الزر لتظهر القيمة المحوَّلة مع سطر التحويل.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        '100 km/h = 62.13711923 mph.',
                        '60 mph = 96.56063999 km/h.',
                        '1 kn = 1.852 km/h.',
                        '30 km/h = 8.33333333 m/s.',
                        '20 kn = 23.01558896 mph.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'أربع وحدات فقط: m/s وkm/h وmph وعقدة. لا تدعم قدم/ثانية ولا ماخ.',
                        'تُقرَّب النتيجة إلى 8 منازل عشرية على الأكثر، وتُعرَض بصيغة أرقام إنجليزية (فاصلة آلاف ونقطة عشرية).',
                        'التحويل رياضي بالمعاملات المذكورة وليس قياسًا فعليًا لسرعة جهاز أو مركبة.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كم ميلًا في الساعة يساوي 100 كيلومتر في الساعة؟',
                    a: '100 كم/س تساوي 62.13711923 ميلًا في الساعة. وبالعكس 60 ميل/س تساوي 96.56063999 كم/س.',
                },
                {
                    q: 'كم كيلومترًا في الساعة تساوي العقدة الواحدة؟',
                    a: 'العقدة الواحدة تساوي 1.852 كم/س، أي 0.5144444444 متر/ثانية.',
                },
                {
                    q: 'كيف أحوّل كم/س إلى م/ث؟',
                    a: 'اقسم على 3.6. فمثلًا 30 كم/س تساوي 8.33333333 م/ث. ويمكنك تركه للمحول بالاختيار من الوحدتين.',
                },
                {
                    q: 'ما الوحدات المدعومة؟',
                    a: 'متر/ثانية وكيلومتر/ساعة وميل/ساعة وعقدة فقط.',
                },
                {
                    q: 'ما دقة النتيجة؟',
                    a: 'تظهر بدقة تصل إلى 8 منازل عشرية.',
                },
            ],
        },
        en: {
            title: 'Speed Converter: km/h, mph, Knots and m/s With Accuracy | Adawaty',
            description: 'Convert speed between kilometres per hour, miles per hour, knots and metres per second to 8 decimal places, with worked examples from the real factors.',
            h1: 'Speed Converter',
            introHeading: 'How the converter moves between speed units',
            intro: [
                'Type a value and choose From unit and To unit from four units: metres per second (m/s), kilometres per hour (km/h), miles per hour (mph) and knots (kn). The value is converted to metres per second first and then to the target unit, and the result is shown to up to 8 decimal places with a line that sums up the conversion, such as "100 km/h = 62.13711923 mph".',
                'The factors used are: 1 km/h = 0.2777777778 m/s, 1 mph = 0.44704 m/s and 1 knot = 0.5144444444 m/s. The value you enter can also be negative (up to plus or minus 10 to the power 12) and is converted with the same factor.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Type the Value.',
                        'Choose the From unit and then the To unit.',
                        'Click the button to see the converted value and the conversion line.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        '100 km/h = 62.13711923 mph.',
                        '60 mph = 96.56063999 km/h.',
                        '1 kn = 1.852 km/h.',
                        '30 km/h = 8.33333333 m/s.',
                        '20 kn = 23.01558896 mph.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'Four units only: m/s, km/h, mph and knots. Feet per second and Mach are not supported.',
                        'The result is rounded to at most 8 decimal places and shown with English-style number formatting (comma for thousands, dot for decimals).',
                        'The conversion is arithmetic using the factors above, not a measurement of a real device or vehicle speed.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How many mph is 100 km/h?',
                    a: '100 km/h is 62.13711923 mph. In the other direction, 60 mph is 96.56063999 km/h.',
                },
                {
                    q: 'How many km/h is one knot?',
                    a: 'One knot is 1.852 km/h, which is 0.5144444444 m/s.',
                },
                {
                    q: 'How do I convert km/h to m/s?',
                    a: 'Divide by 3.6. For example 30 km/h is 8.33333333 m/s. Or pick the two units in the converter and let it do it.',
                },
                {
                    q: 'Which units are supported?',
                    a: 'Metres per second, kilometres per hour, miles per hour and knots only.',
                },
                {
                    q: 'How precise is the result?',
                    a: 'It is shown to up to 8 decimal places.',
                },
            ],
        },
    },

    'compound-interest-calculator': {
        ar: {
            title: 'حاسبة الفائدة المركبة: نمو رأس المال بالسنوات | أدواتي',
            description: 'احسب القيمة النهائية والعائد لمبلغ يُستثمر بفائدة مركبة حسب رأس المال والعائد السنوي والمدة وعدد مرات التركيب في السنة. بلا إيداعات إضافية.',
            h1: 'حاسبة الفائدة المركبة',
            introHeading: 'ما المعادلة التي تحسبها الأداة',
            intro: [
                'أدخل رأس المال والعائد السنوي بالنسبة المئوية والمدة بالسنوات وعدد مرات التركيب سنويًا (مرة واحدة للسنوي، و12 للشهري، و365 لليومي). تحسب الأداة القيمة النهائية بمعادلة الفائدة المركبة A = P × (1 + r/n)^(n×t) حيث P رأس المال وr العائد السنوي كنسبة عشرية وn عدد مرات التركيب وt السنوات، وتعرض القيمة النهائية مع العائد المكتسب (A − P).',
                'مثال: 10,000 بعائد 8% لمدة 10 سنوات مع تركيب شهري تصبح 22,196.4 والعائد 12,196.4. ومثال آخر: 5,000 بعائد 5% لمدة 20 سنة بتركيب سنوي تصبح 13,266.49 والعائد 8,266.49. الأداة حساب رياضي لسيناريو ثابت، وليست نصيحة استثمارية ولا وعدًا بعائد.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب «رأس المال» (من 0 حتى مليار).',
                        'اكتب «العائد السنوي» بالنسبة المئوية (من 0 إلى 100).',
                        'اكتب «المدة» بالسنوات (من 0 إلى 200، ويقبل كسورًا مثل 2.5).',
                        'اكتب «مرات التركيب سنويًا» (من 1 إلى 365) ثم اضغط الزر.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        '10,000 بعائد 8% لمدة 10 سنوات، شهريًا: الإجمالي 22,196.4 والعائد 12,196.4.',
                        '5,000 بعائد 5% لمدة 20 سنة، سنويًا: الإجمالي 13,266.49 والعائد 8,266.49.',
                    ],
                },
                {
                    heading: 'الحدود',
                    items: [
                        'لا تشمل الحاسبة إيداعات شهرية إضافية ولا سحوبات.',
                        'لا تشمل الضرائب ولا الرسوم ولا التضخم.',
                        'العائد ثابت طوال المدة، بينما العوائد الحقيقية للاستثمارات تتغير وقد لا تتحقق.',
                        'العائد السنوي هنا هو المعدل الاسمي الذي يُقسَم على عدد مرات التركيب.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'ما معادلة الفائدة المركبة؟',
                    a: 'A = P × (1 + r/n)^(n×t): رأس المال P، والعائد السنوي r كنسبة عشرية، وعدد مرات التركيب n في السنة، والمدة t بالسنوات.',
                },
                {
                    q: 'كم يصبح 10,000 بعائد 8% بعد 10 سنوات؟',
                    a: 'مع تركيب شهري يصبح 22,196.4 والعائد المكتسب 12,196.4 بحسب الحاسبة.',
                },
                {
                    q: 'ماذا أكتب في مرات التركيب؟',
                    a: '1 للتركيب السنوي، و12 للشهري، و365 لليومي. كلما زادت المرات زاد الناتج قليلًا.',
                },
                {
                    q: 'هل يمكنني إضافة إيداع شهري؟',
                    a: 'لا، الأداة تحسب مبلغًا واحدًا يُستثمر في البداية فقط.',
                },
                {
                    q: 'هل النتيجة وعد بالعائد؟',
                    a: 'لا. هي حساب رياضي بفرض عائد ثابت، وليست نصيحة استثمارية، والعوائد الفعلية قد تختلف.',
                },
            ],
        },
        en: {
            title: 'Compound Interest Calculator: Growth of a Sum Over Years | Adawaty',
            description: 'Calculate the final value and interest earned on a sum invested at compound interest, from principal, annual rate, years and compounds per year. No extra deposits.',
            h1: 'Compound Interest Calculator',
            introHeading: 'The formula the calculator uses',
            intro: [
                'Enter the principal, the annual rate as a percentage, the duration in years and the number of compounds per year (1 for annual, 12 for monthly, 365 for daily). The tool computes the final value with the compound interest formula A = P x (1 + r/n)^(n x t), where P is the principal, r the annual rate as a decimal, n the compounds per year and t the years, and it shows the final value with the interest earned (A minus P).',
                'For example, 10,000 at 8% for 10 years compounded monthly becomes 22,196.4 with 12,196.4 in interest. Another: 5,000 at 5% for 20 years compounded yearly becomes 13,266.49 with 8,266.49 in interest. The tool is arithmetic for a fixed scenario, not investment advice and not a promise of any return.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Type the Principal (from 0 up to one billion).',
                        'Type the Annual rate as a percentage (0 to 100).',
                        'Type the Duration in years (0 to 200; fractions such as 2.5 are accepted).',
                        'Type the Compounds per year (1 to 365) and click the button.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        '10,000 at 8% for 10 years, monthly: total 22,196.4 and interest 12,196.4.',
                        '5,000 at 5% for 20 years, yearly: total 13,266.49 and interest 8,266.49.',
                    ],
                },
                {
                    heading: 'Limits',
                    items: [
                        'The calculator has no regular monthly deposits and no withdrawals.',
                        'It does not include taxes, fees or inflation.',
                        'The rate is constant for the whole period, whereas real investment returns vary and may not be achieved.',
                        'The annual rate here is the nominal rate, divided by the number of compounds per year.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'What is the compound interest formula?',
                    a: 'A = P x (1 + r/n)^(n x t): principal P, annual rate r as a decimal, n compounds per year and t years.',
                },
                {
                    q: 'How much is 10,000 at 8% after 10 years?',
                    a: 'Compounded monthly it becomes 22,196.4, with 12,196.4 in interest, according to the calculator.',
                },
                {
                    q: 'What do I enter for compounds per year?',
                    a: '1 for annual, 12 for monthly and 365 for daily. More frequent compounding gives a slightly higher result.',
                },
                {
                    q: 'Can I add a monthly deposit?',
                    a: 'No, the tool calculates a single sum invested at the start only.',
                },
                {
                    q: 'Is the result a promise of return?',
                    a: 'No. It is arithmetic that assumes a fixed rate. It is not investment advice, and actual returns can differ.',
                },
            ],
        },
    },

    'quran-memorization-plan-calculator': {
        ar: {
            title: 'حاسبة خطة حفظ القرآن: كم أسبوعًا لحفظ عدد من الصفحات | أدواتي',
            description: 'قدّر مدة حفظ عدد من صفحات المصحف بالأسابيع والأيام من أيام الحفظ في الأسبوع وعدد صفحات الحفظ في اليوم. حساب بسيط يعمل في متصفحك.',
            h1: 'حاسبة خطة حفظ القرآن',
            introHeading: 'كيف تُقدَّر مدة الحفظ',
            intro: [
                'أدخل عدد الصفحات المستهدفة، وعدد أيام الحفظ في الأسبوع (من 1 إلى 7)، وعدد الصفحات التي تحفظها في اليوم (يمكن أن يكون كسرًا مثل 0.5 أو 0.25). تحسب الأداة عدد الأسابيع بالمعادلة: الأسابيع = الصفحات ÷ (أيام الحفظ × الصفحات في اليوم)، ثم الأيام التقويمية = الأسابيع × 7.',
                'مثال: 604 صفحات بمعدل 5 أيام أسبوعيًا وصفحة واحدة في اليوم تحتاج 120.8 أسبوعًا أي 845.6 يومًا تقويميًا. ومثال آخر: 30 صفحة بمعدل 6 أيام ونصف صفحة في اليوم تحتاج 10 أسابيع أي 70 يومًا. هذا تقدير حسابي يفترض ثبات الورد، وليس بديلًا عن خطة يضعها معلم مؤهل.',
            ],
            sections: [
                {
                    heading: 'طريقة الاستخدام',
                    ordered: true,
                    items: [
                        'اكتب «الصفحات المستهدفة» (604 هو العدد المعروض مثالًا).',
                        'اكتب «أيام الحفظ أسبوعيًا» من 1 إلى 7.',
                        'اكتب «صفحات الحفظ في اليوم»، ويقبل الكسور.',
                        'اضغط الزر لتظهر المدة بالأسابيع وبالأيام التقويمية.',
                    ],
                },
                {
                    heading: 'أمثلة محسوبة',
                    items: [
                        '604 صفحات، 5 أيام أسبوعيًا، صفحة يوميًا: 120.8 أسبوعًا و845.6 يومًا تقويميًا.',
                        '30 صفحة، 6 أيام أسبوعيًا، نصف صفحة يوميًا: 10 أسابيع و70 يومًا.',
                    ],
                },
                {
                    heading: 'حدود التقدير',
                    items: [
                        'يحسب الوقت اللازم لورد الحفظ الجديد فقط، ولا يحسب وقت المراجعة والتثبيت. أضف وقتًا مستقلًا للمراجعة كما تنبّه ملاحظة الأداة.',
                        'يفترض ثبات الورد كل يوم حفظ، بينما يختلف الواقع بين الأيام ومع صعوبة المقاطع.',
                        'لا يعرف الحساب مستوى الحافظ ولا حفظه السابق ولا الإجازات والعطل.',
                        'ينبغي أن يراجع الخطة معلم مؤهل أو مقرئ يتابع الحفظ.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'كم أسبوعًا أحتاج لحفظ القرآن كاملًا؟',
                    a: 'يعتمد على ورد الحفظ. بحسب الحاسبة، 604 صفحات بمعدل 5 أيام أسبوعيًا وصفحة يوميًا تحتاج نحو 120.8 أسبوعًا، وهذا لا يشمل وقت المراجعة.',
                },
                {
                    q: 'هل تشمل المدة وقت المراجعة؟',
                    a: 'لا. تحسب الأداة الحفظ الجديد فقط، فأضف وقتًا مستقلًا للمراجعة والتثبيت.',
                },
                {
                    q: 'هل أستطيع كتابة نصف صفحة في اليوم؟',
                    a: 'نعم، يقبل الحقل الكسور حتى 0.01 صفحة.',
                },
                {
                    q: 'كيف أحسب لعدد صفحات أقل، كجزء واحد؟',
                    a: 'اكتب عدد الصفحات المطلوبة في «الصفحات المستهدفة» (الحقل يقبل أي عدد من 1 فأكثر)، وستظهر المدة.',
                },
                {
                    q: 'هل تغني الحاسبة عن معلم؟',
                    a: 'لا. هي تقدير حسابي فقط. يُنصح بوضع الخطة مع معلم مؤهل يتابع الحفظ والتلاوة.',
                },
            ],
        },
        en: {
            title: 'Quran Memorization Plan Calculator: Weeks to Memorize Pages | Adawaty',
            description: 'Estimate how long memorizing a number of Quran pages will take, in weeks and days, from your study days per week and pages per day. Runs in your browser.',
            h1: 'Quran Memorization Plan Calculator',
            introHeading: 'How the duration is estimated',
            intro: [
                'Enter the target number of pages, the number of memorization days per week (1 to 7) and how many pages you memorize on each of those days (a fraction such as 0.5 or 0.25 is fine). The tool works out weeks = pages / (study days x pages per day), then calendar days = weeks x 7.',
                'For example, 604 pages at 5 days a week and one page a day takes 120.8 weeks, which is 845.6 calendar days. Another: 30 pages at 6 days a week and half a page a day takes 10 weeks, or 70 days. This is an arithmetic estimate that assumes a steady daily amount; it does not replace a plan set by a qualified teacher.',
            ],
            sections: [
                {
                    heading: 'How to use it',
                    ordered: true,
                    items: [
                        'Type the Target pages (604 is shown as an example).',
                        'Type the Memorization days per week, from 1 to 7.',
                        'Type the Pages per study day; fractions are accepted.',
                        'Click the button to see the duration in weeks and calendar days.',
                    ],
                },
                {
                    heading: 'Worked examples',
                    items: [
                        '604 pages, 5 days a week, one page a day: 120.8 weeks and 845.6 calendar days.',
                        '30 pages, 6 days a week, half a page a day: 10 weeks and 70 days.',
                    ],
                },
                {
                    heading: 'Limits of the estimate',
                    items: [
                        'It calculates the time for new memorization only, not revision and consolidation. Allow separate time for revision, as the tool\'s own note says.',
                        'It assumes the same amount on every study day, while real days vary and some passages are harder.',
                        'The calculation does not know the learner\'s level, earlier memorization, holidays or breaks.',
                        'The plan should be reviewed by a qualified teacher or reciter who follows the memorization.',
                    ],
                },
            ],
            faq: [
                {
                    q: 'How many weeks does it take to memorize the whole Quran?',
                    a: 'It depends on your daily amount. According to the calculator, 604 pages at 5 days a week and one page a day takes about 120.8 weeks, and that does not include revision time.',
                },
                {
                    q: 'Does the duration include revision time?',
                    a: 'No. The tool counts new memorization only, so allow separate time for revision and consolidation.',
                },
                {
                    q: 'Can I enter half a page per day?',
                    a: 'Yes, the field accepts fractions down to 0.01 of a page.',
                },
                {
                    q: 'How do I calculate for fewer pages, such as one juz?',
                    a: 'Type the number of pages you want in Target pages (the field accepts any number from 1 upward) and the duration will be shown.',
                },
                {
                    q: 'Does the calculator replace a teacher?',
                    a: 'No. It is an arithmetic estimate only. It is best to set the plan with a qualified teacher who follows your memorization and recitation.',
                },
            ],
        },
    },
};
