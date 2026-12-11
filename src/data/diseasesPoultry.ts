import { DiseaseRecord } from '../types/vet';

export const POULTRY_DISEASES: DiseaseRecord[] = [
  {
    id: 'newcastle-disease-ranikhet',
    primaryCategory: 'poultry',
    categories: ['poultry'],
    organSystem: 'neurological',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_poultry_flock_1797010140747.jpg',
    published: true,
    name: {
      en: 'Newcastle Disease (Ranikhet)',
      ur: 'رانی کھیت (نیوکاسل بیماری)',
      ps: 'د چرګانو راني کھیت (Newcastle Disease)',
    },
    shortExplanation: {
      en: 'Devastating viral poultry disease causing gasping, greenish watery diarrhea, twisted necks, wing paralysis, and sudden high flock mortality.',
      ur: 'مرغیوں کی خطرناک وائرل بیماری جس میں سانس کی تکلیف، سبز پتلی بیٹ، گردن مڑ جانا اور اچانک بڑی تعداد میں ہلاکتیں ہوتی ہیں۔',
      ps: 'د چرګانو ډېره خطرناکه ویروسي ناروغي ده چې ساه بندي، شین اسهال، د غاړې تاوېدل او ناڅاپي مړینه راولي.',
    },
    introduction: {
      en: 'Newcastle Disease (locally known as Ranikhet) is a contagious paramyxovirus affecting chickens, pigeons, and backyard birds. Unvaccinated flocks can suffer up to 100% losses.',
      ur: 'رانی کھیت مرغیوں اور پرندوں کی سب سے مشہور اور خطرناک وائرل بیماری ہے۔ ویکسین نہ ہونے پر پورے فارم کی مرغیاں مر سکتی ہیں۔',
      ps: 'راني کھیت د چرګانو او الوتونکو تر ټولو خطرناکه ویروسي ناروغي ده چې پرته له واکسینه ټوله رمه له منځه وړلی شي.',
    },
    causes: {
      en: ['Avian Paramyxovirus type 1 (APMV-1)', 'Wild birds, contaminated shoes/crates, unvaccinated flock additions'],
      ur: ['ایوین پیرامیکسو وائرس', 'جنگلی پرندے، گندے پنجرے یا نئے غیر واکسین شدہ پرندے'],
      ps: ['Avian Paramyxovirus ویروس', 'وحشي مرغان، ککړ قفسونه او بې واکسینه چرګان'],
    },
    symptoms: {
      en: [
        'Gasping, coughing, and gurgling breathing sounds',
        'Bright green watery diarrhea and sudden drop in egg production',
        'Twisted neck (torticollis), drooping wings, and leg paralysis',
        'High sudden deaths across the poultry shed',
      ],
      ur: [
        'سانس لینے میں گھٹن، کھانسی اور گلے سے آواز آنا',
        'سبز رنگ کی پتلی بیٹ اور انڈوں کی پیداوار اچانک بند ہونا',
        'گردن مڑ جانا، پر لٹک جانا اور ٹانگوں کا فالج',
        'شیڈ میں اچانک زیادہ اموات',
      ],
      ps: [
        'ساه بندي، ټوخی او د ستوني خراړی',
        'شین اوبلن اسهال او د هګیو کمېدل',
        'د غاړې تاوېدل، د وزرونو ځوړندېدل او فلج',
        'په فارم کې چټکه مړینه',
      ],
    },
    earlyWarningSigns: {
      en: ['Drop in feed/water intake, ruffled feathers, soft-shelled eggs, and mild sneezing'],
      ur: ['دانہ پانی کم کھانا، پر پھلانا، نرم چھلکے کے انڈے اور چھینکیں'],
      ps: ['کم خوراک، پړسېدلي بڼکې، نرم پوټکي هګۍ او پرنجی'],
    },
    transmission: {
      en: 'Airborne respiratory droplets, droppings, contaminated egg trays, shoes, and wild birds.',
      ur: 'سانس، بیٹ، انڈوں کی ٹرے، جوتوں اور جنگلی پرندوں سے تیزی سے پھیلتی ہے۔',
      ps: 'د تنفسي څاڅکو، فضله موادو، بوټانو او وحشي مرغانو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary flock post-mortem and PCR/serology testing (must rule out Avian Influenza)'],
      ur: ['ویٹرنری پوسٹ مارٹم اور لیبارٹری ٹیسٹ (برڈ فلو سے فرق یقینی بنانا ضروری ہے)'],
      ps: ['وترنري معاینه او لابراتواري ټیسټ (د مرغیو فلو سره یې توپیر اړین دی)'],
    },
    treatmentInfo: {
      approaches: {
        en: ['No specific antiviral cure exists. Management focuses on strict biosecurity, supportive electrolytes/vitamins, veterinary assessment to distinguish from Avian Influenza, and emergency flock vaccination of unaffected sheds where advised.'],
        ur: ['وائرس کی کوئی دوا نہیں۔ برڈ فلو سے فرق کی تصدیق، سخت بائیو سیکیورٹی، وٹامن/الیکٹرولائٹس اور ڈاکٹر کے مشورے پر باقی شیڈز کی ویکسینیشن کی جاتی ہے۔'],
        ps: ['مستقیم درمل نشته. له مرغیو فلو څخه توپیر، سخت حفظ الصحه، ویټامینونه او د ډاکټر په مشوره د نورو خونو واکسین کیږي.'],
      },
      medicineCategories: {
        en: [
          'Oral vitamins (E, C, B-complex) and electrolytes to support immunity and hydration',
          'Vet-prescribed supportive therapy ONLY if secondary bacterial respiratory infection is confirmed',
        ],
        ur: ['قوت مدافعت کے لیے وٹامن اور الیکٹرولائٹس', 'ثانوی انفیکشن پر صرف ڈاکٹر کے مشورے سے دوا'],
        ps: ['ویټامینونه او الکترولایټونه', 'د ثانوي انتان لپاره یوازې د ډاکټر درمل'],
      },
      supportiveCare: {
        en: ['Keep shed warm, clean, and well-ventilated; provide easy access to fresh water'],
        ur: ['شیڈ کو گرم، صاف اور ہوا دار رکھیں اور صاف پانی دیں'],
        ps: ['خونه ګرمه، پاکه او هوا داره وساتئ'],
      },
      isolationRequirements: {
        en: 'Strict biosecurity lock—stop bird/egg/crate movement immediately; wear dedicated boots/clothes.',
        ur: 'فارم سے پرندوں، انڈوں اور کریٹس کی نقل و حرکت فوراً بند کریں اور جوتے الگ رکھیں۔',
        ps: 'د چرګانو او هګیو انتقال سمدستي بند کړئ او جلا بوټان وکاروئ.',
      },
      recoveryMonitoring: {
        en: 'Track daily mortality and water intake; nervous signs (twisted neck) rarely resolve fully.',
        ur: 'روزانہ اموات اور پانی پینے کی مقدار ریکارڈ کریں۔',
        ps: 'هره ورځ مړینه او د اوبو څښل وڅارئ.',
      },
      preventionGuidance: {
        en: 'Follow strict Newcastle vaccination schedule (eye drop/drinking water Lasota/Mukteswar per poultry vet) and all-in/all-out biosecurity.',
        ur: 'بروقت رانی کھیت ویکسین شیڈول اور سخت بائیو سیکیورٹی پر عمل کریں۔',
        ps: 'د راني کھیت منظم واکسین مهالویش او کلک حفظ الصحه مراعات کړئ.',
      },
      withdrawalPeriodNote: {
        en: 'Do not sell sick birds into live markets; observe withdrawal periods if supportive meds were used.',
        ur: 'بیمار مرغیاں منڈی میں فروخت نہ کریں۔',
        ps: 'ناروغه چرګان بازار ته مه وړئ.',
      },
    },
    preventionMethods: {
      en: ['Scheduled ND vaccination', 'Footbath disinfectants at shed doors', 'Keep wild birds and visitors out'],
      ur: ['باقاعدہ ویکسینیشن', 'دروازے پر جراثیم کش فٹ باتھ', 'جنگلی پرندوں اور غیر متعلقہ افراد کا داخلہ بند'],
      ps: ['منظم واکسین', 'په دروازه کې ضدعفوني حوض', 'د وحشي مرغانو مخنیوی'],
    },
    vaccinationInfo: {
      en: 'Chicks typically receive ND vaccine in week 1 (e.g. Hitchner B1/LaSota), boosted at week 3–4, and periodic boosters in layers.',
      ur: 'چوزوں کو پہلے ہفتے، پھر تیسرے چوتھے ہفتے اور انڈے والی مرغیوں میں باقاعدہ بوسٹر ویکسین دی جاتی ہے۔',
      ps: 'چرګوړو ته په لومړۍ اونۍ، بیا ۳-۴ اونۍ او په هګۍ اچوونکو چرګانو کې منظم واکسین ورکول کیږي.',
    },
    whenToContactVet: {
      en: ['Immediately on sudden poultry mortality, gasping, green diarrhea, or twisted necks'],
      ur: ['مرغیوں میں اچانک اموات، سبز بیٹ، سانس کی تکلیف یا گردن مڑنے پر فوراً'],
      ps: ['د ناڅاپي مړینې، شین اسهال، ساه بندۍ یا تاوېدلې غاړې پر مهال سمدستي'],
    },
    complications: {
      en: ['Up to 90–100% mortality in unvaccinated flocks', 'Permanent egg drop'],
      ur: ['90 سے 100 فیصد تک ہلاکتیں', 'انڈوں کی پیداوار کی تباہی'],
      ps: ['۹۰-۱۰۰ سلنه مړینه', 'د هګیو د تولید درېدل'],
    },
    searchKeywords: ['newcastle', 'ranikhet', 'twisted neck', 'green diarrhea', 'chicken', 'poultry', 'رانی کھیت'],
  },
  {
    id: 'gumboro-ibd',
    primaryCategory: 'poultry',
    categories: ['poultry'],
    organSystem: 'systemic',
    severity: 'high',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_poultry_flock_1797010140747.jpg',
    published: true,
    name: {
      en: 'Infectious Bursal Disease (Gumboro)',
      ur: 'گمبورو (آئی بی ڈی)',
      ps: 'ګمبورو ناروغي (IBD)',
    },
    shortExplanation: {
      en: 'Viral disease of 3–6 week old chicks attacking the immune organ (bursa), causing ruffled feathers, whitish diarrhea, and sudden deaths.',
      ur: '3 سے 6 ہفتے کے چوزوں کی وائرل بیماری جو قوت مدافعت کو ختم کر کے سفید پتلی بیٹ اور ہلاکتوں کا باعث بنتی ہے۔',
      ps: 'د ۳ تر ۶ اونیو چرګوړو ویروسي ناروغي ده چې معافیت له منځه وړي، سپین اسهال او ناڅاپي مړینه راولي.',
    },
    introduction: {
      en: 'Gumboro (IBD) targets young chickens aged 2–6 weeks, destroying their Bursa of Fabricius (immune gland) and leaving survivors vulnerable to other infections.',
      ur: 'گمبورو 2 سے 6 ہفتے کے چوزوں کے مدافعتی غدود (Bursa) کو تباہ کر کے چوزوں کو دیگر بیماریوں کے لیے بے بس کر دیتا ہے۔',
      ps: 'ګمبورو د ۲-۶ اونیو چرګوړو د معافیت غده له منځه وړي او چرګوړي د نورو انتاناتو په وړاندې بې دفاع کوي.',
    },
    causes: {
      en: ['Infectious Bursal Disease Virus (Birnavirus)', 'Contaminated litter from previous infected flocks'],
      ur: ['آئی بی ڈی وائرس', 'پچھلے فلاک کا آلودہ برادہ (لٹر)'],
      ps: ['IBD ویروس', 'له تېر فلاک څخه ککړ بستر'],
    },
    symptoms: {
      en: [
        'Huddling together, ruffled feathers, drooping wings',
        'Whitish, chalky, watery diarrhea and vent pecking',
        'Sudden mortality spike peaking around day 3–4 of outbreak',
      ],
      ur: [
        'چوزوں کا اکٹھے دبک کر بیٹھنا، پر پھلانا',
        'سفید چونے جیسی پتلی بیٹ اور پچھلے حصے کو چونچ مارنا',
        'تیسرے چوتھے دن اموات میں اچانک اضافہ',
      ],
      ps: [
        'د چرګوړو یوځای راټولېدل او پړسېدلي بڼکې',
        'سپین چونه یي اسهال',
        'په ۳-۴ ورځ د مړینې زیاتوالی',
      ],
    },
    earlyWarningSigns: {
      en: ['Chicks reluctant to move, trembling, and soiled vents'],
      ur: ['چوزوں کی سستی اور پچھلے حصے کا گندا ہونا'],
      ps: ['د چرګوړو سستي او چټل شاته برخه'],
    },
    transmission: {
      en: 'Extremely hardy virus survives months in dirty litter, shoes, and mealworms.',
      ur: 'یہ وائرس برادے اور جوتوں میں مہینوں زندہ رہتا ہے۔',
      ps: 'دا ویروس په چټل بستر او بوټانو کې میاشتې ژوندی پاتې کیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary necropsy showing swollen or hemorrhaged bursa of Fabricius and kidney urates'],
      ur: ['ویٹرنری پوسٹ مارٹم میں برسا کی سوجن یا خون جمنا'],
      ps: ['په وترنري معاینه کې د برسا پړسوب یا وینه کیدل'],
    },
    treatmentInfo: {
      approaches: {
        en: ['No antiviral drug; supportive hydration, kidney flushing/electrolytes, and shed warmth reduce losses.'],
        ur: ['وائرس کی کوئی دوا نہیں؛ گردوں کی صفائی، الیکٹرولائٹس اور مناسب درجہ حرارت سے اموات کم کی جا سکتی ہیں۔'],
        ps: ['مستقیم درمل نشته؛ الکترولایټونه، د پښتورګو پاکوونکي توکي او مناسبه تودوخه مرسته کوي.'],
      },
      medicineCategories: {
        en: ['Oral electrolytes and kidney-supportive solutions under poultry vet advice', 'Vitamin E + Selenium for immune support'],
        ur: ['الیکٹرولائٹس اور گردوں کی معاونت کی ادویات', 'وٹامن ای اور سیلینیم'],
        ps: ['الکترولایټونه او د پښتورګو مرستندویه درمل', 'ویټامین E او سیلینیم'],
      },
      supportiveCare: {
        en: ['Maintain warm shed temperature, clean dry litter, and uncrowded drinkers'],
        ur: ['شیڈ کا درجہ حرارت برقرار رکھیں اور صاف پانی مہیا کریں'],
        ps: ['مناسبه تودوخه وساتئ او پاکې اوبه برابر کړئ'],
      },
      isolationRequirements: {
        en: 'Restrict staff movement between houses; deep clean and disinfect thoroughly between flocks.',
        ur: 'شیڈز کے درمیان آمدورفت روکیں اور فلاک نکلنے کے بعد مکمل صفائی و ڈس انفیکشن کریں۔',
        ps: 'د خونو ترمنځ تګ راتګ بند کړئ او تر فارغیدو وروسته یې بشپړ ضدعفوني کړئ.',
      },
      recoveryMonitoring: {
        en: 'Watch mortality curve over 7 days and protect recovering birds from secondary E. coli.',
        ur: '7 دن تک اموات اور سیکنڈری انفیکشن پر نظر رکھیں۔',
        ps: 'تر ۷ ورځو مړینه وڅارئ.',
      },
      preventionGuidance: {
        en: 'Properly timed IBD vaccination (typically day 12–14 and booster per maternal antibody timing) + thorough house disinfection.',
        ur: 'چوزوں کو 12-14 دن پر گمبورو ویکسین اور شیڈ کی بہترین صفائی۔',
        ps: 'په ۱۲-۱۴ ورځ کې منظم IBD واکسین او د خونې پاکوالی.',
      },
      withdrawalPeriodNote: {
        en: 'Observe poultry withdrawal requirements if secondary antimicrobials are prescribed.',
        ur: 'اگر کوئی اینٹی بایوٹک استعمال ہو تو وقفے کا خیال رکھیں۔',
        ps: 'که کوم درمل کارول شوي وي انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Strict disinfection between batches', 'Scheduled IBD vaccination'],
      ur: ['ہر بیچ کے بعد سخت جراثیم کش اسپرے', 'بروقت گمبورو ویکسین'],
      ps: ['د هر دور ترمنځ بشپړ ضدعفوني', 'پر وخت IBD واکسین'],
    },
    vaccinationInfo: {
      en: 'Oral IBD vaccine around day 10–14 and booster day 21–24 per poultry vet.',
      ur: 'عام طور پر 10-14 دن اور بوسٹر 21-24 دن کی عمر میں پلائی جاتی ہے۔',
      ps: 'معمولاً په ۱۰-۱۴ ورځ او بوسټر په ۲۱-۲۴ ورځ کې ورکول کیږي.',
    },
    whenToContactVet: {
      en: ['If 2–6 week chicks huddle, pass chalky white diarrhea, and mortality jumps'],
      ur: ['جب 2 سے 6 ہفتے کے چوزوں میں سفید بیٹ اور اچانک اموات بڑھیں'],
      ps: ['کله چې د ۲-۶ اونیو چرګوړي سپین اسهال ولري او مړینه زیاته شي'],
    },
    complications: {
      en: ['Permanent immunosuppression and poor response to other vaccines'],
      ur: ['قوت مدافعت کا مستقل کمزور ہو جانا'],
      ps: ['د معافیت دایمي کمزوري'],
    },
    searchKeywords: ['gumboro', 'ibd', 'white diarrhea', 'chicks', 'bursa', 'گمبورو'],
  },
  {
    id: 'avian-influenza',
    primaryCategory: 'poultry',
    categories: ['poultry'],
    organSystem: 'systemic',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: true,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_poultry_flock_1797010140747.jpg',
    published: true,
    name: {
      en: 'Avian Influenza (Bird Flu)',
      ur: 'برڈ فلو (ایوین انفلوئنزا)',
      ps: 'د مرغیو فلو (Avian Influenza)',
    },
    shortExplanation: {
      en: 'CRITICAL ZOONOTIC & REPORTABLE viral disease causing sudden massive flock death, purple combs/wattles, facial swelling, and respiratory distress.',
      ur: 'انتہائی خطرناک اور انسانوں کو لگنے والا وائرل مرض جس میں مرغیوں کی کلغی نیلی ہو جاتی ہے، چہرہ سوج جاتا ہے اور اچانک شدید اموات ہوتی ہیں۔',
      ps: 'خورا خطرناکه زونوټیک ناروغي ده چې ناڅاپي ډېره مړینه، نیلي شنه کلغۍ، د مخ پړسوب او ساه بندي راولي.',
    },
    introduction: {
      en: 'Highly Pathogenic Avian Influenza (HPAI) is a severe notifiable viral emergency. Certain strains (such as H5N1) can infect humans through close unprotected contact with sick birds or carcasses. Immediate veterinary and government authority notification is mandatory.',
      ur: 'ہائی پیتھوجینک برڈ فلو ایک ہنگامی اور قابلِ اطلاع مرض ہے۔ اس کی بعض اقسام بیمار پرندوں کے رابطے سے انسانوں کو بھی لگ سکتی ہیں۔ مشتبہ کیس کی صورت میں فوراً ویٹرنری ڈاکٹر اور حکومتی اداروں کو اطلاع دیں۔',
      ps: 'د مرغیو فلو یوه بیړنۍ ساري او انسان ته لیږدېدونکې ناروغي ده. د شک پر مهال سمدستي له وترنري ډاکټر او دولتي چارواکو سره اړیکه اړینه ده.',
    },
    causes: {
      en: ['Influenza A virus (e.g. H5, H7, H9 strains)', 'Contact with migratory wild waterfowl or contaminated live bird markets'],
      ur: ['انفلوئنزا اے وائرس', 'مہاجر آبی پرندوں یا متاثرہ منڈیوں سے پھیلاؤ'],
      ps: ['Influenza A ویروس', 'له وحشي اوبو مرغانو او ککړو بازارونو څخه خپریدل'],
    },
    symptoms: {
      en: [
        'Sudden acute deaths in high numbers without prior warning',
        'Swollen head, eyelids, comb, and wattles turning dark blue/purple',
        'Severe coughing, sneezing, blood-stained nasal discharge, and pinpoint leg hemorrhages',
      ],
      ur: [
        'بغیر کسی علامت کے اچانک بڑی تعداد میں اموات',
        'سر اور آنکھوں کی سوجن، کلغی اور جھالر کا نیلا یا جامنی ہو جانا',
        'شدید کھانسی، ناک سے خون آنا اور ٹانگوں پر سرخ دھبے',
      ],
      ps: [
        'پرته له مخکنیو نښو ناڅاپي پراخه مړینه',
        'د سر او سترګو پړسوب، د کلغۍ نیلي یا بنفش کیدل',
        'سخت ټوخی، له پزې وینه او پر پښو سرې نقطې',
      ],
    },
    earlyWarningSigns: {
      en: ['Sudden sharp drop in water consumption, severe quietness, and sudden death spikes'],
      ur: ['پانی پینے میں اچانک کمی، خاموشی اور اچانک اموات شروع ہونا'],
      ps: ['د اوبو څښلو ناڅاپي کمېدل او ناڅاپي مړینه'],
    },
    transmission: {
      en: 'Respiratory secretions, feces, wild ducks, contaminated vehicles/crates; zoonotic risk to unprotected handlers.',
      ur: 'سانس، بیٹ، جنگلی بطخوں اور گاڑیوں سے پھیلتا ہے؛ بغیر حفاظتی لباس کے انسانوں کو بھی لگ سکتا ہے۔',
      ps: 'د ساه، فضله موادو او ککړو قفسونو له لارې خپریږي؛ انسان ته هم انتقالیږي.',
    },
    diagnosisMethods: {
      en: ['Official laboratory PCR and virus isolation—NEVER handle carcasses bare-handed'],
      ur: ['سرکاری لیبارٹری پی سی آر ٹیسٹ (بغیر دستانوں کے مردہ پرندے نہ چھوئیں)'],
      ps: ['رسمي لابراتواري PCR معاینه (په تشو لاسونو مړي مه لمس کوئ)'],
    },
    treatmentInfo: {
      approaches: {
        en: ['NO home treatment. Suspected HPAI requires IMMEDIATE quarantine, full PPE protection for workers, and reporting to veterinary authorities for official containment.'],
        ur: ['گھریلو علاج ہرگز ممکن نہیں۔ مشتبہ کیس کی صورت میں فوری قرنطینہ، مکمل حفاظتی لباس اور ویٹرنری ڈاکٹر/محکمہ لائیوسٹاک کو اطلاع لازمی ہے۔'],
        ps: ['هېڅ کورنۍ درملنه نشته. سمدستي قرنطین، محافظتي لباس او وترنري چارواکو ته خبر ورکول لازمي دي.'],
      },
      medicineCategories: {
        en: ['Do NOT attempt unapproved treatments on suspected Avian Influenza; contact veterinary authorities immediately'],
        ur: ['مشتبہ برڈ فلو میں خود سے ادویات استعمال نہ کریں؛ فوری سرکاری ویٹرنری مدد لیں'],
        ps: ['په مشکوکو پېښو کې خپل سر درمل مه کاروئ؛ سمدستي ډاکټر ته خبر ورکړئ'],
      },
      supportiveCare: {
        en: ['Protect human health FIRST: wear N95/mask, gloves, goggles; wash and sanitize immediately'],
        ur: ['پہلے انسانی جان کی حفاظت کریں: ماسک، دستانے اور حفاظتی عینک پہنیں اور ہاتھ دھوئیں'],
        ps: ['لومړی انساني روغتیا وساتئ: ماسک او دستکشې واغوندئ'],
      },
      isolationRequirements: {
        en: 'Total farm lockdown. No birds, eggs, manure, or equipment may leave the premises.',
        ur: 'فارم مکمل لاک ڈاؤن کریں؛ کوئی پرندہ، انڈا یا سامان باہر نہ نکالیں۔',
        ps: 'فارم بشپړ بند کړئ؛ هېڅ چرګ، هګۍ یا وسایل بهر مه باسئ.',
      },
      recoveryMonitoring: {
        en: 'Follow official veterinary clearance and prolonged disinfection protocols.',
        ur: 'محکمہ لائیوسٹاک کی ہدایات کے مطابق صفائی اور نگرانی کریں۔',
        ps: 'د وترنري ادارې لارښوونې تعقیب کړئ.',
      },
      preventionGuidance: {
        en: 'Bird-proof netting to keep wild birds out, strict vehicle disinfection, and authorized regional vaccination where permitted.',
        ur: 'جنگلی پرندوں کو روکنے کے لیے جالی لگائیں اور گاڑیوں کی جراثیم کشی یقینی بنائیں۔',
        ps: 'د وحشي مرغانو مخنیوي جالۍ ولګوئ او موټرونه ضدعفوني کړئ.',
      },
      withdrawalPeriodNote: {
        en: 'ZOONOTIC SAFETY: Never slaughter, consume, or sell meat or eggs from sick or suspect flocks.',
        ur: 'انسانی حفاظت: بیمار یا مشتبہ مرغیوں کا گوشت یا انڈے ہرگز استعمال یا فروخت نہ کریں۔',
        ps: 'انساني خوندیتوب: د ناروغه یا مشکوکو چرګانو غوښه او هګۍ هېڅکله مه خورئ او مه پلورئ.',
      },
    },
    preventionMethods: {
      en: ['Wild bird netting', 'Zero live-bird market return', 'Disinfect boots and crates'],
      ur: ['جنگلی پرندوں سے بچاؤ کی جالی', 'منڈی سے واپس پرندے نہ لانا', 'جوتوں اور کریٹس کی صفائی'],
      ps: ['د وحشي مرغانو جالۍ', 'له بازار څخه بېرته چرګان نه راوستل', 'ضدعفوني کول'],
    },
    vaccinationInfo: {
      en: 'Regulated by national veterinary authorities depending on circulating strain (e.g. H9 vs notifiable H5).',
      ur: 'قومی ویٹرنری پالیسی کے مطابق مخصوص اقسام کی ویکسین دی جاتی ہے۔',
      ps: 'د ملي وترنري پالیسۍ له مخې کنټرول کیږي.',
    },
    whenToContactVet: {
      en: ['IMMEDIATELY upon sudden high mortality, blue combs, facial swelling, or respiratory bleeding'],
      ur: ['اچانک زیادہ اموات، نیلی کلغی یا چہرے کی سوجن پر فوراً رابطہ کریں'],
      ps: ['د ناڅاپي مړینې، نیلي کلغۍ یا د مخ پړسوب په لیدو سمدستي اړیکه ونیسئ'],
    },
    complications: {
      en: ['Catastrophic flock wipeout', 'Human zoonotic infection if mishandled'],
      ur: ['پورے فارم کا خاتمہ', 'انسانوں میں جان لیوا انفیکشن کا خطرہ'],
      ps: ['د ټول فارم تباهي', 'انسانانو ته خطرناک لیږد'],
    },
    searchKeywords: ['avian influenza', 'bird flu', 'zoonotic', 'blue comb', 'sudden death', 'poultry', 'برڈ فلو'],
  },
  {
    id: 'poultry-coccidiosis',
    primaryCategory: 'poultry',
    categories: ['poultry'],
    organSystem: 'parasitic',
    severity: 'high',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_poultry_flock_1797010140747.jpg',
    published: true,
    name: {
      en: 'Coccidiosis (Poultry)',
      ur: 'مرغیوں میں خونی پیچش (کوکسیڈیوسس)',
      ps: 'د چرګانو کوکسیډیوزس (وینې اسهال)',
    },
    shortExplanation: {
      en: 'Common intestinal protozoal infection in wet litter causing bloody or brownish droppings, huddled chicks, pale combs, and poor feed conversion.',
      ur: 'گیلے برادے میں ہونے والی آنتوں کی بیماری جس میں خونی یا بھوری بیٹ، چوزوں کا دبکنا اور کمزوری ہوتی ہے۔',
      ps: 'په لوند بستر کې د چرګانو د کولمو ناروغي ده چې وینې یا نسواري اسهال او ډنګروالی راولي.',
    },
    introduction: {
      en: 'Eimeria parasites multiply rapidly in warm, wet poultry litter, damaging the gut wall of broilers and growers.',
      ur: 'گرم اور گیلے برادے میں کوکسیڈیا تیزی سے بڑھتا ہے اور برائلر و دیسی مرغیوں کی آنتوں کو زخمی کر دیتا ہے۔',
      ps: 'په ګرم او لوند بستر کې Eimeria پرازیتونه ډېر ژر زیاتیږي او د چرګانو کولمې زخمي کوي.',
    },
    causes: {
      en: ['Eimeria species (E. tenella, E. necatrix, E. acervulina)', 'Leaking water drinkers creating wet caked litter'],
      ur: ['آئیمیریا طفیلیہ', 'ڈرنکرز سے پانی گرنے کی وجہ سے گیلا برادہ'],
      ps: ['Eimeria پرازیت', 'د اوبو لوښو له امله لوند بستر'],
    },
    symptoms: {
      en: ['Blood-stained or brick-red watery droppings', 'Huddled birds with ruffled feathers and pale combs', 'Poor growth and rising daily deaths'],
      ur: ['خون ملی یا اینٹ جیسے سرخ رنگ کی بیٹ', 'چوزوں کا اکٹھے سمٹ کر بیٹھنا اور کلغی سفید ہونا', 'وزن نہ بڑھنا اور اموات'],
      ps: ['وینې اسهال', 'راټول شوي چرګوړي او سپینه کلغۍ', 'کم وزن او مړینه'],
    },
    earlyWarningSigns: {
      en: ['Wet litter around drinkers, orange mucus droppings, drop in feed intake'],
      ur: ['ڈرنکرز کے پاس گیلا برادہ اور نارنجی لیس دار بیٹ'],
      ps: ['د اوبو لوښو شاوخوا لوند بستر او نارنجي فضله'],
    },
    transmission: {
      en: 'Ingesting sporulated oocysts from damp litter or dirty boots.',
      ur: 'گیلے برادے اور گندے جوتوں سے پھیلتا ہے۔',
      ps: 'د لوند بستر او ککړو بوټانو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary post-mortem of ceca/intestine and fecal microscopy'],
      ur: ['پوسٹ مارٹم اور بیٹ کا مائیکروسکوپ معائنہ'],
      ps: ['د کولمو معاینه او مایکروسکوپي ټیسټ'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Prompt veterinarian-guided anticoccidial water medication paired with replacing wet litter and supplementing vitamins A & K.'],
        ur: ['ڈاکٹر کے مشورے سے پانی میں اینٹی کوکسیڈیل دوا، گیلا برادہ تبدیل کرنا اور وٹامن اے و کے دینا۔'],
        ps: ['د ډاکټر په مشوره په اوبو کې ضد کوکسیډیا درمل، د لوند بستر بدلول او A او K ویټامینونه ورکول.'],
      },
      medicineCategories: {
        en: ['Veterinarian-prescribed anticoccidial therapy', 'Vitamin K (helps stop intestinal bleeding) + Vitamin A + electrolytes'],
        ur: ['ڈاکٹر کی تجویز کردہ اینٹی کوکسیڈیل دوا', 'وٹامن کے، وٹامن اے اور الیکٹرولائٹس'],
        ps: ['د ډاکټر ضد کوکسیډیا درمل', 'ویټامین K، ویټامین A او الکترولایټونه'],
      },
      supportiveCare: {
        en: ['Remove all wet caked litter immediately and fix leaking drinkers'],
        ur: ['گیلا برادہ فوراً نکال کر خشک برادہ ڈالیں اور ٹپکتے ڈرنکر ٹھیک کریں'],
        ps: ['لوند بستر سمدستي بدل کړئ او د اوبو لوښي سم کړئ'],
      },
      isolationRequirements: {
        en: 'Keep boots and scoops separate per shed.',
        ur: 'ہر شیڈ کے جوتے اور برتن الگ رکھیں۔',
        ps: 'د هرې خونې بوټان او وسایل جلا وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Droppings should normalize within 3–5 days of water therapy.',
        ur: '3 سے 5 دن میں بیٹ صاف ہونے کا جائزہ لیں۔',
        ps: 'په ۳-۵ ورځو کې اسهال وڅارئ.',
      },
      preventionGuidance: {
        en: 'Keep litter bone dry, manage drinker height, and rotate approved coccidiostats or coccidiosis vaccines under vet oversight.',
        ur: 'برادہ خشک رکھیں اور ڈاکٹر کے شیڈول کے مطابق بچاؤ کی تدابیر اختیار کریں۔',
        ps: 'بستر وچ وساتئ او د ډاکټر په مشوره وقايوي پلان تطبیق کړئ.',
      },
      withdrawalPeriodNote: {
        en: 'Observe meat/egg withdrawal days on anticoccidials before slaughter or egg sale.',
        ur: 'ذبح یا انڈوں کی فروخت سے پہلے دوا کا مقررہ وقفہ پورا کریں۔',
        ps: 'تر حلالولو یا هګیو پلورلو مخکې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Dry litter management', 'Adjust drinker height properly', 'Clean between flocks'],
      ur: ['خشک برادہ', 'ڈرنکرز کی درست اونچائی', 'فلاک کے بعد صفائی'],
      ps: ['وچ بستر', 'د اوبو لوښو سم لوړوالی', 'پاکوالی'],
    },
    vaccinationInfo: {
      en: 'Coccidiosis vaccines available for breeder and layer chicks at hatchery.',
      ur: 'انڈوں والی مرغیوں کے لیے ہیچری میں ویکسین دستیاب ہے۔',
      ps: 'د هګۍ اچوونکو چرګانو لپاره واکسین شته.',
    },
    whenToContactVet: {
      en: ['As soon as bloody droppings or huddled birds appear'],
      ur: ['خونی بیٹ یا چوزوں کے دبکنے پر فوراً'],
      ps: ['د وینې اسهال په لیدو سمدستي'],
    },
    complications: {
      en: ['Necrotic enteritis, high mortality, severe stunted growth'],
      ur: ['آنتوں کا گلنا، اموات اور وزن کی شدید کمی'],
      ps: ['د کولمو زیان، مړینه او ډنګروالی'],
    },
    searchKeywords: ['coccidiosis', 'bloody droppings', 'poultry', 'wet litter', 'خونی بیٹ'],
  },
  {
    id: 'fowl-pox',
    primaryCategory: 'poultry',
    categories: ['poultry'],
    organSystem: 'skin_hoof',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_poultry_flock_1797010140747.jpg',
    published: true,
    name: {
      en: 'Fowl Pox',
      ur: 'مرغیوں کی چیچک (فاؤل پاکس)',
      ps: 'د چرګانو چیچک (Fowl Pox)',
    },
    shortExplanation: {
      en: 'Slow-spreading viral disease spread by mosquitoes causing wart-like scabs on comb/wattles (dry pox) or throat plaques (wet pox).',
      ur: 'مچھروں سے پھیلنے والی وائرل بیماری جو کلغی و چہرے پر دانے (خشک چیچک) یا منہ اور گلے میں زخم (تر چیچک) بناتی ہے۔',
      ps: 'د غوماشو له لارې خپرېدونکې ناروغي ده چې پر کلغۍ دانې (وچ چیچک) یا په ستوني کې ټپونه (لوند چیچک) راولي.',
    },
    introduction: {
      en: 'Fowl Pox occurs in dry (skin) and wet (diphtheritic throat) forms. Dry pox is mild if eyes stay clear, while wet pox blocks airways and causes suffocation.',
      ur: 'فاؤل پاکس دو طرح کی ہوتی ہے: خشک (چہرے اور کلغی پر دانے) اور تر (منہ اور گلے میں جھلی)۔ تر شکل میں سانس رکنے سے موت ہو سکتی ہے۔',
      ps: 'فاول پاکس دوه ډوله لري: وچ (پر کلغۍ دانې) او لوند (په ستوني کې ژېړ پوټکی). لوند ډول ساه بندولی شي.',
    },
    causes: {
      en: ['Avipoxvirus', 'Mosquito bites and pecking injuries'],
      ur: ['ایوی پاکس وائرس', 'مچھروں کے کاٹنے اور چونچ مارنے کے زخم'],
      ps: ['Avipoxvirus', 'د غوماشو چیچل او د مښوکې زخمونه'],
    },
    symptoms: {
      en: [
        'Yellowish bumps turning into dark brown warty scabs on comb, wattles, eyelids',
        'Wet form: yellow cheesy plaques inside mouth/throat causing gasping',
      ],
      ur: [
        'کلغی، جھالر اور آنکھوں کے گرد بھورے دانے اور پپڑیاں',
        'تر شکل میں منہ اور گلے کے اندر پیلے رنگ کے جمتے مواد اور سانس کی تکلیف',
      ],
      ps: [
        'پر کلغۍ او سترګو نسواري دانې',
        'په لوند ډول کې د خولې دننه ژېړ مواد او ساه تنګي',
      ],
    },
    earlyWarningSigns: {
      en: ['Small pale blisters on comb/wattles during mosquito season'],
      ur: ['مچھروں کے موسم میں کلغی پر چھوٹے دانے'],
      ps: ['د غوماشو په موسم کې پر کلغۍ واړه دانې'],
    },
    transmission: {
      en: 'Mosquitoes and direct contact of scabs with minor skin scratches.',
      ur: 'مچھروں اور زخموں کے ذریعے پھیلتا ہے۔',
      ps: 'د غوماشو او زخمونو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary physical inspection of scabs/mouth plaques'],
      ur: ['دانوں اور گلے کے اندر کے زخموں کا معائنہ'],
      ps: ['د دانو او ستوني معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Supportive antiseptic skin care, eye/mouth comfort, vitamins, and mosquito control; wet pox needs veterinary throat hygiene guidance.'],
        ur: ['دانوں پر ہلکا جراثیم کش محلول، وٹامنز اور مچھروں کا کنٹرول؛ گلے کے زخموں میں ڈاکٹر سے مشورہ کریں۔'],
        ps: ['پر دانو ضدعفوني محلول، ویټامینونه او د غوماشو کنټرول؛ په لوند ډول کې له ډاکټر مشوره واخلئ.'],
      },
      medicineCategories: {
        en: ['Topical antiseptic (diluted povidone-iodine) on skin scabs', 'Multivitamins (especially Vitamin A) for tissue repair'],
        ur: ['پائیوڈین محلول بیرونی دانوں پر', 'ملٹی وٹامن اور وٹامن اے'],
        ps: ['ضدعفوني پائیوډین پر بهرنیو دانو', 'ملټي ویټامینونه او ویټامین A'],
      },
      supportiveCare: {
        en: ['Soft wet mash if mouths are sore; control mosquitoes with window screens'],
        ur: ['نرم گیلا دانہ دیں اور شیڈ میں مچھر جالی لگائیں'],
        ps: ['نرم خواړه ورکړئ او په کړکیو د غوماشو جالۍ ولګوئ'],
      },
      isolationRequirements: {
        en: 'Isolate affected birds and vaccinate healthy unaffected sheds.',
        ur: 'بیمار پرندے الگ کریں اور صحت مند شیڈز میں ویکسین کروائیں۔',
        ps: 'ناروغه چرګان جلا کړئ او روغ چرګان واکسین کړئ.',
      },
      recoveryMonitoring: {
        en: 'Dry scabs heal in 3–4 weeks.',
        ur: 'خشک دانے 3 سے 4 ہفتے میں جھڑ جاتے ہیں۔',
        ps: 'وچې دانې په ۳-۴ اونیو کې رغیږي.',
      },
      preventionGuidance: {
        en: 'Wing-web Fowl Pox vaccination and mosquito screening.',
        ur: 'پروں کے جال میں فاؤل پاکس ویکسین اور مچھروں سے بچاؤ۔',
        ps: 'د وزر په پوټکي کې د فاول پاکس واکسین او د غوماشو مخنیوی.',
      },
      withdrawalPeriodNote: {
        en: 'Check label if any secondary antibiotic was used.',
        ur: 'ادویات کی صورت میں وقفے کا خیال رکھیں۔',
        ps: 'د درملو په صورت کې انتظار موده وګورئ.',
      },
    },
    preventionMethods: {
      en: ['Mosquito control', 'Wing-web Fowl Pox vaccination'],
      ur: ['مچھر کنٹرول', 'فاؤل پاکس ویکسین'],
      ps: ['د غوماشو کنټرول', 'فاول پاکس واکسین'],
    },
    vaccinationInfo: {
      en: 'Wing-web stab vaccine at 6–8 weeks of age (check for "take" swelling 7 days later).',
      ur: '6 سے 8 ہفتے کی عمر میں پر کی جھلی میں ویکسین لگائی جاتی ہے۔',
      ps: 'په ۶-۸ اونیو کې د وزر په پوټکي کې واکسین لګول کیږي.',
    },
    whenToContactVet: {
      en: ['If birds gasp (wet pox), eyelids swell shut, or flock egg yield falls'],
      ur: ['اگر سانس لینے میں تکلیف ہو یا آنکھیں بند ہو جائیں'],
      ps: ['که چرګان ساه نشي اخیستلای یا سترګې بندې شي'],
    },
    complications: {
      en: ['Suffocation in wet pox', 'Blindness and egg production drop'],
      ur: ['تر شکل میں دم گھٹنا', 'انڈوں میں کمی'],
      ps: ['په لوند ډول کې ساه بندېدل', 'د هګیو کمښت'],
    },
    searchKeywords: ['fowl pox', 'comb scabs', 'mosquitoes', 'wet pox', 'چیچک'],
  },
  {
    id: 'infectious-bronchitis',
    primaryCategory: 'poultry',
    categories: ['poultry'],
    organSystem: 'respiratory',
    severity: 'high',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_poultry_flock_1797010140747.jpg',
    published: true,
    name: {
      en: 'Infectious Bronchitis (IB)',
      ur: 'انفیکشس برونکائٹس (آئی بی)',
      ps: 'ساري برونشیت (Infectious Bronchitis)',
    },
    shortExplanation: {
      en: 'Fast-spreading viral respiratory disease in chickens causing sneezing, tracheal rattling, and misshapen wrinkled eggs in layers.',
      ur: 'مرغیوں کی تیزی سے پھیلنے والی سانس کی بیماری جس میں چھینکیں، خرخراہٹ اور انڈوں کے خول کی خرابی ہوتی ہے۔',
      ps: 'د چرګانو چټکه ویروسي تنفسي ناروغي ده چې پرنجی، د ستوني غږ او خراب شکله هګۍ راولي.',
    },
    introduction: {
      en: 'Infectious Bronchitis (Coronavirus) spreads through a flock within 48 hours, damaging airways, kidneys (in nephropathogenic strains), and the oviduct in laying hens.',
      ur: 'انفیکشس برونکائٹس 48 گھنٹوں میں پورے شیڈ میں پھیل جاتی ہے اور سانس کی نالی، گردوں اور انڈہ دانی کو متاثر کرتی ہے۔',
      ps: 'IB په ۴۸ ساعتونو کې ټوله خونه نیسي او ساه نلکه، پښتورګي او هګۍ اچوونکي غړي اغېزمنوي.',
    },
    causes: {
      en: ['Avian Infectious Bronchitis Coronavirus', 'Poor ventilation, ammonia fumes, and missed IB vaccinations'],
      ur: ['آئی بی کرونا وائرس', 'ہوا کی کمی اور ویکسین کا نہ ہونا'],
      ps: ['د IB ویروس', 'د هوا نشتوالی او د واکسین نه کول'],
    },
    symptoms: {
      en: [
        'Sneezing, coughing, and audible tracheal rales at night',
        'Watery eyes and chicks huddling near heat lamps',
        'Sharp egg drop with wrinkled, thin-shelled, watery-white eggs',
      ],
      ur: [
        'چھینکیں، کھانسی اور رات کے وقت سانس میں سیٹی یا خرخراہٹ کی آواز',
        'آنکھوں سے پانی اور چوزوں کا ہیٹر کے پاس سمٹنا',
        'انڈوں میں کمی اور جھریوں والے یا پتلے چھلکے کے انڈے',
      ],
      ps: [
        'پرنجی، ټوخی او د شپې لخوا د ستوني غږ',
        'له سترګو اوبه بهېدل',
        'د هګیو کمېدل او کږې وږې نرۍ هګۍ',
      ],
    },
    earlyWarningSigns: {
      en: ['Sudden night-time coughing/snicking sounds across the house'],
      ur: ['رات کی خاموشی میں شیڈ میں چھینکوں اور کھانسی کی آوازیں'],
      ps: ['د شپې لخوا په خونه کې د پرنجي او ټوخي غږونه'],
    },
    transmission: {
      en: 'Airborne aerosols and contaminated equipment.',
      ur: 'ہوا اور آلودہ سامان سے تیزی سے پھیلتی ہے۔',
      ps: 'د هوا او ککړو وسایلو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary exam, necropsy of trachea/kidneys, and PCR/ELISA'],
      ur: ['ڈاکٹر کا معائنہ اور پی سی آر / ایلائیزا ٹیسٹ'],
      ps: ['د ډاکټر معاینه او لابراتواري PCR/ELISA'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Supportive care (raise brooder warmth slightly, clean ventilation, kidney flushers/electrolytes) and vet-evaluated control of secondary E. coli airsacculitis.'],
        ur: ['حرارت میں معمولی بہتری، تازہ ہوا، گردوں کی صفائی و الیکٹرولائٹس اور ثانوی انفیکشن پر ڈاکٹر کی رہنمائی۔'],
        ps: ['مناسبه تودوخه، تازه هوا، الکترولایټونه او د ثانوي انتان مخنیوی.'],
      },
      medicineCategories: {
        en: ['Oral electrolytes and kidney-supportive solutions', 'Vet-prescribed antimicrobials ONLY if secondary bacterial infection occurs'],
        ur: ['الیکٹرولائٹس اور گردوں کا ٹانک', 'ثانوی بیکٹیریل انفیکشن پر صرف ڈاکٹر کے مشورے سے دوا'],
        ps: ['الکترولایټونه', 'د ثانوي انتان لپاره یوازې د ډاکټر درمل'],
      },
      supportiveCare: {
        en: ['Avoid chilling, remove ammonia smell, and keep water clean'],
        ur: ['ٹھنڈ اور امونیا گیس سے بچائیں اور صاف پانی دیں'],
        ps: ['له یخنۍ او بدبویۍ یې وساتئ'],
      },
      isolationRequirements: {
        en: 'All-in/all-out management and thorough cleaning between flocks.',
        ur: 'فلاک کے درمیان مکمل صفائی اور بائیو سیکیورٹی۔',
        ps: 'د دورو ترمنځ بشپړ پاکوالی.',
      },
      recoveryMonitoring: {
        en: 'Respiratory signs ease in 10–14 days; shell quality may take longer.',
        ur: 'سانس کی علامات 10 سے 14 دن میں کم ہوتی ہیں۔',
        ps: 'تنفسي نښې په ۱۰-۱۴ ورځو کې کمیږي.',
      },
      preventionGuidance: {
        en: 'Match IB vaccine strains to regional variants per poultry veterinarian.',
        ur: 'علاقائی اقسام کے مطابق بروقت آئی بی ویکسین لگوائیں۔',
        ps: 'د سیمه ییزو ډولونو مطابق IB واکسین تطبیق کړئ.',
      },
      withdrawalPeriodNote: {
        en: 'Observe withdrawal periods if secondary antibiotics were prescribed.',
        ur: 'ادویات کی صورت میں وقفہ پورا کریں۔',
        ps: 'د درملو په صورت کې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Scheduled IB vaccination', 'Good ventilation without drafts'],
      ur: ['باقاعدہ آئی بی ویکسین', 'ہوا کا بہتر انتظام'],
      ps: ['منظم IB واکسین', 'ښه هوا داري'],
    },
    vaccinationInfo: {
      en: 'Live IB vaccine (often combined with ND) at day 1–7, boosted at week 3–4, and killed boosters before lay.',
      ur: 'پہلے ہفتے میں IB ویکسین اور بعد میں شیڈول کے مطابق بوسٹر۔',
      ps: 'په لومړۍ اونۍ کې IB واکسین او بیا منظم بوسټرونه.',
    },
    whenToContactVet: {
      en: ['On sudden respiratory rattling or abnormal wrinkled eggs'],
      ur: ['سانس میں خرخراہٹ یا خراب چھلکے والے انڈوں پر'],
      ps: ['د ستوني غږ یا خرابو هګیو په لیدو'],
    },
    complications: {
      en: ['Kidney failure (nephritis)', 'Secondary E. coli airsacculitis', 'False layer syndrome'],
      ur: ['گردوں کا فیل ہونا', 'ای کولی انفیکشن اور انڈے بند ہونا'],
      ps: ['د پښتورګو خرابیدل', 'د هګیو دایمي کمښت'],
    },
    searchKeywords: ['infectious bronchitis', 'ib', 'wrinkled eggs', 'sneezing', 'poultry', 'برونکائٹس'],
  },
  {
    id: 'mareks-disease',
    primaryCategory: 'poultry',
    categories: ['poultry'],
    organSystem: 'neurological',
    severity: 'high',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_poultry_flock_1797010140747.jpg',
    published: true,
    name: {
      en: "Marek's Disease",
      ur: 'میرکس بیماری (مرغیوں کا فالج)',
      ps: 'د مارېک ناروغي (د چرګانو فلج)',
    },
    shortExplanation: {
      en: 'Herpesvirus cancer/nerve disease of young growers causing progressive leg/wing paralysis (one leg forward, one backward) and tumors.',
      ur: 'جوان مرغیوں کی وائرل بیماری جو اعصابی فالج (ایک ٹانگ آگے اور ایک پیچھے) اور اندرونی رسولیاں بناتی ہے۔',
      ps: 'د ځوانو چرګانو ویروسي ناروغي ده چې د پښو فلج (یوه پښه مخکې بله شاته) او داخلي تومورونه راولي.',
    },
    introduction: {
      en: "Marek's Disease is caused by an oncogenic herpesvirus spread in feather dander. Birds commonly show classic asymmetric leg paralysis between 8 and 24 weeks of age.",
      ur: 'میرکس بیماری پروں کے گرد (ڈینڈر) سے پھیلتی ہے اور عموماً 8 سے 24 ہفتے کی مرغیوں میں ٹانگوں کا فالج اور رسولیاں پیدا کرتی ہے۔',
      ps: 'د مارېک ناروغي د بڼکو دوړې له لارې خپریږي او په ۸-۲۴ اونیزو چرګانو کې فلج راولي.',
    },
    causes: {
      en: ['Gallid alphaherpesvirus 2 (MDV)', 'Unvaccinated chicks exposed to contaminated dust/dander'],
      ur: ['ہرپیز وائرس (MDV)', 'ہیچری میں ویکسین نہ لگوانا اور آلودہ دھول'],
      ps: ['Herpesvirus (MDV)', 'د بڼکو ککړه دوړه او نه واکسین شوي چرګوړي'],
    },
    symptoms: {
      en: [
        'Classic split-leg stance (one leg stretched forward, one backward)',
        'Drooping wing, twisted neck, gray/irregular pupil ("gray eye")',
        'Progressive wasting despite eating',
      ],
      ur: [
        'ایک ٹانگ آگے اور ایک ٹانگ پیچھے پھیلی ہوئی (مخصوص فالج)',
        'پر لٹکنا، آنکھ کی پتلی کا سرمئی یا ٹیڑھا ہونا',
        'وزن کا مسلسل گرنا',
      ],
      ps: [
        'یوه پښه مخکې او بله شاته غځېدلې (فلج)',
        'ځوړند وزر او د سترګې خړوالی',
        'پرله پسې ډنګروالی',
      ],
    },
    earlyWarningSigns: {
      en: ['Mild stumbling, asymmetric wing droop, or iris color change in growers'],
      ur: ['لڑکھڑانا، ایک پر کا لٹکنا یا آنکھ کی رنگت بدلنا'],
      ps: ['ښویدل، د یوه وزر ځوړندېدل او د سترګې رنګ بدلون'],
    },
    transmission: {
      en: 'Inhaled feather follicle dander which remains infective in poultry house dust for over a year.',
      ur: 'پروں کی خشکی اور دھول سے پھیلتی ہے جو شیڈ میں ایک سال سے زیادہ زندہ رہتی ہے۔',
      ps: 'د بڼکو له دوړې خپریږي او تر یوه کاله په خونه کې پاتې کیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary necropsy showing enlarged sciatic nerves and visceral tumors'],
      ur: ['پوسٹ مارٹم میں پٹھوں کی نسوں کی سوجن اور اندرونی رسولیاں'],
      ps: ['په معاینه کې د عصبي رشتو پړسوب او تومورونه'],
    },
    treatmentInfo: {
      approaches: {
        en: ["No treatment exists once Marek's tumors or paralysis develop. Affected birds should be humanely culled, and future chicks MUST be vaccinated at day 1 in the hatchery."],
        ur: ['فالج یا رسولیاں بننے کے بعد کوئی علاج نہیں۔ بیمار پرندے الگ/تلف کریں اور آئندہ ہمیشہ ہیچری سے پہلے دن کی ویکسین شدہ چوزے لیں۔'],
        ps: ['تر فلج وروسته درملنه نشته. ناروغه چرګان جلا کړئ او په راتلونکي کې باید په لومړۍ ورځ په هیڅري کې واکسین شي.'],
      },
      medicineCategories: {
        en: ['No effective curative medicine; focus strictly on hatchery day-old vaccination'],
        ur: ['کوئی شفا بخش دوا نہیں؛ صرف پہلے دن کی ویکسین ہی بچاؤ ہے'],
        ps: ['درمل نلري؛ یوازینی مخنیوی د لومړۍ ورځې واکسین دی'],
      },
      supportiveCare: {
        en: ['Provide easy food/water access only briefly while awaiting vet confirmation'],
        ur: ['ڈاکٹر کے معائنے تک آرام سے خوراک اور پانی قریب رکھیں'],
        ps: ['د ډاکټر تر کتنې پورې اوبه او خواړه نږدې کېږدئ'],
      },
      isolationRequirements: {
        en: 'Remove paralyzed birds and thoroughly wet-wash and disinfect dust between flocks.',
        ur: 'فالج زدہ پرندے الگ کریں اور شیڈ کی دھول دھو کر جراثیم کش اسپرے کریں۔',
        ps: 'فلج چرګان جلا کړئ او د خونې دوړه بشپړه ومینځئ.',
      },
      recoveryMonitoring: {
        en: 'Audit hatchery vaccination compliance for all incoming replacement chicks.',
        ur: 'نئے آنے والے چوزوں کی ویکسینیشن کی تصدیق لازمی کریں۔',
        ps: 'د نویو چرګوړو واکسین تصدیق کړئ.',
      },
      preventionGuidance: {
        en: 'Day-old HVT / Rispens vaccination at hatchery and keeping young chicks strictly isolated from older dust for the first 3 weeks.',
        ur: 'ہیچری میں پہلے دن ویکسین اور پہلے 3 ہفتے چوزوں کو پرانے پرندوں کی دھول سے مکمل الگ رکھنا۔',
        ps: 'په لومړۍ ورځ واکسین او په لومړیو ۳ اونیو کې له زړو چرګانو جلا ساتنه.',
      },
      withdrawalPeriodNote: {
        en: 'Affected birds with visceral tumors are condemned and unfit for human consumption.',
        ur: 'رسولیوں والے پرندے کھانے کے قابل نہیں ہوتے۔',
        ps: 'تومور لرونکي چرګان د خوړلو وړ نه دي.',
      },
    },
    preventionMethods: {
      en: ['Buy only day-1 Marek-vaccinated chicks', 'Deep dust removal and disinfection', 'Separate young from adult flocks'],
      ur: ['صرف پہلے دن کی میرکس ویکسین شدہ چوزے خریدیں', 'دھول کی صفائی', 'بچوں کو بڑوں سے الگ پالیں'],
      ps: ['یوازې په لومړۍ ورځ واکسین شوي چرګوړي واخلئ', 'دوړې پاکې کړئ', 'واړه او لوی جلا وساتئ'],
    },
    vaccinationInfo: {
      en: 'Administered in-ovo or subcutaneously at day 1 of hatch at the hatchery.',
      ur: 'پیدائش کے پہلے دن ہیچری میں ویکسین لگائی جاتی ہے۔',
      ps: 'په لومړۍ ورځ په هیڅري کې تطبیق کیږي.',
    },
    whenToContactVet: {
      en: ['When growers develop leg/wing paralysis or gray eyes'],
      ur: ['جب جوان مرغیوں میں ٹانگوں کا فالج یا آنکھ کا رنگ بدلنا نظر آئے'],
      ps: ['کله چې په ځوانو چرګانو کې د پښو فلج ولیدل شي'],
    },
    complications: {
      en: ['Permanent paralysis, internal organ tumors, death'],
      ur: ['مستقل فالج، اندرونی رسولیاں اور موت'],
      ps: ['دایمي فلج، داخلي تومورونه او مړینه'],
    },
    searchKeywords: ['mareks', 'paralysis', 'split leg', 'gray eye', 'poultry', 'میرکس', 'فالج'],
  },
  {
    id: 'poultry-salmonellosis',
    primaryCategory: 'poultry',
    categories: ['poultry'],
    organSystem: 'digestive',
    severity: 'high',
    isUrgent: true,
    isZoonotic: true,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_poultry_flock_1797010140747.jpg',
    published: true,
    name: {
      en: 'Salmonellosis (Fowl Typhoid / Pullorum)',
      ur: 'سالمونیلوسس (مرغیوں کا ٹائیفائیڈ / سفید دست)',
      ps: 'سالمونیلوزس (د چرګانو محرقه)',
    },
    shortExplanation: {
      en: 'ZOONOTIC bacterial infection in poultry causing chalky white or greenish-yellow diarrhea, high chick mortality, and food-safety risk from eggs/meat.',
      ur: 'انسانوں کو متاثر کر سکنے والی جراثیمی بیماری جو چوزوں میں سفید دست، بڑوں میں سبز پیلی بیٹ اور جگر کی خرابی پیدا کرتی ہے۔',
      ps: 'زونوټیک باکتریایي ناروغي ده چې په چرګوړو کې سپین اسهال او په لویانو کې ژېړ-شین اسهال راولي او انسان ته هم خطر لري.',
    },
    introduction: {
      en: 'Poultry Salmonellosis includes Pullorum Disease (chicks), Fowl Typhoid (growers/adults), and paratyphoid strains (Salmonella Enteritidis/Typhimurium) that pose serious human food-poisoning risks via eggs and meat.',
      ur: 'سالمونیلوسس مرغیوں میں ٹائیفائیڈ اور سفید دست کا باعث بنتا ہے اور اس کی بعض اقسام انڈوں اور گوشت کے ذریعے انسانوں میں فوڈ پوائزننگ پیدا کرتی ہیں۔',
      ps: 'سالمونیلوزس په چرګانو کې محرقه راولي او ځینې ډولونه یې د هګیو او غوښې له لارې انسانانو ته د خوړو زهرجنېدل پیدا کوي.',
    },
    causes: {
      en: ['Salmonella pullorum, Salmonella gallinarum, or S. enteritidis bacteria', 'Vertical transmission from infected breeder hens through eggs, plus rodent/fly contamination'],
      ur: ['سالمونیلا جراثیم', 'متاثرہ بریڈر مرغیوں سے انڈے کے ذریعے اور چوہوں/مکھیوں سے پھیلاؤ'],
      ps: ['Salmonella باکتریا', 'له مور څخه د هګۍ له لارې او د موږکانو/مچانو له امله'],
    },
    symptoms: {
      en: [
        'Chicks: huddling near heat, pasted chalky white droppings around vent, high death rate',
        'Adults: pale shrunken comb, green-yellow diarrhea, drop in egg production',
      ],
      ur: [
        'چوزوں میں: ٹھنڈ لگنا، پچھلے حصے پر سفید چپکنے والی بیٹ اور اموات',
        'بڑی مرغیوں میں: پیلی مرجھائی کلغی، سبز پیلی بیٹ اور انڈوں کی کمی',
      ],
      ps: [
        'په چرګوړو کې: سپین چسپناک اسهال او ډېره مړینه',
        'په لویانو کې: مړاوې کلغۍ، ژېړ-شین اسهال او د هګیو کمېدل',
      ],
    },
    earlyWarningSigns: {
      en: ['Weak newly hatched chicks with pasted vents and lowered hatchability'],
      ur: ['نئے نکلے کمزور چوزے اور چپکی ہوئی بیٹ'],
      ps: ['کمزوري نوي چرګوړي او چسپناکه فضله'],
    },
    transmission: {
      en: 'Transmitted via infected hatching eggs, contaminated feed/water, rodents, and dirty incubators. Zoonotic to humans via undercooked poultry/eggs.',
      ur: 'انڈوں، آلودہ دانے، چوہوں اور گندے انکیوبیٹر سے پھیلتی ہے؛ کچے یا ادھ پکے انڈوں/گوشت سے انسانوں کو لگ سکتی ہے۔',
      ps: 'د هګیو، ککړو خوړو او موږکانو له لارې خپریږي؛ انسان ته د نیم پخو هګیو او غوښې له لارې انتقالیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary culture of liver/spleen/droppings and blood plate agglutination test'],
      ur: ['لیبارٹری کلچر اور خون کا ٹیسٹ'],
      ps: ['د لابراتوار کلچر او د وینې معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Requires veterinary bacterial culture & sensitivity testing; breeder flocks with Pullorum/Typhoid must be blood-tested and positive carriers removed rather than kept as breeders.'],
        ur: ['لیبارٹری کلچر اور ڈاکٹر کے معائنے کے مطابق کارروائی؛ بریڈر فارم میں مثبت پرندوں کو الگ کرنا ضروری ہے تاکہ انڈوں سے بیماری آگے نہ بڑھے۔'],
        ps: ['د لابراتوار کلچر وروسته د ډاکټر پرېکړه؛ مثبت مورني چرګان باید له نسل اخیستنې جلا شي.'],
      },
      medicineCategories: {
        en: [
          'Culture-guided veterinary antimicrobial therapy ONLY under vet prescription (avoid blind antibiotics that create resistant Salmonella)',
          'Probiotics, gut acidifiers, and electrolyte support',
        ],
        ur: ['کلچر ٹیسٹ کے مطابق صرف ڈاکٹر کی تجویز کردہ دوا', 'پروبائیوٹکس اور الیکٹرولائٹس'],
        ps: ['د کلچر له مخې یوازې د ډاکټر درمل', 'پروبایوټیکونه او الکترولایټونه'],
      },
      supportiveCare: {
        en: ['Strict rodent control, sanitize drinkers daily, and cook all poultry meat/eggs thoroughly for human consumption'],
        ur: ['چوہوں کا خاتمہ، برتنوں کی روزانہ صفائی، اور انسانی خوراک کے لیے انڈے و گوشت اچھی طرح پکائیں'],
        ps: ['د موږکانو کنټرول، پاک لوښي، او هګۍ او غوښه ښه پخول'],
      },
      isolationRequirements: {
        en: 'Do not hatch eggs from infected breeder flocks; sanitize hands after handling birds.',
        ur: 'متاثرہ مرغیوں کے انڈوں سے چوزے نہ نکلوائیں اور ہاتھ اچھی طرح دھوئیں۔',
        ps: 'د ناروغه چرګانو هګۍ مه ناست کوئ او لاسونه ومینځئ.',
      },
      recoveryMonitoring: {
        en: 'Repeat flock blood/culture screening under vet supervision.',
        ur: 'ڈاکٹر کی نگرانی میں دوبارہ ٹیسٹ کروائیں۔',
        ps: 'د ډاکټر تر څارنې لاندې بیا معاینه وکړئ.',
      },
      preventionGuidance: {
        en: 'Source chicks only from Salmonella-tested hatcheries, control rodents, and store feed safely.',
        ur: 'صرف ٹیسٹ شدہ ہیچری سے چوزے لیں اور چوہوں سے دانہ محفوظ رکھیں۔',
        ps: 'یوازې له معاینه شوي هیڅري چرګوړي واخلئ او موږکان کنټرول کړئ.',
      },
      withdrawalPeriodNote: {
        en: 'ZOONOTIC & RESIDUE SAFETY: Strictly observe antibiotic withdrawal periods and never sell eggs/birds during active Salmonella treatment.',
        ur: 'فوڈ سیفٹی: علاج کے دوران انڈے یا مرغی فروخت نہ کریں اور وقفہ مکمل کریں۔',
        ps: 'د خوړو خوندیتوب: د درملنې پر مهال هګۍ یا چرګان مه پلورئ او انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Buy from Salmonella-free hatcheries', 'Rodent and fly control', 'Clean water and feed storage'],
      ur: ['مستند ہیچری سے چوزے', 'چوہوں کا خاتمہ', 'صاف پانی اور محفوظ دانہ'],
      ps: ['باوري هیڅري', 'د موږکانو مخنیوی', 'پاکې اوبه او خواړه'],
    },
    vaccinationInfo: {
      en: 'Salmonella vaccines used in commercial layer/breeder operations under vet guidance.',
      ur: 'کمرشل لیئر اور بریڈر فارمز میں ڈاکٹر کے مشورے سے ویکسین استعمال ہوتی ہے۔',
      ps: 'په تجارتي فارمونو کې د ډاکټر په مشوره واکسین کارول کیږي.',
    },
    whenToContactVet: {
      en: ['When chicks have white pasted vents or adult flocks have green-yellow diarrhea and liver enlargement'],
      ur: ['چوزوں میں سفید بیٹ یا بڑی مرغیوں میں سبز پیلی بیٹ اور اموات پر'],
      ps: ['په چرګوړو کې سپین اسهال یا لویانو کې ژېړ-شین اسهال په لیدو'],
    },
    complications: {
      en: ['High chick mortality', 'Human foodborne salmonellosis from eggs/meat'],
      ur: ['چوزوں کی بڑی اموات', 'انسانوں میں فوڈ پوائزننگ'],
      ps: ['د چرګوړو مړینه', 'په انسانانو کې د خوړو مسمومیت'],
    },
    searchKeywords: ['salmonellosis', 'fowl typhoid', 'pullorum', 'white diarrhea', 'zoonotic', 'poultry', 'ٹائیفائیڈ'],
  },
  {
    id: 'chronic-respiratory-disease-crd',
    primaryCategory: 'poultry',
    categories: ['poultry'],
    organSystem: 'respiratory',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_poultry_flock_1797010140747.jpg',
    published: true,
    name: {
      en: 'Chronic Respiratory Disease (CRD / Mycoplasmosis)',
      ur: 'سی آر ڈی (سانس کی دائمی بیماری)',
      ps: 'سي آر ډي (مزمنه تنفسي ناروغي)',
    },
    shortExplanation: {
      en: 'Persistent bacterial respiratory infection (Mycoplasma gallisepticum) causing coughing, foamy eyes, swollen sinuses, and poor weight gain.',
      ur: 'مرغیوں کی سانس کی طویل بیماری جس میں کھانسی، آنکھوں میں جھاگ، چہرے کی سوجن اور وزن میں کمی ہوتی ہے۔',
      ps: 'د چرګانو مزمنه باکتریایي تنفسي ناروغي ده چې ټوخی، په سترګو کې ځګ، د مخ پړسوب او کم وزن راولي.',
    },
    introduction: {
      en: 'CRD (Mycoplasma gallisepticum) develops slowly and persists in flocks, especially when poor ventilation, high ammonia, or dust stress the birds.',
      ur: 'سی آر ڈی آہستہ پھیلتی ہے اور شیڈ میں گیس، دھول یا سردی کی وجہ سے شدید ہو جاتی ہے۔',
      ps: 'CRD په کراره خپریږي او په بنده هوا، دوړو یا یخنۍ کې زیاتیږي.',
    },
    causes: {
      en: ['Mycoplasma gallisepticum (often complicated by E. coli)', 'Dusty litter, high ammonia, and cold drafts'],
      ur: ['مائیکوپلازما گلی سیپٹیکم جراثیم', 'دھول، امونیا گیس اور ٹھنڈی ہوا'],
      ps: ['Mycoplasma gallisepticum باکتریا', 'دوړې، امونیا ګاز او یخ باد'],
    },
    symptoms: {
      en: [
        'Persistent snicking, coughing, and rattling breathing sounds',
        'Foamy watery eyes and swollen facial sinuses',
        'Slow growth in broilers and reduced egg yield in layers',
      ],
      ur: [
        'مسلسل کھانسی، چھینکیں اور گلے سے خرخراہٹ کی آواز',
        'آنکھوں میں جھاگ اور چہرے کا سوجنا',
        'برائلر کا وزن کم رہنا اور انڈوں میں کمی',
      ],
      ps: [
        'دوامداره ټوخی او د ستوني غږ',
        'په سترګو کې ځګ او د مخ پړسوب',
        'د وزن نه اخیستل او د هګیو کمېدل',
      ],
    },
    earlyWarningSigns: {
      en: ['Mild clear nasal moisture and evening coughing sounds'],
      ur: ['شام کے وقت کھانسی اور ہلکی ناک کی نمی'],
      ps: ['د ماښام لخوا ټوخی او د پزې لږ اوبه'],
    },
    transmission: {
      en: 'Transmitted vertically through eggs from carrier hens and horizontally via respiratory aerosols.',
      ur: 'انڈوں کے ذریعے چوزوں میں اور سانس کے ذریعے دیگر مرغیوں میں پھیلتی ہے۔',
      ps: 'د هګیو او تنفسي څاڅکو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary plate agglutination test, PCR, and post-mortem air-sac inspection'],
      ur: ['خون ٹیسٹ، پی سی آر اور ایئر سیک کا معائنہ'],
      ps: ['د وینې معاینه، PCR او د هوا کڅوړو معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Fix shed ventilation/ammonia immediately and consult a veterinarian for targeted anti-mycoplasma therapy where indicated.'],
        ur: ['سب سے پہلے شیڈ کی ہوا اور گیس ٹھیک کریں اور ڈاکٹر کے مشورے سے مائیکوپلازما کی مخصوص دوا استعمال کریں۔'],
        ps: ['لومړی د خونې هوا سمه کړئ او د ډاکټر په مشوره د مایکوپلازما ضد درمل وکاروئ.'],
      },
      medicineCategories: {
        en: ['Veterinarian-prescribed anti-mycoplasma medication', 'Multivitamins and respiratory comfort support'],
        ur: ['ڈاکٹر کی تجویز کردہ اینٹی مائیکوپلازما دوا', 'ملٹی وٹامنز'],
        ps: ['د ډاکټر لخوا ځانګړي انټي بیوټیک', 'ویټامینونه'],
      },
      supportiveCare: {
        en: ['Improve fresh airflow, reduce litter moisture/ammonia, and eliminate dust'],
        ur: ['تازہ ہوا بڑھائیں، گیلا برادہ اور دھول ختم کریں'],
        ps: ['تازه هوا برابر کړئ او دوړې کمې کړئ'],
      },
      isolationRequirements: {
        en: 'Keep multi-age flocks separate; never mix clean chicks with older carrier birds.',
        ur: 'مختلف عمر کے پرندے الگ الگ رکھیں۔',
        ps: 'بېلابېل عمر لرونکي چرګان جلا وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Monitor breathing sounds and feed conversion over 7–10 days.',
        ur: '7 سے 10 دن سانس کی آواز اور دانہ کھانے کی رفتار دیکھیں۔',
        ps: 'تر ۷-۱۰ ورځو د ساه غږ او خوراک وڅارئ.',
      },
      preventionGuidance: {
        en: 'Source Mycoplasma-free chicks, practice all-in/all-out, and control shed ammonia.',
        ur: 'مائیکوپلازما سے پاک چوزے لیں اور شیڈ میں گیس نہ بننے دیں۔',
        ps: 'له مایکوپلازما پاک چرګوړي واخلئ او امونیا کنټرول کړئ.',
      },
      withdrawalPeriodNote: {
        en: 'Strictly observe meat and egg withdrawal days on prescribed antibiotics.',
        ur: 'گوشت اور انڈوں کے استعمال سے پہلے دوا کا وقفہ مکمل کریں۔',
        ps: 'د غوښې او هګیو انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Mycoplasma-free stock', 'Optimal shed ventilation', 'All-in / all-out biosecurity'],
      ur: ['صاف بریڈ کے چوزے', 'بہترین ہوا دار نظام', 'آل ان آل آؤٹ طریقہ'],
      ps: ['روغ چرګوړي', 'ښه هوا داري', 'د عمرونو جلا ساتل'],
    },
    vaccinationInfo: {
      en: 'MG vaccines available for commercial layer pullets under vet guidance.',
      ur: 'انڈوں والی مرغیوں کے لیے ڈاکٹر کے مشورے سے ایم جی ویکسین لگائی جاتی ہے۔',
      ps: 'د هګۍ اچوونکو چرګانو لپاره د ډاکټر په مشوره واکسین شته.',
    },
    whenToContactVet: {
      en: ['When coughing, foamy eyes, or swollen faces persist across the flock'],
      ur: ['جب مسلسل کھانسی، آنکھوں میں جھاگ یا چہرے کی سوجن ہو'],
      ps: ['کله چې دوامداره ټوخی، د سترګو ځګ او د مخ پړسوب وي'],
    },
    complications: {
      en: ['Secondary E. coli airsacculitis, condemned carcasses, poor egg yield'],
      ur: ['ای کولی کا شدید انفیکشن اور انڈوں میں کمی'],
      ps: ['د E. coli ثانوي انتان او د هګیو کمښت'],
    },
    searchKeywords: ['crd', 'mycoplasma', 'foamy eyes', 'coughing', 'poultry', 'سی آر ڈی'],
  },
];
