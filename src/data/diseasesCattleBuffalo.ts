import { DiseaseRecord } from '../types/vet';

export const CATTLE_BUFFALO_CALF_DISEASES: DiseaseRecord[] = [
  {
    id: 'foot-and-mouth-disease-fmd',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'goats', 'sheep', 'calves'],
    organSystem: 'systemic',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Foot and Mouth Disease (FMD)',
      ur: 'منہ کھر کی بیماری (ایف ایم ڈی)',
      ps: 'د خولې او پښو ناروغي (FMD)',
    },
    shortExplanation: {
      en: 'Highly contagious viral disease causing fever, painful mouth blisters, excessive drooling, and hoof sores in cattle, buffaloes, goats, and sheep.',
      ur: 'تیزی سے پھیلنے والی وائرل بیماری جو گائے، بھینس، بکری اور بھیڑ میں تیز بخار، منہ کے چھالے اور کھروں میں زخم پیدا کرتی ہے۔',
      ps: 'یوه چټکه خپرېدونکې ویروسي ناروغي ده چې په غواګانو، مېښو، وزو او پسونو کې سخته تبه، د خولې تڼاکې او د سُومونو زخمونه رامنځته کوي.',
    },
    introduction: {
      en: 'Foot and Mouth Disease (FMD) is a fast-spreading viral illness affecting cloven-hoofed animals such as cows, buffaloes, goats, and sheep. While adult animals often recover with supportive care, young calves may suffer fatal heart inflammation, and dairy farms face severe milk drops.',
      ur: 'منہ کھر (FMD) ایک انتہائی تیزی سے پھیلنے والی وائرل بیماری ہے جو دو کھر والے جانوروں جیسے گائے، بھینس، بکری اور بھیڑ کو متاثر کرتی ہے۔ بڑے جانور مناسب دیکھ بھال سے ٹھیک ہو سکتے ہیں لیکن چھوٹے بچھڑوں میں دل کے متاثر ہونے سے ہلاکت کا خطرہ ہوتا ہے اور دودھ کی پیداوار بہت کم ہو جاتی ہے۔',
      ps: 'د خولې او پښو ناروغي یوه ډېره خپرېدونکې ویروسي ناروغي ده چې غواګانې، مېښې، وزې او پسونه نیسي. لوی څاروي په سمه پاملرنه روغېدای شي، خو په کوچنیو خوسکیو کې د زړه د التهاب له امله د مړینې خطر شته او د شیدو اندازه ډېره راټیټیږي.',
    },
    causes: {
      en: [
        'Foot-and-mouth disease virus (Aphthovirus, multiple serotypes such as O, A, Asia-1)',
        'Introduction of unvaccinated newly purchased livestock',
        'Contaminated feed, water, vehicles, or farm workers clothing',
      ],
      ur: [
        'ایف ایم ڈی وائرس (مختلف اقسام جیسے O، A، Asia-1)',
        'بغیر ویکسین شدہ نئے جانوروں کا فارم میں داخلہ',
        'آلودہ چارہ، پانی، گاڑیاں یا مزدوروں کے کپڑے اور جوتے',
      ],
      ps: [
        'د FMD ویروس (مختلف ډولونه لکه O، A، Asia-1)',
        'فارم ته د غیر واکسین شویو نویو څارویو راوستل',
        'ککړ خواړه، اوبه، موټرونه یا د کارکوونکو جامې او بوټان',
      ],
    },
    symptoms: {
      en: [
        'Sudden high fever (40–41°C) and refusal to eat',
        'Thick stringy salivation and smacking of lips',
        'Painful blisters on tongue, gums, nostrils, and between hooves',
        'Severe lameness, reluctance to stand or walk',
        'Sudden sharp drop in milk yield and teat lesions',
      ],
      ur: [
        'اچانک تیز بخار اور چارہ کھانا چھوڑ دینا',
        'منہ سے گاڑھی رال بہنا اور ہونٹ چبانا',
        'زبان، مسوڑھوں، نتھنوں اور کھروں کے درمیان دردناک چھالے',
        'شدید لنگڑا پن اور کھڑے ہونے میں دشواری',
        'دودھ میں اچانک نمایاں کمی اور تھنوں پر زخم',
      ],
      ps: [
        'ناڅاپي سخته تبه او د خوړو پرېښودل',
        'له خولې څخه د زیاتو لاړو بهېدل',
        'په ژبه، ورېو، پوزه او د سُومونو ترمنځ دردناکې تڼاکې',
        'سخت ګوډوالی او د درېدو توان نه لرل',
        'په شیدو کې ناڅاپي کمښت او پر تي زخمونه',
      ],
    },
    earlyWarningSigns: {
      en: [
        'Animal goes off feed and lags behind the herd',
        'High body temperature before blisters rupture',
        'Mild drooling and tenderness when walking on hard ground',
      ],
      ur: [
        'جانور کا ریوڑ سے پیچھے رہنا اور چارہ کم کھانا',
        'چھالے بننے سے پہلے جسم کا گرم ہونا',
        'ہلکی رال بہنا اور سخت زمین پر چلنے سے کترا نا',
      ],
      ps: [
        'له رمې څخه شاته پاتې کېدل او کم خوراک کول',
        'د تڼاکو تر راڅرګندېدو مخکې تبه لرل',
        'لږې لاړې او پر سخته ځمکه د تګ پر مهال درد',
      ],
    },
    transmission: {
      en: 'Spreads rapidly through saliva, nasal secretions, blister fluid, milk, contaminated bedding, shared water troughs, and windborne droplets over short distances.',
      ur: 'تھوک، ناک کی رطوبت، چھالوں کے پانی، دودھ، آلودہ بستر، مشترکہ پانی کی حوضی اور ہوا کے ذریعے تیزی سے پھیلتا ہے۔',
      ps: 'د لاړو، پزې اوبو، د تڼاکو مایع، شیدو، ککړ بستر، ګډو اوبو او هوا له لارې په چټکۍ سره خپریږي.',
    },
    diagnosisMethods: {
      en: [
        'Clinical examination of characteristic mouth and foot vesicles by a veterinarian',
        'Laboratory confirmation (ELISA or PCR from blister fluid or tissue)',
        'Differentiation from mucosal disease or vesicular stomatitis',
      ],
      ur: [
        'ویٹرنری ڈاکٹر کے ذریعے منہ اور کھروں کے مخصوص چھالوں کا معائنہ',
        'لیبارٹری ٹیسٹ (ELISA یا PCR)',
        'دیگر ملتی جلتی بیماریوں سے فرق کی تصدیق',
      ],
      ps: [
        'د وترنري ډاکټر لخوا د خولې او پښو د تڼاکو معاینه',
        'لابراتواري معاینه (ELISA یا PCR)',
        'له نورو ورته ناروغیو څخه توپیر کول',
      ],
    },
    treatmentInfo: {
      approaches: {
        en: [
          'There is no specific antiviral cure; veterinary management focuses on pain control, preventing secondary bacterial infection, and intensive nursing care.',
          'Gentle antiseptic mouth and hoof washes prescribed by a veterinarian help ulcers heal.',
        ],
        ur: [
          'وائرس کا کوئی براہ راست علاج نہیں؛ ویٹرنری نگہداشت کا مقصد درد کم کرنا، ثانوی جراثیمی انفیکشن سے بچاؤ اور زخموں کی صفائی ہے۔',
          'ڈاکٹر کے تجویز کردہ جراثیم کش محلول سے منہ اور کھروں کو صاف کیا جاتا ہے۔',
        ],
        ps: [
          'د دې ویروس ځانګړې درملنه نشته؛ وترنري پاملرنه د درد کمولو، د ثانوي باکتریایي انتان مخنیوي او د زخمونو پاکولو باندې متمرکزه ده.',
          'د ډاکټر په لارښوونه د خولې او سُومونو ضدعفوني مینځل کیږي.',
        ],
      },
      medicineCategories: {
        en: [
          'Veterinary anti-inflammatory / pain relievers (NSAIDs) to reduce fever and mouth pain',
          'Topical antiseptic washes for mouth and interdigital hoof lesions',
          'Veterinarian-assessed antibiotics ONLY if secondary bacterial infection develops in hooves or udder (dosage strictly per species, weight, and pregnancy status)',
        ],
        ur: [
          'بخار اور درد کم کرنے والی ادویات (NSAIDs) ڈاکٹر کے مشورے سے',
          'منہ اور کھروں کے زخم دھونے کے لیے جراثیم کش محلول',
          'ثانوی جراثیمی انفیکشن کی صورت میں صرف ڈاکٹر کے معائنے کے بعد مناسب اینٹی بایوٹک',
        ],
        ps: [
          'د تبې او درد ضد درمل (NSAIDs) د ډاکټر په مشوره',
          'د خولې او پښو د زخمونو لپاره ضدعفوني محلولونه',
          'یوازې د ثانوي باکتریایي انتان په صورت کې د ډاکټر له کتنې وروسته انټي بیوټیک',
        ],
      },
      supportiveCare: {
        en: [
          'Provide soft, palatable green fodder, gruel, or boiled bran mash so painful mouths can eat',
          'Ensure clean, cool drinking water and oral electrolytes',
          'Keep bedding dry, soft, and fly-free to prevent maggots in foot wounds',
        ],
        ur: [
          'نرم اور ہلکا چارہ، دلیہ یا بھگویا ہوا چوکر دیں تاکہ زخمی منہ کے ساتھ جانور کھا سکے',
          'صاف، تازہ پانی اور الیکٹرولائٹس ہر وقت مہیا رکھیں',
          'بستر خشک اور صاف رکھیں اور مکھیوں سے بچائیں تاکہ کھروں میں کیڑے نہ پڑیں',
        ],
        ps: [
          'نرم خواړه، دلیا یا لوند بوس ورکړئ ترڅو څاروی یې په اسانۍ وخوري',
          'پاکې تازه اوبه او الکترولایټونه برابر کړئ',
          'بستر وچ او پاک وساتئ او له مچانو یې وژغورئ ترڅو په زخمونو کې چینجي ونه شي',
        ],
      },
      isolationRequirements: {
        en: 'Strict quarantine immediately. Separate affected animals into an isolated shed, restrict visitor/vehicle movement, and disinfect footwear and equipment.',
        ur: 'فوری طور پر بیمار جانوروں کو علیحدہ باڑے میں منتقل کریں، غیر ضروری افراد اور گاڑیوں کا داخلہ بند کریں اور جوتوں/آلات کو جراثیم کش محلول سے دھوئیں۔',
        ps: 'سمدستي ناروغه څاروي جلا کړئ، فارم ته د نویو کسانو او موټرو تګ راتګ بند کړئ او وسایل ضدعفوني کړئ.',
      },
      recoveryMonitoring: {
        en: 'Mouth lesions typically heal within 7–14 days, while hoof recovery may take 3–4 weeks. Monitor calves closely for weakness and check cows for secondary mastitis.',
        ur: 'منہ کے زخم عموماً 7 سے 14 دن میں بھر جاتے ہیں جبکہ کھروں کو 3 سے 4 ہفتے لگ سکتے ہیں۔ بچھڑوں کی کمزوری اور گائے کے حیوانے پر خاص نظر رکھیں۔',
        ps: 'د خولې زخمونه معمولاً په ۷ تر ۱۴ ورځو کې رغیږي او سُومونه ۳ تر ۴ اونۍ وخت نیسي. خوسکي او د غوا غوجل په دقت وڅارئ.',
      },
      preventionGuidance: {
        en: 'Maintain bi-annual FMD vaccination across the entire herd and quarantine new animals for 21 days before mixing.',
        ur: 'سال میں دو بار پورے ریوڑ کی ایف ایم ڈی ویکسینیشن کروائیں اور نئے جانوروں کو کم از کم 21 دن الگ رکھیں۔',
        ps: 'په کال کې دوه ځله ټول څاروي واکسین کړئ او نوي څاروي د ۲۱ ورځو لپاره جلا وساتئ.',
      },
      withdrawalPeriodNote: {
        en: 'Observe prescribed milk and meat withdrawal periods if any systemic anti-inflammatory or veterinary antibiotic is administered. Do not sell milk from sick cows during active fever/lesions.',
        ur: 'اگر کوئی درد یا انفیکشن کی دوا دی جائے تو دودھ اور گوشت کے استعمال کا مقررہ وقفہ پورا کریں۔ بیماری کے دوران متاثرہ جانور کا دودھ فروخت نہ کریں۔',
        ps: 'که کوم درمل کارول شوي وي نو د شیدو او غوښې د منع کیدو موده مراعات کړئ. د ناروغۍ پر مهال د ناروغه غوا شیدې مه پلورئ.',
      },
    },
    preventionMethods: {
      en: [
        'Regular FMD vaccination every 6 months',
        '21-day quarantine for newly bought animals',
        'Disinfect farm gates, boots, and milking equipment regularly',
        'Do not share communal grazing or water points during local outbreaks',
      ],
      ur: [
        'ہر 6 ماہ بعد باقاعدہ ایف ایم ڈی ویکسینیشن',
        'نئے خریدے گئے جانوروں کا 21 دن کا قرنطینہ',
        'فارم کے دروازے، جوتے اور برتنوں کی باقاعدہ صفائی',
        'وباء کے دنوں میں مشترکہ چراگاہ اور پانی کی جگہوں سے پرہیز',
      ],
      ps: [
        'هره شپږ میاشتې وروسته منظم FMD واکسین',
        'د نویو اخیستل شویو څارویو ۲۱ ورځنی قرنطین',
        'د فارم دروازې، بوټان او لوښي ضدعفوني کول',
        'د وبا پر مهال له ګډو څړځایونو ډډه کول',
      ],
    },
    vaccinationInfo: {
      en: 'Polyvalent inactivated FMD vaccine: first dose at 4 months of age, booster 1 month later, then every 6 months.',
      ur: 'ایف ایم ڈی ویکسین: پہلی خوراک 4 ماہ کی عمر میں، 1 ماہ بعد بوسٹر اور پھر ہر 6 ماہ بعد۔',
      ps: 'د FMD واکسین: لومړی ډوز په ۴ میاشتنۍ کې، یوه میاشت وروسته دویم ډوز او بیا هرو ۶ میاشتو کې.',
    },
    whenToContactVet: {
      en: [
        'Immediately upon seeing drooling, mouth blisters, or sudden herd lameness',
        'If young calves show rapid breathing or sudden collapse',
        'If udder swelling or abnormal milk appears during recovery',
      ],
      ur: [
        'منہ سے رال بہنے، چھالوں یا اچانک لنگڑے پن کی پہلی علامت پر فوراً',
        'اگر بچھڑوں میں سانس تیز ہو یا شدید کمزوری نظر آئے',
        'اگر صحت یابی کے دوران حیوانے میں سوجن یا دودھ میں خرابی ہو',
      ],
      ps: [
        'د لاړو بهېدو، تڼاکو یا ناڅاپي ګوډوالي په لیدو سمدستي',
        'که په خوسکیو کې چټکه ساه یا سخت ضعف ولیدل شي',
        'که د رغېدو پر مهال غوجل وپړسیږي',
      ],
    },
    complications: {
      en: [
        'Secondary bacterial mastitis and permanent drop in milk production',
        'Deep hoof infections, sole sloughing, and chronic lameness',
        'Acute myocarditis (heart failure) in young calves',
        'Heat intolerance (panting syndrome) after recovery',
      ],
      ur: [
        'حیوانے کی سوزش (مسٹائٹس) اور دودھ میں مستقل کمی',
        'کھروں میں گہرا انفیکشن اور کھر اتر جانا',
        'بچھڑوں میں دل کا دورہ اور اچانک موت',
        'صحت یابی کے بعد گرمی برداشت نہ کر پانا',
      ],
      ps: [
        'د غوجل التهاب (ماسټایټس) او د شیدو دایمي کمښت',
        'د سُومونو ژور انتان او مزمن ګوډوالی',
        'په کوچنیو خوسکیو کې د زړه حمله او مړینه',
        'له رغېدو وروسته د ګرمۍ نه زغمل',
      ],
    },
    searchKeywords: ['fmd', 'mouth blisters', 'drooling', 'hoof sores', 'lameness', 'high fever', 'not eating', 'منہ کھر', 'خولې او پښو'],
  },
  {
    id: 'lumpy-skin-disease-lsd',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'calves'],
    organSystem: 'skin_hoof',
    severity: 'high',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Lumpy Skin Disease (LSD)',
      ur: 'لمپی اسکن بیماری (جلد پر گانٹھیں)',
      ps: 'د پوستکي د غوټو ناروغي (LSD)',
    },
    shortExplanation: {
      en: 'Viral disease transmitted by biting insects causing firm skin nodules, fever, swollen lymph nodes, and reduced milk production.',
      ur: 'مچھروں اور مکھیوں سے پھیلنے والی وائرل بیماری جو جسم پر سخت گانٹھیں، بخار اور دودھ میں کمی کا باعث بنتی ہے۔',
      ps: 'د مچانو او حشراتو له لارې خپرېدونکې ویروسي ناروغي ده چې پر بدن کلکې غوټې، تبه او د شیدو کمښت راولي.',
    },
    introduction: {
      en: 'Lumpy Skin Disease (LSD) is caused by a Capripoxvirus mainly affecting cattle and occasionally buffaloes. Biting flies, mosquitoes, and ticks carry the virus from sick to healthy animals, leading to painful skin nodules, fever, and prolonged recovery.',
      ur: 'لمپی اسکن (LSD) ایک وائرل بیماری ہے جو زیادہ تر گائے اور بعض اوقات بھینسوں کو متاثر کرتی ہے۔ خون چوسنے والی مکھیاں، مچھر اور چیچڑ اس وائرس کو پھیلاتے ہیں۔',
      ps: 'د پوستکي غوټو ناروغي (LSD) د کاپري پاکس ویروس له امله غواګانې او کله نا کله مېښې نیسي. وینه څښونکي مچان، غوماشي او کنې دا ویروس لیږدوي.',
    },
    causes: {
      en: [
        'Lumpy Skin Disease Virus (Capripoxvirus)',
        'High populations of mosquitoes, biting flies, and ticks in warm humid seasons',
        'Uncontrolled movement of infected cattle',
      ],
      ur: [
        'لمپی اسکن وائرس (Capripoxvirus)',
        'گرم اور مرطوب موسم میں مچھروں، مکھیوں اور چیچڑوں کی کثرت',
        'متاثرہ جانوروں کی نقل و حرکت',
      ],
      ps: [
        'د لمپي سکین ویروس (Capripoxvirus)',
        'په ګرم موسم کې د مچانو، غوماشو او کنو زیاتوالی',
        'د ناروغه غواګانو انتقال',
      ],
    },
    symptoms: {
      en: [
        'High fever lasting 3–7 days and loss of appetite',
        'Firm, raised circular nodules (1–5 cm) over neck, back, legs, and udder',
        'Enlarged superficial lymph nodes under shoulder and flank',
        'Swelling of lower legs (edema) and nasal/eye discharge',
        'Nodules may ulcerate and attract flies if untreated',
      ],
      ur: [
        'تیز بخار (3 سے 7 دن) اور بھوک کی کمی',
        'گردن، کمر، ٹانگوں اور حیوانے پر سخت گول گانٹھیں',
        'کندھے اور ران کے غدود کا سوج جانا',
        'ٹانگوں میں سوجن اور ناک و آنکھ سے پانی بہنا',
        'گانٹھوں کا پھٹ کر زخم بن جانا',
      ],
      ps: [
        'سخته تبه او د اشتها له لاسه ورکول',
        'پر غاړه، شا، پښو او غوجل کلکې ګردې غوټې',
        'د غاړې او ورون د غدو پړسوب',
        'د پښو پړسوب او له پزې او سترګو اوبه بهېدل',
        'د غوټو چاودیدل او زخمې کېدل',
      ],
    },
    earlyWarningSigns: {
      en: [
        'Sudden fever spike and watery eyes/nose',
        'Palpable warm swellings under the skin before visible bumps appear',
      ],
      ur: [
        'اچانک بخار اور آنکھوں و ناک سے پانی آنا',
        'جلد کے نیچے چھوٹی ابھری ہوئی گرم سوجن محسوس ہونا',
      ],
      ps: [
        'ناڅاپي تبه او له سترګو اوبه بهېدل',
        'تر پوستکي لاندې لومړنۍ پړسېدلې نقطې',
      ],
    },
    transmission: {
      en: 'Primarily spread mechanically by biting insects (stable flies, mosquitoes, ticks) and contaminated needles if shared between animals.',
      ur: 'بنیادی طور پر کاٹنے والی مکھیوں، مچھروں، چیچڑوں اور ایک ہی سرنج کے بار بار استعمال سے پھیلتا ہے۔',
      ps: 'په عمده ډول د غوماشو، مچانو، کنو او ککړو ستنو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: [
        'Veterinary physical exam of characteristic skin nodules and enlarged lymph nodes',
        'PCR testing of skin nodule biopsy or nasal swab in laboratory',
      ],
      ur: [
        'ویٹرنری ڈاکٹر کے ذریعے جلد کی گانٹھوں اور غدود کا معائنہ',
        'لیبارٹری میں پی سی آر (PCR) ٹیسٹ',
      ],
      ps: [
        'د ډاکټر لخوا د پوستکي د غوټو معاینه',
        'د لابراتوار PCR معاینه',
      ],
    },
    treatmentInfo: {
      approaches: {
        en: [
          'No direct antiviral drug exists; veterinarians manage fever, inflammation, open skin ulcers, and prevent secondary bacterial infections.',
        ],
        ur: [
          'اس وائرس کی براہ راست دوا نہیں؛ علاج بخار کم کرنے، زخموں کی دیکھ بھال اور ثانوی انفیکشن سے بچاؤ پر مبنی ہوتا ہے۔',
        ],
        ps: [
          'نیغ په نیغه د ویروس درمل نشته؛ درملنه د تبې کمولو، زخمونو پاملرنې او ثانوي انتان مخنیوي باندې ولاړه ده.',
        ],
      },
      medicineCategories: {
        en: [
          'Veterinarian-prescribed anti-inflammatory and antipyretic medicines',
          'Topical antiseptic sprays/ointments and fly repellents for open nodules',
          'Targeted antibiotics ONLY when prescribed by a veterinarian for deep infected ulcers or secondary pneumonia',
        ],
        ur: [
          'ڈاکٹر کے مشورے سے بخار اور سوجن کم کرنے والی ادویات',
          'کھلے زخموں کے لیے جراثیم کش اسپرے اور مکھی بھگانے والی مرہم',
          'گہرے زخموں یا انفیکشن کی صورت میں صرف ڈاکٹر کے تجویز کردہ اینٹی بایوٹک',
        ],
        ps: [
          'د ډاکټر په مشوره د تبې او پړسوب ضد درمل',
          'د چاودېدلو غوټو لپاره ضدعفوني سپرې او د مچانو ضد ملهم',
          'یوازې د ژورو زخمونو د انتان په صورت کې د ډاکټر لخوا تجویز شوي انټي بیوټیک',
        ],
      },
      supportiveCare: {
        en: [
          'Keep sick cattle in shaded, screened or mosquito-netted pens',
          'Offer easily digestible green fodder, mineral mixture, and clean water',
          'Use single-use sterile needles for every animal',
        ],
        ur: [
          'بیمار جانور کو سایہ دار اور مچھر دانی والے باڑے میں رکھیں',
          'ہضم ہونے والا سبز چارہ، منرل مکسچر اور صاف پانی دیں',
          'ہر جانور کے لیے علیحدہ نئی سرنج استعمال کریں',
        ],
        ps: [
          'ناروغه غوا په سیوري او له مچانو خوندي ځای کې وساتئ',
          'نرم شنه واښه، منرالونه او پاکې اوبه ورکړئ',
          'د هر څاروي لپاره جلا نوې ستنه وکاروئ',
        ],
      },
      isolationRequirements: {
        en: 'Isolate infected cattle immediately in insect-proofed housing and apply vector control across the barn.',
        ur: 'بیمار جانور کو فوراً الگ کریں اور پورے باڑے میں مچھر مکھی مار اسپرے کروائیں۔',
        ps: 'ناروغه څاروي سمدستي جلا کړئ او په غوجل کې د حشراتو ضد درمل وشیندئ.',
      },
      recoveryMonitoring: {
        en: 'Skin lesions heal slowly over 4–8 weeks; monitor appetite, leg swelling, and breathing.',
        ur: 'جلد کے زخم ٹھیک ہونے میں 4 سے 8 ہفتے لگتے ہیں؛ بھوک اور ٹانگوں کی سوجن پر نظر رکھیں۔',
        ps: 'د پوستکي زخمونه په ۴ تر ۸ اونیو کې رغیږي؛ اشتها او د پښو پړسوب وڅارئ.',
      },
      preventionGuidance: {
        en: 'Annual LSD vaccination before summer/monsoon mosquito season plus strict insect control.',
        ur: 'گرمیوں اور برسات سے پہلے سالانہ ویکسینیشن اور مچھر مکھیوں کا کنٹرول۔',
        ps: 'د ګرمۍ او باران موسم مخکې کلنی واکسین او د حشراتو کنټرول.',
      },
      withdrawalPeriodNote: {
        en: 'Follow veterinary milk and meat withdrawal periods for all prescribed drugs. Boil milk or follow local dairy safety rules.',
        ur: 'استعمال شدہ ادویات کے لیے دودھ اور گوشت کے حفاظتی وقفے کی پابندی کریں۔',
        ps: 'د کارول شویو درملو لپاره د شیدو او غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: [
        'Vaccinate susceptible cattle annually with approved LSD vaccine',
        'Use fly traps, safe barn sprays, and eliminate stagnant water',
        'Never reuse needles across animals',
      ],
      ur: [
        'ہر سال منظور شدہ ایل ایس ڈی ویکسین لگوائیں',
        'کھڑا پانی خشک کریں اور مچھر مکھی کنٹرول کریں',
        'ایک سرنج ایک سے زیادہ جانوروں پر استعمال نہ کریں',
      ],
      ps: [
        'هر کال منل شوی LSD واکسین تطبیق کړئ',
        'ولاړې اوبه وچې کړئ او د مچانو مخه ونیسئ',
        'یوه ستنه د څو څارویو لپاره مه کاروئ',
      ],
    },
    vaccinationInfo: {
      en: 'Homologous attenuated LSD vaccine (or approved Capripox vaccine per veterinary authority) administered annually before peak vector season.',
      ur: 'منظور شدہ ایل ایس ڈی ویکسین سال میں ایک بار مچھروں کے موسم سے پہلے لگوائی جاتی ہے۔',
      ps: 'منل شوی LSD واکسین په کال کې یو ځل د مچانو تر موسم مخکې لګول کیږي.',
    },
    whenToContactVet: {
      en: [
        'As soon as firm skin lumps and fever appear',
        'If breathing becomes noisy (nodules inside throat/airway)',
        'If pregnant cows show severe weakness or high fever',
      ],
      ur: [
        'جسم پر گانٹھیں اور بخار ظاہر ہوتے ہی فوراً',
        'اگر سانس لینے میں آواز آئے یا تکلیف ہو',
        'حاملہ گائے میں تیز بخار یا شدید کمزوری ہو',
      ],
      ps: [
        'د غوټو او تبې د لومړیو نښو سره سمدستي',
        'که ساه اخیستل سخت شي',
        'که امیندواره غوا سخته تبه ولري',
      ],
    },
    complications: {
      en: [
        'Secondary bacterial abscesses and maggot infestation in skin wounds',
        'Temporary or prolonged infertility in bulls and abortion in pregnant cows',
        'Permanent hide damage and chronic weight loss',
      ],
      ur: [
        'زخموں میں پیپ اور کیڑے پڑ جانا',
        'بیلوں میں عارضی بانجھ پن اور گائے میں اسقاط حمل',
        'کھال کا خراب ہونا اور وزن میں شدید کمی',
      ],
      ps: [
        'په زخمونو کې پیپ او چینجي کېدل',
        'په غویانو کې لنډمهاله شنډوالی او په غواګانو کې سقط',
        'د پوستکي خرابېدل او د وزن کمښت',
      ],
    },
    searchKeywords: ['lsd', 'lumpy skin', 'nodules', 'bumps', 'mosquitoes', 'high fever', 'گانٹھیں', 'غوټې'],
  },
  {
    id: 'mastitis',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'goats', 'sheep'],
    organSystem: 'reproductive_udder',
    severity: 'high',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Mastitis (Udder Infection)',
      ur: 'مسٹائٹس (حیوانے کی سوزش)',
      ps: 'ماسټایټس (د غوجل التهاب)',
    },
    shortExplanation: {
      en: 'Painful inflammation and infection of the udder causing hot swollen quarters, watery or clotted milk, and reduced yield.',
      ur: 'حیوانے کی تکلیف دہ سوزش اور انفیکشن جس سے تھن گرم اور سوجے ہوئے ہو جاتے ہیں اور دودھ میں چھیچھڑے یا خون آتا ہے۔',
      ps: 'د غوجل دردناک التهاب او انتان دی چې له امله یې غوجل پړسیږي، ګرمېږي او په شیدو کې ټوټې یا وینه راځي.',
    },
    introduction: {
      en: 'Mastitis is one of the costliest diseases on dairy farms. Bacteria enter through the teat canal due to poor milking hygiene, dirty bedding, or teat injuries, damaging milk-producing tissue.',
      ur: 'مسٹائٹس ڈیری فارمز کی سب سے نقصان دہ بیماریوں میں سے ایک ہے۔ گندے ہاتھوں، خراب بستر یا تھن کے زخم سے جراثیم اندر داخل ہو کر دودھ بنانے والے غدود کو متاثر کرتے ہیں۔',
      ps: 'ماسټایټس د لبنیاتو د فارمونو تر ټولو زیانمنه ناروغي ده. د چټلو لاسونو، خراب بستر یا د تي د زخم له لارې باکتریا ننوځي او د شیدو غدې زیانمنوي.',
    },
    causes: {
      en: [
        'Bacterial infection (Staphylococcus, Streptococcus, E. coli) entering the teat canal',
        'Unclean milking hands, unwashed udder, or faulty milking machine vacuum',
        'Wet, muddy bedding and teat scratches',
      ],
      ur: [
        'جراثیم (Staphylococcus، Streptococcus، E. coli) کا تھن میں داخلہ',
        'گندے ہاتھوں سے چوائی یا ملنگ مشین کی خرابی',
        'گیلا اور کیچڑ والا فرش اور تھن پر چوٹ',
      ],
      ps: [
        'باکتریاوې (Staphylococcus، Streptococcus، E. coli)',
        'په چټلو لاسونو لوشل یا د ماشین ستونزه',
        'لوند او چټل بستر او د تي زخمونه',
      ],
    },
    symptoms: {
      en: [
        'Swollen, hard, hot, and painful udder quarter',
        'Flakes, clots, watery, yellowish, or blood-tinged milk',
        'Cow kicks or refuses milking due to pain',
        'In acute toxic cases: high fever, cold ears, rapid pulse, and animal goes off feed',
      ],
      ur: [
        'حیوانے کا ایک یا زیادہ حصے کا سخت، گرم اور سوجا ہوا ہونا',
        'دودھ میں چھیچھڑے، پانی جیسا پن یا خون آنا',
        'درد کی وجہ سے جانور کا چوائی کے وقت لات مارنا',
        'شدید صورت میں تیز بخار اور چارہ چھوڑ دینا',
      ],
      ps: [
        'د غوجل پړسېدل، کلکېدل او ګرمېدل',
        'په شیدو کې ټوټې، اوبلن والی یا وینه',
        'د درد له امله د لوشلو پر مهال لغتې وهل',
        'په سختو حالاتو کې تبه او بې اشتهایي',
      ],
    },
    earlyWarningSigns: {
      en: [
        'Subclinical mastitis: slight drop in milk yield without obvious clots yet',
        'Positive California Mastitis Test (CMT) paddle reaction',
        'Mild warmth in one quarter after milking',
      ],
      ur: [
        'دودھ کی مقدار میں خاموش کمی',
        'کیلیفورنیا مسٹائٹس ٹیسٹ (CMT) مثبت آنا',
        'چوائی کے بعد تھن کا ہلکا گرم محسوس ہونا',
      ],
      ps: [
        'په شیدو کې پټ کمښت',
        'د CMT ټیسټ مثبت راتلل',
        'تر لوشلو وروسته د غوجل لږ ګرموالی',
      ],
    },
    transmission: {
      en: 'Spreads from infected cows to healthy cows via milkers hands, shared udder cloths, milking machine cups, and contaminated bedding.',
      ur: 'متاثرہ گائے سے صحت مند گائے میں دودھ دوہنے والے کے ہاتھوں، مشترکہ کپڑے اور گندے فرش سے پھیلتا ہے۔',
      ps: 'د لوشونکي له لاسونو، ګډ ټوکر، ماشین او ککړ بستر څخه نورو غواګانو ته انتقالیږي.',
    },
    diagnosisMethods: {
      en: [
        'Strip-cup check of first few milk squirts at every milking',
        'California Mastitis Test (CMT) at farm side',
        'Milk culture and antibiotic sensitivity test at veterinary lab to choose the right treatment',
      ],
      ur: [
        'ہر چوائی پر اسٹرپ کپ سے ابتدائی دودھ کی جانچ',
        'فارم پر سی ایم ٹی (CMT) ٹیسٹ',
        'لیبارٹری میں کلچر اور اینٹی بایوٹک سینسٹیویٹی ٹیسٹ',
      ],
      ps: [
        'په هر لوشلو کې د لومړنیو شیدو معاینه',
        'په فارم کې د CMT معاینه',
        'په لابراتوار کې د کلچر او حساسیت ټیسټ',
      ],
    },
    treatmentInfo: {
      approaches: {
        en: [
          'Veterinarian determines whether infection is acute toxic or mild, and selects targeted intramammary or systemic therapy based on milk culture/exam.',
          'Frequent gentle stripping of the infected quarter removes toxins and bacteria.',
        ],
        ur: [
          'ویٹرنری ڈاکٹر معائنے اور ٹیسٹ کے مطابق تھن میں رکھنے والی یا جسم کی دوا تجویز کرتا ہے۔',
          'متاثرہ تھن سے بار بار نرمی سے دودھ نکالنا زہریلے مادے صاف کرنے میں مدد دیتا ہے۔',
        ],
        ps: [
          'ډاکټر د معاینې له مخې مناسب درمل او پاملرنه ټاکي.',
          'د ناروغه تي نرم او پرله پسې تشول باکتریا او زهرجن مواد وباسي.',
        ],
      },
      medicineCategories: {
        en: [
          'Culture-guided intramammary or systemic veterinary antibiotics ONLY under veterinary prescription',
          'Veterinary anti-inflammatory medicines to reduce udder swelling and pain',
          'Fluid therapy in severe acute toxic mastitis (E. coli cases)',
        ],
        ur: [
          'صرف ویٹرنری ڈاکٹر کے نسخے اور ٹیسٹ کے مطابق انٹرا میمری یا انجیکشن اینٹی بایوٹک',
          'سوجن اور درد کم کرنے والی ادویات',
          'شدید زہریلی مسٹائٹس میں ڈرپ اور فلوئڈ تھراپی',
        ],
        ps: [
          'یوازې د ډاکټر په نسخه او ټیسټ مطابق انټي بیوټیک',
          'د پړسوب او درد ضد درمل',
          'په سختو حالاتو کې سیروم او مایعات',
        ],
      },
      supportiveCare: {
        en: [
          'Milk infected cows LAST after all healthy cows',
          'Apply warm compresses if advised by vet for chronic swelling, or cold packs in acute hot udder',
          'Keep animal hydrated and standing for 30 minutes after milking so teat sphincter closes',
        ],
        ur: [
          'متاثرہ گائے کی چوائی سب سے آخر میں کریں',
          'چوائی کے بعد 30 منٹ تک گائے کو کھڑا رکھیں (تازہ چارہ ڈال کر) تاکہ تھن کا سوراخ بند ہو جائے',
          'صاف پانی اور متوازن خوراک فراہم کریں',
        ],
        ps: [
          'ناروغه غوا تر ټولو وروسته ولوشئ',
          'تر لوشلو وروسته غوا ۳۰ دقیقې ولاړه وساتئ ترڅو د تي خوله بنده شي',
          'پاکې اوبه او متوازنه تغذیه ورکړئ',
        ],
      },
      isolationRequirements: {
        en: 'Separate infected cows in milking order (milk last) and discard abnormal milk safely—never pour it onto bedding.',
        ur: 'بیمار جانور کا دودھ سب سے آخر میں دوہیں اور خراب دودھ کو فرش پر نہ گرائیں بلکہ تلف کریں۔',
        ps: 'ناروغه غوا وروسته ولوشئ او خرابې شیدې پر بستر مه تویوئ.',
      },
      recoveryMonitoring: {
        en: 'Monitor milk appearance daily and repeat CMT after completing treatment and withdrawal period.',
        ur: 'روزانہ دودھ کی حالت دیکھیں اور علاج مکمل ہونے کے بعد دوبارہ CMT ٹیسٹ کریں۔',
        ps: 'هره ورځ شیدې وګورئ او د درملنې وروسته CMT ټیسټ تکرار کړئ.',
      },
      preventionGuidance: {
        en: 'Use pre- and post-milking teat dipping, clean individual towels, dry bedding, and veterinary dry-cow management.',
        ur: 'چوائی سے پہلے اور بعد میں ٹیٹ ڈپ (Teat Dip) استعمال کریں، ہر گائے کے لیے الگ صاف کپڑا اور خشک بستر رکھیں۔',
        ps: 'تر لوشلو مخکې او وروسته د تي ضدعفوني (Teat Dip) وکاروئ، جلا پاک ټوکر او وچ بستر وساتئ.',
      },
      withdrawalPeriodNote: {
        en: 'CRITICAL: Strictly discard milk during treatment and for the full labeled milk withdrawal period (often 3–7 days after last antibiotic dose) to protect human food safety.',
        ur: 'انتہائی اہم: علاج کے دوران اور آخری خوراک کے بعد مقررہ دنوں (عموماً 3 سے 7 دن) تک متاثرہ جانور کا دودھ ہرگز استعمال یا فروخت نہ کریں۔',
        ps: 'خورا مهم: د درملنې پر مهال او تر وروستي ډوز وروسته تر ټاکلې مودې (معمولاً ۳ تر ۷ ورځې) شیدې مه کاروئ او مه یې پلورئ.',
      },
    },
    preventionMethods: {
      en: [
        'Post-milking antiseptic teat dip on every cow',
        'Clean, dry bedding and fresh feed after milking',
        'Routine monthly CMT screening of the milking herd',
      ],
      ur: [
        'ہر چوائی کے بعد تھنوں کو جراثیم کش محلول میں ڈبونا',
        'صاف، خشک بستر اور چوائی کے بعد تازہ چارہ',
        'ہر ماہ پورے ریوڑ کا CMT ٹیسٹ',
      ],
      ps: [
        'تر هر لوشلو وروسته تیونه ضدعفوني کول',
        'پاک، وچ بستر او تر لوشلو وروسته تازه خواړه',
        'میاشتنی CMT معاینه',
      ],
    },
    vaccinationInfo: {
      en: 'Vaccines exist for specific mastitis pathogens in some regions, though hygiene and milking management remain the primary defense.',
      ur: 'مسٹائٹس سے بچاؤ کی اصل بنیاد صفائی اور درست چوائی ہے؛ بعض علاقوں میں مخصوص جراثیم کے لیے ویکسین بھی دستیاب ہے۔',
      ps: 'د ماسټایټس اصلي مخنیوی پاکوالي او سم لوشل دي؛ په ځینو سیمو کې ځانګړي واکسین هم شته.',
    },
    whenToContactVet: {
      en: [
        'Immediately if cow has high fever, sunken eyes, cold extremities, or stops eating alongside udder swelling',
        'Whenever blood, pus, or foul odor appears in milk',
        'If swelling fails to improve within 24 hours',
      ],
      ur: [
        'اگر حیوانے کی سوجن کے ساتھ تیز بخار ہو یا جانور چارہ چھوڑ دے تو فوراً',
        'دودھ میں خون، پیپ یا بدبو آنے پر',
        'اگر 24 گھنٹے میں بہتری نہ آئے',
      ],
      ps: [
        'که د غوجل له پړسوب سره سخته تبه وي یا غوا خواړه پرېږدي سمدستي',
        'که په شیدو کې وینه یا پیپ وي',
        'که په ۲۴ ساعتونو کې ښه والی رانشي',
      ],
    },
    complications: {
      en: [
        'Permanent loss of milk production in the affected quarter (blind teat)',
        'Gangrenous mastitis and fatal toxemia',
      ],
      ur: [
        'متاثرہ تھن کا ہمیشہ کے لیے بند ہو جانا',
        'زہریلا انفیکشن اور جان کا خطرہ',
      ],
      ps: [
        'د اغېزمن شوي تي دایمي بندېدل',
        'زهرجن انتان او د مړینې خطر',
      ],
    },
    searchKeywords: ['mastitis', 'udder', 'swollen udder', 'milk clots', 'teat', 'dairy', 'حیوانہ', 'مسٹائٹس', 'غوجل'],
  },
  {
    id: 'hemorrhagic-septicemia-hs',
    primaryCategory: 'buffaloes',
    categories: ['buffaloes', 'cattle', 'calves'],
    organSystem: 'respiratory',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Hemorrhagic Septicemia (HS / Gal Ghotu)',
      ur: 'گل گھوٹو (ایچ ایس)',
      ps: 'غوټو ناروغي (HS)',
    },
    shortExplanation: {
      en: 'Acute fatal bacterial disease especially dangerous in buffaloes, causing sudden high fever, throat swelling, and severe breathing difficulty.',
      ur: 'بھینسوں اور گائے کی انتہائی خطرناک بیماری جس میں تیز بخار، گلے کی سوجن اور سانس لینے میں شدید تکلیف ہوتی ہے۔',
      ps: 'د مېښو او غواګانو ډېره خطرناکه حاده ناروغي ده چې ناڅاپي سخته تبه، د ستوني پړسوب او د ساه بندي راولي.',
    },
    introduction: {
      en: 'Hemorrhagic Septicemia (HS), locally known as Gal Ghotu, is an acute septicemic disease caused by Pasteurella multocida. Buffaloes are highly susceptible, especially during monsoon rains, heat stress, or travel, and death can occur within 24 hours without immediate veterinary intervention.',
      ur: 'گل گھوٹو (HS) ایک شدید جراثیمی بیماری ہے جو Pasteurella multocida جراثیم سے پھیلتی ہے۔ برسات، سخت گرمی یا سفر کے دباؤ میں بھینسیں اس کا زیادہ شکار ہوتی ہیں اور فوری علاج نہ ہونے پر 24 گھنٹوں میں جان جا سکتی ہے۔',
      ps: 'غوټو (HS) یوه شدیده باکتریایي ناروغي ده چې مېښې یې تر نورو ډېرې نیسي، په ځانګړي ډول د باران او ګرمۍ پر مهال. له سمدستي درملنې پرته په ۲۴ ساعتونو کې مړینه راوستلی شي.',
    },
    causes: {
      en: [
        'Pasteurella multocida bacteria (types B:2 / E:2)',
        'Weather stress (monsoon humidity, sudden cold, heat waves) or transport fatigue',
        'Lack of pre-monsoon preventive vaccination',
      ],
      ur: [
        'پاسچوریلا ملٹوسیڈا جراثیم',
        'برسات کی نمی، موسمی دباؤ یا سفر کی تھکن',
        'برسات سے پہلے ویکسینیشن نہ کروانا',
      ],
      ps: [
        'Pasteurella multocida باکتریا',
        'د هوا بدلون، رطوبت او د سفر فشار',
        'د موسم تر مخه واکسین نه کول',
      ],
    },
    symptoms: {
      en: [
        'Sudden very high fever (41–42°C) and complete loss of appetite',
        'Hot, painful swelling of the throat, brisket, and neck',
        'Loud snoring/gurgling breathing sound and extended tongue',
        'Profuse salivation, watery eyes, and sudden collapse',
      ],
      ur: [
        'اچانک بہت تیز بخار اور چارہ بالکل چھوڑ دینا',
        'گلے، جبڑے اور سینے کے نچلے حصے میں گرم اور سخت سوجن',
        'سانس میں گھرگھراہٹ کی آواز اور زبان باہر نکلنا',
        'منہ سے رال بہنا اور اچانک گر جانا',
      ],
      ps: [
        'ناڅاپي ډېره سخته تبه او د خوړو بندول',
        'د ستوني او غاړې ګرم او دردناک پړسوب',
        'د ساه اخیستلو پر مهال خراړی او د ژبې وتل',
        'له خولې لاړې بهېدل او ناڅاپي غورځېدل',
      ],
    },
    earlyWarningSigns: {
      en: [
        'Dullness, sudden high fever, and refusal to drink or eat',
        'Early warmth and tenderness under the jaw/throat',
      ],
      ur: [
        'سستی، اچانک تیز بخار اور پانی یا چارہ نہ پینا',
        'جبڑے اور گلے کے نیچے ہلکی گرمی اور سوجن',
      ],
      ps: [
        'سستي، ناڅاپي تبه او د اوبو او خوړو نه خوړل',
        'تر زامې لاندې لومړنی پړسوب او ګرموالی',
      ],
    },
    transmission: {
      en: 'Transmitted via inhalation or ingestion of respiratory droplets from carrier or sick animals, especially in crowded, damp sheds.',
      ur: 'بیمار یا کیریئر جانوروں کے سانس، رال اور آلودہ چارے یا پانی کے ذریعے پھیلتا ہے۔',
      ps: 'د ناروغه څارویو د تنفسي څاڅکو، لاړو او ککړو اوبو/خوړو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: [
        'Urgent clinical exam based on throat edema, high fever, and seasonal outbreak history',
        'Laboratory blood smear (bipolar staining) and bacterial culture',
      ],
      ur: [
        'گلے کی سوجن، تیز بخار اور موسم کے مطابق فوری طبی معائنہ',
        'خون کے نمونے کا لیبارٹری ٹیسٹ اور کلچر',
      ],
      ps: [
        'د ستوني پړسوب او سختې تبې پر بنسټ بیړنۍ معاینه',
        'د وینې لابراتواري معاینه',
      ],
    },
    treatmentInfo: {
      approaches: {
        en: [
          'MEDICAL EMERGENCY: Only effective if treated within the very first hours by a qualified veterinarian using parenteral therapy.',
        ],
        ur: [
          'فوری طبی ایمرجنسی: علاج صرف اسی صورت میں کارگر ہوتا ہے جب ابتدائی چند گھنٹوں میں ویٹرنری ڈاکٹر فوراً علاج شروع کرے۔',
        ],
        ps: [
          'بیړنۍ طبي پېښه: درملنه یوازې هغه وخت اغېزمنه ده چې په لومړیو ساعتونو کې وترنري ډاکټر سمدستي اقدام وکړي.',
        ],
      },
      medicineCategories: {
        en: [
          'Veterinarian-administered intravenous/intramuscular targeted antibiotics immediately upon clinical diagnosis',
          'Anti-inflammatory / fever-control therapy and respiratory support under vet supervision',
        ],
        ur: [
          'ڈاکٹر کے فوری معائنے کے بعد مخصوص اینٹی بایوٹک انجیکشن',
          'سوجن اور بخار کم کرنے اور سانس بحال کرنے کی ادویات',
        ],
        ps: [
          'د ډاکټر له بیړنۍ کتنې وروسته سمدستي انټي بیوټیک',
          'د پړسوب، تبې او ساه بندۍ د کنټرول درمل',
        ],
      },
      supportiveCare: {
        en: [
          'Keep animal calm in an airy, cool place—avoid stressing or forcing movement',
          'Do NOT drench liquids orally if throat is swollen (risk of choking)',
        ],
        ur: [
          'جانور کو ہوا دار اور پر سکون جگہ پر رکھیں اور دوڑائیں یا ہلائیں نہیں',
          'گلے کی سوجن میں منہ سے زبردستی پانی یا دوا نہ پلائیں ورنہ پھیپھڑوں میں جا سکتی ہے',
        ],
        ps: [
          'څاروی په هوا داره ارام ځای کې وساتئ او مه یې ځغلوئ',
          'د ستوني پړسوب پر مهال له خولې اوبه مه ورکوئ',
        ],
      },
      isolationRequirements: {
        en: 'Isolate affected animals immediately and observe all herd mates closely for fever.',
        ur: 'بیمار جانور کو فوراً الگ کریں اور باقی تمام جانوروں کا بخار چیک کریں۔',
        ps: 'ناروغه څاروي سمدستي جلا کړئ او د نورو څارویو تبه وګورئ.',
      },
      recoveryMonitoring: {
        en: 'Monitor temperature every 6 hours and watch throat swelling regression over 3–5 days.',
        ur: 'ہر 6 گھنٹے بعد بخار چیک کریں اور گلے کی سوجن کم ہونے کی نگرانی کریں۔',
        ps: 'هر ۶ ساعته وروسته تبه وګورئ او د ستوني پړسوب وڅارئ.',
      },
      preventionGuidance: {
        en: 'Routine HS vaccination twice yearly—especially 1 month before monsoon rains—is the single best protection.',
        ur: 'برسات شروع ہونے سے کم از کم 1 ماہ پہلے HS ویکسین لگوانا سب سے مؤثر بچاؤ ہے۔',
        ps: 'د بارانونو له موسم څخه یوه میاشت مخکې د HS واکسین کول تر ټولو غوره مخنیوی دی.',
      },
      withdrawalPeriodNote: {
        en: 'Strictly observe milk and meat withdrawal periods assigned by the treating veterinarian.',
        ur: 'علاج کرنے والے ڈاکٹر کے بتائے ہوئے دودھ اور گوشت کے وقفے پر سختی سے عمل کریں۔',
        ps: 'د ډاکټر لخوا ټاکل شوې د شیدو او غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: [
        'Pre-monsoon and winter HS vaccination of all cattle and buffaloes above 4–6 months',
        'Avoid overcrowding in damp, poorly ventilated barns',
      ],
      ur: [
        'برسات اور سردی سے پہلے 4 سے 6 ماہ سے بڑے تمام جانوروں کی HS ویکسینیشن',
        'گیلے اور بند باڑوں میں بھیڑ بھاڑ سے بچاؤ',
      ],
      ps: [
        'تر باران مخکې د ۴-۶ میاشتو پورته ټولو غواګانو او مېښو HS واکسین',
        'په لندو او تنګو ځایونو کې د ګڼې ګوڼې مخنیوی',
      ],
    },
    vaccinationInfo: {
      en: 'Oil-adjuvant or alum-precipitated HS vaccine: every 6–12 months depending on formulation, timed 4 weeks prior to monsoon.',
      ur: 'ایچ ایس ویکسین: فارمولیشن کے مطابق سال میں ایک یا دو بار، خاص طور پر برسات سے 4 ہفتے پہلے۔',
      ps: 'د HS واکسین: د واکسین د ډول له مخې هر ۶ تر ۱۲ میاشتو کې، په ځانګړي ډول تر باران ۴ اونۍ مخکې.',
    },
    whenToContactVet: {
      en: [
        'IMMEDIATELY upon noticing sudden high fever, throat swelling, or noisy breathing',
      ],
      ur: [
        'اچانک تیز بخار، گلے کی سوجن یا سانس میں گھرگھراہٹ دیکھتے ہی فوراً',
      ],
      ps: [
        'د ناڅاپي سختې تبې، ستوني پړسوب یا خراړي ساه په لیدو سمدستي',
      ],
    },
    complications: {
      en: [
        'Rapid suffocation and death within 12–24 hours',
        'Herd-wide acute outbreak during rainy season',
      ],
      ur: [
        '12 سے 24 گھنٹوں میں سانس بند ہو کر موت',
        'برسات میں پورے فارم میں وباء پھیل جانا',
      ],
      ps: [
        'په ۱۲ تر ۲۴ ساعتونو کې د ساه بندېدو له امله مړینه',
        'په فارم کې چټکه وبا',
      ],
    },
    searchKeywords: ['hs', 'gal ghotu', 'throat swelling', 'buffalo', 'high fever', 'breathing', 'گل گھوٹو', 'غوټو'],
  },
  {
    id: 'blackleg',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'calves', 'sheep'],
    organSystem: 'systemic',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Blackleg (Black Quarter)',
      ur: 'بلیک لیگ / چوڑے مار (لنگڑا بخار)',
      ps: 'بلېک لېګ (د عضلاتو تور پړسوب)',
    },
    shortExplanation: {
      en: 'Acute bacterial infection in young growing cattle causing painful gas-filled muscle swelling in the hip or shoulder and rapid lameness.',
      ur: 'نوجوان مویشیوں کی جان لیوا بیماری جس میں ران یا کندھے کے پٹھوں میں گیس بھری سوجن اور شدید لنگڑا پن ہوتا ہے۔',
      ps: 'د ځوانو څارویو یوه وژونکې باکتریایي ناروغي ده چې په ورون یا اوږه کې ګاز لرونکی پړسوب او سخت ګوډوالی راولي.',
    },
    introduction: {
      en: 'Blackleg is caused by Clostridium chauvoei spores living in soil. It mainly affects healthy, fast-growing calves and cattle between 6 months and 2 years of age.',
      ur: 'بلیک لیگ مٹی میں موجود Clostridium chauvoei جراثیم سے ہوتی ہے اور عموماً 6 ماہ سے 2 سال کے صحت مند اور تیزی سے بڑھنے والے بچھڑوں کو نشانہ بناتی ہے۔',
      ps: 'بلېک لېګ د خاورې د Clostridium chauvoei باکتریا له امله کیږي او ډېری له ۶ میاشتو تر ۲ کلنۍ پورې روغ او چاغ خوسکي نیسي.',
    },
    causes: {
      en: [
        'Clostridium chauvoei bacterial spores ingested from soil or pasture',
        'Muscle bruising activates dormant spores in muscle tissue',
      ],
      ur: [
        'مٹی میں موجود کلسٹریڈیم چاووئی جراثیم',
        'پٹھوں میں چوٹ لگنے سے جراثیم کا فعال ہونا',
      ],
      ps: [
        'په خاوره کې د Clostridium chauvoei سپورونه',
        'د عضلې ټپي کیدل چې باکتریا فعالوي',
      ],
    },
    symptoms: {
      en: [
        'Sudden severe lameness in one leg',
        'Hot, painful swelling over hip, thigh, or shoulder that crackles like paper when pressed',
        'High fever, depression, and rapid collapse within 12–48 hours',
      ],
      ur: [
        'ایک ٹانگ میں اچانک شدید لنگڑا پن',
        'ران یا کندھے پر گرم سوجن جسے دبانے سے چرچراہٹ (کڑکڑاہٹ) کی آواز آئے',
        'تیز بخار اور 12 سے 48 گھنٹوں میں شدید نڈھال ہونا',
      ],
      ps: [
        'په یوه پښه کې ناڅاپي سخت ګوډوالی',
        'په ورون یا اوږه کې ګرم پړسوب چې د فشار پر مهال د کاغذ غوندې غږ کوي',
        'سخته تبه او په ۱۲ تر ۴۸ ساعتونو کې غورځېدل',
      ],
    },
    earlyWarningSigns: {
      en: [
        'Young animal stops grazing, limps suddenly, and runs a high fever',
      ],
      ur: [
        'جوان جانور کا اچانک لنگڑانا، چرنا چھوڑنا اور بخار ہونا',
      ],
      ps: [
        'د ځوان څاروي ناڅاپي ګوډوالی، بې اشتهایي او تبه',
      ],
    },
    transmission: {
      en: 'Not directly contagious animal-to-animal; animals pick up resistant spores from contaminated soil and pasture.',
      ur: 'یہ جانور سے جانور میں براہ راست نہیں پھیلتی بلکہ آلودہ مٹی اور چراگاہ سے لگتی ہے۔',
      ps: 'له یوه څاروي بل ته مستقیم نه خپریږي؛ له ککړې خاورې او څړځای څخه اخیستل کیږي.',
    },
    diagnosisMethods: {
      en: [
        'Veterinary clinical detection of crepitating (crackling) muscle swelling',
        'Laboratory bacterial identification (never open carcasses of suspected clostridial/anthrax cases without vet guidance)',
      ],
      ur: [
        'ڈاکٹر کا معائنہ اور پٹھوں کی کڑکڑاہٹ والی سوجن کی شناخت',
        'لیبارٹری ٹیسٹ (مردہ جانور کا پوسٹ مارٹم بغیر ڈاکٹر کے ہرگز نہ کریں)',
      ],
      ps: [
        'د ډاکټر لخوا د عضلاتي پړسوب معاینه',
        'لابراتواري معاینه (بې له ډاکټره مړ څاروی مه خلاصوئ)',
      ],
    },
    treatmentInfo: {
      approaches: {
        en: [
          'Survival depends on catching the case in the earliest hour and administering immediate veterinary high-dose targeted antibiotic therapy and supportive care.',
        ],
        ur: [
          'صرف بالکل ابتدائی لمحات میں فوری ویٹرنری علاج سے بچاؤ کی امید ہو سکتی ہے۔',
        ],
        ps: [
          'د ژغورنې چانس یوازې هغه وخت شته چې په لومړني ساعت کې ډاکټر سمدستي درملنه پیل کړي.',
        ],
      },
      medicineCategories: {
        en: [
          'Veterinarian-prescribed intravenous/parenteral antibiotics immediately upon diagnosis',
          'Anti-inflammatory pain relief and supportive fluid therapy',
        ],
        ur: [
          'ویٹرنری ڈاکٹر کے ذریعے فوری اینٹی بایوٹک انجیکشن',
          'درد اور سوجن کم کرنے والی ادویات اور ڈرپ',
        ],
        ps: [
          'د ډاکټر لخوا سمدستي انټي بیوټیک',
          'د درد ضد درمل او مایعات',
        ],
      },
      supportiveCare: {
        en: [
          'Keep animal quiet on soft bedding; vaccinate remaining at-risk calves immediately under vet guidance',
        ],
        ur: [
          'جانور کو نرم بستر پر آرام سے رکھیں اور باقی صحت مند بچھڑوں کو فوراً ویکسین لگوائیں',
        ],
        ps: [
          'څاروی پر نرم بستر ارام وساتئ او پاتې خوسکي سمدستي واکسین کړئ',
        ],
      },
      isolationRequirements: {
        en: 'Do not skin or open dead carcasses on pasture—deeply bury with lime or burn as instructed by veterinary authorities to avoid contaminating soil for decades.',
        ur: 'مرے ہوئے جانور کی کھال نہ اتاریں اور نہ کھلی جگہ پھینکیں؛ چونے کے ساتھ گہرا دفن کریں تاکہ مٹی آلودہ نہ ہو۔',
        ps: 'د مړ شوي څاروي پوستکی مه باسئ؛ په ژوره کنده کې له چونې سره خښ کړئ ترڅو خاوره ککړه نشي.',
      },
      recoveryMonitoring: {
        en: 'Monitor muscle swelling, fever, and hydration closely; recovered muscle tissue may slough and require wound care.',
        ur: 'سوجن، بخار اور پانی کی کمی کی نگرانی کریں؛ متاثرہ پٹھے کا زخم بن سکتا ہے۔',
        ps: 'تبه او پړسوب وڅارئ؛ ممکن په عضله کې زخم پاتې شي.',
      },
      preventionGuidance: {
        en: 'Annual or bi-annual Blackleg (BQ) vaccination in endemic farms starting at 3–6 months of age.',
        ur: 'متاثرہ علاقوں میں 3 سے 6 ماہ کی عمر کے بچھڑوں کی باقاعدہ بی کیو (BQ) ویکسینیشن۔',
        ps: 'په خطرناکو سیمو کې له ۳ تر ۶ میاشتو خوسکیو ته منظم BQ واکسین ورکول.',
      },
      withdrawalPeriodNote: {
        en: 'Observe veterinarian-specified meat withdrawal times if recovered animals were treated.',
        ur: 'علاج شدہ جانور کے لیے گوشت کا مقررہ حفاظتی وقفہ پورا کریں۔',
        ps: 'د درملنې شوي څاروي د غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: [
        'Vaccinate young cattle before grazing risk seasons',
        'Deep burial with lime of any carcasses to stop soil spore buildup',
      ],
      ur: [
        'نوجوان جانوروں کی بروقت BQ ویکسینیشن',
        'مردہ جانوروں کو چونے کے ساتھ گہرا دفن کرنا',
      ],
      ps: [
        'د ځوانو غواګانو پر وخت BQ واکسین',
        'د مړو څارویو ژور خښول له چونې سره',
      ],
    },
    vaccinationInfo: {
      en: 'Black Quarter (BQ) vaccine at 4–6 months of age, booster in 4 weeks, then annually.',
      ur: 'بلیک کوارٹر (BQ) ویکسین: 4 سے 6 ماہ میں پہلی خوراک، 4 ہفتے بعد بوسٹر اور پھر سالانہ۔',
      ps: 'د BQ واکسین: په ۴-۶ میاشتنۍ کې لومړی ډوز، ۴ اونۍ وروسته بوسټر او بیا کلنی.',
    },
    whenToContactVet: {
      en: [
        'Immediately on sudden lameness, crackling swelling, or unexplained sudden death in healthy young stock',
      ],
      ur: [
        'صحت مند بچھڑوں میں اچانک لنگڑا پن، کڑکڑاتی سوجن یا اچانک موت پر فوراً',
      ],
      ps: [
        'په روغو خوسکیو کې د ناڅاپي ګوډوالي یا پړسوب په لیدو سمدستي',
      ],
    },
    complications: {
      en: ['Rapid death within 24–48 hours', 'Permanent soil spore contamination if carcass is mishandled'],
      ur: ['24 سے 48 گھنٹوں میں موت', 'مٹی کا مستقل آلودہ ہو جانا'],
      ps: ['په ۲۴-۴۸ ساعتونو کې مړینه', 'د خاورې دایمي ککړتیا'],
    },
    searchKeywords: ['blackleg', 'black quarter', 'bq', 'crackling swelling', 'lameness', 'calves', 'بلیک لیگ'],
  },
  {
    id: 'bloat',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'goats', 'sheep'],
    organSystem: 'digestive',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Bloat (Ruminal Tympany)',
      ur: 'اپھارہ (پیٹ میں گیس بھرنا)',
      ps: 'پړسوب / بادي کېدل (د ګېډې پړسوب)',
    },
    shortExplanation: {
      en: 'Life-threatening buildup of gas or foam in the rumen causing severe left-side belly swelling and breathing distress.',
      ur: 'معدے (رومن) میں گیس یا جھاگ بھرنے کی خطرناک حالت جس سے بائیں طرف کا پیٹ پھول جاتا ہے اور سانس رکنے لگتا ہے۔',
      ps: 'په لومړۍ خېټه (رومن) کې د ګاز یا ځګ خطرناک راټولېدل چې د خېټې کیڼ اړخ پړسوي او ساه بندوي.',
    },
    introduction: {
      en: 'Bloat happens when gas produced during normal digestion cannot escape. It can be frothy bloat (from lush young legumes like berseem/alfalfa) or free-gas bloat (from choke/obstruction). Without rapid relief, pressure on the lungs can suffocate the animal.',
      ur: 'اپھارہ اس وقت ہوتا ہے جب معدے میں بننے والی گیس باہر نہ نکل سکے۔ تازہ برسیم یا لوسن زیادہ کھانے سے جھاگ والا اپھارہ ہوتا ہے جبکہ نالی میں رکاوٹ سے گیس والا اپھارہ ہوتا ہے۔ فوری علاج نہ ملے تو پھیپھڑوں پر دباؤ سے موت واقع ہو سکتی ہے۔',
      ps: 'بادي کېدل هغه وخت رامنځته کیږي چې د معدې ګاز بهر نشي وتلای. تازه شفتل یا رشقه د ځګ والا پړسوب راولي او د مرۍ بندیدل د ازاد ګاز پړسوب سبب کیږي.',
    },
    causes: {
      en: [
        'Sudden heavy intake of lush, wet legume pasture (berseem, alfalfa, clover)',
        'Excessive fine grain / concentrate feeding without enough roughage',
        'Esophageal obstruction (turnip, potato, or foreign object blocking gas escape)',
      ],
      ur: [
        'اچانک بہت زیادہ گیلا اور تازہ برسیم یا لوسن کھا لینا',
        'بھوسے کے بغیر زیادہ ونڈا یا دانہ کھلانا',
        'خوراک کی نالی میں شلجم، آلو یا کسی چیز کا پھنس جانا',
      ],
      ps: [
        'ناڅاپي ډېر تازه او لامده شفتل یا رشقه خوړل',
        'له بوسو پرته ډېر غلې یا ونده خوړل',
        'د مرۍ بندېدل (لکه کچالو یا ټېپر بند پاتې کیدل)',
      ],
    },
    symptoms: {
      en: [
        'Rapid, dramatic distension of the upper left flank (drum-like sound when tapped)',
        'Animal stops eating, kicks at belly, and lies down repeatedly',
        'Open-mouth breathing, grunting, protruding tongue, and distress',
      ],
      ur: [
        'بائیں طرف کے پیٹ کا ڈھول کی طرح پھول جانا',
        'چارہ چھوڑ دینا، پیٹ پر لات مارنا اور بار بار اٹھنا بیٹھنا',
        'منہ کھول کر مشکل سے سانس لینا اور زبان باہر نکلنا',
      ],
      ps: [
        'د خېټې کیڼ اړخ د ډول په څېر پړسېدل',
        'خوړل بندول، پر خېټه لغتې وهل او ناارامي',
        'په خلاصه خوله سخته ساه اخیستل او ژبه ایستل',
      ],
    },
    earlyWarningSigns: {
      en: ['Left flank rising above hip level soon after grazing lush fodder', 'Restlessness and stopped chewing cud'],
      ur: ['تازہ چارہ کھانے کے فوراً بعد بائیں کوکھ کا اوپر ابھرنا اور جگالی بند ہونا'],
      ps: ['تر خوړو سمدستي وروسته د خېټې کیڼ اړخ پورته کېدل او شخوند بندېدل'],
    },
    transmission: {
      en: 'Non-infectious nutritional/mechanical emergency (multiple animals may bloat together if grazing the same lush pasture).',
      ur: 'یہ متعدی بیماری نہیں، لیکن ایک ہی کھیت میں چرنے والے کئی جانور بیک وقت متاثر ہو سکتے ہیں۔',
      ps: 'دا ساري ناروغي نه ده، خو په یوه پټي کې څو څاروي یوځای پرې اخته کېدای شي.',
    },
    diagnosisMethods: {
      en: ['Physical exam of left-flank tympany and emergency stomach tube check by veterinarian to distinguish frothy vs free-gas bloat'],
      ur: [
        'بائیں پیٹ کی جانچ اور ویٹرنری ڈاکٹر کے ذریعے اسٹمک ٹیوب سے جھاگ یا گیس کی تصدیق',
      ],
      ps: [
        'د کیڼ اړخ معاینه او د ډاکټر لخوا د معدې ټیوب په مرسته تشخیص',
      ],
    },
    treatmentInfo: {
      approaches: {
        en: [
          'EMERGENCY: Call a veterinarian immediately. Passing a stomach tube relieves free-gas bloat; frothy bloat requires vet-prescribed anti-foaming agents, and life-threatening cases may require emergency trocar/cannula by a vet.',
        ],
        ur: [
          'فوری ایمرجنسی: فوراً ویٹرنری ڈاکٹر کو بلائیں۔ گیس والے اپھارے میں ٹیوب ڈالی جاتی ہے جبکہ جھاگ والے اپھارے میں جھاگ توڑنے والی دوا دی جاتی ہے؛ شدید حالت میں ڈاکٹر ہنگامی ٹروکار استعمال کرتا ہے۔',
        ],
        ps: [
          'بیړنی حالت: سمدستي ډاکټر وغواړئ. ازاد ګاز په ټیوب وځي او د ځګ لپاره ځګ ماتوونکي درمل کارول کیږي؛ په خطرناک حالت کې ډاکټر بیړنۍ سوری کوي.',
        ],
      },
      medicineCategories: {
        en: [
          'Veterinary anti-foaming / surfactant agents for frothy bloat',
          'Rumen motility support and pro-digestive buffers after stabilization',
        ],
        ur: [
          'جھاگ ختم کرنے والی ویٹرنری ادویات (Anti-foaming agents)',
          'حالت سنبھلنے کے بعد نظام ہضم کی بحالی کے لیے بفر اور طاقت کی ادویات',
        ],
        ps: [
          'د ځګ ختموونکي وترنري درمل',
          'تر رغېدو وروسته د معدې د حرکت او هضم مرستندویه درمل',
        ],
      },
      supportiveCare: {
        en: [
          'Remove animal from lush pasture immediately',
          'Keep front legs elevated slightly on a slope and walk gently ONLY if animal is not in severe breathing collapse',
        ],
        ur: [
          'جانور کو فوراً ہرے چارے سے ہٹائیں',
          'جانور کے اگلے حصے کو ڈھلوان پر قدرے اونچا کھڑا کریں (اگر سانس زیادہ خراب نہ ہو)',
        ],
        ps: [
          'څاروی سمدستي له تازه وښو لرې کړئ',
          'که ساه ډېره بنده نه وي، مخکینۍ پښې لږ لوړې ودروئ',
        ],
      },
      isolationRequirements: {
        en: 'Move the entire herd off the risky pasture until dew dries and dry hay is fed first.',
        ur: 'پورے ریوڑ کو خطرناک کھیت سے ہٹا لیں اور پہلے خشک بھوسہ کھلائیں۔',
        ps: 'ټوله رمه له خطرناک پټي وباسئ او لومړی وچ بوس ورکړئ.',
      },
      recoveryMonitoring: {
        en: 'Watch for normal cud chewing and rumen contractions within 12–24 hours.',
        ur: '12 سے 24 گھنٹوں میں جگالی اور معدے کی حرکت بحال ہونے کا جائزہ لیں۔',
        ps: 'په ۱۲-۲۴ ساعتونو کې د شخوند او معدې حرکت وڅارئ.',
      },
      preventionGuidance: {
        en: 'Feed dry wheat straw or hay before turning animals onto lush green berseem; avoid wet morning dew pastures.',
        ur: 'تازہ برسیم یا لوسن کھلانے سے پہلے خشک توڑی/بھوسہ کھلائیں اور شبنم والے کھیت میں صبح سویرے نہ چھوڑیں۔',
        ps: 'تر شفتل مخکې وچ بوس ورکړئ او سهار په پرخه کې څاروي مه څروئ.',
      },
      withdrawalPeriodNote: {
        en: 'No withdrawal for simple physical tube relief; follow label rules if any veterinary medicine is given.',
        ur: 'اگر صرف ٹیوب سے گیس نکالی جائے تو کوئی وقفہ نہیں؛ ادویات کی صورت میں ڈاکٹر کی ہدایت دیکھیں۔',
        ps: 'یوازې د ټیوب کارولو لپاره انتظار نشته؛ د درملو په صورت کې د ډاکټر لارښوونه وګورئ.',
      },
    },
    preventionMethods: {
      en: [
        'Mix dry straw/hay with green legume fodder',
        'Introduce new lush pastures gradually over 7–10 days',
        'Chop turnips/beets properly to prevent throat choke',
      ],
      ur: [
        'سبز چارے میں خشک بھوسہ ملا کر دیں',
        'نئے کھیت میں جانوروں کو آہستہ آہستہ عادی بنائیں',
        'شلجم یا چقندر کو چھوٹے ٹکڑوں میں کاٹ کر دیں',
      ],
      ps: [
        'له شنو وښو سره وچ بوس ګډ کړئ',
        'نوي واښه په تدریج سره ورکړئ',
        'ټېپر او چغندر واړه پرې کړئ ترڅو ستوني کې بند نشي',
      ],
    },
    vaccinationInfo: {
      en: 'Not a vaccine-preventable disease; managed through feeding discipline.',
      ur: 'اس کی کوئی ویکسین نہیں؛ خوراک کے درست انتظام سے بچاؤ ہوتا ہے۔',
      ps: 'دا واکسین نلري؛ د سمې تغذیې له لارې یې مخنیوی کیږي.',
    },
    whenToContactVet: {
      en: ['IMMEDIATELY when left belly swells tightly or animal struggles to breathe'],
      ur: ['بائیں پیٹ کے سخت پھولنے یا سانس کی تکلیف پر فوراً ڈاکٹر کو بلائیں'],
      ps: ['د خېټې د کلک پړسوب او د ساه بندۍ پر مهال سمدستي ډاکټر وغواړئ'],
    },
    complications: {
      en: ['Rapid suffocation and heart failure within hours if unrelieved'],
      ur: ['فوری علاج نہ ہونے پر چند گھنٹوں میں دم گھٹنے سے موت'],
      ps: ['د سمدستي درملنې پرته په څو ساعتونو کې د ساه بندېدو له امله مړینه'],
    },
    searchKeywords: ['bloat', 'tympany', 'gas', 'swollen belly', 'berseem', 'alfalfa', 'اپھارہ', 'پړسوب'],
  },
  {
    id: 'milk-fever',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'goats', 'sheep'],
    organSystem: 'metabolic',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Milk Fever (Hypocalcemia)',
      ur: 'ملک فیور (کیلشیم کی شدید کمی)',
      ps: 'د شیدو تبه / د کلسیم کمښت (Milk Fever)',
    },
    shortExplanation: {
      en: 'Sudden drop in blood calcium around calving causing weakness, cold ears, inability to stand, and S-curved neck.',
      ur: 'بچہ دینے کے فوراً بعد خون میں کیلشیم کی شدید کمی جس سے گائے یا بھینس کھڑی نہیں ہو پاتی اور کان ٹھنڈے ہو جاتے ہیں۔',
      ps: 'د لنګون پر مهال په وینه کې د کلسیم ناڅاپي کمښت دی چې څاروی پورته کېدای نشي او غوږونه یې یخ شي.',
    },
    introduction: {
      en: 'Despite its name, Milk Fever does not cause a high fever—in fact, body temperature often drops below normal. High-producing dairy cows and buffaloes lose large amounts of calcium into colostrum and milk right around calving.',
      ur: 'نام کے برعکس اس بیماری میں بخار نہیں ہوتا بلکہ جسم کا درجہ حرارت کم ہو جاتا ہے۔ زیادہ دودھ دینے والی گائے اور بھینسیں بچہ دینے کے بعد بوہلی (کولوسٹرم) بنانے کے لیے خون سے بہت زیادہ کیلشیم کھینچ لیتی ہیں۔',
      ps: 'د نوم خلاف په دې ناروغۍ کې تبه نه وي بلکې د بدن تودوخه ټیټیږي. ډېر شیدو ورکوونکې غواګانې او مېښې د لنګون وروسته د شیدو لپاره له وینې ډېر کلسیم مصرفوي.',
    },
    causes: {
      en: [
        'Sudden calcium demand at onset of lactation (within 72 hours of calving)',
        'High calcium diet during the late dry period preventing normal hormone mobilization',
      ],
      ur: [
        'بچہ دینے کے 72 گھنٹوں کے اندر دودھ کے لیے کیلشیم کی اچانک طلب',
        'خشک دورانیے میں غیر متوازن کیلشیم والی خوراک',
      ],
      ps: [
        'تر لنګون وروسته په ۷۲ ساعتونو کې د کلسیم ناڅاپي اړتیا',
        'د وچې مودې په پای کې غیر متوازن خواړه',
      ],
    },
    symptoms: {
      en: [
        'Muscle tremors, wobbly walking, then inability to get up',
        'Cold ears and muzzle, dry nose, subnormal body temperature',
        'Head tucked sideways onto the flank (classic S-shaped neck)',
        'Bloat and constipation due to stopped gut movement',
      ],
      ur: [
        'ٹانگوں میں کپکپاہٹ، لڑکھڑانا اور پھر بیٹھ جانا',
        'کانوں اور تھوتھنی کا ٹھنڈا پڑ جانا اور درجہ حرارت کم ہونا',
        'گردن کا کمر کی طرف مڑ جانا',
        'معدہ رک جانے سے ہلکا اپھارہ اور قبض',
      ],
      ps: [
        'د پښو لړزېدل، ښویدل او بیا ناست پاتې کېدل',
        'یخ غوږونه او پوزه، او ټیټه تودوخه',
        'غاړه د شا پر لور کږېدل',
        'د معدې حرکت درېدل او قبضیت',
      ],
    },
    earlyWarningSigns: {
      en: ['Restlessness, stumbling, muscle twitching, and cold ears right after calving'],
      ur: ['بچہ دینے کے بعد بے چینی، پٹھوں کا پھڑکنا اور کان ٹھنڈے ہونا'],
      ps: ['تر لنګون سمدستي وروسته بې قراري او یخ غوږونه'],
    },
    transmission: {
      en: 'Non-infectious metabolic disorder.',
      ur: 'یہ متعدی بیماری نہیں بلکہ غذائی اور میٹابولک کیفیت ہے۔',
      ps: 'ساري ناروغي نه ده، یوه میټابولیکه ستونزه ده.',
    },
    diagnosisMethods: {
      en: ['Veterinary clinical evaluation of calving history, cold extremities, and low blood calcium'],
      ur: ['بچہ دینے کی تاریخ، ٹھنڈے کانوں اور خون میں کیلشیم کی جانچ سے تشخیص'],
      ps: ['د لنګون وخت، یخو غوږونو او وینې کلسیم له مخې تشخیص'],
    },
    treatmentInfo: {
      approaches: {
        en: [
          'Veterinarian administers slow, carefully monitored intravenous calcium therapy while checking heart rate, followed by oral calcium gel once the cow can swallow safely.',
        ],
        ur: [
          'ویٹرنری ڈاکٹر دل کی دھڑکن کی نگرانی کرتے ہوئے آہستہ آہستہ رگ میں کیلشیم لگاتا ہے؛ ہوش اور نگلنے کی طاقت آنے پر منہ سے کیلشیم جیل دی جاتی ہے۔',
        ],
        ps: [
          'وترنري ډاکټر د زړه د ضربان په څارلو سره ورو ورو په رګ کې کلسیم ورکوي، او کله چې غوا تېرولای شي نو خولې له لارې کلسیم جیل ورکول کیږي.',
        ],
      },
      medicineCategories: {
        en: [
          'Veterinarian-administered intravenous Calcium Borogluconate (NEVER inject rapidly without monitoring heart rate)',
          'Oral calcium gels/boluses ONLY if swallowing reflex is fully intact',
        ],
        ur: [
          'ڈاکٹر کے ذریعے کیلشیم بوروگلوکونیٹ ڈرپ (تیزی سے لگانا دل کے لیے خطرناک ہو سکتا ہے)',
          'صرف اس وقت منہ سے کیلشیم جیل جب جانور صحیح طرح نگل سکتا ہو',
        ],
        ps: [
          'د ډاکټر لخوا په رګ کې Calcium Borogluconate (تیز ورکول زړه ته خطر لري)',
          'یوازې هغه وخت خولې جیل کله چې څاروی سمه تېرونه کولای شي',
        ],
      },
      supportiveCare: {
        en: [
          'Prop the cow upright on her brisket using straw bales—NEVER let her lie flat on her side (prevents bloat)',
          'Do NOT pour liquid drench down the throat of a semi-conscious cow',
          'Milk only partially for the first 24 hours after recovery',
        ],
        ur: [
          'گائے کو پہلو کے بل نہ لیٹنے دیں بلکہ بھوسے کی گانٹھوں سے سینے کے بل سیدھا سہارا دیں',
          'بے ہوش یا نڈھال گائے کے منہ میں زبردستی کوئی مائع نہ ڈالیں',
          'صحت یابی کے پہلے 24 گھنٹوں میں پورا دودھ نہ نکالیں',
        ],
        ps: [
          'غوا پر اړخ مه پرېږدئ، بلکې پر سینه یې سمه ودروئ',
          'نیمه بې هوښه غوا ته له خولې مایعات مه ورکوئ',
          'تر رغېدو وروسته په لومړنیو ۲۴ ساعتونو کې ټولې شیدې مه لوشئ',
        ],
      },
      isolationRequirements: {
        en: 'Keep in a calm, non-slippery calving pen with deep straw bedding.',
        ur: 'نہ پھسلنے والے صاف اور گہرے بھوسے والے باڑے میں رکھیں۔',
        ps: 'په غیر ښویدونکي، پاک او نرم بستر لرونکي ځای کې یې وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Most cows stand within 1–2 hours of vet calcium therapy; monitor for relapse over the next 24–48 hours.',
        ur: 'اکثر گائے علاج کے 1 سے 2 گھنٹے میں کھڑی ہو جاتی ہیں؛ اگلے 48 گھنٹے نگرانی رکھیں۔',
        ps: 'ډېری غواګانې په ۱-۲ ساعتونو کې پاڅیږي؛ تر ۴۸ ساعتونو یې وڅارئ.',
      },
      preventionGuidance: {
        en: 'Balanced dry-cow mineral nutrition (DCAD program) and avoiding excess calcium before calving.',
        ur: 'بچہ دینے سے پہلے خشک دنوں میں متوازن منرل خوراک کا استعمال۔',
        ps: 'تر لنګون مخکې د وچې مودې متوازن منرالونه.',
      },
      withdrawalPeriodNote: {
        en: 'Calcium therapy generally has zero milk/meat withdrawal, though verify all co-administered drugs with your vet.',
        ur: 'کیلشیم ڈرپ میں عموماً دودھ کا وقفہ نہیں ہوتا، تاہم دیگر ادویات کے لیے ڈاکٹر سے پوچھیں۔',
        ps: 'د کلسیم لپاره معمولاً انتظار نشته، خو نور درمل له ډاکټر سره وګورئ.',
      },
    },
    preventionMethods: {
      en: [
        'Feed low-calcium / anionic dry-cow transition rations during the last 3 weeks before calving',
        'Keep body condition moderate (avoid over-fat cows at calving)',
      ],
      ur: [
        'زچگی سے 3 ہفتے پہلے متوازن ٹرانزیشن راشن دیں',
        'گائے کو زیادہ موٹا نہ ہونے دیں',
      ],
      ps: [
        'تر لنګون ۳ اونۍ مخکې متوازن انتقالي خواړه ورکړئ',
        'د غوا ډېر چاغېدو مخه ونیسئ',
      ],
    },
    vaccinationInfo: {
      en: 'Not applicable (nutritional/metabolic disorder).',
      ur: 'ویکسین لاگو نہیں ہوتی۔',
      ps: 'واکسین نلري.',
    },
    whenToContactVet: {
      en: ['IMMEDIATELY if a freshly calved cow trembles, has cold ears, or cannot stand'],
      ur: ['تازہ بیائی گائے کے کان ٹھنڈے ہوں یا کھڑی نہ ہو سکے تو فوراً ڈاکٹر کو بلائیں'],
      ps: ['که تازه لنګه شوې غوا یخ غوږونه ولري یا پورته نشي سمدستي ډاکټر وغواړئ'],
    },
    complications: {
      en: ['Downer cow syndrome (muscle nerve damage)', 'Bloat, aspiration pneumonia, or heart failure'],
      ur: ['ڈاؤنر کاؤ سنڈروم (پٹھوں کا مستقل نقصان)', 'اپھارہ یا سانس کی نالی میں خوراک جانا'],
      ps: ['د عضلاتو او اعصابو زیان (Downer cow)', 'پړسوب یا د زړه درېدل'],
    },
    searchKeywords: ['milk fever', 'hypocalcemia', 'calcium', 'cannot stand', 'cold ears', 'calving', 'ملک فیور'],
  },
  {
    id: 'ketosis',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes'],
    organSystem: 'metabolic',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Ketosis (Acetonemia)',
      ur: 'کیٹوسس (جسم میں توانائی کی کمی)',
      ps: 'کیټوسس (د انرژۍ کمښت)',
    },
    shortExplanation: {
      en: 'Energy deficit disorder in high-yielding dairy cows 2–6 weeks after calving causing selective appetite, rapid weight loss, and sweet breath odor.',
      ur: 'بچہ دینے کے 2 سے 6 ہفتے بعد زیادہ دودھ والی گائے میں توانائی کی کمی جس سے ونڈا کھانا چھوڑ دیتی ہے اور سانس سے میٹھی بو آتی ہے۔',
      ps: 'تر لنګون ۲ تر ۶ اونیو وروسته په ډېر شیدو ورکوونکو غواګانو کې د انرژۍ کمښت دی چې اشتها کمیږي او له خولې خوږ بوی راځي.',
    },
    introduction: {
      en: 'Ketosis develops when a high-producing cow cannot eat enough energy to support peak milk yield, forcing her body to burn fat rapidly and accumulate ketone bodies.',
      ur: 'کیٹوسس تب ہوتا ہے جب دودھ دینے والی گائے دودھ کی پیداوار کے مطابق خوراک سے پوری توانائی حاصل نہ کر پائے اور جسم چربی پگھلانا شروع کر دے۔',
      ps: 'کیټوسس هغه وخت رامنځته کیږي چې غوا د ډېرو شیدو لپاره کافي انرژي له خوړو ترلاسه نه کړي او بدن یې په چټکۍ سره غوړ وسوځوي.',
    },
    causes: {
      en: [
        'Negative energy balance in early lactation (weeks 2–6)',
        'Over-conditioned (over-fat) cows during the dry period',
        'Secondary to displaced abomasum, mastitis, or metritis',
      ],
      ur: [
        'زچگی کے ابتدائی 2 سے 6 ہفتوں میں توانائی کی کمی',
        'بچہ دینے سے پہلے گائے کا ضرورت سے زیادہ موٹا ہونا',
        'مسٹائٹس یا بچہ دانی کے انفیکشن کی وجہ سے بھوک کم ہونا',
      ],
      ps: [
        'د لنګون په لومړیو ۲-۶ اونیو کې د انرژۍ کمښت',
        'تر لنګون مخکې ډېره چاغوالي',
        'د نورو ناروغیو له امله کم خوراک',
      ],
    },
    symptoms: {
      en: [
        'Refusal of grain/concentrate first while still picking at hay',
        'Sharp drop in milk yield and rapid weight loss',
        'Sweet, acetone-like odor on breath and in milk',
        'Dry, firm manure and dullness (occasionally nervous licking)',
      ],
      ur: [
        'پہلے ونڈا یا دانہ کھانا چھوڑ دینا اور صرف تھوڑا بھوسہ کھانا',
        'دودھ میں کمی اور وزن تیزی سے گرنا',
        'سانس اور دودھ سے میٹھی (ایسیٹون جیسی) بو آنا',
        'خشک گوبر اور سستی',
      ],
      ps: [
        'لومړی د وندې/دانې پرېښودل او یوازې لږ بوس خوړل',
        'د شیدو کمېدل او چټک وزن بایلل',
        'له ساه او شیدو خوږ بوی (ایسټون)',
        'سخت خوشايي او سستي',
      ],
    },
    earlyWarningSigns: {
      en: ['Cow leaving grain untouched while eating roughage', 'Rapid drop in daily milk liters'],
      ur: ['گائے کا ونڈا چھوڑ دینا اور دودھ کا روزانہ کم ہونا'],
      ps: ['د غوا لخوا ونده نه خوړل او د شیدو کمېدل'],
    },
    transmission: {
      en: 'Non-contagious metabolic condition.',
      ur: 'یہ متعدی مرض نہیں ہے۔',
      ps: 'ساري ناروغي نه ده.',
    },
    diagnosisMethods: {
      en: ['Urine or milk ketone strip test or cow-side blood BHB meter by veterinarian'],
      ur: ['دودھ، پیشاب یا خون میں کیٹون ٹیسٹ'],
      ps: ['د شیدو، متیازو یا وینې کیټون معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Restore blood glucose safely through veterinarian-prescribed dextrose infusion and oral glucose precursors, while ruling out secondary infections.'],
        ur: ['ویٹرنری ڈاکٹر رگ میں گلوکوز (ڈیکسٹروز) اور منہ سے توانائی کے سپلیمنٹس تجویز کرتا ہے، اور ساتھ کسی پوشیدہ انفیکشن کی جانچ کرتا ہے۔'],
        ps: ['ډاکټر په رګ کې ډیکسټروز او خولې له لارې د انرژۍ مواد ورکوي او ثانوي ناروغۍ معاینه کوي.'],
      },
      medicineCategories: {
        en: [
          'Veterinary intravenous dextrose therapy',
          'Oral propylene glycol / energy precursors and B-complex vitamins per vet instruction',
        ],
        ur: ['ویٹرنری ڈیکسٹروز ڈرپ', 'پروپیلین گلائکول اور وٹامن بی کمپلیکس ڈاکٹر کے مشورے سے'],
        ps: ['وترنري ډیکسټروز سیروم', 'د ډاکټر په مشوره پروپیلین ګلایکول او B ویټامینونه'],
      },
      supportiveCare: {
        en: ['Offer fresh palatable forage, frequent small meals, and clean water'],
        ur: ['تازہ پسندیدہ چارہ، تھوڑی تھوڑی خوراک اور صاف پانی دیں'],
        ps: ['تازه خوندور واښه، لږ لږ خواړه او پاکې اوبه ورکړئ'],
      },
      isolationRequirements: {
        en: 'No quarantine needed; house comfortably away from dominant aggressive cows.',
        ur: 'قرنطینہ کی ضرورت نہیں؛ پر سکون جگہ پر رکھیں۔',
        ps: 'قرنطین ته اړتیا نشته؛ په ارام ځای کې یې وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Check ketone test and feed intake daily over 5–7 days.',
        ur: '5 سے 7 دن تک خوراک اور کیٹون لیول کی نگرانی کریں۔',
        ps: 'تر ۵-۷ ورځو خوراک او کیټون کچه وڅارئ.',
      },
      preventionGuidance: {
        en: 'Proper transition feeding 3 weeks before and after calving.',
        ur: 'بچہ دینے سے 3 ہفتے پہلے اور بعد میں متوازن ٹرانزیشن خوراک۔',
        ps: 'تر لنګون ۳ اونۍ مخکې او وروسته سمه تغذیه.',
      },
      withdrawalPeriodNote: {
        en: 'Follow vet guidance if any supportive hormone therapy was included.',
        ur: 'اگر کوئی خاص انجیکشن لگایا گیا ہو تو ڈاکٹر سے دودھ کے وقفے کا پوچھیں۔',
        ps: 'که نور درمل کارول شوي وي، د ډاکټر لارښوونه وګورئ.',
      },
    },
    preventionMethods: {
      en: ['Avoid over-fat dry cows', 'Provide high-quality energy feed gradually after calving'],
      ur: ['خشک دنوں میں موٹاپے سے بچاؤ', 'بچہ دینے کے بعد بتدریج متوازن توانائی والی خوراک'],
      ps: ['په وچه موده کې د ډېر چاغوالي مخنیوی', 'تر لنګون وروسته تدریجي قوي خواړه'],
    },
    vaccinationInfo: {
      en: 'Not applicable (metabolic disorder).',
      ur: 'ویکسین لاگو نہیں ہوتی۔',
      ps: 'واکسین نلري.',
    },
    whenToContactVet: {
      en: ['If cow stops eating grain, loses weight rapidly, or develops sweet breath odor'],
      ur: ['اگر گائے ونڈا چھوڑ دے اور وزن تیزی سے کم ہو'],
      ps: ['که غوا ونده پرېږدي او ژر ډنګریږي'],
    },
    complications: {
      en: ['Fatty liver syndrome, displaced abomasum, poor fertility'],
      ur: ['فیٹی لیور، معدے کا کھسکنا اور حاملہ ہونے میں دشواری'],
      ps: ['د ځیګر غوړېدل او د حمل ستونزې'],
    },
    searchKeywords: ['ketosis', 'acetonemia', 'sweet breath', 'not eating grain', 'weight loss', 'کیٹوسس'],
  },
  {
    id: 'brucellosis',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'goats', 'sheep'],
    organSystem: 'reproductive_udder',
    severity: 'high',
    isUrgent: true,
    isZoonotic: true,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Brucellosis (Contagious Abortion)',
      ur: 'بروسیلوسس (متعدی اسقاط حمل)',
      ps: 'بروسلوزس (ساري سقط)',
    },
    shortExplanation: {
      en: 'ZOONOTIC bacterial infection causing late-term abortion, retained placenta, and chronic joint swelling; transmits to humans via raw milk.',
      ur: 'انسانوں کو لگنے والی خطرناک بیماری جو جانوروں میں آخری مہینوں میں بچہ گرنے اور جیر رکنے کا باعث بنتی ہے؛ کچے دودھ سے انسانوں میں پھیلتی ہے۔',
      ps: 'یوه خطرناکه زونوټیک (انسان ته لیږدېدونکې) ناروغي ده چې په وروستیو میاشتو کې د بچي غورځېدو سبب کیږي او د خامو شیدو له لارې انسان ته ځي.',
    },
    introduction: {
      en: 'Brucellosis is a major zoonotic disease caused by Brucella abortus (cattle/buffalo) and Brucella melitensis (goats/sheep). It causes abortions in the last third of pregnancy and poses a serious human health hazard (undulant fever) through unpasteurized milk or handling aborted tissues without gloves.',
      ur: 'بروسیلوسس انسانوں اور جانوروں دونوں کے لیے خطرناک بیماری ہے۔ یہ حمل کے آخری حصے میں اسقاط حمل کا باعث بنتی ہے اور کچا دودھ پینے یا بغیر دستانوں کے بچہ یا جیر چھونے سے انسانوں میں پھیل جاتی ہے۔',
      ps: 'بروسلوزس د څارویو او انسانانو لپاره ستر خطر دی. دا د حمل په وروستۍ برخه کې سقط راولي او د نه جوش شویو شیدو یا پرته له دستکشو د سقط شوې مادې لمس کولو له لارې انسان ته لیږدېږي.',
    },
    causes: {
      en: [
        'Brucella abortus or Brucella melitensis bacteria',
        'Contact with aborted fetus, placenta, uterine fluids, or contaminated pasture',
      ],
      ur: [
        'بروسیلا ایبورٹس یا بروسیلا میلیٹینسس جراثیم',
        'اسقاط شدہ بچے، جیر یا رحم کی رطوبت سے آلودہ جگہ',
      ],
      ps: [
        'Brucella abortus یا Brucella melitensis باکتریا',
        'له سقط شوي بچي، پلاسینټا او ککړو اوبو سره تماس',
      ],
    },
    symptoms: {
      en: [
        'Abortion typically in the 6th–9th month of pregnancy',
        'Retained placenta and chronic uterine discharge',
        'Swollen testicles (orchitis) in bulls and hygroma (fluid-filled knee swelling)',
      ],
      ur: [
        'حمل کے 6 سے 9 ماہ میں بچہ گر جانا',
        'جیر کا رک جانا اور رحم سے بدبودار رطوبت',
        'بیلوں میں فوطوں کی سوجن اور جوڑوں پر پانی بھر جانا',
      ],
      ps: [
        'د حمل په ۶ تر ۹ میاشتو کې سقط',
        'د پلاسینټا پاتې کېدل او اوږدمهاله بهېدل',
        'په غویانو کې د خصیو او زنګنونو پړسوب',
      ],
    },
    earlyWarningSigns: {
      en: ['Sudden udder enlargement and vaginal discharge ahead of expected calving date'],
      ur: ['متوقع وقت سے پہلے حیوانے میں سوجن اور اندام نہانی سے رطوبت'],
      ps: ['تر وخت مخکې د غوجل پړسېدل او افرازات'],
    },
    transmission: {
      en: 'Animals ingest bacteria from birth fluids/placenta; humans acquire it via raw milk, fresh cheese, or skin breaks when assisting births without gloves.',
      ur: 'جانور آلودہ جیر یا چارے سے متاثر ہوتے ہیں؛ انسان کچے دودھ یا بغیر دستانوں کے بچے کی پیدائش میں مدد کرنے سے متاثر ہوتے ہیں۔',
      ps: 'څاروي له ککړو وښو او اوبو، او انسانان د خامو شیدو یا بې دستکشو د زیږون له مرستې پرې اخته کیږي.',
    },
    diagnosisMethods: {
      en: [
        'Rose Bengal Plate Test (RBPT) and ELISA blood serology',
        'Milk Ring Test (MRT) for dairy herds',
      ],
      ur: ['آر بی پی ٹی (RBPT) خون کا ٹیسٹ اور ایلائیزا', 'ملک رنگ ٹیسٹ (MRT)'],
      ps: ['د وینې RBPT او ELISA معاینه', 'د شیدو MRT معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: [
          'Veterinary policy generally prohibits treating Brucellosis in livestock because animals remain lifelong carriers. Management centers on veterinary testing, strict isolation/culling per livestock regulations, and human protection.',
        ],
        ur: [
          'مویشیوں میں بروسیلوسس کا علاج عموماً نہیں کیا جاتا کیونکہ جانور عمر بھر جراثیم پھیلانے والا کیریئر رہتا ہے۔ اصل توجہ ٹیسٹنگ، علیحدگی اور انسانی حفاظت پر ہوتی ہے۔',
        ],
        ps: [
          'په څارویو کې د بروسلوزس درملنه عموماً نه کیږي ځکه څاروی د تل لپاره ناقل پاتې کیږي. مدیریت په معاینې، جلا کولو او د انسانانو ساتنې ولاړ دی.',
        ],
      },
      medicineCategories: {
        en: [
          'No routine antibiotic cure recommended in cattle; consult government veterinary officer for official herd control protocol',
        ],
        ur: ['مویشیوں میں اینٹی بایوٹک علاج کی سفارش نہیں کی جاتی؛ محکمہ لائیوسٹاک سے رجوع کریں'],
        ps: ['په غواګانو کې انټي بیوټیک درملنه نه سپارښتنه کیږي؛ له دولتي وترنري ادارې سره مشوره وکړئ'],
      },
      supportiveCare: {
        en: [
          'Wear heavy rubber gloves, mask, and boots before handling any aborted calf or placenta',
          'Boil or pasteurize ALL farm milk thoroughly before drinking',
        ],
        ur: [
          'کسی بھی گرے ہوئے بچے یا جیر کو چھونے سے پہلے ربڑ کے دستانے اور ماسک پہنیں',
          'فارم کا تمام دودھ پینے سے پہلے اچھی طرح ابالیں',
        ],
        ps: [
          'د سقط شوي بچي لمس کولو پر مهال دستکشې او ماسک وکاروئ',
          'ټولې شیدې تر څښلو مخکې ښې وجوشوئ',
        ],
      },
      isolationRequirements: {
        en: 'Isolate aborting cows immediately, burn or deeply bury fetus and placenta with lime, and disinfect the area.',
        ur: 'اسقاط والی گائے کو فوراً الگ کریں، بچے اور جیر کو چونے کے ساتھ گہرا دفن کریں۔',
        ps: 'سقط کوونکې غوا سمدستي جلا کړئ او سقط شوی جنین له چونې سره ژور خښ کړئ.',
      },
      recoveryMonitoring: {
        en: 'Test entire herd periodically with RBPT/ELISA under veterinary guidance.',
        ur: 'ڈاکٹر کے مشورے سے پورے ریوڑ کے خون کا ٹیسٹ کروائیں۔',
        ps: 'د ډاکټر په مشوره د ټولې رمې وینې معاینه وکړئ.',
      },
      preventionGuidance: {
        en: 'Vaccinate female calves (e.g. Strain 19 or RB51 per vet policy) and test new bulls/cows before purchase.',
        ur: 'بچھڑیوں کی ویکسینیشن اور نئے جانور خریدنے سے پہلے بروسیلا ٹیسٹ کروائیں۔',
        ps: 'د خوسکیو واکسین او د نویو څارویو تر اخیستو مخکې د بروسلوزس معاینه.',
      },
      withdrawalPeriodNote: {
        en: 'ZOONOTIC SAFETY: Never consume or sell raw milk from suspected or positive Brucellosis animals.',
        ur: 'انسانی حفاظت: مشتبہ یا مثبت جانور کا کچا دودھ ہرگز استعمال یا فروخت نہ کریں۔',
        ps: 'انساني خوندیتوب: د مشکوکو یا مثبتو څارویو خامې شیدې هېڅکله مه څښئ او مه پلورئ.',
      },
    },
    preventionMethods: {
      en: [
        'Test all newly purchased breeding stock before mixing',
        'Calfhood vaccination under licensed veterinary supervision',
        'Always boil milk and wear gloves during calving assistance',
      ],
      ur: [
        'نئے خریدے جانوروں کا بروسیلا ٹیسٹ',
        'ڈاکٹر کی نگرانی میں بچھڑیوں کی ویکسینیشن',
        'دودھ ہمیشہ ابال کر استعمال کریں اور زچگی کے وقت دستانے پہنیں',
      ],
      ps: [
        'د نویو اخیستل شویو څارویو معاینه',
        'د ډاکټر تر څارنې لاندې د خوسکیو واکسین',
        'شیدې تل جوش کړئ او د زیږون پر مهال دستکشې واغوندئ',
      ],
    },
    vaccinationInfo: {
      en: 'Heifer calves vaccinated once between 4–8 months (Strain 19 / RB51) strictly by licensed veterinarians.',
      ur: '4 سے 8 ماہ کی بچھڑیوں کو صرف مستند ویٹرنری ڈاکٹر کے ذریعے مخصوص ویکسین لگوائی جاتی ہے۔',
      ps: 'د ۴-۸ میاشتو ښځینه خوسکي یوازې د مسلکي ډاکټر لخوا واکسین کیږي.',
    },
    whenToContactVet: {
      en: [
        'Immediately after ANY abortion or retained placenta',
        'If any farm worker develops recurring fever, joint pain, or night sweats (seek human medical care too)',
      ],
      ur: [
        'کسی بھی جانور میں اسقاط حمل یا جیر رکنے پر فوراً',
        'اگر فارم کے کسی فرد کو بار بار بخار اور جوڑوں کا درد ہو تو انسانی ڈاکٹر سے بھی رجوع کریں',
      ],
      ps: [
        'د هر سقط یا پلاسینټا پاتې کېدو په صورت کې سمدستي',
        'که کارکوونکي پرله پسې تبه او د بندونو درد ولري نو انساني ډاکټر ته هم لاړ شئ',
      ],
    },
    complications: {
      en: ['Human brucellosis (chronic debilitating fever)', 'Permanent infertility and herd-wide abortion storms'],
      ur: ['انسانوں میں دائمی بخار (بروسیلوسس)', 'جانوروں میں بانجھ پن'],
      ps: ['په انسانانو کې مزمنه تبه', 'په څارویو کې شنډوالی'],
    },
    searchKeywords: ['brucellosis', 'abortion', 'retained placenta', 'zoonotic', 'raw milk', 'اسقاط حمل', 'سقط'],
  },
  {
    id: 'theileriosis',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'calves'],
    organSystem: 'vector_blood',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Theileriosis (Tick Fever)',
      ur: 'تھیلیریوسس (چیچڑ بخار)',
      ps: 'تېلېریوزس (د کنو تبه)',
    },
    shortExplanation: {
      en: 'Tick-borne protozoal blood disease in crossbred and dairy cattle causing high fever, swollen lymph nodes, anemia, and weakness.',
      ur: 'چیچڑوں سے پھیلنے والی خون کی بیماری جو خاص طور پر ولایتی اور کراس گائے میں تیز بخار، غدود کی سوجن اور خون کی کمی پیدا کرتی ہے۔',
      ps: 'د کنو له لارې د وینې یوه خطرناکه ناروغي ده چې سخته تبه، د غدو پړسوب او د وینې کمښت راولي.',
    },
    introduction: {
      en: 'Bovine Tropical Theileriosis is caused by Theileria annulata transmitted by Hyalomma ticks. Imported and crossbred dairy cattle are especially vulnerable during hot summer months.',
      ur: 'تھیلیریوسس چیچڑوں کے کاٹنے سے خون کے خلیات کو تباہ کرتی ہے۔ گرمیوں میں ولایتی اور کراس بریڈ گائے اس بیماری کا زیادہ شکار ہوتی ہیں۔',
      ps: 'تېلېریوزس د کنو د چیچلو له لارې خپریږي او د وینې حجرې له منځه وړي. اصلي او کراس غواګانې په ګرمۍ کې پرې ډېرې اخته کیږي.',
    },
    causes: {
      en: ['Theileria annulata blood parasite', 'Infestation with Hyalomma ticks in warm months'],
      ur: ['تھیلیریا اینولیٹا طفیلیہ', 'گرمیوں میں چیچڑوں کی موجودگی'],
      ps: ['Theileria annulata پرازیت', 'په ګرم موسم کې د کنو شتون'],
    },
    symptoms: {
      en: [
        'Persistent high fever (40.5–41.5°C) not responding to ordinary antibiotics',
        'Marked swelling of lymph nodes in front of the shoulder (prescapular)',
        'Pale or jaundiced (yellowish) eye membranes and gums',
        'Rapid drop in milk yield, watery eyes, and breathing difficulty in late stage',
      ],
      ur: [
        'مسلسل تیز بخار جو عام اینٹی بایوٹک سے نہ اترے',
        'کندھے کے آگے اور کان کے نیچے کے غدود (گلٹیاں) کا سوج جانا',
        'آنکھوں اور مسوڑھوں کا سفید یا پیلا ہو جانا',
        'دودھ میں کمی، آنکھوں سے پانی اور سانس کی تکلیف',
      ],
      ps: [
        'دوامداره سخته تبه چې په عامو انټي بیوټیکونو نه ښه کیږي',
        'د اوږې مخکې د غدو پړسوب',
        'سپینې یا ژېړې سترګې او ورۍ',
        'د شیدو کمېدل او ساه تنګي',
      ],
    },
    earlyWarningSigns: {
      en: ['Ticks on ears/udder, enlarged shoulder lymph node, and sudden high fever'],
      ur: ['کان یا حیوانے پر چیچڑ، کندھے کے آگے سوجن اور اچانک تیز بخار'],
      ps: ['پر غوږونو کنې، د غدو پړسوب او ناڅاپي سخته تبه'],
    },
    transmission: {
      en: 'Transmitted by tick bites; cannot spread by casual contact without ticks or shared contaminated blood needles.',
      ur: 'چیچڑ کے کاٹنے یا آلودہ سرنج کے مشترکہ استعمال سے پھیلتی ہے۔',
      ps: 'د کنو د چیچلو یا ککړو ستنو له لارې انتقالیږي.',
    },
    diagnosisMethods: {
      en: ['Microscopic blood smear and lymph node biopsy smear by veterinarian'],
      ur: ['ویٹرنری لیبارٹری میں خون اور غدود کے نمونے کا مائیکروسکوپ معائنہ'],
      ps: ['د وینې او غدې مایکروسکوپي معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: [
          'Requires specific anti-protozoal medication prescribed by a veterinarian after blood confirmation, combined with blood-building supportive care and tick removal.',
        ],
        ur: [
          'خون کے ٹیسٹ کے بعد ویٹرنری ڈاکٹر مخصوص اینٹی پروٹوزوئل دوا اور خون بنانے والے سپلیمنٹس تجویز کرتا ہے، اور ساتھ چیچڑوں کا خاتمہ کیا جاتا ہے۔',
        ],
        ps: [
          'د وینې تر معاینې وروسته ډاکټر ځانګړي ضد پرازیت درمل او د وینې جوړوونکي مقوي توکي ورکوي او کنې له منځه وړي.',
        ],
      },
      medicineCategories: {
        en: [
          'Specific veterinary anti-theilerial medicines prescribed strictly upon confirmed diagnosis',
          'Anti-fever support, iron/B-vitamin hematinics, and fluid support under vet care',
          'Safe acaricidal (tick-control) dips or sprays per vet directions',
        ],
        ur: [
          'تصدیق کے بعد ڈاکٹر کی تجویز کردہ مخصوص اینٹی تھیلیریل دوا',
          'بخار کنٹرول، آئرن وٹامن اور ڈرپ',
          'محفوظ چیچڑ مار اسپرے',
        ],
        ps: [
          'د تشخیص وروسته د ډاکټر لخوا ځانګړي ضد تېلېریا درمل',
          'د تبې کنټرول، وسپنه او ویټامینونه',
          'د کنو ضد خوندي سپرې',
        ],
      },
      supportiveCare: {
        en: ['Shade, cool drinking water, green fodder, and complete rest (never walk anemic cattle in heat)'],
        ur: ['سایہ دار جگہ، ٹھنڈا پانی، نرم چارہ اور مکمل آرام (دھوپ میں ہرگز نہ چلائیں)'],
        ps: ['سیوری، یخې اوبه، تازه خواړه او پوره ارام'],
      },
      isolationRequirements: {
        en: 'Control ticks on the sick animal and barn walls immediately so ticks do not drop and infect other cattle.',
        ur: 'بیمار جانور اور دیواروں کی دراڑوں سے چیچڑوں کا فوری خاتمہ کریں۔',
        ps: 'پر ناروغه څاروي او دیوالونو کنې سمدستي له منځه یوسئ.',
      },
      recoveryMonitoring: {
        en: 'Anemia takes 2–4 weeks to rebuild; monitor mucous membrane color and appetite.',
        ur: 'خون پورا ہونے میں 2 سے 4 ہفتے لگتے ہیں؛ آنکھوں کی رنگت اور بھوک دیکھتے رہیں۔',
        ps: 'د وینې پوره کېدل ۲ تر ۴ اونۍ وخت نیسي؛ د سترګو رنګ وڅارئ.',
      },
      preventionGuidance: {
        en: 'Routine tick control, plastering barn wall cracks, and Theileria vaccination in high-risk crossbred herds.',
        ur: 'چیچڑوں کا باقاعدہ کنٹرول، دیواروں کی دراڑیں بند کرنا اور خطرناک علاقوں میں ویکسینیشن۔',
        ps: 'د کنو منظم کنټرول، د دیوالونو درزونه بندول او واکسین.',
      },
      withdrawalPeriodNote: {
        en: 'IMPORTANT: Anti-theilerial drugs carry extended milk and meat withdrawal periods—confirm exact days with your veterinarian.',
        ur: 'اہم: ان ادویات میں دودھ اور گوشت کے استعمال کا وقفہ طویل ہو سکتا ہے، ڈاکٹر سے دنوں کی تصدیق لازمی کریں۔',
        ps: 'مهم: د دې درملو د شیدو او غوښې انتظار موده اوږده وي؛ له ډاکټر سره یې وګورئ.',
      },
    },
    preventionMethods: {
      en: ['Regular barn and animal tick management', 'Seal wall cracks where ticks hide', 'Vaccination of susceptible calves/cattle'],
      ur: ['باقاعدہ چیچڑ کنٹرول', 'باڑے کی دیواروں کی دراڑیں بند کرنا', 'حساس جانوروں کی ویکسینیشن'],
      ps: ['د کنو منظم مخنیوی', 'د دیوالونو چاودونه بندول', 'د حساسو غواګانو واکسین'],
    },
    vaccinationInfo: {
      en: 'Cell-culture Theileria vaccine available in endemic zones for calves and susceptible dairy breeds under vet supervision.',
      ur: 'مخصوص علاقوں میں ویٹرنری ڈاکٹر کے ذریعے تھیلیریا ویکسین لگائی جاتی ہے۔',
      ps: 'په خطرناکو سیمو کې د ډاکټر تر څارنې لاندې د تېلېریا واکسین ورکول کیږي.',
    },
    whenToContactVet: {
      en: ['When high fever persists with swollen shoulder lymph nodes or tick presence'],
      ur: ['تیز بخار کے ساتھ کندھے کے غدود سوجے ہوں یا چیچڑ موجود ہوں تو فوراً'],
      ps: ['کله چې له سختې تبې سره غدې پړسېدلې وي او کنې ولري سمدستي'],
    },
    complications: {
      en: ['Severe anemia, pulmonary edema (fluid in lungs), and death if untreated'],
      ur: ['شدید خون کی کمی، پھیپھڑوں میں پانی بھرنا اور موت'],
      ps: ['د وینې سخت کمښت، په سږو کې اوبه او مړینه'],
    },
    searchKeywords: ['theileriosis', 'tick fever', 'swollen lymph nodes', 'ticks', 'high fever', 'pale gums', 'تھیلیریوسس', 'چیچڑ'],
  },
  {
    id: 'babesiosis',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'dogs'],
    organSystem: 'vector_blood',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Babesiosis (Redwater Fever)',
      ur: 'بیبیسیوسس (سرخ پیشاب / خون موترنا)',
      ps: 'بېبېزیوزس (د سرو متیازو تبه)',
    },
    shortExplanation: {
      en: 'Tick-transmitted blood parasite destroying red blood cells, causing high fever, dark red or coffee-colored urine, and jaundice.',
      ur: 'چیچڑوں سے لگنے والا مرض جس میں خون کے سرخ خلیات ٹوٹتے ہیں، تیز بخار ہوتا ہے اور پیشاب کافی یا سرخ رنگ کا آتا ہے۔',
      ps: 'د کنو له لارې د وینې ناروغي ده چې سره کرویات ماتوي، سخته تبه او سور یا قهوه یي رنګه متیازې راولي.',
    },
    introduction: {
      en: 'Babesiosis (Redwater) is caused by Babesia parasites carried by Rhipicephalus (Boophilus) ticks. Rapid destruction of red blood cells releases hemoglobin into the urine, turning it dark red.',
      ur: 'بیبیسیوسس میں چیچڑوں کے ذریعے پھیلنے والا طفیلیہ خون کے سرخ خلیے توڑ دیتا ہے، جس کی وجہ سے پیشاب کا رنگ سرخ یا چائے جیسا گہرا ہو جاتا ہے۔',
      ps: 'بېبېزیوزس د کنو پرازیت دی چې د وینې سره کرویات تخریبوي او متیازې د چای یا وینې په څېر سرې کوي.',
    },
    causes: {
      en: ['Babesia bigemina or Babesia bovis (cattle) / Babesia canis (dogs)', 'One-host cattle tick infestation'],
      ur: ['بیبیزیا طفیلیہ', 'جسم پر چیچڑوں کا حملہ'],
      ps: ['Babesia پرازیت', 'د کنو شتون'],
    },
    symptoms: {
      en: [
        'High fever and sudden loss of appetite',
        'Dark red, tea-colored, or coffee-colored urine',
        'Pale or yellow eyes/gums, rapid heartbeat, and weakness',
      ],
      ur: [
        'تیز بخار اور اچانک بھوک ختم ہونا',
        'سرخ، چائے یا کافی جیسے گہرے رنگ کا پیشاب',
        'آنکھیں سفید یا پیلی، دل کی تیز دھڑکن اور شدید کمزوری',
      ],
      ps: [
        'سخته تبه او بې اشتهایي',
        'تورې سرې یا قهوه یي متیازې',
        'سپینې یا ژېړې سترګې، د زړه تیز درزا او کمزوري',
      ],
    },
    earlyWarningSigns: {
      en: ['Sudden fever, drop in milk, and pink-to-red tint in urine'],
      ur: ['اچانک بخار، دودھ میں کمی اور پیشاب کی رنگت میں سرخی'],
      ps: ['ناڅاپي تبه، د شیدو کمېدل او د متیازو سوروالی'],
    },
    transmission: {
      en: 'Spread by tick bites or blood-contaminated surgical tools/needles.',
      ur: 'چیچڑوں کے کاٹنے یا خون آلودہ سرنج سے پھیلتا ہے۔',
      ps: 'د کنو یا ککړو ستنو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Microscopic blood smear examination by veterinarian'],
      ur: ['لیبارٹری میں خون کی سلائیڈ کا معائنہ'],
      ps: ['د وینې مایکروسکوپي معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Early targeted anti-babesial veterinary treatment plus fluid and blood-building support saves most animals.'],
        ur: ['ابتدائی مرحلے میں ڈاکٹر کی مخصوص اینٹی بیبیزیا دوا اور طاقت کی ڈرپ سے جانور بچ جاتا ہے۔'],
        ps: ['په لومړني پړاو کې د ډاکټر ځانګړې درملنه او سیروم څاروی ژغوري.'],
      },
      medicineCategories: {
        en: [
          'Veterinarian-prescribed anti-babesial medicine after blood smear/clinical confirmation',
          'Supportive fluids, vitamins, and tick-control treatment',
        ],
        ur: ['تصدیق کے بعد ڈاکٹر کی تجویز کردہ مخصوص دوا', 'ڈرپ، طاقت کے وٹامن اور چیچڑ مار دوا'],
        ps: ['تر تشخیص وروسته د ډاکټر ځانګړي درمل', 'سیروم، ویټامینونه او د کنو درمل'],
      },
      supportiveCare: {
        en: ['Keep animal quiet in shade; avoid exertion because oxygen-carrying blood cells are low'],
        ur: ['جانور کو چھاؤں میں آرام سے رکھیں اور ہرگز نہ دوڑائیں'],
        ps: ['څاروی په سیوري کې ارام وساتئ او مه یې ځغلوئ'],
      },
      isolationRequirements: {
        en: 'Treat all animals for ticks and never share needles.',
        ur: 'تمام جانوروں سے چیچڑ صاف کریں اور سرنجیں الگ استعمال کریں۔',
        ps: 'پر ټولو څارویو کنې له منځه یوسئ او جلا ستنې وکاروئ.',
      },
      recoveryMonitoring: {
        en: 'Urine should clear over 2–4 days; monitor appetite and gum color.',
        ur: '2 سے 4 دن میں پیشاب صاف ہونے اور بھوک لوٹنے کی نگرانی کریں۔',
        ps: 'په ۲-۴ ورځو کې د متیازو رنګ پاکېدل وڅارئ.',
      },
      preventionGuidance: {
        en: 'Consistent tick control on cattle, dogs, and farm housing.',
        ur: 'جانوروں اور باڑے میں چیچڑوں کا مستقل کنٹرول۔',
        ps: 'په څارویو او غوجل کې د کنو منظم کنټرول.',
      },
      withdrawalPeriodNote: {
        en: 'Observe extended milk and meat withdrawal periods required for anti-protozoal agents.',
        ur: 'ان ادویات کے استعمال کے بعد دودھ اور گوشت کے مقررہ وقفے کا خیال رکھیں۔',
        ps: 'د دې درملو د شیدو او غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Scheduled tick dipping/spraying', 'Clean bedding and quarantine new stock'],
      ur: ['باقاعدہ چیچڑ مار اسپرے', 'نئے جانوروں کی جانچ اور صفائی'],
      ps: ['منظم د کنو ضد سپرې', 'د نویو څارویو معاینه'],
    },
    vaccinationInfo: {
      en: 'Live attenuated vaccines used in select countries under veterinary authority; tick control is primary.',
      ur: 'بنیادی بچاؤ چیچڑوں کے خاتمے سے ہی ممکن ہے۔',
      ps: 'اصلي مخنیوی د کنو کنټرول دی.',
    },
    whenToContactVet: {
      en: ['IMMEDIATELY upon seeing red or dark coffee-colored urine'],
      ur: ['سرخ یا گہرا چائے جیسا پیشاب دیکھتے ہی فوراً ڈاکٹر کو بلائیں'],
      ps: ['د سرو یا قهوه یي متیازو په لیدو سمدستي ډاکټر وغواړئ'],
    },
    complications: {
      en: ['Cerebral babesiosis (neurological signs), severe anemia, shock, death'],
      ur: ['دماغی علامات، شدید خون کی کمی اور موت'],
      ps: ['دماغي نښې، د وینې شدید کمښت او مړینه'],
    },
    searchKeywords: ['babesiosis', 'redwater', 'red urine', 'coffee urine', 'ticks', 'سرخ پیشاب', 'سرې متیازې'],
  },
  {
    id: 'anaplasmosis',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes'],
    organSystem: 'vector_blood',
    severity: 'high',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Anaplasmosis',
      ur: 'ایناپلازموسس (خون کی کمی اور یرقان)',
      ps: 'اناپلازموزس (د وینې کمښت او ژېړی)',
    },
    shortExplanation: {
      en: 'Tick and biting-fly borne rickettsial infection destroying red blood cells, causing severe anemia, yellow eyes, and constipation without red urine.',
      ur: 'چیچڑوں اور مکھیوں سے پھیلنے والا مرض جو خون کی شدید کمی اور یرقان (پیلیا) پیدا کرتا ہے، مگر پیشاب سرخ نہیں ہوتا۔',
      ps: 'د کنو او مچانو له لارې خپرېدونکی انتان دی چې سخته کم خوني او ژېړی راولي، خو متیازې نه سرې کیږي.',
    },
    introduction: {
      en: 'Anaplasmosis (caused by Anaplasma marginale) affects adult cattle more severely than calves. Unlike Babesiosis, urine stays normal yellow-brown while severe anemia and jaundice develop.',
      ur: 'ایناپلازموسس بڑے جانوروں کو زیادہ متاثر کرتی ہے۔ بیبیسیوسس کے برعکس اس میں پیشاب سرخ نہیں ہوتا لیکن آنکھیں اور مسوڑھے شدید پیلے یا سفید ہو جاتے ہیں۔',
      ps: 'اناپلازموزس لوی څاروي ډېر نیسي. د بېبېزیوزس خلاف پکې متیازې نه سرې کیږي، خو سترګې او ورۍ ډېرې ژېړې کیږي.',
    },
    causes: {
      en: ['Anaplasma marginale bacteria', 'Ticks, horseflies, and contaminated needles/dehorners'],
      ur: ['ایناپلازما مارجینیل جراثیم', 'چیچڑ، بڑی مکھیاں اور غیر جراثیم کش آلات یا سرنج'],
      ps: ['Anaplasma marginale باکتریا', 'کنې، غټ مچان او ککړې ستنې'],
    },
    symptoms: {
      en: [
        'Fever, weakness, and sharp drop in milk',
        'Markedly pale and yellow (jaundiced) eyes, muzzle, and gums',
        'Constipation, dry manure, and rapid breathing when moved',
      ],
      ur: [
        'بخار، کمزوری اور دودھ کی شدید کمی',
        'آنکھوں، ناک اور مسوڑھوں کا شدید پیلا یا سفید ہونا',
        'قبض، خشک گوبر اور چلنے پر سانس پھولنا',
      ],
      ps: [
        'تبه، کمزوري او د شیدو کمښت',
        'ژېړې یا سپینې سترګې او ورۍ',
        'قبضیت او د تګ پر مهال ساه لنډي',
      ],
    },
    earlyWarningSigns: {
      en: ['Lethargy, pale inner eyelids, and fever during fly/tick season'],
      ur: ['سستی، آنکھوں کے اندر سفیدی یا پیلاہٹ اور بخار'],
      ps: ['سستي، د سترګو دننه سپینوالی یا ژېړوالی او تبه'],
    },
    transmission: {
      en: 'Spread mechanically via blood on biting flies, ticks, and reused vaccination needles.',
      ur: 'مکھیوں، چیچڑوں اور ایک ہی سوئی بار بار استعمال کرنے سے پھیلتی ہے۔',
      ps: 'د مچانو، کنو او تکراري ستنو له لارې لیږدول کیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary blood smear examination and serology'],
      ur: ['ویٹرنری لیبارٹری میں خون کا ٹیسٹ'],
      ps: ['د وینې لابراتواري معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Veterinarian diagnoses via blood test and administers targeted therapy along with supportive care to restore hydration and gut motility.'],
        ur: ['ڈاکٹر خون کے ٹیسٹ کے بعد مخصوص علاج اور قبض و کمزوری دور کرنے کی معاون ادویات تجویز کرتا ہے۔'],
        ps: ['ډاکټر د وینې تر معاینې وروسته ځانګړې درملنه او د کمزورۍ مرستندویه درمل ورکوي.'],
      },
      medicineCategories: {
        en: [
          'Veterinarian-prescribed specific antimicrobial therapy based on animal weight and pregnancy status',
          'Hematopoietic vitamins, hydration, and mild laxative support if constipated',
        ],
        ur: [
          'وزن اور حمل کی حالت کے مطابق ڈاکٹر کی تجویز کردہ مخصوص اینٹی بایوٹک',
          'خون بنانے والے وٹامن اور قبض کشا معاونت',
        ],
        ps: [
          'د وزن او حمل له مخې د ډاکټر ځانګړي انټي بیوټیک',
          'د وینې جوړوونکي ویټامینونه',
        ],
      },
      supportiveCare: {
        en: ['Avoid stressing or driving the cow; provide shade, fresh water, and soft feed'],
        ur: ['جانور کو بالکل نہ بھگائیں، چھاؤں اور صاف پانی دیں'],
        ps: ['غوا مه ستړې کوئ؛ سیوری، پاکې اوبه او نرم خواړه ورکړئ'],
      },
      isolationRequirements: {
        en: 'Use sterile individual needles for every injection; control flies and ticks.',
        ur: 'ہر جانور کے لیے نئی سرنج استعمال کریں اور مکھی چیچڑ کنٹرول کریں۔',
        ps: 'د هر څاروي لپاره نوې ستنه وکاروئ او مچان ونیسئ.',
      },
      recoveryMonitoring: {
        en: 'Red blood cells regenerate gradually over 3–4 weeks.',
        ur: 'خون کے خلیے 3 سے 4 ہفتوں میں بحال ہوتے ہیں۔',
        ps: 'د وینې حجرې په ۳-۴ اونیو کې رغیږي.',
      },
      preventionGuidance: {
        en: 'Single-use needles, sterile surgical tools, and tick/fly control.',
        ur: 'ڈسپوزایبل سرنجیں اور چیچڑ مکھیوں کا کنٹرول۔',
        ps: 'یو ځل کارېدونکې ستنې او د کنو کنټرول.',
      },
      withdrawalPeriodNote: {
        en: 'Observe prescribed milk and meat withdrawal periods strictly.',
        ur: 'دودھ اور گوشت کے مقررہ حفاظتی وقفے کی پابندی کریں۔',
        ps: 'د شیدو او غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Never reuse needles between animals', 'Sanitize ear-taggers and dehorners', 'Control ticks and biting flies'],
      ur: ['سرنج دوبارہ استعمال نہ کریں', 'آلات جراثیم کش رکھیں', 'چیچڑ اور مکھیاں کنٹرول کریں'],
      ps: ['ستنې بیا مه کاروئ', 'وسایل ضدعفوني کړئ', 'کنې او مچان کنټرول کړئ'],
    },
    vaccinationInfo: {
      en: 'Controlled primarily via vector control and sterile needle discipline; vaccines are regional.',
      ur: 'بچاؤ کی بنیاد صاف سرنج اور چیچڑ کنٹرول ہے۔',
      ps: 'مخنیوی د پاکو ستنو او کنو کنټرول له لارې کیږي.',
    },
    whenToContactVet: {
      en: ['When cattle show pale/yellow eyes, fever, constipation, or sudden weakness'],
      ur: ['آنکھیں پیلی یا سفید ہونے، بخار اور کمزوری پر فوراً ڈاکٹر سے رابطہ کریں'],
      ps: ['د ژېړو یا سپینو سترګو، تبې او کمزورۍ په صورت کې سمدستي ډاکټر وغواړئ'],
    },
    complications: {
      en: ['Abortion in pregnant cows', 'Fatal hypoxia and heart failure if stressed'],
      ur: ['حاملہ گائے میں اسقاط حمل', 'آکسیجن کی کمی سے موت'],
      ps: ['په امیندواره غوا کې سقط', 'د اکسیجن کمښت له امله مړینه'],
    },
    searchKeywords: ['anaplasmosis', 'jaundice', 'yellow eyes', 'anemia', 'pale', 'یرقان', 'ژېړی'],
  },
  {
    id: 'calf-diarrhea',
    primaryCategory: 'calves',
    categories: ['calves', 'cattle', 'buffaloes'],
    organSystem: 'digestive',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: true,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/hero_veterinary_care_1797010143266.jpg',
    published: true,
    name: {
      en: 'Calf Diarrhea (Calf Scours)',
      ur: 'بچھڑوں کے دست (کاف اسکارز)',
      ps: 'د خوسکیو اسهال (Scours)',
    },
    shortExplanation: {
      en: 'Dangerous watery or bloody diarrhea in young calves causing rapid dehydration, sunken eyes, and weakness.',
      ur: 'چھوٹے بچھڑوں میں پانی یا خون والے دست جو جسم میں پانی کی شدید کمی اور کمزوری پیدا کرتے ہیں۔',
      ps: 'په واړه خوسکیو کې اوبلن یا وینې اسهال دی چې د اوبو سخت کمښت او کمزوري راولي.',
    },
    introduction: {
      en: 'Calf diarrhea (scours) is the leading cause of death in newborn calves under 1 month old. It can be caused by bacteria (E. coli, Salmonella), viruses (Rotavirus, Coronavirus), or protozoa (Cryptosporidium—which can also infect humans). Rapid fluid replacement is life-saving.',
      ur: 'ایک ماہ سے کم عمر بچھڑوں میں موت کی سب سے بڑی وجہ دست اور پانی کی کمی ہے۔ یہ وائرس، جراثیم یا کرپٹواسپوریڈیم سے ہو سکتے ہیں (بعض اقسام انسانوں کو بھی لگ سکتی ہیں)۔',
      ps: 'د یوې میاشتې کم خوسکیو کې د مړینې تر ټولو لوی لامل اسهال دی. دا د باکتریا، ویروس یا پرازیت له امله راځي او سمدستي د مایعاتو ورکول ژوند ژغوري.',
    },
    causes: {
      en: [
        'Insufficient or delayed colostrum (first milk) after birth',
        'Dirty feeding buckets, damp bedding, or overcrowding',
        'Pathogens: E. coli, Rotavirus, Coronavirus, Salmonella, Cryptosporidium',
      ],
      ur: [
        'پیدائش کے فوراً بعد بوہلی (کولوسٹرم) صحیح مقدار میں نہ ملنا',
        'گندے برتن، گیلا بستر اور صفائی کی کمی',
        'ای کولی، روٹا وائرس، سالمونیلا یا کرپٹواسپوریڈیم',
      ],
      ps: [
        'تر زیږون وروسته ژر او کافي ورږه (کولوسټرم) نه ورکول',
        'چټل لوښي او لوند بستر',
        'E. coli، روټاویروس، سالمونیلا یا کریپټوسپوریډیم',
      ],
    },
    symptoms: {
      en: [
        'Frequent watery, yellowish, white, or blood-streaked diarrhea',
        'Sunken eyes, dry gums, and skin that stays pinched when lifted (dehydration)',
        'Cold ears, refusal to suckle, and inability to stand',
      ],
      ur: [
        'بار بار پانی جیسے پیلے، سفید یا خون ملے دست',
        'آنکھیں اندر دھنس جانا، خشک منہ اور کھال چٹکی لینے پر واپس نہ جانا',
        'کان ٹھنڈے ہونا، دودھ نہ پینا اور کھڑے نہ ہو سکنا',
      ],
      ps: [
        'پرله پسې اوبلن، ژېړ، سپین یا وینې اسهال',
        'دننه لوېدلې سترګې او وچه خوله (د اوبو کمښت)',
        'یخ غوږونه، شیدې نه څښل او بې وسي',
      ],
    },
    earlyWarningSigns: {
      en: ['Slow suckling, tail/hindquarters soiled with loose stool, warm/cold extremities'],
      ur: ['دودھ کم پینا، دم پر پتلا گوبر لگنا اور سستی'],
      ps: ['سست شیدې څښل، پر لکۍ پتلی خوشايي او کمزوري'],
    },
    transmission: {
      en: 'Fecal-oral spread through dirty nipples, buckets, bedding, and caregiver hands. Note: Cryptosporidium and Salmonella are zoonotic.',
      ur: 'گندے بستر، دودھ کی بوتلوں اور ہاتھوں سے پھیلتا ہے۔ بعض جراثیم انسانوں میں بھی منتقل ہو سکتے ہیں۔',
      ps: 'د چټلو لوښو، بستر او لاسونو له لارې خپریږي. ځینې یې انسانانو ته هم لیږدي.',
    },
    diagnosisMethods: {
      en: ['Veterinary dehydration grading and fecal antigen/microscopy testing when outbreaks occur'],
      ur: ['پانی کی کمی کی جانچ اور گوبر کا لیبارٹری ٹیسٹ'],
      ps: ['د اوبو کمښت ارزونه او د خوشایي لابراتواري معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: [
          'CORNERSTONE: Immediate correction of dehydration and electrolyte loss! Mild calves drink oral rehydration solution (ORS); depressed calves unable to stand need urgent veterinary IV fluids.',
        ],
        ur: [
          'سب سے اہم علاج جسم میں پانی اور نمکیات کی فوری بحالی ہے۔ ہلکی حالت میں او آر ایس (ORS) جبکہ نڈھال بچھڑے کو فوری ویٹرنری ڈرپ درکار ہوتی ہے۔',
        ],
        ps: [
          'تر ټولو مهمه درملنه د اوبو او الکترولایټونو سمدستي برابرول دي. کمزوري خوسکي بیړني وترنري سیروم ته اړتیا لري.',
        ],
      },
      medicineCategories: {
        en: [
          'Veterinary oral electrolyte solutions (ORS) — do NOT mix directly into milk; feed 2 hours apart from milk',
          'Intravenous fluids by veterinarian if calf cannot stand or has sunken eyes',
          'Targeted vet-prescribed therapy ONLY if bacterial septicemia or specific protozoal infection is diagnosed',
        ],
        ur: [
          'ویٹرنری الیکٹرولائٹس (ORS) — دودھ میں ملا کر نہیں بلکہ دودھ سے 2 گھنٹے کے وقفے پر پلائیں',
          'بچھڑا کھڑا نہ ہو سکے تو ڈاکٹر کی ڈرپ',
          'بیکٹیریا یا خون کے انفیکشن کی صورت میں صرف ڈاکٹر کے معائنے سے دوا',
        ],
        ps: [
          'وترنري ORS (په شیدو کې یې مه ګډوئ، له شیدو ۲ ساعته جلا یې ورکړئ)',
          'که خوسکی نشي درېدلی نو د ډاکټر لخوا سیروم',
          'یوازې د تشخیص وروسته د ډاکټر په مشوره درمل',
        ],
      },
      supportiveCare: {
        en: [
          'Keep calves warm with dry straw and drafts blocked',
          'Continue small frequent milk feeds (unless vet advises brief pause) alongside separate ORS feeds',
        ],
        ur: [
          'بچھڑے کو خشک بھوسے اور گرم جگہ میں رکھیں',
          'تھوڑا تھوڑا دودھ اور الگ اوقات میں ORS پلاتے رہیں',
        ],
        ps: [
          'خوسکی پر وچ بستر ګرم وساتئ',
          'لږې لږې شیدې او په جلا وخت کې ORS ورکوئ',
        ],
      },
      isolationRequirements: {
        en: 'Isolate scouring calves immediately, feed healthy calves FIRST and sick calves LAST, and wash hands thoroughly (zoonotic protection).',
        ur: 'دست والے بچھڑے کو الگ رکھیں، پہلے صحت مند بچھڑوں کو دودھ پلائیں، اور کام کے بعد صابن سے ہاتھ دھوئیں۔',
        ps: 'ناروغه خوسکی جلا کړئ، لومړی روغو خوسکیو ته شیدې ورکړئ او لاسونه په صابون ومینځئ.',
      },
      recoveryMonitoring: {
        en: 'Check hydration, ear warmth, and stool consistency every 6 hours.',
        ur: 'ہر 6 گھنٹے بعد آنکھوں، کانوں کی گرمی اور دست کی کیفیت دیکھیں۔',
        ps: 'هر ۶ ساعته سترګې، د غوږونو تودوخه او اسهال وګورئ.',
      },
      preventionGuidance: {
        en: 'Feed 3–4 liters of clean quality colostrum within the first 2–4 hours of birth; sanitize feeding equipment daily.',
        ur: 'پیدائش کے پہلے 2 سے 4 گھنٹوں میں صاف بوہلی (کولوسٹرم) پلائیں اور برتن روزانہ گرم پانی سے دھوئیں۔',
        ps: 'تر زیږون وروسته په لومړیو ۲-۴ ساعتونو کې پاک ورږه ورکړئ او لوښي هره ورځ ومینځئ.',
      },
      withdrawalPeriodNote: {
        en: 'Calves treated with antibiotics must not enter meat supply until withdrawal time expires.',
        ur: 'اگر اینٹی بایوٹک استعمال ہوئی ہو تو مقررہ حفاظتی وقفے کا خیال رکھیں۔',
        ps: 'که انټي بیوټیک ورکړل شوي وي، د غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: [
        'Adequate colostrum within 2 hours of birth',
        'Clean, dry individual calf pens and sanitized buckets',
        'Vaccinate pregnant cows before calving if advised by farm vet',
      ],
      ur: [
        'پیدائش کے 2 گھنٹے کے اندر بھرپور بوہلی',
        'صاف خشک جگہ اور جراثیم کش برتن',
        'ڈاکٹر کے مشورے سے گائے کی زچگی سے پہلے ویکسینیشن',
      ],
      ps: [
        'تر زیږون وروسته په ۲ ساعتونو کې کافي ورږه',
        'پاک وچ ځای او ضدعفوني لوښي',
        'د ډاکټر په مشوره د امیندوارو غواګانو واکسین',
      ],
    },
    vaccinationInfo: {
      en: 'Dam vaccines (Rotavirus/Coronavirus/E. coli) given to pregnant cows 4–8 weeks before calving boost protective antibodies in colostrum.',
      ur: 'زچگی سے 4 سے 8 ہفتے پہلے گائے کو ویکسین لگوانے سے بوہلی میں حفاظتی طاقت بڑھ جاتی ہے۔',
      ps: 'تر لنګون ۴-۸ اونۍ مخکې غوا ته واکسین ورکول په ورږه کې معافیت زیاتوي.',
    },
    whenToContactVet: {
      en: [
        'Immediately if calf cannot stand, refuses to suckle, has sunken eyes, cold ears, or blood in diarrhea',
      ],
      ur: [
        'اگر بچھڑا کھڑا نہ ہو سکے، دودھ نہ پیے، آنکھیں دھنسی ہوں یا دست میں خون آئے تو فوراً',
      ],
      ps: [
        'که خوسکی پورته نشي، شیدې ونه څښي، سترګې دننه لاړې شي یا په اسهال کې وینه وي سمدستي',
      ],
    },
    complications: {
      en: ['Fatal dehydration and metabolic acidosis', 'Septicemia and joint ill', 'Human cryptosporidiosis/salmonellosis'],
      ur: ['پانی کی کمی سے موت', 'خون میں زہر پھیلنا', 'انسانوں میں پیٹ کا انفیکشن'],
      ps: ['د اوبو کمښت له امله مړینه', 'د وینې انتان', 'انسانانو ته د اسهال انتان'],
    },
    searchKeywords: ['calf diarrhea', 'scours', 'dehydration', 'watery stool', 'calves', 'بچھڑے دست', 'خوسکی اسهال'],
  },
  {
    id: 'cattle-pneumonia',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'calves'],
    organSystem: 'respiratory',
    severity: 'high',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/hero_veterinary_care_1797010143266.jpg',
    published: true,
    name: {
      en: 'Pneumonia (Bovine Respiratory Disease)',
      ur: 'نمونیا (پھیپھڑوں کا انفیکشن)',
      ps: 'سینه بغل / نمونیا (د سږو انتان)',
    },
    shortExplanation: {
      en: 'Lung infection in cattle, buffaloes, and calves causing fever, coughing, nasal discharge, and labored breathing.',
      ur: 'پھیپھڑوں کا انفیکشن جو بخار، کھانسی، ناک سے رطوبت اور تیز یا مشکل سانس لینے کا سبب بنتا ہے۔',
      ps: 'د سږو انتان دی چې تبه، ټوخی، د پزې اوبه او سخته ساه رامنځته کوي.',
    },
    introduction: {
      en: 'Bovine Pneumonia (often called Shipping Fever or Bovine Respiratory Disease) frequently follows cold drafts, transport stress, damp barns, or viral respiratory infections.',
      ur: 'مویشیوں اور بچھڑوں میں نمونیا عموماً ٹھنڈی ہوا، گیلے باڑے، سفر کے دباؤ یا وائرل نزلے کے بعد جراثیم کے حملے سے ہوتا ہے۔',
      ps: 'په غواګانو او خوسکیو کې نمونیا عموماً د یخنۍ، لوند ځای، سفر فشار یا ویروسي زکام وروسته رامنځته کیږي.',
    },
    causes: {
      en: [
        'Combined viral (IBR, BRSV, PI3) and bacterial (Mannheimia, Pasteurella, Mycoplasma) infection',
        'Poor barn ventilation, ammonia buildup, cold drafts, and overcrowding',
      ],
      ur: [
        'وائرس اور بیکٹیریا کا مشترکہ حملہ',
        'باڑے میں ہوا کا بند ہونا، نمی، ٹھنڈی ہوائیں اور بھیڑ',
      ],
      ps: [
        'د ویروس او باکتریا ګډ انتان',
        'په غوجل کې د هوا نشتوالی، لوندوالی او یخ باد',
      ],
    },
    symptoms: {
      en: [
        'Fever (40°C+) and dullness, drooping ears',
        'Dry or moist cough and thick nasal discharge',
        'Rapid shallow breathing or open-mouth panting with extended head',
      ],
      ur: [
        'تیز بخار، سستی اور لٹکے ہوئے کان',
        'کھانسی اور ناک سے گاڑھا مواد آنا',
        'تیز اور مشکل سانس، گردن آگے پھیلانا',
      ],
      ps: [
        'تبه، سستي او ځوړند غوږونه',
        'ټوخی او له پزې غټې اوبه',
        'چټکه ساه او د سر مخکې غځول',
      ],
    },
    earlyWarningSigns: {
      en: ['Watery nasal discharge, occasional cough, fever, and lagging behind feed bunk'],
      ur: ['ناک سے ہلکا پانی، کھانسی اور چارہ کم کھانا'],
      ps: ['له پزې اوبه، لږ ټوخی او کم خوراک'],
    },
    transmission: {
      en: 'Respiratory droplets in poorly ventilated barns and shared water troughs.',
      ur: 'بند باڑوں میں سانس اور ناک کی رطوبت سے پھیلتا ہے۔',
      ps: 'په بندو غوجلونو کې د تنفسي څاڅکو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary stethoscope chest auscultation, temperature check, and lung ultrasound/lab swab if chronic'],
      ur: ['ویٹرنری ڈاکٹر کے ذریعے اسٹیتھوسکوپ سے پھیپھڑوں کا معائنہ اور بخار کی جانچ'],
      ps: ['د ډاکټر لخوا د سټیتوسکوپ په مرسته د سږو معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Early veterinary diagnosis and targeted respiratory antibiotic + anti-inflammatory therapy prevent permanent lung scarring.'],
        ur: ['ابتدائی مرحلے میں ڈاکٹر کے معائنے سے پھیپھڑوں کی مخصوص اینٹی بایوٹک اور سوجن کم کرنے والی دوا سے مکمل صحت یابی ممکن ہے۔'],
        ps: ['د ډاکټر لخوا په وخت درملنه د سږو د دایمي زیان مخه نیسي.'],
      },
      medicineCategories: {
        en: [
          'Veterinarian-prescribed respiratory antibiotics strictly upon clinical examination',
          'Anti-inflammatory therapy to reduce lung fever and airway swelling',
        ],
        ur: ['ڈاکٹر کے معائنے کے بعد مخصوص اینٹی بایوٹک', 'پھیپھڑوں کی سوجن اور بخار کم کرنے کی دوا'],
        ps: ['د ډاکټر له کتنې وروسته د سږو انټي بیوټیک', 'د تبې او پړسوب ضد درمل'],
      },
      supportiveCare: {
        en: ['Move to a dry, draft-free, well-ventilated pen; provide warm water and nutritious soft feed'],
        ur: ['خشک، ہوا دار اور ٹھنڈی ہوا سے محفوظ جگہ منتقل کریں؛ تازہ پانی اور اچھی خوراک دیں'],
        ps: ['وچ، هوا داره او له یخ باده خوندي ځای ته یې ولېږدوئ؛ پاکې اوبه او ښه خواړه ورکړئ'],
      },
      isolationRequirements: {
        en: 'Separate coughing calves/cattle from newborn stock.',
        ur: 'کھانستے ہوئے جانوروں کو چھوٹے بچھڑوں سے الگ رکھیں۔',
        ps: 'ټوخي لرونکي څاروي له واړه خوسکیو جلا وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Monitor breathing rate and temperature for 5–7 days; chronic cases take longer.',
        ur: '5 سے 7 دن سانس کی رفتار اور بخار چیک کرتے رہیں۔',
        ps: 'تر ۵-۷ ورځو د ساه چټکتیا او تبه وڅارئ.',
      },
      preventionGuidance: {
        en: 'Improve barn airflow without cold drafts, dry bedding, and calf respiratory vaccination.',
        ur: 'باڑے میں تازہ ہوا کا انتظام، خشک بستر اور ویکسینیشن۔',
        ps: 'په غوجل کې د پاکې هوا نظام، وچ بستر او واکسین.',
      },
      withdrawalPeriodNote: {
        en: 'Follow exact meat and milk withdrawal days on prescribed antibiotics.',
        ur: 'تجویز کردہ ادویات کے دودھ اور گوشت کے وقفے پر عمل کریں۔',
        ps: 'د انټي بیوټیکونو د شیدو او غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Ventilated dry housing', 'Adequate colostrum at birth', 'Prevent overcrowding'],
      ur: ['ہوا دار خشک باڑہ', 'پیدائش پر بوہلی', 'بھیڑ بھاڑ سے بچاؤ'],
      ps: ['هوا داره وچ ځای', 'په زیږون کې ورږه', 'د ګڼې ګوڼې مخنیوی'],
    },
    vaccinationInfo: {
      en: 'Respiratory viral/bacterial vaccines available for high-risk dairy calf units via veterinarian.',
      ur: 'بڑے ڈیری فارمز میں بچھڑوں کے لیے سانس کی ویکسین ڈاکٹر کے مشورے سے دی جاتی ہے۔',
      ps: 'په لویو فارمونو کې د ډاکټر په مشوره د سږو واکسین تطبیق کیږي.',
    },
    whenToContactVet: {
      en: ['If animal has fever, persistent cough, rapid breathing, or refuses feed'],
      ur: ['بخار، مسلسل کھانسی، تیز سانس یا چارہ چھوڑنے پر فوراً'],
      ps: ['د تبې، پرله پسې ټوخي یا چټکې ساه په صورت کې سمدستي'],
    },
    complications: {
      en: ['Chronic lung abscesses, stunted calf growth, fatal respiratory failure'],
      ur: ['پھیپھڑوں میں پھوڑے، بچھڑے کی نشوونما رک جانا اور موت'],
      ps: ['په سږو کې پیپ، د ودې درېدل او مړینه'],
    },
    searchKeywords: ['pneumonia', 'cough', 'breathing', 'nasal discharge', 'calves', 'نمونیا', 'سینه بغل'],
  },
  {
    id: 'cattle-worm-infestations',
    primaryCategory: 'cattle',
    categories: ['cattle', 'buffaloes', 'calves'],
    organSystem: 'parasitic',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: {
      en: 'Worm Infestations (GI Worms & Liver Fluke)',
      ur: 'پیٹ اور جگر کے کیڑے',
      ps: 'د خېټې او ځیګر چینجي',
    },
    shortExplanation: {
      en: 'Internal roundworms and liver flukes causing poor weight gain, dull rough coat, diarrhea, anemia, and bottle jaw swelling.',
      ur: 'معدے اور جگر کے کیڑے جو کمزوری، کھردری کھال، پتلے دست، خون کی کمی اور جبڑے کے نیچے سوجن پیدا کرتے ہیں۔',
      ps: 'د معدې او ځیګر چینجي چې ډنګروالی، خراب ویښتان، اسهال، کم خوني او تر زامې لاندې پړسوب راولي.',
    },
    introduction: {
      en: 'Internal parasites (gastrointestinal roundworms and Fasciola liver flukes) silently drain productivity from cattle and buffaloes—especially grazing herds near marshy canals.',
      ur: 'اندرونی کیڑے (پیٹ کے کیڑے اور جگر کے کیڑے / لیور فلوک) جانوروں کا خون اور غذائیت چوس کر دودھ اور گوشت کی پیداوار کم کر دیتے ہیں، خاص طور پر ندی نالوں کے قریب چرنے والے جانوروں میں۔',
      ps: 'داخلي چینجي د څارویو وینه او خواړه خوري او د شیدو او غوښې تولید کموي، په ځانګړي ډول په لندو سیمو کې.',
    },
    causes: {
      en: ['Roundworms (Haemonchus, Ostertagia, Toxocara in calves) and Liver Flukes (Fasciola)', 'Grazing damp marshy pastures with snails or contaminated grass'],
      ur: ['گول کیڑے اور جگر کے کیڑے', 'گیلی چراگاہوں میں چرنا جہاں گھونگھے موجود ہوں'],
      ps: ['ګرد چینجي او د ځیګر چینجي', 'په لندو څړځایونو کې څرېدل'],
    },
    symptoms: {
      en: [
        'Rough staring hair coat and poor body condition despite eating',
        'Chronic watery diarrhea and pale eyelids (anemia)',
        'Soft fluid swelling under the jaw ("bottle jaw")',
        'Pot-bellied appearance in young calves',
      ],
      ur: [
        'چارہ کھانے کے باوجود کمزوری اور کھردرے بال',
        'مسلسل پتلا گوبر اور آنکھوں میں خون کی کمی (سفیدی)',
        'جبڑے کے نیچے نرم پانی بھری سوجن (بوٹل جا)',
        'بچھڑوں کا پیٹ پھولنا',
      ],
      ps: [
        'سره له خوراکه ډنګروالی او خراب ویښتان',
        'دوامداره اسهال او سپینې سترګې',
        'تر زامې لاندې نرم پړسوب',
        'په خوسکیو کې لویه خېټه',
      ],
    },
    earlyWarningSigns: {
      en: ['Lowered milk yield, dull coat, and soft manure'],
      ur: ['دودھ میں ہلکی کمی، بے رونق کھال اور نرم گوبر'],
      ps: ['د شیدو کمېدل، بې رنګه ویښتان او نرم خوشايي'],
    },
    transmission: {
      en: 'Eggs pass in dung onto pasture; larvae/metacercariae are eaten during grazing or via marsh grass.',
      ur: 'انڈے گوبر کے ذریعے چراگاہ میں پھیلتے ہیں اور گھاس کے ساتھ جانور کے پیٹ میں چلے جاتے ہیں۔',
      ps: 'هګۍ په خوشايي کې وځي او له واښو سره بېرته خوړل کیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary fecal egg count (FEC) and sedimentation test for liver fluke eggs'],
      ur: ['گوبر کا لیبارٹری معائنہ (Fecal Egg Count)'],
      ps: ['د خوشايي لابراتواري معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Targeted deworming selected by a veterinarian based on fecal testing (roundworms vs liver flukes require different compounds and pregnancy precautions).'],
        ur: ['گوبر کے ٹیسٹ کے مطابق ڈاکٹر پیٹ کے کیڑوں یا جگر کے کیڑوں کی مناسب دوا تجویز کرتا ہے (حاملہ جانوروں کے لیے احتیاط ضروری ہے)۔'],
        ps: ['د خوشايي معاینې پر بنسټ ډاکټر مناسب چنجي ضد درمل ورکوي (د امیندوارو څارویو احتیاط اړین دی).'],
      },
      medicineCategories: {
        en: [
          'Veterinary anthelmintics (roundworm vs flukicide agents selected per diagnosis and pregnancy safety)',
          'Mineral, vitamin B12, and liver tonic supportive nutrition',
        ],
        ur: ['تشخیص اور حمل کی حفاظت کے مطابق پیٹ یا جگر کے کیڑوں کی دوا', 'منرل، وٹامن اور لیور ٹانک'],
        ps: ['د تشخیص او حمل خوندیتوب مطابق چنجي ضد درمل', 'منرالونه، ویټامینونه او د ځیګر مقوي توکي'],
      },
      supportiveCare: {
        en: ['Provide balanced protein/mineral ration to help rebuild blood and weight'],
        ur: ['خون اور وزن بحال کرنے کے لیے متوازن پروٹین اور منرل خوراک دیں'],
        ps: ['د وینې او وزن بیا رغونې لپاره متوازن خواړه ورکړئ'],
      },
      isolationRequirements: {
        en: 'Keep treated animals off wet marshy pastures for 24–48 hours when possible and rotate pastures.',
        ur: 'دوا دینے کے بعد ممکن ہو تو گیلی چراگاہ سے دور رکھیں اور چراگاہ بدلیں۔',
        ps: 'تر درملنې وروسته له لندو څړځایونو لرې وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Repeat fecal check 14 days after deworming to confirm effectiveness.',
        ur: '14 دن بعد دوبارہ گوبر ٹیسٹ کروائیں تاکہ دوا کا اثر یقینی ہو سکے۔',
        ps: '۱۴ ورځې وروسته بیا خوشايي معاینه کړئ.',
      },
      preventionGuidance: {
        en: 'Strategic seasonal deworming (pre- and post-monsoon) guided by fecal testing; avoid deworming calves blindly with unsafe adult doses.',
        ur: 'برسات سے پہلے اور بعد میں ڈاکٹر کے مشورے سے حفاظتی کرم کش دوا؛ وزن کے مطابق درست خوراک۔',
        ps: 'د باران موسم مخکې او وروسته منظم وقايوي درملنه د وزن له مخې.',
      },
      withdrawalPeriodNote: {
        en: 'Always verify milk and meat withdrawal period for the specific dewormer used (some flukicides have long milk restrictions).',
        ur: 'کرم کش ادویات کے بعد دودھ اور گوشت کے استعمال کا مقررہ وقفہ لازمی دیکھیں۔',
        ps: 'د کارول شوي چنجي ضد درمل د شیدو او غوښې انتظار موده حتماً وګورئ.',
      },
    },
    preventionMethods: {
      en: ['Avoid marsh/snail-infested water grazing', 'Rotate pastures', 'De-worm calves at vet-scheduled intervals'],
      ur: ['کیچڑ اور گھونگھوں والے پانی سے بچاؤ', 'چراگاہوں کی تبدیلی', 'بچھڑوں کی بروقت کرم کشی'],
      ps: ['له لندو سیمو ډډه کول', 'د څړځای بدلول', 'د خوسکیو منظم چنجي ضد درملنه'],
    },
    vaccinationInfo: {
      en: 'No vaccine; prevented via hygiene, pasture management, and strategic deworming.',
      ur: 'ویکسین نہیں؛ صفائی اور بروقت کرم کشی سے بچاؤ ہوتا ہے۔',
      ps: 'واکسین نلري؛ د پاکوالي او چنجي ضد درملنې له لارې کنټرول کیږي.',
    },
    whenToContactVet: {
      en: ['When animals show bottle jaw, pale eyes, chronic diarrhea, or before deworming pregnant stock'],
      ur: ['جبڑے کے نیچے سوجن، سفید آنکھیں، مسلسل دست یا حاملہ جانور کو دوا دینے سے پہلے'],
      ps: ['د زامې لاندې پړسوب، سپینو سترګو یا د امیندواره څاروي د درملنې مخکې'],
    },
    complications: {
      en: ['Severe liver damage, extreme anemia, stunted growth, death'],
      ur: ['جگر کی خرابی، شدید خون کی کمی اور نشوونما رک جانا'],
      ps: ['د ځیګر زیان، سخته کم خوني او مړینه'],
    },
    searchKeywords: ['worms', 'liver fluke', 'bottle jaw', 'pot belly', 'weight loss', 'pale', 'کیڑے', 'چینجي'],
  },
  {
    id: 'navel-ill-calves',
    primaryCategory: 'calves',
    categories: ['calves', 'cattle', 'buffaloes'],
    organSystem: 'systemic',
    severity: 'high',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/hero_veterinary_care_1797010143266.jpg',
    published: true,
    name: {
      en: 'Navel Ill & Joint Ill (Calves)',
      ur: 'ناف اور جوڑوں کا انفیکشن (بچھڑوں میں)',
      ps: 'د نوم او بندونو انتان (په خوسکیو کې)',
    },
    shortExplanation: {
      en: 'Bacterial infection entering the wet umbilical cord right after birth, causing swollen painful navel and hot swollen leg joints.',
      ur: 'پیدائش کے فوراً بعد گلی ناف سے جراثیم داخل ہونے کا مرض جس سے ناف اور ٹانگوں کے جوڑ سوج جاتے ہیں۔',
      ps: 'تر زیږون سمدستي وروسته د لوند نوم له لارې باکتریایي انتان دی چې نوم او د پښو بندونه پړسوي.',
    },
    introduction: {
      en: 'Navel Ill (Omphalophlebitis) occurs in newborn calves, kids, and lambs born in dirty pens when the fresh umbilical cord is not disinfected immediately.',
      ur: 'نوزائیدہ بچھڑوں میں گندی جگہ پیدائش اور ناف پر ٹنکچر آیوڈین نہ لگانے سے ناف اور جوڑوں کا شدید انفیکشن ہو جاتا ہے۔',
      ps: 'په نوي زیږیدلي خوسکي کې په چټل ځای کې زیږیدل او د نوم نه ضدعفوني کول د نوم او بندونو انتان رامنځته کوي.',
    },
    causes: {
      en: ['Bacteria entering un-disinfected wet umbilical stump at birth', 'Lack of colostrum immunity'],
      ur: ['پیدائش کے وقت ناف کو جراثیم کش محلول سے صاف نہ کرنا', 'بوہلی کی کمی'],
      ps: ['په زیږون کې د نوم نه ضدعفوني کول', 'د ورږې کمښت'],
    },
    symptoms: {
      en: [
        'Swollen, warm, painful, or pus-oozing navel cord',
        'Fever, reluctance to stand or suckle',
        'Swollen, hot, painful knee or hock joints (Joint Ill) 1–2 weeks after birth',
      ],
      ur: [
        'ناف کا سوجنا، گرم ہونا یا اس سے پیپ آنا',
        'بخار اور دودھ نہ پینا',
        'پیدائش کے 1 سے 2 ہفتے بعد گھٹنوں یا جوڑوں میں گرم سوجن',
      ],
      ps: [
        'پړسېدلی، ګرم یا پیپ لرونکی نوم',
        'تبه او شیدې نه څښل',
        'له ۱-۲ اونیو وروسته د بندونو پړسوب او درد',
      ],
    },
    earlyWarningSigns: {
      en: ['Thickened painful navel, licking navel, slight limp, or fever in week 1'],
      ur: ['پہلے ہفتے میں ناف کا موٹا یا دردناک ہونا اور ہلکا لنگڑا پن'],
      ps: ['په لومړۍ اونۍ کې د نوم پړسوب او لږ ګوډوالی'],
    },
    transmission: {
      en: 'Acquired directly from contaminated calving floor.',
      ur: 'گندے فرش اور بستر سے لگتا ہے۔',
      ps: 'له چټل بستر څخه اخیستل کیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary palpation of umbilical stump and joints'],
      ur: ['ڈاکٹر کے ذریعے ناف اور جوڑوں کا معائنہ'],
      ps: ['د ډاکټر لخوا د نوم او بندونو معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Requires prompt veterinary antibiotic course and local navel antiseptic care; advanced abscesses may need vet drainage.'],
        ur: ['ڈاکٹر کی تجویز کردہ اینٹی بایوٹک اور ناف کی صفائی ضروری ہے؛ پیپ جمع ہونے پر ڈاکٹر پھوڑا صاف کرتا ہے۔'],
        ps: ['سمدستي د ډاکټر په مشوره انټي بیوټیک او د نوم ضدعفوني پاملرنه اړینه ده.'],
      },
      medicineCategories: {
        en: ['Vet-prescribed systemic antibiotics and pain relief', 'Antiseptic navel washes'],
        ur: ['ڈاکٹر کی تجویز کردہ اینٹی بایوٹک اور درد کی دوا', 'جراثیم کش محلول'],
        ps: ['د ډاکټر انټي بیوټیک او د درد درمل', 'ضدعفوني محلول'],
      },
      supportiveCare: {
        en: ['Keep calf on clean dry straw and assist nursing if joints hurt'],
        ur: ['صاف خشک بستر دیں اور دودھ پلانے میں مدد کریں'],
        ps: ['پاک وچ بستر برابر کړئ او د شیدو څښلو کې مرسته وکړئ'],
      },
      isolationRequirements: {
        en: 'Clean and disinfect the maternity pen before every calving.',
        ur: 'ہر زچگی سے پہلے باڑہ صاف کریں۔',
        ps: 'تر هر زیږون مخکې ځای پاک کړئ.',
      },
      recoveryMonitoring: {
        en: 'Watch joint swelling and appetite over 10–14 days.',
        ur: '10 سے 14 دن جوڑوں کی سوجن اور بھوک پر نظر رکھیں۔',
        ps: 'تر ۱۰-۱۴ ورځو بندونه او اشتها وڅارئ.',
      },
      preventionGuidance: {
        en: 'Dip the fresh navel cord in 7% tincture of iodine immediately after birth and feed colostrum within 2 hours.',
        ur: 'پیدائش کے فوراً بعد ناف کو 7% ٹنکچر آیوڈین میں ڈبوئیں اور 2 گھنٹے کے اندر بوہلی پلائیں۔',
        ps: 'تر زیږون سمدستي وروسته نوم په ۷٪ ایوډین کې ډوب کړئ او په ۲ ساعتونو کې ورږه ورکړئ.',
      },
      withdrawalPeriodNote: {
        en: 'Observe antibiotic withdrawal guidelines if applicable.',
        ur: 'ادویات کے حفاظتی وقفے کا خیال رکھیں۔',
        ps: 'د درملو انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Clean calving area', 'Immediate iodine navel dip', 'Early colostrum feeding'],
      ur: ['صاف زچگی کی جگہ', 'پیدائش پر آیوڈین ڈپ', 'بروقت بوہلی'],
      ps: ['پاک د زیږون ځای', 'سمدستي ایوډین لګول', 'ژر ورږه ورکول'],
    },
    vaccinationInfo: {
      en: 'Prevented by hygiene and colostrum, not vaccination.',
      ur: 'صفائی اور بوہلی سے بچاؤ ہوتا ہے۔',
      ps: 'د پاکوالي او ورږې له لارې مخنیوی کیږي.',
    },
    whenToContactVet: {
      en: ['Whenever a newborn calf has a swollen navel, pus, fever, or swollen leg joints'],
      ur: ['نوزائیدہ بچھڑے کی ناف یا جوڑ سوجے ہوں تو فوراً'],
      ps: ['که د نوي خوسکي نوم یا بندونه پړسېدلي وي سمدستي'],
    },
    complications: {
      en: ['Internal liver abscess, chronic arthritis, septicemia'],
      ur: ['جگر میں پھوڑا، جوڑوں کی دائمی خرابی اور خون کا زہر'],
      ps: ['د ځیګر دانه، مزمن بندونو درد او د وینې انتان'],
    },
    searchKeywords: ['navel ill', 'joint ill', 'calves', 'umbilical', 'swollen joint', 'ناف', 'بچھڑا'],
  },
];
