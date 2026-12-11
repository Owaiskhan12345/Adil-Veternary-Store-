import { DiseaseRecord } from '../types/vet';

export const SMALL_RUMINANT_DISEASES: DiseaseRecord[] = [
  {
    id: 'ppr-goats-sheep',
    primaryCategory: 'goats',
    categories: ['goats', 'sheep'],
    organSystem: 'systemic',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_goat_sheep_1797010141387.jpg',
    published: true,
    name: {
      en: 'Peste des Petits Ruminants (PPR / Goat Plague)',
      ur: 'پی پی آر (بکریوں اور بھیڑوں کا طاعون)',
      ps: 'پي پي آر (د وزو او پسونو طاعون)',
    },
    shortExplanation: {
      en: 'Highly contagious viral plague of goats and sheep causing high fever, foul-smelling mouth sores, eye/nose discharge, and severe diarrhea.',
      ur: 'بکریوں اور بھیڑوں کی انتہائی خطرناک وائرل بیماری جس میں تیز بخار، منہ کے بدبودار زخم، ناک و آنکھ سے رطوبت اور شدید دست آتے ہیں۔',
      ps: 'د وزو او پسونو ډېره خطرناکه ویروسي ناروغي ده چې سخته تبه، د خولې بدبویه زخمونه، د سترګو/پزې اوبه او سخت اسهال راولي.',
    },
    introduction: {
      en: 'PPR is the most devastating viral disease of goats and sheep. Without vaccination, mortality in naive flocks can reach 50–80%. Early isolation, supportive care, and veterinary assessment are critical.',
      ur: 'پی پی آر بکریوں اور بھیڑوں کی سب سے تباہ کن وائرل بیماری ہے۔ ویکسین نہ ہونے کی صورت میں پورے ریوڑ میں 50 سے 80 فیصد تک اموات ہو سکتی ہیں۔',
      ps: 'PPR د وزو او پسونو تر ټولو خطرناکه ویروسي ناروغي ده. پرته له واکسینه په رمه کې ۵۰ تر ۸۰ سلنه مړینه راوستلای شي.',
    },
    causes: {
      en: ['PPR Morbillivirus', 'Mixing newly bought market goats/sheep with healthy herd without quarantine'],
      ur: ['پی پی آر موریبیلی وائرس', 'منڈی سے لائے گئے نئے جانوروں کو بغیر قرنطینہ کے ریوڑ میں ملانا'],
      ps: ['د PPR ویروس', 'له بازار څخه راوړل شوي نوي څاروي بې له قرنطینه ګډول'],
    },
    symptoms: {
      en: [
        'Sudden high fever (40–41°C) and severe depression',
        'Thick crusts and discharge from eyes and nostrils',
        'Foul-smelling red sores and dead tissue inside gums, lips, and tongue',
        'Profuse watery or bloody foul diarrhea and rapid dehydration',
        'Coughing and labored breathing (secondary pneumonia)',
      ],
      ur: [
        'اچانک تیز بخار اور شدید نڈھال پن',
        'آنکھوں اور ناک سے گاڑھا مواد اور پپڑی جمنا',
        'مسوڑھوں، ہونٹوں اور زبان پر بدبودار سرخ زخم',
        'شدید بدبودار پانی یا خون والے دست اور پانی کی کمی',
        'کھانسی اور سانس لینے میں تکلیف',
      ],
      ps: [
        'ناڅاپي سخته تبه او ډېر ضعف',
        'له سترګو او پزې غټې اوبه او پر پوزه پوټکي',
        'په خوله، ورېو او ژبه بدبویه زخمونه',
        'سخت اوبلن یا وینې اسهال او د اوبو کمښت',
        'ټوخی او ساه تنګي',
      ],
    },
    earlyWarningSigns: {
      en: ['Fever, clear watery eye/nose discharge, and refusal to eat before mouth ulcers appear'],
      ur: ['تیز بخار، آنکھوں و ناک سے پتلا پانی اور چارہ چھوڑنا'],
      ps: ['تبه، له سترګو او پزې نرۍ اوبه او خوړل پرېښودل'],
    },
    transmission: {
      en: 'Spreads rapidly via cough/sneeze droplets, eye/nose secretions, and feces in shared pens.',
      ur: 'کھانسی، چھینک، ناک و آنکھ کی رطوبت اور دست کے ذریعے تیزی سے پھیلتی ہے۔',
      ps: 'د ټوخي، پرنجي، پزې اوبو او اسهال له لارې په چټکۍ سره خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary clinical diagnosis supported by rapid pen-side/ELISA antigen test or PCR'],
      ur: ['ویٹرنری معائنہ اور لیبارٹری ایلائیزا / پی سی آر ٹیسٹ'],
      ps: ['وترنري معاینه او د لابراتوار ELISA/PCR معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['No direct antiviral cure exists; veterinary supportive care aims to control dehydration, soothe mouth ulcers, and manage secondary bacterial pneumonia/diarrhea.'],
        ur: ['وائرس کی براہ راست دوا نہیں؛ علاج پانی کی کمی پوری کرنے، منہ کے زخم دھونے اور ثانوی انفیکشن روکنے پر مبنی ہوتا ہے۔'],
        ps: ['د ویروس مستقیم درمل نشته؛ درملنه د اوبو کمښت پوره کولو، د خولې زخمونو پاکولو او ثانوي انتان کنټرول باندې ولاړه ده.'],
      },
      medicineCategories: {
        en: [
          'Oral or IV rehydration electrolytes to combat diarrhea dehydration',
          'Gentle mouth antiseptic rinses',
          'Veterinarian-assessed antibiotics ONLY to control secondary bacterial pneumonia/enteritis',
        ],
        ur: [
          'دست سے ہونے والی پانی کی کمی کے لیے او آر ایس اور ڈرپ',
          'منہ کے زخم دھونے کا ہلکا جراثیم کش محلول',
          'ثانوی نمونیا یا آنتوں کے انفیکشن کے لیے صرف ڈاکٹر کے مشورے سے اینٹی بایوٹک',
        ],
        ps: [
          'د اوبو کمښت لپاره ORS او سیروم',
          'د خولې نرم ضدعفوني محلول',
          'د ثانوي سینه بغل لپاره یوازې د ډاکټر په مشوره انټي بیوټیک',
        ],
      },
      supportiveCare: {
        en: ['Offer warm gruel, soft leaves, and clean water; keep sick goats warm and dry'],
        ur: ['نرم پتے، دلیہ اور صاف پانی دیں؛ جانور کو خشک اور گرم رکھیں'],
        ps: ['نرمې پاڼې، دلیا او پاکې اوبه ورکړئ؛ څاروي وچ او ګرم وساتئ'],
      },
      isolationRequirements: {
        en: 'Strict quarantine of sick goats/sheep and immediate reporting to livestock veterinary doctors.',
        ur: 'بیمار بکریوں کو فوراً الگ کریں اور ویٹرنری ڈاکٹر کو اطلاع دیں۔',
        ps: 'ناروغه وزې سمدستي جلا کړئ او وترنري ډاکټر ته خبر ورکړئ.',
      },
      recoveryMonitoring: {
        en: 'Recovery takes 2–3 weeks; monitor hydration and breathing closely.',
        ur: 'صحت یابی میں 2 سے 3 ہفتے لگتے ہیں؛ پانی کی کمی اور سانس پر نظر رکھیں۔',
        ps: 'رغیدنه ۲-۳ اونۍ نیسي؛ اوبه او ساه وڅارئ.',
      },
      preventionGuidance: {
        en: 'Single PPR vaccine dose gives long-lasting protection (typically 1–3 years); quarantine all market purchases for 21 days.',
        ur: 'پی پی آر ویکسین طویل تحفظ دیتی ہے؛ منڈی سے لائے نئے جانوروں کو 21 دن الگ رکھیں۔',
        ps: 'د PPR واکسین اوږدمهاله خوندیتوب ورکوي؛ نوي څاروي ۲۱ ورځې جلا وساتئ.',
      },
      withdrawalPeriodNote: {
        en: 'Follow prescribed milk and meat withdrawal periods for any antibiotics administered.',
        ur: 'استعمال شدہ ادویات کے دودھ اور گوشت کے وقفے پر عمل کریں۔',
        ps: 'د کارول شویو درملو د شیدو او غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Vaccinate kids/lambs at 3–4 months of age', 'Quarantine new goats/sheep for 21 days', 'Disinfect sheds'],
      ur: ['3 سے 4 ماہ کی عمر میں پی پی آر ویکسین', 'نئے جانوروں کا 21 دن کا قرنطینہ', 'باڑے کی صفائی'],
      ps: ['په ۳-۴ میاشتنۍ کې PPR واکسین', 'د نویو څارویو ۲۱ ورځنی قرنطین', 'د غوجل ضدعفوني'],
    },
    vaccinationInfo: {
      en: 'Live attenuated PPR vaccine at 3–4 months of age, repeated per regional veterinary schedule (annually or every 2–3 years).',
      ur: '3 سے 4 ماہ کی عمر میں پی پی آر ویکسین، اور پھر علاقائی شیڈول کے مطابق دہرائی جاتی ہے۔',
      ps: 'په ۳-۴ میاشتنۍ کې د PPR واکسین او بیا د سیمه ییز مهالویش له مخې.',
    },
    whenToContactVet: {
      en: ['IMMEDIATELY upon seeing fever, eye/nose crusting, mouth sores, or severe diarrhea in goats/sheep'],
      ur: ['بکریوں یا بھیڑوں میں بخار، آنکھ ناک کی رطوبت، منہ کے زخم یا شدید دست دیکھتے ہی فوراً'],
      ps: ['په وزو او پسونو کې د تبې، پزې اوبو، خولې زخمونو یا اسهال په لیدو سمدستي'],
    },
    complications: {
      en: ['High flock mortality (up to 80% in unvaccinated herds)', 'Abortion in pregnant does/ewes'],
      ur: ['ریوڑ میں بڑے پیمانے پر ہلاکتیں', 'حاملہ بکریوں میں اسقاط حمل'],
      ps: ['په رمه کې پراخه مړینه', 'په امیندواره وزو کې سقط'],
    },
    searchKeywords: ['ppr', 'goat plague', 'goat', 'sheep', 'diarrhea', 'mouth sores', 'eye discharge', 'پی پی آر'],
  },
  {
    id: 'enterotoxemia',
    primaryCategory: 'sheep',
    categories: ['sheep', 'goats', 'calves'],
    organSystem: 'digestive',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_goat_sheep_1797010141387.jpg',
    published: true,
    name: {
      en: 'Enterotoxemia (Pulpy Kidney / Overeating Disease)',
      ur: 'انٹیروٹوکسمیا (پھڑکی / زیادہ دانے کی بیماری)',
      ps: 'انټیروټوکسیمیا (د ډېرو غلو ناروغي)',
    },
    shortExplanation: {
      en: 'Sudden fatal gut toxin disease in well-fed sheep and goats triggered by abrupt rich grain or lush feed intake.',
      ur: 'اچانک زیادہ دانہ یا ہرا چارہ کھانے سے بھیڑ بکریوں کی انتڑیوں میں زہر بننے کی جان لیوا بیماری۔',
      ps: 'ناڅاپي ډېر غله یا شنه واښه خوړلو له امله په پسونو او وزو کې د کولمو د زهرجنېدو وژونکې ناروغي ده.',
    },
    introduction: {
      en: 'Enterotoxemia (Clostridium perfringens type D) strikes the healthiest, fastest-growing lambs, sheep, and goats when sudden dietary changes allow gut bacteria to multiply and release deadly toxins.',
      ur: 'انٹیروٹوکسمیا (پھڑکی) صحت مند اور تیزی سے بڑھنے والی بھیڑ بکریوں کو نشانہ بناتی ہے جب خوراک میں اچانک تبدیلی یا زیادہ اناج سے آنتوں میں زہریلے مادے پیدا ہوتے ہیں۔',
      ps: 'انټیروټوکسیمیا تر ټولو روغ او چاغ پسونه او وزې نیسي کله چې د خوړو ناڅاپي بدلون په کولمو کې زهرجن مواد پیدا کړي.',
    },
    causes: {
      en: [
        'Clostridium perfringens type D toxin in the small intestine',
        'Sudden switch to rich grain, lush pasture, or excessive milk in lambs/kids',
      ],
      ur: [
        'کلسٹریڈیم پرفرنجنز ٹائپ ڈی جراثیم کا زہر',
        'اچانک زیادہ دانہ، ونڈا یا تازہ چارہ کھانا',
      ],
      ps: [
        'د Clostridium perfringens type D زهر',
        'ناڅاپي ډېر غلې، ونده یا تازه واښه خوړل',
      ],
    },
    symptoms: {
      en: [
        'Often sudden death in healthy kids/lambs without prior warning',
        'Severe abdominal pain, crying, green pasty diarrhea',
        'Convulsions, head thrown back (opisthotonos), foaming at mouth',
      ],
      ur: [
        'اکثر صحت مند جانور کی اچانک موت',
        'پیٹ میں شدید درد، چیخنا اور سبز پتلے دست',
        'جھٹکے لگنا، گردن پیچھے اکڑنا اور منہ سے جھاگ آنا',
      ],
      ps: [
        'ډېر کله د روغ څاروي ناڅاپي مړینه',
        'د خېټې سخت درد او شین اسهال',
        'عصبي ټکانونه، د غاړې شاته کږېدل او د خولې ځګ',
      ],
    },
    earlyWarningSigns: {
      en: ['Sudden dullness and abdominal discomfort hours after heavy grain or lush grazing'],
      ur: ['زیادہ دانہ کھانے کے چند گھنٹوں بعد بے چینی اور سستی'],
      ps: ['تر ډېرو غلو خوړلو څو ساعته وروسته بې قراري'],
    },
    transmission: {
      en: 'Not contagious; bacteria normally reside in gut and multiply only when diet triggers starch overload.',
      ur: 'یہ متعدی مرض نہیں، خوراک کی بے احتیاطی سے اندرونی جراثیم زہر بناتے ہیں۔',
      ps: 'ساري ناروغي نه ده، بلکې د خوړو بې احتیاطۍ له امله رامنځته کیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary flock history, sudden death pattern, and post-mortem/toxin testing by vet'],
      ur: ['ریوڑ کی خوراک کی تاریخ اور ویٹرنری تشخیص'],
      ps: ['د رمې د خوړو تاریخچه او وترنري تشخیص'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Acute cases progress too fast for cure; immediate veterinary antitoxin (where available), supportive fluids, and rapid herd-wide dietary correction + vaccination protect remaining animals.'],
        ur: ['شدید حالت میں وقت بہت کم ہوتا ہے؛ فوری ویٹرنری اینٹی ٹاکسن (اگر دستیاب ہو) اور باقی ریوڑ کی خوراک فوری بدل کر ویکسین لگوانا ضروری ہے۔'],
        ps: ['حاده پېښې ډېرې چټکې دي؛ سمدستي ډاکټر ته مراجعه، د پاتې رمې خوراک سمول او واکسین کول مهم دي.'],
      },
      medicineCategories: {
        en: [
          'Veterinarian-administered Clostridium antitoxin (if caught early) and emergency shock support',
          'Immediate ETV (Enterotoxemia) vaccination of unaffected flock members under vet guidance',
        ],
        ur: ['ابتدائی صورت میں ڈاکٹر کے ذریعے اینٹی ٹاکسن', 'باقی صحت مند ریوڑ کی فوری ETV ویکسینیشن'],
        ps: ['په لومړني پړاو کې انټي ټاکسین', 'د پاتې روغو څارویو سمدستي ETV واکسین'],
      },
      supportiveCare: {
        en: ['Remove all grain immediately and feed only clean dry hay/roughage during an outbreak'],
        ur: ['فوراً دانہ/ونڈا بند کریں اور صرف خشک بھوسہ یا گھاس دیں'],
        ps: ['سمدستي غلې بندې کړئ او یوازې وچ بوس ورکړئ'],
      },
      isolationRequirements: {
        en: 'Stop group grain trough access immediately.',
        ur: 'اجتماعی دانے کی کھورلی فوری بند کریں۔',
        ps: 'د غلو ګډه تغذیه سمدستي ودروئ.',
      },
      recoveryMonitoring: {
        en: 'Watch remaining animals closely for 48–72 hours after diet correction.',
        ur: 'خوراک بدلنے کے بعد 48 سے 72 گھنٹے باقی جانوروں پر نظر رکھیں۔',
        ps: 'تر خوراک سمولو وروسته تر ۴۸-۷۲ ساعتونو پاتې څاروي وڅارئ.',
      },
      preventionGuidance: {
        en: 'Routine ETV vaccination every 6 months and gradual grain introduction over 14 days.',
        ur: 'ہر 6 ماہ بعد باقاعدہ ETV ویکسین اور خوراک میں بتدریج تبدیلی۔',
        ps: 'هره شپږ میاشتې ETV واکسین او په ۱۴ ورځو کې تدریجي خوراک بدلون.',
      },
      withdrawalPeriodNote: {
        en: 'Observe veterinarian-advised withdrawal if any medicine was given.',
        ur: 'ادویات کی صورت میں حفاظتی وقفہ پورا کریں۔',
        ps: 'د درملو د انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Vaccinate ewes/does 4 weeks before birth and lambs/kids at 6–8 weeks', 'Never introduce heavy grain suddenly'],
      ur: ['بچہ دینے سے 4 ہفتے پہلے ماں کی اور 6-8 ہفتے میں بچوں کی ویکسینیشن', 'دانہ ہمیشہ آہستہ آہستہ بڑھائیں'],
      ps: ['تر زیږون ۴ اونۍ مخکې د مور او په ۶-۸ اونیو کې د بچو واکسین', 'غلې په کراره زیاتې کړئ'],
    },
    vaccinationInfo: {
      en: 'Enterotoxemia (ETV) vaccine: lambs/kids at 6–8 weeks, booster 4 weeks later, then every 6 months.',
      ur: 'انٹیروٹوکسمیا (ETV) ویکسین: 6-8 ہفتے میں پہلی خوراک، 4 ہفتے بعد بوسٹر، پھر ہر 6 ماہ بعد۔',
      ps: 'د ETV واکسین: په ۶-۸ اونیو کې لومړی ډوز، ۴ اونۍ وروسته بوسټر او بیا هرو ۶ میاشتو کې.',
    },
    whenToContactVet: {
      en: ['Immediately on sudden unexplained death of healthy sheep/goats or convulsions'],
      ur: ['صحت مند بھیڑ بکری کی اچانک موت یا جھٹکوں کی صورت میں فوراً'],
      ps: ['د روغو پسونو یا وزو د ناڅاپي مړینې یا عصبي ټکانونو پر مهال سمدستي'],
    },
    complications: {
      en: ['Sudden death within hours', 'Multiple flock losses if grain feeding continues'],
      ur: ['چند گھنٹوں میں موت', 'خوراک نہ بدلنے پر مزید ہلاکتیں'],
      ps: ['په څو ساعتونو کې مړینه', 'د خوړو نه بندولو پر مهال نور زیانونه'],
    },
    searchKeywords: ['enterotoxemia', 'etv', 'pulpy kidney', 'overeating', 'sudden death', 'sheep', 'goats', 'پھڑکی'],
  },
  {
    id: 'goat-pox',
    primaryCategory: 'goats',
    categories: ['goats', 'sheep'],
    organSystem: 'skin_hoof',
    severity: 'high',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_goat_sheep_1797010141387.jpg',
    published: true,
    name: {
      en: 'Goat Pox (and Sheep Pox)',
      ur: 'بکری اور بھیڑ کی چیچک (پاکس)',
      ps: 'د وزو او پسونو چیچک (Pox)',
    },
    shortExplanation: {
      en: 'Contagious viral pox infection causing fever, widespread skin scabs/nodules, swollen eyelids, and respiratory distress.',
      ur: 'بکریوں اور بھیڑوں کی متعدی وائرل بیماری جو بخار، جلد پر دانے اور پپڑیاں، اور سانس کی تکلیف پیدا کرتی ہے۔',
      ps: 'د وزو او پسونو ساري ویروسي ناروغي ده چې تبه، پر پوستکي دانې او د ساه تنګي راولي.',
    },
    introduction: {
      en: 'Goat Pox and Sheep Pox are severe viral diseases causing painful nodules and scabs over hairless skin (face, ears, udder, under tail) and internal lesions in lungs.',
      ur: 'بکری اور بھیڑ کی چیچک ایک سنگین وائرل مرض ہے جس میں چہرے، کان، حیوانے اور دم کے نیچے دانے نکلتے ہیں اور اندرونی اعضاء بھی متاثر ہو سکتے ہیں۔',
      ps: 'د وزو او پسونو چیچک سخته ویروسي ناروغي ده چې پر مخ، غوږونو، غوجل او لکۍ لاندې دانې راولي او سږي هم اغېزمنوي.',
    },
    causes: {
      en: ['Capripoxvirus (Goatpox / Sheeppox virus)', 'Direct contact, respiratory aerosols, and biting insects'],
      ur: ['کیپری پاکس وائرس', 'براہ راست رابطہ، سانس اور کیڑے مکوڑے'],
      ps: ['Capripoxvirus', 'مستقیم تماس، تنفسي څاڅکي او حشرات'],
    },
    symptoms: {
      en: [
        'High fever, dullness, and swollen eyelids with eye/nose discharge',
        'Red spots turning into hard nodules and scabs on lips, ears, udder, and inner thighs',
        'Labored breathing if lung lesions develop',
      ],
      ur: [
        'تیز بخار، آنکھوں پر سوجن اور ناک سے مواد',
        'ہونٹوں، کانوں، حیوانے اور رانوں پر سرخ دانے اور سخت پپڑیاں',
        'پھیپھڑوں میں دانے بننے سے سانس کی تکلیف',
      ],
      ps: [
        'سخته تبه، پړسېدلي باڼه او له پزې اوبه',
        'پر شونډو، غوږونو، غوجل او ورنونو سرې دانې او پوټکي',
        'په سږو کې د دانو له امله ساه تنګي',
      ],
    },
    earlyWarningSigns: {
      en: ['Fever, watery nose, and small red patches on hairless skin under tail or groin'],
      ur: ['بخار، ناک سے پانی اور دم کے نیچے جلد پر سرخ دھبے'],
      ps: ['تبه، د پزې اوبه او تر لکۍ لاندې سرې نقطې'],
    },
    transmission: {
      en: 'Direct contact with scabs, aerosols, contaminated pens, and biting flies.',
      ur: 'دانوں کے کھونٹ، سانس، آلودہ باڑے اور مکھیوں سے پھیلتی ہے۔',
      ps: 'د دانو پوټکو، ساه، ککړ غوجل او مچانو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary physical exam of pox nodules and laboratory PCR if needed'],
      ur: ['ڈاکٹر کے ذریعے دانوں کا معائنہ اور لیبارٹری پی سی آر ٹیسٹ'],
      ps: ['د ډاکټر لخوا د دانو معاینه او PCR معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['No direct antiviral cure; veterinary supportive care controls fever, protects skin scabs from secondary bacterial infection/flies, and treats secondary pneumonia.'],
        ur: ['وائرس کا براہ راست علاج نہیں؛ بخار کم کرنے، زخموں کو مکھیوں اور انفیکشن سے بچانے اور ثانوی نمونیا کے علاج پر توجہ دی جاتی ہے۔'],
        ps: ['مستقیم ویروسي درمل نشته؛ د تبې کمول، د زخمونو ساتنه او د ثانوي انتان درملنه کیږي.'],
      },
      medicineCategories: {
        en: [
          'Antipyretic/anti-inflammatory relief and topical antiseptic wound care',
          'Veterinarian-prescribed antibiotics ONLY for secondary skin/lung bacterial infection',
        ],
        ur: ['بخار کم کرنے والی دوا اور زخموں کے لیے جراثیم کش مرہم', 'ثانوی انفیکشن پر صرف ڈاکٹر کے مشورے سے اینٹی بایوٹک'],
        ps: ['د تبې ضد درمل او د زخمونو ضدعفوني ملهم', 'د ثانوي انتان لپاره یوازې د ډاکټر انټي بیوټیک'],
      },
      supportiveCare: {
        en: ['Soft palatable feed, clean warm shelter, and fly protection'],
        ur: ['نرم خوراک، صاف گرم جگہ اور مکھیوں سے بچاؤ'],
        ps: ['نرم خواړه، پاک ګرم ځای او د مچانو مخنیوی'],
      },
      isolationRequirements: {
        en: 'Immediate strict isolation for at least 4–6 weeks until all scabs fall off and heal.',
        ur: 'تمام پپڑیاں جھڑنے اور زخم بھرنے تک 4 سے 6 ہفتے مکمل علیحدگی رکھیں۔',
        ps: 'تر ۴-۶ اونیو بشپړ قرنطین ترڅو ټول پوټکي ولوېږي.',
      },
      recoveryMonitoring: {
        en: 'Scabs heal over 3–5 weeks; monitor young kids closely for breathing issues.',
        ur: 'زخم 3 سے 5 ہفتوں میں بھرتے ہیں؛ چھوٹے بچوں کے سانس پر نظر رکھیں۔',
        ps: 'زخمونه په ۳-۵ اونیو کې رغیږي؛ واړه بچي وڅارئ.',
      },
      preventionGuidance: {
        en: 'Annual Goat Pox / Sheep Pox vaccination and 21-day quarantine for new stock.',
        ur: 'سالانہ پاکس ویکسینیشن اور نئے جانوروں کا 21 دن کا قرنطینہ۔',
        ps: 'کلنی واکسین او د نویو څارویو ۲۱ ورځنی قرنطین.',
      },
      withdrawalPeriodNote: {
        en: 'Observe prescribed withdrawal periods on any supportive antibiotics.',
        ur: 'استعمال شدہ ادویات کے دودھ اور گوشت کے وقفے کا خیال رکھیں۔',
        ps: 'د کارول شویو درملو انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Annual Goat/Sheep Pox vaccination', 'Strict quarantine and shed disinfection'],
      ur: ['سالانہ ویکسینیشن', 'قرنطینہ اور باڑے کی جراثیم کش صفائی'],
      ps: ['کلنی واکسین', 'قرنطین او د غوجل ضدعفوني'],
    },
    vaccinationInfo: {
      en: 'Live attenuated Goat/Sheep Pox vaccine administered annually before winter/spring.',
      ur: 'ہر سال سردی یا بہار سے پہلے گوٹ/شیپ پاکس ویکسین۔',
      ps: 'هره کال تر ژمي یا پسرلي مخکې واکسین تطبیق کیږي.',
    },
    whenToContactVet: {
      en: ['Upon noticing fever with pox nodules on face/udder or breathing difficulty'],
      ur: ['بخار کے ساتھ جسم پر دانے یا سانس کی تکلیف پر فوراً'],
      ps: ['د تبې، دانو یا ساه تنګۍ په لیدو سمدستي'],
    },
    complications: {
      en: ['Severe mortality in kids/lambs', 'Blindness from eye lesions, mastitis, abortion'],
      ur: ['بچوں میں اموات، آنکھوں کا نقصان، مسٹائٹس اور اسقاط حمل'],
      ps: ['په بچو کې مړینه، سترګو زیان، ماسټایټس او سقط'],
    },
    searchKeywords: ['goat pox', 'sheep pox', 'skin nodules', 'scabs', 'fever', 'چیچک', 'پاکس'],
  },
  {
    id: 'ccpp-goats',
    primaryCategory: 'goats',
    categories: ['goats'],
    organSystem: 'respiratory',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_goat_sheep_1797010141387.jpg',
    published: true,
    name: {
      en: 'Contagious Caprine Pleuropneumonia (CCPP)',
      ur: 'سی سی پی پی (بکریوں کا متعدی نمونیا)',
      ps: 'سي سي پي پي (د وزو ساري سینه بغل)',
    },
    shortExplanation: {
      en: 'Severe, fast-spreading lung and chest infection specific to goats causing high fever, painful cough, and high herd losses.',
      ur: 'بکریوں کے پھیپھڑوں اور سینے کی انتہائی خطرناک متعدی بیماری جس میں تیز بخار، تکلیف دہ کھانسی اور سانس کی شدید تنگی ہوتی ہے۔',
      ps: 'د وزو د سږو ډېره چټکه ساري ناروغي ده چې سخته تبه، دردناک ټوخی او سخت تنفسي تکلیف راولي.',
    },
    introduction: {
      en: 'CCPP is caused by Mycoplasma capricolum subspecies capripneumoniae (Mccp). It spreads rapidly through goat herds by coughing aerosols and causes heavy fluid buildup in the chest cavity.',
      ur: 'سی سی پی پی بکریوں میں مائیکوپلازما جراثیم سے پھیلنے والا شدید نمونیا ہے جس میں پھیپھڑوں اور سینے میں پانی بھر جاتا ہے اور اموات بہت زیادہ ہوتی ہیں۔',
      ps: 'CCPP یوه خطرناکه ناروغي ده چې یوازې وزې نیسي او په سږو او سینه کې اوبه جمع کوي.',
    },
    causes: {
      en: ['Mycoplasma capricolum subsp. capripneumoniae', 'Stress from cold weather, rain, overcrowding, or transport'],
      ur: ['مائیکوپلازما کیپری نیومونی جراثیم', 'سردی، بارش، بھیڑ یا سفر کا دباؤ'],
      ps: ['Mycoplasma capricolum باکتریا', 'یخني، باران، ګڼه ګوڼه او د سفر فشار'],
    },
    symptoms: {
      en: [
        'High fever (41°C) and severe weakness',
        'Frequent painful cough; goat stands with neck stretched and elbows turned out to breathe',
        'Grunting on breathing, nasal discharge, and froth around mouth at late stages',
      ],
      ur: [
        'تیز بخار اور شدید کمزوری',
        'بار بار دردناک کھانسی، گردن آگے پھیلا کر کھڑے ہونا',
        'سانس کے ساتھ کراہنے کی آواز، ناک بہنا اور منہ پر جھاگ',
      ],
      ps: [
        'سخته تبه او ډېر ضعف',
        'دردناک ټوخی، غاړه مخکې غځول ترڅو ساه واخلي',
        'د ساه پر مهال زګېروی، پزې اوبه او د خولې ځګ',
      ],
    },
    earlyWarningSigns: {
      en: ['Lagging behind herd, sudden fever, and dry hacking cough'],
      ur: ['ریوڑ سے پیچھے رہنا، اچانک بخار اور خشک کھانسی'],
      ps: ['له رمې شاته پاتې کیدل، ناڅاپي تبه او وچ ټوخی'],
    },
    transmission: {
      en: 'Aerosol droplets when infected goats cough in close quarters.',
      ur: 'کھانستے ہوئے جانور کے سانس کے ذرات سے قریبی بکریوں میں پھیلتی ہے۔',
      ps: 'د ټوخي له لارې نږدې وزو ته خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary chest exam, outbreak history, and laboratory PCR/serology'],
      ur: ['ویٹرنری ڈاکٹر کے ذریعے سینے کا معائنہ اور لیبارٹری ٹیسٹ'],
      ps: ['د ډاکټر معاینه او لابراتواري معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Early veterinary targeted antimicrobial therapy specific for Mycoplasma along with anti-inflammatory support significantly reduces flock mortality.'],
        ur: ['ابتدائی مراحل میں ڈاکٹر کے معائنے کے بعد مائیکوپلازما کے خلاف مخصوص اینٹی بایوٹک اور سوجن کم کرنے والی دوا سے ریوڑ کو بچایا جا سکتا ہے۔'],
        ps: ['په لومړني پړاو کې د ډاکټر لخوا د مایکوپلازما ضد ځانګړي درمل د مړینې کچه راټیټوي.'],
      },
      medicineCategories: {
        en: [
          'Veterinarian-prescribed anti-mycoplasma antibiotics strictly upon clinical assessment',
          'Anti-inflammatory / analgesic chest comfort medicines',
        ],
        ur: ['ڈاکٹر کے معائنے کے بعد مخصوص اینٹی مائیکوپلازما ادویات', 'بخار اور سینے کی تکلیف کم کرنے والی ادویات'],
        ps: ['د ډاکټر له کتنې وروسته ځانګړي انټي بیوټیک', 'د تبې او درد ضد درمل'],
      },
      supportiveCare: {
        en: ['Warm, dry, airy shelter; avoid cold drafts; feed high-energy palatable leaves/gruel'],
        ur: ['گرم، خشک اور ہوا دار جگہ؛ ٹھنڈی ہوا سے بچاؤ اور طاقتور نرم چارہ'],
        ps: ['ګرم، وچ، هوا داره ځای او نرمه تغذیه'],
      },
      isolationRequirements: {
        en: 'Isolate coughing goats immediately and avoid mixing with other flocks.',
        ur: 'کھانسی والی بکریوں کو فوراً الگ کریں۔',
        ps: 'ټوخي لرونکې وزې سمدستي جلا کړئ.',
      },
      recoveryMonitoring: {
        en: 'Monitor breathing ease and appetite for 10–14 days.',
        ur: '10 سے 14 دن سانس اور خوراک کی نگرانی کریں۔',
        ps: 'تر ۱۰-۱۴ ورځو ساه او خوراک وڅارئ.',
      },
      preventionGuidance: {
        en: 'CCPP vaccination in endemic areas and strict 21-day quarantine of new goats.',
        ur: 'متاثرہ علاقوں میں CCPP ویکسینیشن اور نئی بکریوں کا 21 دن کا قرنطینہ۔',
        ps: 'د CCPP واکسین او د نویو وزو ۲۱ ورځنی قرنطین.',
      },
      withdrawalPeriodNote: {
        en: 'Strictly observe milk and meat withdrawal periods assigned by your veterinarian.',
        ur: 'دودھ اور گوشت کے استعمال کا مقررہ حفاظتی وقفہ لازمی پورا کریں۔',
        ps: 'د شیدو او غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['CCPP vaccination', 'Dry, well-ventilated goat housing', 'Quarantine new purchases'],
      ur: ['سی سی پی پی ویکسین', 'خشک اور ہوا دار باڑہ', 'نئی بکریوں کا قرنطینہ'],
      ps: ['د CCPP واکسین', 'وچ او هوا داره ځای', 'د نویو وزو قرنطین'],
    },
    vaccinationInfo: {
      en: 'Inactivated CCPP vaccine given to goats above 3 months, with booster and annual revaccination per vet guidance.',
      ur: '3 ماہ سے بڑی بکریوں کو ڈاکٹر کے شیڈول کے مطابق CCPP ویکسین لگائی جاتی ہے۔',
      ps: 'له ۳ میاشتو پورته وزو ته د ډاکټر په لارښوونه CCPP واکسین ورکول کیږي.',
    },
    whenToContactVet: {
      en: ['Immediately when goats show painful coughing, fever, or stretched-neck breathing'],
      ur: ['بکریوں میں تیز بخار، دردناک کھانسی یا گردن تان کر سانس لینے پر فوراً'],
      ps: ['په وزو کې د دردناک ټوخي، تبې یا سختې ساه پر مهال سمدستي'],
    },
    complications: {
      en: ['60–100% flock morbidity and heavy mortality if untreated'],
      ur: ['بروقت علاج نہ ہونے پر ریوڑ میں شدید ہلاکتیں'],
      ps: ['د نه درملنې پر مهال په رمه کې ډېره مړینه'],
    },
    searchKeywords: ['ccpp', 'pleuropneumonia', 'goat cough', 'breathing', 'mycoplasma', 'بکری نمونیا'],
  },
  {
    id: 'foot-rot',
    primaryCategory: 'sheep',
    categories: ['sheep', 'goats', 'cattle'],
    organSystem: 'skin_hoof',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_goat_sheep_1797010141387.jpg',
    published: true,
    name: {
      en: 'Foot Rot',
      ur: 'کھر گلنا (فٹ راٹ)',
      ps: 'د پښې خوسا کېدل (Foot Rot)',
    },
    shortExplanation: {
      en: 'Painful contagious bacterial hoof infection in wet muddy conditions causing foul-smelling rot and severe lameness.',
      ur: 'گیلے اور کیچڑ والے ماحول میں کھروں کی جراثیمی بیماری جس میں کھر سے بدبو آتی ہے اور جانور لنگڑاتا ہے۔',
      ps: 'په لوند او خټین چاپېریال کې د سُومونو باکتریایي انتان دی چې بد بوی او سخت ګوډوالی راولي.',
    },
    introduction: {
      en: 'Foot Rot occurs when wet, muddy ground softens hoof tissue and bacteria (Dichelobacter nodosus and Fusobacterium necrophorum) invade between the claws.',
      ur: 'فٹ راٹ بارش یا گیلی زمین میں کھروں کے نرم ہونے سے شروع ہوتا ہے جب جراثیم انگلیوں کے درمیان زخم کر دیتے ہیں۔',
      ps: 'فوټ راټ د لندبل له امله د سُومونو د نرمېدو وروسته هغه وخت رامنځته کیږي کله چې باکتریا د سُوم ترمنځ ننوځي.',
    },
    causes: {
      en: ['Dichelobacter nodosus and Fusobacterium necrophorum bacteria', 'Wet, muddy bedding and overgrown untrimmed hooves'],
      ur: ['فوسوبیکٹیریم اور ڈائیچیلوبیکٹر جراثیم', 'گیلا کیچڑ والا فرش اور بڑھے ہوئے غیر تراشیدہ کھر'],
      ps: ['Dichelobacter او Fusobacterium باکتریا', 'لوند بستر او نه پرې شوي اوږده سُومونه'],
    },
    symptoms: {
      en: [
        'Sudden lameness in one or more feet; sheep may graze on their knees',
        'Red, swollen skin between hooves with grayish foul-smelling discharge',
        'Underrunning and separation of hoof horn in severe cases',
      ],
      ur: [
        'ایک یا زیادہ پاؤں میں لنگڑا پن؛ بھیڑ گھٹنوں کے بل چرنے لگتی ہے',
        'کھروں کے درمیان سوجن اور انتہائی بدبودار مواد',
        'شدید صورت میں کھر کے خول کا اترنا',
      ],
      ps: [
        'په یوه یا څو پښو کې ګوډوالی؛ پسه په زنګنونو څرېږي',
        'د سُومونو ترمنځ پړسوب او بدبویه مواد',
        'په سخت حالت کې د سُوم جلا کېدل',
      ],
    },
    earlyWarningSigns: {
      en: ['Slight limp and warmth/redness between hoof claws'],
      ur: ['ہلکا لنگڑا پن اور کھروں کے درمیان سرخی'],
      ps: ['لږ ګوډوالی او د سُوم ترمنځ سوروالی'],
    },
    transmission: {
      en: 'Bacteria survive up to 2 weeks in warm wet mud and spread from infected feet on shared bedding/trails.',
      ur: 'گندے اور گیلے راستوں اور باڑے کی مٹی سے صحت مند پاؤں میں لگتی ہے۔',
      ps: 'په لنده خاوره او ګډو لارو کې نورو څارویو ته خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary foot inspection noting characteristic foul odor and interdigital rot'],
      ur: ['کھر کا معائنہ اور مخصوص بدبو سے تشخیص'],
      ps: ['د سُوم معاینه او له ځانګړي بد بوی څخه تشخیص'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Careful gentle hoof paring by trained staff/vet, regular antiseptic footbaths, moving herd to dry ground, and vet-prescribed systemic therapy in severe outbreaks.'],
        ur: ['تربیت یافتہ عملے یا ڈاکٹر کے ذریعے کھروں کی صفائی، جراثیم کش فٹ باتھ، خشک جگہ منتقلی اور شدید صورت میں ڈاکٹر کی تجویز کردہ دوا۔'],
        ps: ['د سُومونو پاکول، ضدعفوني د پښو حوض، وچ ځای ته انتقال او په سختو حالاتو کې د ډاکټر درملنه.'],
      },
      medicineCategories: {
        en: [
          'Veterinary antiseptic footbath solutions (e.g. zinc sulfate solution as instructed by vet)',
          'Vet-prescribed antibiotics ONLY when severe deep tissue infection exists',
        ],
        ur: ['ڈاکٹر کی ہدایت کے مطابق زنک سلفیٹ فٹ باتھ', 'گہرے انفیکشن کی صورت میں ڈاکٹر کی تجویز کردہ دوا'],
        ps: ['د ډاکټر په لارښوونه ضدعفوني د پښو مینځل', 'یوازې په ژور انتان کې د ډاکټر انټي بیوټیک'],
      },
      supportiveCare: {
        en: ['Keep feet dry and clean; provide good nutrition while lameness heals'],
        ur: ['پاؤں خشک اور صاف رکھیں اور آسانی سے ملنے والا چارہ دیں'],
        ps: ['پښې وچې او پاکې وساتئ او نږدې خواړه ورکړئ'],
      },
      isolationRequirements: {
        en: 'Separate lame sheep/goats onto clean dry straw/concrete away from wet mud.',
        ur: 'لنگڑے جانوروں کو کیچڑ سے نکال کر خشک جگہ الگ رکھیں۔',
        ps: 'ګوډ څاروي له خټو څخه وچ ځای ته جلا کړئ.',
      },
      recoveryMonitoring: {
        en: 'Re-examine trimmed feet weekly until hoof horn regrows cleanly.',
        ur: 'ہر ہفتے کھروں کا معائنہ کریں جب تک زخم مکمل ٹھیک نہ ہو جائے۔',
        ps: 'هره اونۍ سُومونه وګورئ ترڅو بشپړ روغ شي.',
      },
      preventionGuidance: {
        en: 'Routine hoof trimming, dry drainage in pens, and footbaths during wet seasons.',
        ur: 'باقاعدہ کھر تراشی، باڑے میں نکاسی آب اور برسات میں فٹ باتھ۔',
        ps: 'منظم سُوم پرې کول، په غوجل کې د اوبو وتلو لار او ضدعفوني.',
      },
      withdrawalPeriodNote: {
        en: 'Follow withdrawal labels if systemic antibiotics are used.',
        ur: 'اگر انجیکشن لگایا گیا ہو تو حفاظتی وقفے کی پابندی کریں۔',
        ps: 'که انټي بیوټیک کارول شوي وي انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Keep pens dry', 'Regular hoof trimming', 'Quarantine and footbath new arrivals'],
      ur: ['باڑہ خشک رکھیں', 'باقاعدہ کھر تراشی', 'نئے جانوروں کا فٹ باتھ'],
      ps: ['غوجل وچ وساتئ', 'سُومونه پر وخت پرې کړئ', 'د نویو څارویو پښې ومینځئ'],
    },
    vaccinationInfo: {
      en: 'Targeted multivalent foot rot vaccines exist in some regions; management and dry hygiene remain key.',
      ur: 'بنیادی بچاؤ خشک جگہ اور صفائی سے ہوتا ہے۔',
      ps: 'اصلي مخنیوی وچ ځای او پاکوالی دی.',
    },
    whenToContactVet: {
      en: ['When multiple sheep/goats limp, graze on knees, or have foul-smelling hoof rot'],
      ur: ['جب کئی جانور لنگڑائیں، گھٹنوں پر چلیں یا کھر سے بدبو آئے'],
      ps: ['کله چې څو څاروي ګوډ وي یا سُومونه بد بوی کوي'],
    },
    complications: {
      en: ['Chronic deformity of hooves, fly strike (maggots), severe weight loss'],
      ur: ['کھروں کا مستقل ٹیڑھا پن، زخم میں کیڑے اور وزن میں کمی'],
      ps: ['د سُوم دایمي خرابوالی، چینجي او ډنګروالی'],
    },
    searchKeywords: ['foot rot', 'lameness', 'hoof', 'foul smell', 'sheep', 'goats', 'فٹ راٹ', 'کھر'],
  },
  {
    id: 'orf-ecthyma',
    primaryCategory: 'goats',
    categories: ['goats', 'sheep'],
    organSystem: 'skin_hoof',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: true,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_goat_sheep_1797010141387.jpg',
    published: true,
    name: {
      en: 'Orf (Contagious Ecthyma / Sore Mouth)',
      ur: 'اورف (ہونٹوں اور منہ کے کھردرے زخم)',
      ps: 'اورف (د خولې او شونډو ساري زخمونه)',
    },
    shortExplanation: {
      en: 'ZOONOTIC viral disease of goats and sheep causing thick scabby sores on lips and muzzle; spreads to human hands if touched without gloves.',
      ur: 'بکریوں اور بھیڑوں کی وائرل بیماری جو ہونٹوں پر موٹی پپڑیاں بناتی ہے؛ بغیر دستانوں کے چھونے سے انسانوں کے ہاتھوں پر بھی ہو سکتی ہے۔',
      ps: 'د وزو او پسونو ویروسي ناروغي ده چې پر شونډو پوټکي راولي؛ بې له دستکشو لمس کولو انسان ته هم لیږدېدلی شي.',
    },
    introduction: {
      en: 'Orf (Contagious Ecthyma) is caused by a Parapoxvirus. While self-limiting in 3–4 weeks, painful lip scabs stop kids/lambs from suckling and can transfer to teats or to farmers hands.',
      ur: 'اورف ایک وائرل مرض ہے جو 3 سے 4 ہفتوں میں خود ٹھیک ہو جاتا ہے، لیکن ہونٹوں کے زخم بچوں کو دودھ پینے سے روکتے ہیں اور انسانوں کے ہاتھوں پر منتقل ہو سکتے ہیں۔',
      ps: 'اورف په ۳-۴ اونیو کې په خپله رغیږي، خو دردناک زخمونه بچي له شیدو منع کوي او د مالدارانو لاسونو ته هم انتقالیږي.',
    },
    causes: {
      en: ['Parapoxvirus entering minor lip abrasions from thorny shrubs or dry stemmy hay'],
      ur: ['پیراپاکس وائرس جو کانٹے دار جھاڑیوں یا سخت چارے سے ہونٹوں کے خراشوں میں داخل ہوتا ہے'],
      ps: ['Parapoxvirus چې د ازغن وښو د خراش له لارې شونډو ته ننوځي'],
    },
    symptoms: {
      en: [
        'Red blisters turning into thick, brownish, cauliflower-like scabs on lips and mouth corners',
        'Scabs on does/ewes teats from suckling infected kids',
        'Difficulty eating or nursing',
      ],
      ur: [
        'ہونٹوں اور منہ کے کونوں پر بھورے رنگ کی موٹی پپڑیاں',
        'بچوں کے دودھ پینے سے ماں کے تھنوں پر زخم',
        'کھانے اور دودھ پینے میں تکلیف',
      ],
      ps: [
        'پر شونډو او خولې غټ نسواري پوټکي',
        'د بچي د شیدو څښلو له امله پر تي زخمونه',
        'د خوړو او شیدو څښلو سختوالی',
      ],
    },
    earlyWarningSigns: {
      en: ['Small red pustules at mouth corners in kids/lambs'],
      ur: ['منہ کے کونوں پر چھوٹے سرخ دانے'],
      ps: ['د خولې په کونجونو کې واړه سرې دانې'],
    },
    transmission: {
      en: 'Direct contact with scabs or contaminated feeders; scabs remain infective in dry barns for months. Zoonotic to humans via skin cuts.',
      ur: 'پپڑیوں اور آلودہ برتنوں سے پھیلتی ہے؛ بغیر دستانوں کے چھونے سے انسانوں کے ہاتھوں پر دانے نکل سکتے ہیں۔',
      ps: 'د پوټکو او ککړو لوښو له لارې خپریږي؛ انسان ته د لاس زخم له لارې انتقالیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary exam distinguishing Orf scabs from FMD or Goat Pox'],
      ur: ['ڈاکٹر کے ذریعے منہ کھر اور چیچک سے فرق کی تشخیص'],
      ps: ['د ډاکټر لخوا د FMD او چیچک څخه توپیر کول'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Supportive care while lesions resolve naturally in 3–4 weeks: soften scabs gently with vet-approved antiseptic/emollient ointments (wear gloves!) and ensure kids receive milk.'],
        ur: ['زخم 3 سے 4 ہفتے میں خود بھرتے ہیں؛ دستانے پہن کر ڈاکٹر کی تجویز کردہ مرہم لگائیں اور بچوں کو دودھ پلانا یقینی بنائیں۔'],
        ps: ['زخمونه په ۳-۴ اونیو کې په خپله رغیږي؛ دستکشې واغوندئ، د ډاکټر مرستندویه ملهم ولګوئ او بچو ته شیدې ورکړئ.'],
      },
      medicineCategories: {
        en: [
          'Soothing topical antiseptic / emollient creams (NEVER peel scabs off aggressively—increases bleeding and spread)',
          'Vet-assessed antibiotics ONLY if severe secondary bacterial skin or udder infection develops',
        ],
        ur: ['نرم کرنے والی جراثیم کش مرہم (پپڑیاں زبردستی نہ کھرچیں)', 'ثانوی انفیکشن پر صرف ڈاکٹر کے مشورے سے دوا'],
        ps: ['نرموونکی ضدعفوني ملهم (پوټکي مه شکوهئ)', 'یوازې په ثانوي انتان کې د ډاکټر درمل'],
      },
      supportiveCare: {
        en: ['Provide soft lush feed or bottle-feed orphaned/painful kids; ALWAYS wear disposable gloves when handling affected animals'],
        ur: ['نرم چارہ دیں یا بچوں کو بوتل سے دودھ پلائیں؛ علاج کرتے وقت لازمی دستانے پہنیں'],
        ps: ['نرم خواړه ورکړئ او تل دستکشې واغوندئ'],
      },
      isolationRequirements: {
        en: 'Isolate affected goats/sheep and disinfect feeders; keep children away (zoonotic risk).',
        ur: 'متاثرہ جانوروں کو الگ رکھیں اور بچوں کو ان سے دور رکھیں (انسانوں کو لگنے کا خطرہ)۔',
        ps: 'ناروغه څاروي جلا وساتئ او ماشومان ورڅخه لرې کړئ.',
      },
      recoveryMonitoring: {
        en: 'Monitor kids daily for weight/hydration and mothers for secondary mastitis.',
        ur: 'بچوں کی خوراک اور ماں کے تھنوں کی روزانہ جانچ کریں۔',
        ps: 'د بچو خوراک او د مور غوجل هره ورځ وڅارئ.',
      },
      preventionGuidance: {
        en: 'Remove thorny forage; use Orf vaccine ONLY on farms where Orf is already endemic (live scab vaccine).',
        ur: ['کانٹے دار چارے سے پرہیز؛ ویکسین صرف متاثرہ فارمز پر ڈاکٹر کے مشورے سے لگائی جاتی ہے۔'].join(''),
        ps: 'له ازغن وښو ډډه؛ واکسین یوازې په هغو فارمونو کې د ډاکټر په مشوره کارول کیږي چیرې چې ناروغي شتون لري.',
      },
      withdrawalPeriodNote: {
        en: 'ZOONOTIC ALERT: Wear gloves handling milk/teats; do not drink raw milk from affected teats.',
        ur: 'حفاظتی انتباہ: دستانے پہنیں اور متاثرہ جانور کا کچا دودھ ہرگز نہ پیئیں۔',
        ps: 'خبرداری: دستکشې واغوندئ او خامې شیدې مه څښئ.',
      },
    },
    preventionMethods: {
      en: ['Avoid thorny dry brush', 'Quarantine new goats with mouth lesions', 'Wear gloves when inspecting mouths'],
      ur: ['کانٹے دار جھاڑیوں سے بچاؤ', 'زخمی منہ والے نئے جانوروں کا قرنطینہ', 'معائنے کے وقت دستانے پہننا'],
      ps: ['له ازغن بوټو ډډه', 'د نویو څارویو قرنطین', 'د لاسونو دستکشې کارول'],
    },
    vaccinationInfo: {
      en: 'Live Orf vaccine used only on endemically infected farms under veterinary direction.',
      ur: 'اورف ویکسین صرف پہلے سے متاثرہ فارمز میں ڈاکٹر کے مشورے سے استعمال ہوتی ہے۔',
      ps: 'د اورف واکسین یوازې په متاثره فارمونو کې د ډاکټر په مشوره کارول کیږي.',
    },
    whenToContactVet: {
      en: ['To rule out Foot and Mouth Disease (FMD) or Goat Pox, or if kids stop nursing'],
      ur: ['منہ کھر یا چیچک سے فرق کی تصدیق کے لیے یا جب بچے دودھ پینا چھوڑ دیں'],
      ps: ['د FMD او چیچک څخه د توپیر لپاره یا کله چې بچي شیدې پرېږدي'],
    },
    complications: {
      en: ['Human painful skin nodules on fingers/hands', 'Secondary mastitis in nursing mothers, starvation in kids'],
      ur: ['انسان کے ہاتھوں پر دردناک دانے', 'ماں کو مسٹائٹس اور بچوں میں کمزوری'],
      ps: ['د انسان په لاسونو دردناک دانې', 'په مېندو کې ماسټایټس'],
    },
    searchKeywords: ['orf', 'sore mouth', 'lip scabs', 'zoonotic', 'goat', 'sheep', 'اورف'],
  },
  {
    id: 'coccidiosis-small-ruminants',
    primaryCategory: 'goats',
    categories: ['goats', 'sheep', 'calves'],
    organSystem: 'parasitic',
    severity: 'high',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_goat_sheep_1797010141387.jpg',
    published: true,
    name: {
      en: 'Coccidiosis (Goats, Sheep & Calves)',
      ur: 'خونی پیچش / کوکسیڈیوسس (بکری، بھیڑ اور بچھڑے)',
      ps: 'کوکسیډیوزس (د وزو، پسونو او خوسکیو وینې اسهال)',
    },
    shortExplanation: {
      en: 'Protozoal intestinal infection in young kids, lambs, and calves causing dark foul-smelling or bloody diarrhea and stunted growth.',
      ur: 'کم عمر کٹے، میمنوں اور بچھڑوں کی آنتوں کا مرض جس میں بدبودار سیاہ یا خون ملے دست آتے ہیں اور جانور کمزور ہو جاتا ہے۔',
      ps: 'په واړه سېرلیو، ورو او خوسکیو کې د کولمو پرازیتي انتان دی چې تور یا وینې اسهال او ډنګروالی راولي.',
    },
    introduction: {
      en: 'Coccidiosis (Eimeria species) damages the lining of the small and large intestines in young ruminants aged 3 weeks to 5 months, especially in damp, crowded bedding.',
      ur: 'کوکسیڈیوسس 3 ہفتے سے 5 ماہ کے بچوں کی آنتوں کی اندرونی تہہ کو زخمی کرتا ہے، خاص طور پر گندے اور گیلے باڑوں میں۔',
      ps: 'کوکسیډیوزس له ۳ اونیو تر ۵ میاشتو واړه څاروي نیسي او په لندو او ګڼو ځایونو کې د کولمو دیوال زیانمنوي.',
    },
    causes: {
      en: ['Eimeria protozoan oocysts ingested from fecal-contaminated bedding, water, or feed troughs', 'Weaning stress and overcrowding'],
      ur: ['آئیمیریا طفیلیہ (گندے بستر اور پانی سے)', 'دودھ چھڑانے کا دباؤ اور بھیڑ'],
      ps: ['د Eimeria پرازیت', 'له مور جلا کولو فشار او ګڼه ګوڼه'],
    },
    symptoms: {
      en: [
        'Watery, dark, mucus-filled, or bloody diarrhea staining hindquarters',
        'Straining while defecating, belly pain, and loss of appetite',
        'Dehydration, pale gums, rough coat, and slow growth',
      ],
      ur: [
        'پانی جیسے سیاہ، لیس دار یا خون ملے دست',
        'پاخانہ کرتے وقت زور لگانا، پیٹ درد اور بھوک کی کمی',
        'پانی کی کمی، سفید مسوڑھے اور نشوونما رک جانا',
      ],
      ps: [
        'تور، اوبلن یا وینې اسهال',
        'د تشولو پر مهال زور وهل او د خېټې درد',
        'د اوبو کمښت، سپینې ورۍ او ورو وده',
      ],
    },
    earlyWarningSigns: {
      en: ['Loose dark droppings and dirty tails in weaned kids/lambs'],
      ur: ['دودھ چھڑاتے وقت بچوں کی دم پر پتلا کالا گوبر'],
      ps: ['په واړه بچو کې نرم تور خوشايي او چټله لکۍ'],
    },
    transmission: {
      en: 'Resistant oocysts shed in feces contaminate damp pens and water troughs.',
      ur: 'گوبر میں موجود جراثیم گیلے بستر اور کھورلی کو آلودہ کر کے پھیلتے ہیں۔',
      ps: 'په خوشايي کې موجود تخمونه لوند بستر او اوبه ککړوي.',
    },
    diagnosisMethods: {
      en: ['Veterinary fecal flotation microscopy for Eimeria oocysts'],
      ur: ['گوبر کا لیبارٹری معائنہ'],
      ps: ['د خوشايي مایکروسکوپي معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Veterinary diagnosis followed by specific anticoccidial medicine and aggressive hydration/electrolyte support.'],
        ur: ['ڈاکٹر کے ٹیسٹ کے بعد مخصوص اینٹی کوکسیڈیل دوا اور پانی و نمکیات کی بحالی۔'],
        ps: ['د ډاکټر تر معاینې وروسته ځانګړي ضد کوکسیډیا درمل او ORS برابرول.'],
      },
      medicineCategories: {
        en: [
          'Veterinarian-prescribed anticoccidial therapy dosed accurately by body weight',
          'Oral electrolyte rehydration and B-vitamin support',
        ],
        ur: ['وزن کے مطابق ڈاکٹر کی تجویز کردہ اینٹی کوکسیڈیل دوا', 'او آر ایس اور وٹامن بی'],
        ps: ['د وزن مطابق د ډاکټر ضد کوکسیډیا درمل', 'ORS او ویټامینونه'],
      },
      supportiveCare: {
        en: ['Move young animals to clean dry sunlit bedding; raise feed and water troughs off the floor'],
        ur: ['بچوں کو صاف، خشک اور دھوپ والی جگہ منتقل کریں؛ چارے اور پانی کے برتن زمین سے اونچے رکھیں'],
        ps: ['پاک، وچ او لمر لرونکي ځای ته انتقال؛ د اوبو او خوړو لوښي لوړ کېږدئ'],
      },
      isolationRequirements: {
        en: 'Separate scouring kids/lambs and clean pens thoroughly.',
        ur: 'دست والے بچوں کو الگ رکھیں اور باڑہ صاف کریں۔',
        ps: 'ناروغه بچي جلا کړئ او ځای پاک کړئ.',
      },
      recoveryMonitoring: {
        en: 'Gut lining takes 2–3 weeks to repair; monitor stool firmness and weight.',
        ur: 'آنتوں کی مرمت میں 2 سے 3 ہفتے لگتے ہیں؛ گوبر اور وزن دیکھتے رہیں۔',
        ps: 'کولمې په ۲-۳ اونیو کې رغیږي؛ وزن او خوشايي وڅارئ.',
      },
      preventionGuidance: {
        en: 'Dry bedding, elevated troughs (so kids cannot poop in feed/water), and low stocking density.',
        ur: ['خشک بستر اور اونچی کھورلیاں تاکہ بچے خوراک یا پانی میں پاخانہ نہ کریں۔'].join(''),
        ps: 'وچ بستر او لوړ لوښي ترڅو بچي په خوړو کې خوشايي ونه کړي.',
      },
      withdrawalPeriodNote: {
        en: 'Observe meat withdrawal days specified for the anticoccidial drug used.',
        ur: 'استعمال شدہ دوا کے گوشت کے وقفے کی پابندی کریں۔',
        ps: 'د کارول شویو درملو د غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Elevate feed and water bowls above ground', 'Keep bedding bone dry', 'Avoid overcrowding young kids/lambs'],
      ur: ['برتن زمین سے اونچے رکھیں', 'بستر بالکل خشک رکھیں', 'بچوں کے باڑے میں بھیڑ نہ کریں'],
      ps: ['لوښي له ځمکې لوړ کړئ', 'بستر وچ وساتئ', 'ګڼه ګوڼه کمه کړئ'],
    },
    vaccinationInfo: {
      en: 'No vaccine for ruminants; managed strictly through hygiene and trough design.',
      ur: 'بھیڑ بکریوں میں اس کی ویکسین نہیں؛ صفائی سے بچاؤ ہوتا ہے۔',
      ps: 'واکسین نلري؛ د پاکوالي له لارې مخنیوی کیږي.',
    },
    whenToContactVet: {
      en: ['When kids/lambs pass dark/bloody diarrhea, strain, or show dehydration'],
      ur: ['جب بچوں کو سیاہ یا خونی دست آئیں یا کمزوری ہو'],
      ps: ['کله چې بچي تور یا وینې اسهال ولري او کمزوري شي'],
    },
    complications: {
      en: ['Severe intestinal scarring, permanent poor doer (stunted growth), death'],
      ur: ['آنتوں کو مستقل نقصان، قد و وزن رک جانا اور موت'],
      ps: ['د کولمو زیان، د ودې درېدل او مړینه'],
    },
    searchKeywords: ['coccidiosis', 'bloody diarrhea', 'kids', 'lambs', 'scours', 'کوکسیڈیوسس', 'خونی دست'],
  },
  {
    id: 'small-ruminant-worms',
    primaryCategory: 'goats',
    categories: ['goats', 'sheep'],
    organSystem: 'parasitic',
    severity: 'high',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_goat_sheep_1797010141387.jpg',
    published: true,
    name: {
      en: 'Worm Infestations (Barber Pole Worm & Flukes)',
      ur: 'بکریوں اور بھیڑوں کے پیٹ کے کیڑے',
      ps: 'د وزو او پسونو د خېټې چینجي',
    },
    shortExplanation: {
      en: 'Blood-sucking stomach worms (Haemonchus) causing severe pale eyelids, bottle jaw swelling, weakness, and sudden anemia deaths.',
      ur: 'خون چوسنے والے پیٹ کے کیڑے جو آنکھوں میں شدید سفیدی، جبڑے کے نیچے سوجن اور جان لیوا خون کی کمی پیدا کرتے ہیں۔',
      ps: 'وینه څښونکي د معدې چینجي چې سپینې سترګې، تر زامې لاندې پړسوب او د وینې کمښت له امله مړینه راولي.',
    },
    introduction: {
      en: 'Goats and sheep are highly vulnerable to blood-sucking stomach worms (Haemonchus contortus). Unlike cattle, sheep and goats can die rapidly from acute anemia even before diarrhea appears.',
      ur: 'بھیڑ بکریاں خون چوسنے والے کیڑوں سے بہت جلدی متاثر ہوتی ہیں۔ ان میں دست شروع ہونے سے پہلے ہی شدید خون کی کمی سے موت ہو سکتی ہے۔',
      ps: 'وزې او پسونه د وینې څښونکو چینجو په وړاندې ډېر حساس دي او حتی تر اسهال مخکې د کم خونۍ له امله مړه کېدای شي.',
    },
    causes: {
      en: ['Haemonchus contortus and Trichostrongylus worms', 'Low grazing on short damp grass contaminated with larvae'],
      ur: ['خون چوسنے والے پیٹ کے کیڑے', 'گیلی اور چھوٹی گھاس پر چرنا'],
      ps: ['Haemonchus چینجي', 'په لندو او لنډو وښو څرېدل'],
    },
    symptoms: {
      en: [
        'Snow-white or very pale inner lower eyelids (FAMACHA anemia check)',
        'Soft watery swelling under the lower jaw (bottle jaw)',
        'Weakness, lagging behind flock, and occasional diarrhea',
      ],
      ur: [
        'آنکھ کے نچلے پپوٹے کے اندر کا حصہ بالکل سفید ہو جانا',
        'جبڑے کے نیچے نرم پانی بھری سوجن',
        'کمزوری، ریوڑ سے پیچھے رہنا اور بعض اوقات دست',
      ],
      ps: [
        'د سترګو لاندېنۍ برخه سپینه کیدل',
        'تر زامې لاندې نرم پړسوب',
        'کمزوري او کله نا کله اسهال',
      ],
    },
    earlyWarningSigns: {
      en: ['Paling inner eyelid color on monthly FAMACHA inspection'],
      ur: ['ماہانہ معائنے میں آنکھ کی اندرونی سرخی کم ہونا'],
      ps: ['د سترګو دننه د سوروالي کمېدل'],
    },
    transmission: {
      en: 'Larvae climb wet pasture blades in morning dew and are swallowed during grazing.',
      ur: 'لاروا صبح کی شبنم میں گھاس پر چڑھ آتے ہیں اور چرتے وقت پیٹ میں چلے جاتے ہیں۔',
      ps: 'لاروا سهار په پرخه کې وښو ته پورته کیږي او خوړل کیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary FAMACHA eyelid scoring and fecal egg count (FEC)'],
      ur: ['آنکھوں کی رنگت کا معائنہ اور گوبر کا لیبارٹری ٹیسٹ'],
      ps: ['د سترګو رنګ ارزونه او د خوشايي معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Targeted deworming under veterinary guidance based on fecal testing to prevent drug resistance, plus protein/iron nutrition.'],
        ur: ['دوا کے خلاف مزاحمت سے بچنے کے لیے گوبر ٹیسٹ اور ڈاکٹر کے مشورے سے درست کرم کش دوا اور خون بنانے والی خوراک۔'],
        ps: ['د درملو پر وړاندې د مقاومت مخنیوي لپاره د ډاکټر په مشوره سمه چنجي ضد درملنه او مقوي تغذیه.'],
      },
      medicineCategories: {
        en: [
          'Veterinarian-selected dewormer class (accurate weight-based dosing; verify pregnancy safety)',
          'Iron, vitamin B12, and liver supportive tonics',
        ],
        ur: ['وزن اور حمل کی حالت دیکھ کر ڈاکٹر کی تجویز کردہ کرم کش دوا', 'آئرن اور وٹامن سپلیمنٹس'],
        ps: ['د وزن او حمل مطابق چنجي ضد درمل', 'وسپنه او ویټامینونه'],
      },
      supportiveCare: {
        en: ['Feed high-protein alfalfa/concentrate and mineral blocks during recovery'],
        ur: ['صحت یابی کے دوران پروٹین والی خوراک اور منرل بلاک دیں'],
        ps: ['د رغیدو پر مهال قوي پروټین او منرالونه ورکړئ'],
      },
      isolationRequirements: {
        en: 'Rotate pastures and avoid grazing goats down to soil level.',
        ur: 'چراگاہ بدلیں اور بکریوں کو زمین کے بالکل قریب چرنے نہ دیں۔',
        ps: 'څړځای بدل کړئ او لنډ واښه مه څروئ.',
      },
      recoveryMonitoring: {
        en: 'Check eyelid pinkness and fecal count 14 days post-treatment.',
        ur: '14 دن بعد آنکھوں کی رنگت اور گوبر دوبارہ چیک کریں۔',
        ps: '۱۴ ورځې وروسته سترګې او خوشايي وګورئ.',
      },
      preventionGuidance: {
        en: 'Allow goats to browse higher shrubs, avoid dewy short grass, and follow vet fecal-guided deworming.',
        ur: 'بکریوں کو جھاڑیوں کے پتے چرائیں، صبح شبنم میں نیچی گھاس سے بچائیں۔',
        ps: 'وزې لوړ بوټي وڅروئ او سهار په پرخه کې لنډ واښه مه ورکوئ.',
      },
      withdrawalPeriodNote: {
        en: 'Follow exact milk and meat withdrawal periods for all anthelmintics.',
        ur: 'تمام کرم کش ادویات کے دودھ اور گوشت کے وقفے پر عمل کریں۔',
        ps: 'د ټولو چنجي ضد درملو د شیدو او غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Pasture rotation', 'Browse feeding for goats', 'Routine FAMACHA eyelid monitoring'],
      ur: ['چراگاہ کی تبدیلی', 'اونچی جھاڑیوں پر چرانا', 'آنکھوں کی رنگت کی باقاعدہ جانچ'],
      ps: ['د څړځای بدلول', 'د بوټو پاڼې ورکول', 'د سترګو رنګ منظم کتل'],
    },
    vaccinationInfo: {
      en: 'No commercial vaccine broadly available; controlled by pasture & targeted deworming.',
      ur: 'عام ویکسین دستیاب نہیں؛ چراگاہ اور کرم کشی سے کنٹرول ہوتا ہے۔',
      ps: 'واکسین نلري؛ د څړځای مدیریت او درملنې له لارې کنټرول کیږي.',
    },
    whenToContactVet: {
      en: ['Immediately if eyelids turn pale/white or bottle jaw appears'],
      ur: ['آنکھیں سفید ہونے یا جبڑے کے نیچے سوجن پر فوراً'],
      ps: ['د سترګو سپینېدو یا تر زامې لاندې پړسوب په لیدو سمدستي'],
    },
    complications: {
      en: ['Severe fatal anemia and collapse', 'Anthelmintic resistance from blind overdosing'],
      ur: ['خون کی شدید کمی سے موت', 'غلط خوراک سے دوا کا اثر ختم ہو جانا'],
      ps: ['د کم خونۍ له امله مړینه', 'د غلطو درملو له امله مقاومت'],
    },
    searchKeywords: ['worms', 'barber pole', 'haemonchus', 'bottle jaw', 'pale eyelids', 'goat', 'sheep', 'کیڑے'],
  },
  {
    id: 'pregnancy-toxemia',
    primaryCategory: 'sheep',
    categories: ['sheep', 'goats'],
    organSystem: 'metabolic',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_goat_sheep_1797010141387.jpg',
    published: true,
    name: {
      en: 'Pregnancy Toxemia (Twin Lamb / Kid Disease)',
      ur: 'حمل کی زہر باد (پریگننسی ٹاکسیمیا)',
      ps: 'د امیندوارۍ زهرجنېدل (Pregnancy Toxemia)',
    },
    shortExplanation: {
      en: 'Dangerous energy crisis in late-pregnant ewes and does carrying twins or triplets, causing dullness, blindness-like staring, and inability to rise.',
      ur: 'جڑواں بچوں والی حاملہ بھیڑ بکریوں میں آخری مہینے توانائی کی شدید کمی جس سے جانور کھانا چھوڑ دیتا ہے اور کھڑا نہیں ہو پاتا۔',
      ps: 'په هغو امیندواره مېږو او وزو کې د انرژۍ خطرناک کمښت دی چې غبرګوني بچي لري؛ خوړل بندوي او نشي پورته کېدای.',
    },
    introduction: {
      en: 'In the final 4–6 weeks of pregnancy, twin or triplet fetuses grow rapidly and take up abdominal space, reducing appetite while demanding massive glucose.',
      ur: 'حمل کے آخری 4 سے 6 ہفتوں میں پیٹ میں جڑواں بچوں کے تیزی سے بڑھنے سے توانائی کی ضرورت بہت بڑھ جاتی ہے اور خوراک کم پڑنے پر کیٹون زہر بننے لگتا ہے۔',
      ps: 'د حمل په وروستیو ۴-۶ اونیو کې غبرګوني بچي ډېر ژر لویږي، خېټه تنګیږي او د ګلوکوز کمښت رامنځته کیږي.',
    },
    causes: {
      en: [
        'Low-energy diet in the final 6 weeks of pregnancy with multiple fetuses',
        'Over-fat or very thin ewes/does subjected to sudden fasting, cold storm, or transport',
      ],
      ur: [
        'حمل کے آخری 6 ہفتوں میں توانائی سے بھرپور خوراک کی کمی',
        'کمزور یا بہت موٹی بکری پر اچانک فاقہ یا موسمی دباؤ',
      ],
      ps: [
        'د حمل په وروستیو ۶ اونیو کې د انرژۍ کمه تغذیه',
        'د یخنۍ، سفر یا لوږې فشار',
      ],
    },
    symptoms: {
      en: [
        'Separates from flock and refuses grain/feed',
        'Stargazing posture, apparent blindness, teeth grinding, and sweet breath',
        'Weakness, lying down on sternum, coma if untreated',
      ],
      ur: [
        'ریوڑ سے الگ رہنا اور چارہ چھوڑ دینا',
        'آسمان کی طرف دیکھنا، اندھا پن محسوس ہونا، دانت پیسنا اور سانس سے میٹھی بو',
        'شدید کمزوری اور زمین پر گر جانا',
      ],
      ps: [
        'له رمې جلا کېدل او خوړل پرېښودل',
        'اسمان ته کتل، ړوندوالی، غاښونه چیچل او خوږ بوی',
        'بې وسي او پرېوتل',
      ],
    },
    earlyWarningSigns: {
      en: ['Pregnant doe/ewe stops coming to feed trough 2–4 weeks before due date'],
      ur: ['بچہ دینے سے 2 سے 4 ہفتے پہلے حاملہ جانور کا خوراک پر نہ آنا'],
      ps: ['تر لنګون ۲-۴ اونۍ مخکې د خوړو نه خوړل'],
    },
    transmission: {
      en: 'Non-infectious metabolic disorder.',
      ur: 'متعدی بیماری نہیں ہے۔',
      ps: 'ساري ناروغي نه ده.',
    },
    diagnosisMethods: {
      en: ['Late-pregnancy history plus urine/blood ketone testing by veterinarian'],
      ur: ['حمل کے آخری دن اور پیشاب یا خون میں کیٹون ٹیسٹ'],
      ps: ['د حمل وروستۍ موده او د متیازو/وینې کیټون معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Requires urgent veterinary glucose/propylene glycol therapy, hydration, and in advanced cases veterinarian-supervised induction of parturition or C-section to save the mother.'],
        ur: ['فوری ویٹرنری گلوکوز، پروپیلین گلائکول اور ڈرپ درکار ہوتی ہے؛ سنگین حالت میں ماں کو بچانے کے لیے ڈاکٹر بچہ پیدا کرانے کا فیصلہ کرتا ہے۔'],
        ps: ['سمدستي د ډاکټر لخوا ګلوکوز، پروپیلین ګلایکول او سیروم ورکول کیږي؛ په سختو حالاتو کې ډاکټر د مور ژغورنې لپاره زیږون پیلوي.'],
      },
      medicineCategories: {
        en: [
          'Veterinary IV dextrose and oral energy precursors (propylene glycol)',
          'Vet-assessed calcium/electrolyte support and obstetric intervention if non-responsive',
        ],
        ur: ['ڈاکٹر کے ذریعے ڈیکسٹروز ڈرپ اور پروپیلین گلائکول', 'ضرورت پڑنے پر کیلشیم اور زچگی کی مدد'],
        ps: ['د ډاکټر ډیکسټروز سیروم او پروپیلین ګلایکول', 'کلسیم او د زیږون طبي مرسته'],
      },
      supportiveCare: {
        en: ['Warm quiet pen, small frequent meals of quality hay and palatable energy feeds'],
        ur: ['گرم پرسکون جگہ اور ہلکی طاقتور خوراک تھوڑی تھوڑی مقدار میں'],
        ps: ['ګرم ارام ځای او لږ لږ قوي خواړه'],
      },
      isolationRequirements: {
        en: 'Keep separate from jostling flock mates so she can eat calmly.',
        ur: 'بھیڑ سے الگ پرسکون جگہ رکھیں تاکہ آرام سے کھا سکے۔',
        ps: 'له ګڼې ګوڼې جلا وساتئ ترڅو ارام خوراک وکړي.',
      },
      recoveryMonitoring: {
        en: 'Monitor ketone levels, appetite, and fetal viability closely.',
        ur: 'کیٹون، بھوک اور بچوں کی صحت کی مسلسل نگرانی کریں۔',
        ps: 'کیټون، اشتها او د بچو حالت وڅارئ.',
      },
      preventionGuidance: {
        en: 'Gradually increase energy density (good grain + legume hay) during the last 6 weeks of pregnancy.',
        ur: 'حمل کے آخری 6 ہفتوں میں بتدریج اچھی توانائی والی خوراک (ونڈا اور اچھا چارہ) دیں۔',
        ps: 'د حمل په وروستیو ۶ اونیو کې په تدریج قوي خواړه زیات کړئ.',
      },
      withdrawalPeriodNote: {
        en: 'Verify withdrawal if any induction medication was used.',
        ur: 'اگر کوئی خاص دوا دی گئی ہو تو ڈاکٹر سے وقفے کی تصدیق کریں۔',
        ps: 'که نور درمل کارول شوي وي له ډاکټر وپوښتئ.',
      },
    },
    preventionMethods: {
      en: ['Adequate energy nutrition in late pregnancy', 'Avoid fasting or sudden diet drops', 'Maintain moderate body score'],
      ur: ['حمل کے آخری دنوں میں متوازن طاقتور خوراک', 'فاقہ یا خوراک میں اچانک کمی سے بچاؤ'],
      ps: ['د حمل په پای کې قوي تغذیه', 'د لوږې او ناڅاپي خوراک کمېدو مخنیوی'],
    },
    vaccinationInfo: {
      en: 'Not applicable (metabolic condition).',
      ur: 'ویکسین لاگو نہیں ہوتی۔',
      ps: 'واکسین نلري.',
    },
    whenToContactVet: {
      en: ['Immediately when a late-pregnant goat or sheep stops eating or stares blankly'],
      ur: ['جب آخری مہینے کی حاملہ بکری یا بھیڑ چارہ چھوڑ دے یا بے سدھ نظر آئے'],
      ps: ['کله چې د حمل په وروستۍ میاشت کې وزه یا مېږه خواړه پرېږدي'],
    },
    complications: {
      en: ['Death of fetuses and fatal maternal liver failure'],
      ur: ['پیٹ میں بچوں کی موت اور ماں کے جگر کا فیل ہو جانا'],
      ps: ['د بچو مړینه او د مور د ځیګر له کاره لوېدل'],
    },
    searchKeywords: ['pregnancy toxemia', 'twin lamb', 'pregnant goat', 'not eating', 'stargazing', 'حمل'],
  },
  {
    id: 'small-ruminant-pneumonia',
    primaryCategory: 'goats',
    categories: ['goats', 'sheep'],
    organSystem: 'respiratory',
    severity: 'high',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: true,
    imageUrl: '/src/assets/images/cat_goat_sheep_1797010141387.jpg',
    published: true,
    name: {
      en: 'Pneumonia (Goats & Sheep)',
      ur: 'بکریوں اور بھیڑوں کا نمونیا',
      ps: 'د وزو او پسونو سینه بغل (نمونیا)',
    },
    shortExplanation: {
      en: 'Bacterial or viral lung inflammation in sheep and goats triggered by cold drafts, damp housing, or lungworms.',
      ur: 'سردی، گیلے باڑے یا پھیپھڑوں کے کیڑوں کی وجہ سے بھیڑ بکریوں میں بخار، کھانسی اور سانس کی تکلیف۔',
      ps: 'د یخنۍ، لوند ځای یا د سږو چینجو له امله په وزو او پسونو کې تبه، ټوخی او ساه تنګي.',
    },
    introduction: {
      en: 'Pneumonia is common in kids, lambs, and adult flocks exposed to sudden rain, cold wind, dusty sheds, or ammonia fumes.',
      ur: 'بھیڑ بکریوں اور خاص طور پر میمنوں کٹوں میں بارش، ٹھنڈی ہوا اور بند باڑے کی بدبو سے نمونیا عام ہوتا ہے۔',
      ps: 'په وزو او پسونو کې باران، یخ باد او بند غوجل نمونیا رامنځته کوي.',
    },
    causes: {
      en: ['Mannheimia haemolytica, Pasteurella, or Mycoplasma bacteria', 'Cold damp drafts, dust, and poor ventilation'],
      ur: ['پاسچوریلا اور مینیہیمیا جراثیم', 'سرد ہوائیں، نمی، دھول اور ہوا کی کمی'],
      ps: ['Pasteurella او Mannheimia باکتریا', 'یخ باد، لندبل او خاورې'],
    },
    symptoms: {
      en: ['Fever, nasal discharge, frequent coughing', 'Fast shallow breathing and loss of appetite'],
      ur: ['بخار، ناک بہنا، بار بار کھانسی', 'تیز سانس اور بھوک نہ لگنا'],
      ps: ['تبه، د پزې اوبه، ټوخی', 'چټکه ساه او بې اشتهایي'],
    },
    earlyWarningSigns: {
      en: ['Watery nose, dry cough after resting, and fever'],
      ur: ['ناک سے پانی، کھانسی اور ہلکا بخار'],
      ps: ['له پزې اوبه، ټوخی او لږه تبه'],
    },
    transmission: {
      en: 'Spread by close aerosol contact in damp crowded sheds.',
      ur: 'بند اور گیلے باڑوں میں سانس کے ذریعے پھیلتا ہے۔',
      ps: 'په لندو او تنګو غوجلونو کې د ساه له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary stethoscope lung exam and ruling out CCPP or PPR'],
      ur: ['ڈاکٹر کے ذریعے سینے کا معائنہ اور سی سی پی پی یا پی پی آر سے فرق کی تصدیق'],
      ps: ['د ډاکټر لخوا د سږو معاینه او له CCPP او PPR څخه توپیر'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Veterinarian diagnoses bacterial vs parasitic cause and provides targeted antibiotic + anti-inflammatory care.'],
        ur: ['ڈاکٹر معائنے کے بعد مخصوص اینٹی بایوٹک اور سوجن کم کرنے والی دوا تجویز کرتا ہے۔'],
        ps: ['ډاکټر تر معاینې وروسته مناسب انټي بیوټیک او د التهاب ضد درمل ورکوي.'],
      },
      medicineCategories: {
        en: ['Vet-prescribed respiratory antibiotics', 'Anti-inflammatory fever control'],
        ur: ['ڈاکٹر کی تجویز کردہ پھیپھڑوں کی اینٹی بایوٹک', 'بخار کی دوا'],
        ps: ['د ډاکټر د سږو انټي بیوټیک', 'د تبې درمل'],
      },
      supportiveCare: {
        en: ['Dry bedding, shelter from wind/rain, warm water, and soft feed'],
        ur: ['خشک بستر، سرد ہوا اور بارش سے بچاؤ اور نرم خوراک'],
        ps: ['وچ بستر، له یخنۍ او بارانه ساتنه او نرم خواړه'],
      },
      isolationRequirements: {
        en: 'Isolate coughing animals until CCPP/PPR is ruled out.',
        ur: 'کھانستے جانوروں کو الگ رکھیں۔',
        ps: 'ټوخي لرونکي څاروي جلا وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Monitor breathing rate and temperature for 5–7 days.',
        ur: '5 سے 7 دن سانس اور بخار کی نگرانی کریں۔',
        ps: 'تر ۵-۷ ورځو ساه او تبه وڅارئ.',
      },
      preventionGuidance: {
        en: 'Dry ventilated housing and Pasteurella/CCPP vaccination where advised.',
        ur: 'ہوا دار خشک باڑہ اور ڈاکٹر کے مشورے سے ویکسینیشن۔',
        ps: 'هوا داره وچ غوجل او واکسین.',
      },
      withdrawalPeriodNote: {
        en: 'Observe prescribed milk and meat withdrawal days.',
        ur: 'دودھ اور گوشت کا مقررہ وقفہ پورا کریں۔',
        ps: 'د شیدو او غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Dry draft-free housing', 'Reduce dust and ammonia', 'Colostrum for newborns'],
      ur: ['خشک اور محفوظ باڑہ', 'دھول اور گیس سے بچاؤ', 'بچوں کو بوہلی'],
      ps: ['وچ خوندي ځای', 'له دوړو او بدبویۍ پاکوالی', 'نویو بچو ته ورږه'],
    },
    vaccinationInfo: {
      en: 'Pasteurella/CCPP vaccines recommended in high-risk goat/sheep flocks.',
      ur: 'خطرناک علاقوں میں پاسچوریلا یا سی سی پی پی ویکسین لگائی جاتی ہے۔',
      ps: 'په خطرناکو سیمو کې Pasteurella یا CCPP واکسین کارول کیږي.',
    },
    whenToContactVet: {
      en: ['If fever, persistent coughing, or heavy breathing develops'],
      ur: ['بخار، مسلسل کھانسی یا سانس کی تنگی پر فوراً'],
      ps: ['د تبې، ټوخي یا ساه تنګۍ پر مهال سمدستي'],
    },
    complications: {
      en: ['Chronic lung damage, pleurisy, lamb/kid mortality'],
      ur: ['پھیپھڑوں کا مستقل نقصان اور بچوں کی ہلاکت'],
      ps: ['د سږو دایمي زیان او مړینه'],
    },
    searchKeywords: ['pneumonia', 'goat', 'sheep', 'cough', 'breathing', 'نمونیا', 'سینه بغل'],
  },
];
