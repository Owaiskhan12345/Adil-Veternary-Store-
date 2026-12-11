import { DiseaseRecord } from '../types/vet';

export const PETS_AND_EQUINE_DISEASES: DiseaseRecord[] = [
  {
    id: 'rabies',
    primaryCategory: 'dogs',
    categories: ['dogs', 'cats', 'cattle', 'buffaloes', 'horses', 'goats', 'sheep'],
    organSystem: 'neurological',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: true,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Rabies (Mad Dog / Hydrophobia)',
      ur: 'ریبیز (باؤلا پن / پاگل کتے کا مرض)',
      ps: 'ریبیز (د لیوني سپي ناروغي)',
    },
    shortExplanation: {
      en: 'FATAL ZOONOTIC brain virus spread by bites/saliva causing sudden behavior change, aggression or paralysis, drooling, and inability to swallow.',
      ur: 'انتہائی مہلک اور انسانوں کو لگنے والی وائرل بیماری جو متاثرہ جانور کے کاٹنے یا رال سے پھیلتی ہے اور رویے میں تبدیلی، رال بہنا اور فالج پیدا کرتی ہے۔',
      ps: 'یوه وژونکې زونوټیک ویروسي ناروغي ده چې د چیچلو یا لاړو له لارې لیږدي او ناڅاپي د خوی بدلون، لاړې بهېدل او فلج راولي.',
    },
    introduction: {
      en: 'Rabies is nearly 100% fatal once symptoms appear in both animals and humans, yet it is 100% preventable through timely vaccination. Any suspected rabid dog, cat, or livestock animal is a public-health emergency.',
      ur: 'علامات ظاہر ہونے کے بعد ریبیز جانوروں اور انسانوں دونوں کے لیے تقریباً 100 فیصد جان لیوا ہے، لیکن بروقت ویکسین سے اس کا مکمل بچاؤ ممکن ہے۔ مشتبہ جانور کی صورت میں فوراً ویٹرنری اور میڈیکل مدد لیں۔',
      ps: 'د نښو له څرګندېدو وروسته ریبیز نږدې ۱۰۰٪ وژونکی دی، خو په واکسین یې بشپړ مخنیوی کیږي. هر شکمن حالت سمدستي بیړنۍ پاملرنې ته اړتیا لري.',
    },
    causes: {
      en: ['Lyssavirus (Rabies virus) in saliva of infected dogs, jackals, foxes, cats, or bats', 'Bite wounds or saliva entering fresh scratches/eyes/mouth'],
      ur: ['ریبیز وائرس جو پاگل کتے، گیدڑ یا متاثرہ جانور کی رال میں ہوتا ہے', 'کاٹنے یا تازہ زخم پر رال لگنے سے منتقلی'],
      ps: ['د ریبیز ویروس د لیوني سپي یا نورو حیواناتو په لاړو کې', 'د چیچلو یا پر زخم د لاړو لګېدو له لارې'],
    },
    symptoms: {
      en: [
        'Sudden personality shift (friendly pet becomes aggressive, or shy animal becomes bold)',
        'Excessive drooling, dropped jaw, difficulty swallowing ("choking look")',
        'Furious biting at objects/animals OR dumb paralytic weakness and howling/bellowing',
        'Rapid death within 3–7 days of symptom onset',
      ],
      ur: [
        'رویہ اچانک بدل جانا (پالتو کتے کا حملہ آور ہونا یا الگ تھلگ ہو جانا)',
        'منہ سے بہت زیادہ رال بہنا، جبڑا لٹکنا اور نگلنے میں دشواری (گلے میں ہڈی پھنسنے جیسا گمان)',
        'بے وجہ کاٹنا یا پچھلی ٹانگوں کا فالج اور آواز بدل جانا',
        'علامات کے 3 سے 7 دن میں موت',
      ],
      ps: [
        'ناڅاپي د خوی بدلون (غوسه کیدل یا پټېدل)',
        'زیاتې لاړې بهېدل، زامه ځوړندېدل او تېرولو ستونزه',
        'بې سببه چیچل یا د پښو فلج او د غږ بدلون',
        'په ۳-۷ ورځو کې مړینه',
      ],
    },
    earlyWarningSigns: {
      en: ['Unexplained behavior change, anxiety, fever, and licking old bite site'],
      ur: ['بلاوجہ خوف یا جارحیت اور پرانے کاٹنے کی جگہ کو چاٹنا'],
      ps: ['بې سببه ناارامي، غوسه یا د زاړه زخم څټل'],
    },
    transmission: {
      en: 'Saliva transmitted via bite or contamination of broken skin/mucous membranes. CRITICAL ZOONOSIS.',
      ur: 'کاٹنے یا زخم/آنکھ پر متاثرہ جانور کی رال لگنے سے انسانوں اور جانوروں میں منتقل ہوتا ہے۔',
      ps: 'د چیچلو یا پر زخم د لاړو لګېدو له لارې انسانانو او څارویو ته لیږدي.',
    },
    diagnosisMethods: {
      en: ['Strict clinical quarantine observation + post-mortem brain fluorescent antibody test (FAT) by authorized veterinary laboratory'],
      ur: ['ویٹرنری نگرانی اور لیبارٹری ٹیسٹ (مشتبہ جانور کے منہ میں ہاتھ ہرگز نہ ڈالیں!)'],
      ps: ['کلینیکي قرنطین او لابراتواري معاینه (هېڅکله د شکمن څاروي خولې ته لاس مه ورکوئ!)'],
    },
    treatmentInfo: {
      approaches: {
        en: ['EMERGENCY PROTOCOL: There is NO cure once clinical Rabies starts. Do NOT reach into the mouth of any animal acting like it is "choking" if Rabies is possible. Contact veterinary and public health doctors IMMEDIATELY.'],
        ur: ['فوری ایمرجنسی: علامات شروع ہونے کے بعد کوئی علاج نہیں۔ نگلنے میں مشکل والے جانور کے منہ میں ہاتھ ہرگز نہ ڈالیں۔ فوراً ویٹرنری ڈاکٹر اور سرکاری ہسپتال سے رابطہ کریں۔'],
        ps: ['بیړنۍ لارښوونه: د نښو تر پیل وروسته درملنه نشته. د شکمن څاروي خولې ته لاس مه ورکوئ او سمدستي ډاکټر ته خبر ورکړئ.'],
      },
      medicineCategories: {
        en: [
          'NO cure after onset — Immediate Human Post-Exposure Prophylaxis (PEP vaccine + RIG) is mandatory if ANY person was bitten, scratched, or exposed to saliva',
        ],
        ur: ['علامات کے بعد علاج ممکن نہیں — اگر کسی انسان کو کاٹا یا رال لگی ہو تو فوراً انسانی ہسپتال سے اینٹی ریبیز ویکسین (PEP) لگوائیں'],
        ps: ['د نښو وروسته درمل نشته — که انسان چیچل شوی وي سمدستي د انسانانو د ریبیز واکسین واخلئ'],
      },
      supportiveCare: {
        en: ['If bitten: IMMEDIATELY wash the wound thoroughly with soap and running water for 15 full minutes and go to an emergency hospital for human rabies vaccine'],
        ur: ['کاٹنے کی صورت میں فوراً 15 منٹ تک صابن اور بہتے پانی سے زخم دھوئیں اور انسانی ہسپتال جائیں'],
        ps: ['د چیچلو پر مهال سمدستي زخم ۱۵ دقیقې په صابون ومینځئ او روغتون ته لاړ شئ'],
      },
      isolationRequirements: {
        en: 'Keep suspect animal securely confined without touching it; contact veterinary authorities immediately.',
        ur: 'مشتبہ جانور کو محفوظ طریقے سے بند رکھیں، ہاتھ نہ لگائیں اور فوراً ویٹرنری حکام کو بلائیں۔',
        ps: 'شکمن څاروی په خوندي ډول وتړئ، لاس مه وروړئ او سمدستي ډاکټر وغواړئ.',
      },
      recoveryMonitoring: {
        en: 'Suspect dogs/cats must be observed safely under veterinary direction; exposed vaccinated pets need immediate vet booster assessment.',
        ur: 'کاٹنے والے جانور کی نگرانی اور دیگر پالتو جانوروں کے بوسٹر کے لیے ڈاکٹر سے رجوع کریں۔',
        ps: 'د شکمن حیوان څارنه د ډاکټر تر لارښوونې لاندې کیږي.',
      },
      preventionGuidance: {
        en: 'Annual anti-rabies vaccination for ALL dogs, cats, and exposed working horses/livestock.',
        ur: 'تمام کتوں، بلیوں اور خطرے والے جانوروں کی سالانہ اینٹی ریبیز ویکسینیشن۔',
        ps: 'د ټولو سپیو، پیشوګانو او اسونو کلنی د ریبیز واکسین.',
      },
      withdrawalPeriodNote: {
        en: 'ZOONOTIC & FOOD SAFETY: Never consume milk or meat from any animal suspected of Rabies.',
        ur: 'انتباہ: ریبیز کے مشتبہ جانور کا دودھ یا گوشت ہرگز استعمال نہ کریں۔',
        ps: 'خبرداری: د مشکوک څاروي شیدې او غوښه هېڅکله مه خورئ.',
      },
    },
    preventionMethods: {
      en: ['Routine annual Rabies vaccination for dogs and cats', 'Prevent stray/wildlife bites', 'Wash bite wounds 15 min with soap + seek PEP immediately'],
      ur: ['کتوں اور بلیوں کی سالانہ ریبیز ویکسین', 'آوارہ جانوروں سے بچاؤ', 'کاٹنے پر فوری 15 منٹ صابن سے دھونا اور ہسپتال جانا'],
      ps: ['کلنی د ریبیز واکسین', 'له کوڅه ډبو سپیو ساتنه', 'د چیچلو پر مهال ۱۵ دقیقې مینځل او روغتون ته تګ'],
    },
    vaccinationInfo: {
      en: 'Puppies/kittens: first Rabies dose at 12–16 weeks of age, then annual boosters.',
      ur: 'پِلّوں اور بلی کے بچوں کو 3 سے 4 ماہ کی عمر میں پہلی خوراک، پھر ہر سال بوسٹر۔',
      ps: 'په ۳-۴ میاشتنۍ کې لومړی ډوز او بیا هر کال بوسټر.',
    },
    whenToContactVet: {
      en: ['IMMEDIATELY upon ANY suspected rabies symptoms or animal bite exposure'],
      ur: ['ریبیز کے کسی بھی شک یا جانور کے کاٹنے پر فوراً ویٹرنری اور انسانی ڈاکٹر سے رابطہ کریں'],
      ps: ['د ریبیز د هر شک یا د حیوان چیچلو په صورت کې سمدستي اړیکه ونیسئ'],
    },
    complications: {
      en: ['100% fatal neurological deterioration in animals and exposed untreated humans'],
      ur: ['جانوروں اور بغیر علاج متاثرہ انسانوں میں یقینی موت'],
      ps: ['په څارویو او بې درملنې انسانانو کې حتمي مړینه'],
    },
    searchKeywords: ['rabies', 'mad dog', 'bite', 'zoonotic', 'drooling', 'aggression', 'paralysis', 'ریبیز', 'پاگل کتا'],
  },
  {
    id: 'parvovirus',
    primaryCategory: 'dogs',
    categories: ['dogs', 'cats'],
    organSystem: 'digestive',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Parvovirus (Canine Parvo / Feline Panleukopenia)',
      ur: 'پاروو وائرس (کتوں اور بلیوں کے خونی دست اور الٹی)',
      ps: 'پاروو ویروس (د سپیو او پیشوګانو وینې اسهال)',
    },
    shortExplanation: {
      en: 'Severe, fast-fatal viral gut infection in unvaccinated puppies and kittens causing relentless vomiting, foul bloody diarrhea, and rapid dehydration.',
      ur: 'بغیر ویکسین پِلّوں اور بلی کے بچوں کی جان لیوا وائرل بیماری جس میں مسلسل الٹیاں، بدبودار خونی دست اور شدید پانی کی کمی ہوتی ہے۔',
      ps: 'په غیر واکسین شویو سپیو او پیشوګانو کې وژونکی ویروس دی چې پرله پسې قی، بدبویه وینې اسهال او د اوبو کمښت راولي.',
    },
    introduction: {
      en: 'Canine Parvovirus (CPV) and Feline Panleukopenia (FPV) destroy rapidly dividing intestinal cells and white blood cells, leaving young dogs and cats severely dehydrated and prone to sepsis.',
      ur: 'پاروو وائرس آنتوں کی اندرونی جھلی اور سفید خلیات کو تباہ کر دیتا ہے جس سے پِلّوں اور بلی کے بچوں کی جان کو شدید خطرہ لاحق ہو جاتا ہے۔',
      ps: 'پاروو ویروس د کولمو حجرات او سپین کرویات له منځه وړي او په واړه سپیو کې ډېره مړینه راولي.',
    },
    causes: {
      en: ['Canine Parvovirus-2 / Feline Parvovirus', 'Exposure to contaminated feces, shoes, floors, or unvaccinated kennels'],
      ur: ['پاروو وائرس', 'متاثرہ جانور کے فضلے، جوتوں یا گندے فرش سے پھیلاؤ'],
      ps: ['پاروو ویروس', 'د ککړې فضلې، بوټانو او فرش له لارې'],
    },
    symptoms: {
      en: [
        'Severe depression, refusal of food and water, fever or low body temp',
        'Frequent vomiting (yellowish/frothy)',
        'Foul-smelling watery to bloody diarrhea',
        'Sunken eyes and rapid collapse',
      ],
      ur: [
        'شدید نڈھال پن، کھانا پینا بالکل چھوڑ دینا',
        'بار بار زرد یا جھاگ والی الٹیاں',
        'انتہائی بدبودار پانی یا خون ملے دست',
        'آنکھیں دھنس جانا اور تیزی سے کمزوری',
      ],
      ps: [
        'سخته سستي، د خوړو او اوبو نه خوړل',
        'پرله پسې قی',
        'بدبویه اوبلن او وینې اسهال',
        'دننه لوېدلې سترګې او بې وسي',
      ],
    },
    earlyWarningSigns: {
      en: ['Sudden lethargy, loss of appetite, and first episodes of vomiting in puppies/kittens'],
      ur: ['پِلّے کا اچانک سست ہونا، دودھ/کھانا چھوڑنا اور الٹی شروع ہونا'],
      ps: ['ناڅاپي سستي، بې اشتهایي او لومړني قی'],
    },
    transmission: {
      en: 'Fecal-oral spread; virus survives over 1 year in outdoor soil and normal household cleaners do NOT kill it (requires bleach dilution).',
      ur: 'فضلے اور جوتوں سے پھیلتا ہے؛ مٹی میں ایک سال سے زیادہ زندہ رہتا ہے اور عام فینائل سے نہیں مرتا (بلیچ محلول ضروری ہے)۔',
      ps: 'په خاوره کې تر یوه کاله ژوندی پاتې کیږي او یوازې بلیچ یې له منځه وړي.',
    },
    diagnosisMethods: {
      en: ['Veterinary rapid fecal Parvo SNAP antigen test and blood count (low white blood cells)'],
      ur: ['ویٹرنری کلینک پر فوری ریپڈ اسنیپ ٹیسٹ اور خون کا ٹیسٹ'],
      ps: ['د ډاکټر چټک SNAP ټیسټ او د وینې معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['EMERGENCY HOSPITALIZATION: Immediate veterinary IV fluid therapy, anti-vomiting injections, and vet-prescribed antibiotics to prevent gut sepsis save 75–90% of hospitalized puppies.'],
        ur: ['فوری کلینک داخلہ: ویٹرنری ڈاکٹر کے ذریعے مسلسل ڈرپ، الٹی روکنے کے انجیکشن اور اینٹی بایوٹک سے 75 سے 90 فیصد بچاؤ ممکن ہے۔'],
        ps: ['بیړنۍ بستر کول: د ډاکټر لخوا پرله پسې سیروم، د قی ضد درمل او انټي بیوټیک ۷۵-۹۰٪ سپیان ژغوري.'],
      },
      medicineCategories: {
        en: [
          'Veterinary IV fluid & electrolyte resuscitation',
          'Anti-emetic (anti-vomiting) and gastro-protective therapy',
          'Vet-prescribed broad-spectrum injectable antibiotics for sepsis prevention',
        ],
        ur: ['ویٹرنری ڈرپ اور الیکٹرولائٹس', 'الٹی روکنے اور معدے کی حفاظت کی ادویات', 'ڈاکٹر کے ذریعے اینٹی بایوٹک انجیکشن'],
        ps: ['وترنري سیروم او الکترولایټونه', 'د قی ضد درمل', 'د ډاکټر انټي بیوټیک'],
      },
      supportiveCare: {
        en: ['Do NOT force-feed solid food or milk while vomiting; keep puppy warm and clean'],
        ur: ['الٹیاں آتے وقت زبردستی کھانا یا دودھ نہ پلائیں؛ گرم اور صاف رکھیں'],
        ps: ['د قی پر مهال په زور خواړه مه ورکوئ؛ ګرم او پاک یې وساتئ'],
      },
      isolationRequirements: {
        en: 'Strict isolation from all other dogs/cats; disinfect floors/bowls with diluted sodium hypochlorite (household bleach 1:30).',
        ur: 'دیگر کتوں اور بلیوں سے مکمل الگ رکھیں؛ فرش کو بلیچ (1:30) کے محلول سے صاف کریں۔',
        ps: 'له نورو سپیو جلا وساتئ؛ فرش د بلیچ (۱:۳۰) په محلول ومینځئ.',
      },
      recoveryMonitoring: {
        en: 'Continuous veterinary monitoring over 3–5 days until vomiting stops and voluntary eating returns.',
        ur: '3 سے 5 دن کلینک یا ڈاکٹر کی نگرانی میں الٹی رکنے اور بھوک لوٹنے تک دیکھ بھال۔',
        ps: 'تر ۳-۵ ورځو د قی درېدل او اشتها وڅارئ.',
      },
      preventionGuidance: {
        en: 'Complete puppy/kitten vaccination series starting at 6–8 weeks with boosters every 3–4 weeks until 16 weeks old.',
        ur: '6 سے 8 ہفتے کی عمر سے شروع کر کے 16 ہفتے تک مکمل ویکسینیشن کورس۔',
        ps: 'له ۶-۸ اونیو څخه تر ۱۶ اونیو پورې بشپړ واکسین کورس.',
      },
      withdrawalPeriodNote: {
        en: 'Companion animals only (not food animals).',
        ur: 'پالتو جانوروں کے لیے۔',
        ps: 'د کورنيو حیواناتو لپاره.',
      },
    },
    preventionMethods: {
      en: ['Complete puppy/kitten vaccination series', 'Avoid public dog areas until 16-week vaccines finish', 'Disinfect with bleach'],
      ur: ['مکمل ویکسینیشن کورس', 'ویکسین مکمل ہونے تک باہر نہ لے جائیں', 'بلیچ سے صفائی'],
      ps: ['بشپړ واکسین', 'تر ۱۶ اونیو بهر نه ویستل', 'په بلیچ پاکول'],
    },
    vaccinationInfo: {
      en: 'DHPPi/5-in-1 (dogs) or FVRCP (cats): start 6–8 weeks, booster every 3–4 weeks until 16 weeks, then annual/triennial per vet.',
      ur: '6-8 ہفتے میں پہلی خوراک، 16 ہفتے تک ہر 3-4 ہفتے بعد بوسٹر، پھر سالانہ۔',
      ps: 'په ۶-۸ اونیو کې لومړی ډوز، تر ۱۶ اونیو بوسټرونه او بیا کلنی.',
    },
    whenToContactVet: {
      en: ['IMMEDIATELY upon vomiting + lethargy + bloody diarrhea in any puppy or kitten'],
      ur: ['پِلّے یا بلی کے بچے میں الٹی، سستی یا خونی دست دیکھتے ہی فوراً'],
      ps: ['د قی، سستۍ یا وینې اسهال په لیدو سمدستي'],
    },
    complications: {
      en: ['Fatal hypovolemic shock, intussusception, sepsis within 48–72 hours'],
      ur: ['48 سے 72 گھنٹوں میں شاک اور موت'],
      ps: ['په ۴۸-۷۲ ساعتونو کې شاک او مړینه'],
    },
    searchKeywords: ['parvovirus', 'parvo', 'bloody diarrhea', 'vomiting', 'dog', 'puppy', 'cat', 'پاروو'],
  },
  {
    id: 'canine-distemper',
    primaryCategory: 'dogs',
    categories: ['dogs'],
    organSystem: 'neurological',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Canine Distemper',
      ur: 'کینائن ڈسٹیمپر',
      ps: 'د سپي ډیسټمپر (Distemper)',
    },
    shortExplanation: {
      en: 'Contagious multisystem viral disease in dogs causing thick eye/nose pus, coughing, hardened paw pads, and neurological seizures or twitching.',
      ur: 'کتوں کی خطرناک وائرل بیماری جس میں آنکھوں اور ناک سے پیپ، کھانسی، پنجوں کا سخت ہونا اور اعصابی جھٹکے یا فالج ہوتا ہے۔',
      ps: 'د سپیو ساري ویروسي ناروغي ده چې د سترګو/پزې پیپ، ټوخی، د پنجو کلکېدل او عصبي ټکانونه راولي.',
    },
    introduction: {
      en: 'Canine Distemper Virus (CDV) attacks the respiratory, digestive, and nervous systems of unvaccinated dogs. Neurological signs ("chewing gum" seizures, rhythmic muscle twitches) often appear weeks after initial fever.',
      ur: 'ڈسٹیمپر وائرس سانس، معدے اور دماغ تینوں کو متاثر کرتا ہے اور اکثر بعد میں مستقل اعصابی جھٹکوں کا سبب بنتا ہے۔',
      ps: 'ډیسټمپر د تنفس، هاضمې او اعصابو سیستمونه نیسي او ډېر کله عصبي ټکانونه پرېږدي.',
    },
    causes: {
      en: ['Canine Distemper Morbillivirus', 'Airborne exposure from unvaccinated infected dogs'],
      ur: ['کینائن ڈسٹیمپر وائرس', 'متاثرہ کتوں کے سانس یا رطوبت سے پھیلاؤ'],
      ps: ['Canine Distemper ویروس', 'له ناروغه سپیو د تنفس له لارې'],
    },
    symptoms: {
      en: [
        'Biphasic fever, thick yellow-green eye and nasal pus',
        'Coughing, vomiting, diarrhea',
        'Hardened nose leather and footpads ("hard pad disease")',
        'Late stage: rhythmic muscle twitching (myoclonus), circling, seizures',
      ],
      ur: [
        'بخار، آنکھوں اور ناک سے گاڑھی پیپ آنا',
        'کھانسی، الٹی اور دست',
        'ناک اور پنجوں کے تلووں کا سخت ہو جانا',
        'اعصابی جھٹکے (منہ یا ٹانگ کا پھڑکنا) اور دورے پڑنا',
      ],
      ps: [
        'تبه، له سترګو او پزې ژېړ-شین پیپ',
        'ټوخی، قی او اسهال',
        'د پزې او پښو تلو کلکېدل',
        'عصبي ټکانونه او مرګۍ',
      ],
    },
    earlyWarningSigns: {
      en: ['Watery-to-pus eye discharge, fever, and cough in an unvaccinated dog'],
      ur: ['غیر واکسین شدہ کتے میں آنکھ ناک سے مواد اور کھانسی'],
      ps: ['په بې واکسینه سپي کې د سترګو پیپ، تبه او ټوخی'],
    },
    transmission: {
      en: 'Respiratory droplets from coughing/sneezing dogs.',
      ur: 'کھانسی اور چھینک کے ذرات سے پھیلتا ہے۔',
      ps: 'د ټوخي او پرنجي له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary PCR swab (eye/nose/blood) and clinical neurology exam'],
      ur: ['ویٹرنری پی سی آر ٹیسٹ اور طبی معائنہ'],
      ps: ['د ډاکټر PCR معاینه او کلینیکي کتنه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['No direct antiviral cure; veterinary intensive nursing controls secondary bacterial pneumonia, dehydration, and seizures.'],
        ur: ['وائرس کی دوا نہیں؛ علاج ثانوی انفیکشن، پانی کی کمی اور دوروں کو کنٹرول کرنے پر مبنی ہوتا ہے۔'],
        ps: ['مستقیم ویروسي درمل نشته؛ ثانوي انتان، اوبه او عصبي دورې کنټرول کیږي.'],
      },
      medicineCategories: {
        en: [
          'Vet-prescribed antibiotics for secondary bacterial respiratory/GI infection',
          'IV fluids, B-vitamins, eye ointments, and anti-seizure therapy if neurological signs occur',
        ],
        ur: ['ثانوی انفیکشن پر ڈاکٹر کی تجویز کردہ اینٹی بایوٹک', 'ڈرپ، وٹامن بی اور دوروں کی ادویات'],
        ps: ['د ثانوي انتان لپاره انټي بیوټیک', 'سیروم، B ویټامین او د عصبي دورو درمل'],
      },
      supportiveCare: {
        en: ['Keep eyes/nose wiped clean with warm damp cloth; calm warm bedding'],
        ur: ['آنکھیں اور ناک نیم گرم گیلے کپڑے سے صاف رکھیں'],
        ps: ['سترګې او پوزه په ګرم لوند ټوکر پاکې وساتئ'],
      },
      isolationRequirements: {
        en: 'Strict isolation from all other dogs for several weeks.',
        ur: 'دیگر کتوں سے کئی ہفتے مکمل علیحدگی رکھیں۔',
        ps: 'تر څو اونیو له نورو سپیو بشپړ جلا وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Monitor closely for delayed neurological twitches for 4–6 weeks.',
        ur: '4 سے 6 ہفتے اعصابی علامات کی نگرانی رکھیں۔',
        ps: 'تر ۴-۶ اونیو عصبي نښې وڅارئ.',
      },
      preventionGuidance: {
        en: 'Core DHPPi vaccination starting at 6–8 weeks of age.',
        ur: '6 سے 8 ہفتے کی عمر سے DHPPi ویکسینیشن۔',
        ps: 'له ۶-۸ اونیو څخه DHPPi واکسین.',
      },
      withdrawalPeriodNote: {
        en: 'Companion animals only.',
        ur: 'پالتو جانوروں کے لیے۔',
        ps: 'د کورنيو حیواناتو لپاره.',
      },
    },
    preventionMethods: {
      en: ['Core DHPPi vaccine series', 'Isolate sick dogs immediately'],
      ur: ['مکمل DHPPi ویکسین', 'بیمار کتے کی فوری علیحدگی'],
      ps: ['بشپړ DHPPi واکسین', 'ناروغه سپی جلا کول'],
    },
    vaccinationInfo: {
      en: 'Core 5-in-1 (DHPPi) vaccine at 6–8, 10–12, and 14–16 weeks, then regular boosters.',
      ur: '6-8، 10-12 اور 14-16 ہفتے میں ویکسین اور بعد میں بوسٹر۔',
      ps: 'په ۶-۸، ۱۰-۱۲ او ۱۴-۱۶ اونیو کې واکسین.',
    },
    whenToContactVet: {
      en: ['Immediately on eye/nose pus + cough or ANY muscle twitching/seizure'],
      ur: ['آنکھ ناک سے پیپ، کھانسی یا کسی بھی جھٹکے/دورے پر فوراً'],
      ps: ['د سترګو پیپ، ټوخي یا عصبي ټکان په لیدو سمدستي'],
    },
    complications: {
      en: ['Permanent brain/nerve damage (myoclonus), pneumonia, high fatality'],
      ur: ['مستقل اعصابی جھٹکے، نمونیا اور موت'],
      ps: ['دایمي عصبي زیان، سینه بغل او مړینه'],
    },
    searchKeywords: ['distemper', 'eye pus', 'seizures', 'twitching', 'hard pad', 'dog', 'ڈسٹیمپر'],
  },
  {
    id: 'mange-dogs-cats',
    primaryCategory: 'dogs',
    categories: ['dogs', 'cats', 'goats', 'cattle'],
    organSystem: 'skin_hoof',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: true,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Mange (Scabies / Skin Mites)',
      ur: 'خارش / مینج (جلد کے کیڑے)',
      ps: 'د پوستکي خارش / پم (Mange)',
    },
    shortExplanation: {
      en: 'Microscopic skin mites causing intense scratching, hair loss, crusty thickened skin, and secondary sores; Sarcoptic mange can temporarily itch humans.',
      ur: 'جلد کے باریک کیڑوں کا مرض جس میں شدید خارش، بال جھڑنا اور کھردری پپڑی بنتی ہے؛ بعض اقسام انسانوں میں بھی خارش کر سکتی ہیں۔',
      ps: 'د پوستکي واړه کنو ناروغي ده چې سخت خارښت، د ویښتانو تویدل او پوټکي راولي؛ ځینې ډولونه انسان ته هم خارښت کوي.',
    },
    introduction: {
      en: 'Mange is caused by microscopic mites: Sarcoptes (intense itching, contagious, zoonotic) and Demodex (often linked to low immunity in young dogs). Accurate veterinary skin scraping identifies the right mite.',
      ur: 'مینج جلد کے مائٹس (Sarcoptes یا Demodex) سے ہوتی ہے۔ درست دوا کے لیے ڈاکٹر کھال کھرچ کر مائیکروسکوپ سے چیک کرتا ہے۔',
      ps: 'پم د پوستکي د Sarcoptes او Demodex کنو له امله کیږي. ډاکټر یې د پوستکي نمونې په معاینه تشخیصوي.',
    },
    causes: {
      en: ['Sarcoptes scabiei, Notoedres cati, or Demodex mites', 'Contact with infected animals or immune stress'],
      ur: ['جلد کے مائٹس (Sarcoptes / Demodex)', 'متاثرہ جانوروں سے رابطہ یا کمزور قوت مدافعت'],
      ps: ['د پوستکي کنې (Sarcoptes / Demodex)', 'له ناروغه حیوان سره تماس'],
    },
    symptoms: {
      en: [
        'Intense scratching and biting at ears, elbows, belly, and face',
        'Patchy hair loss, red inflamed skin, thick yellow-gray crusts',
        'Foul skin odor if secondary bacterial infection sets in',
      ],
      ur: [
        'کانوں، کہنیوں، پیٹ اور چہرے پر شدید خارش اور نوچنا',
        'بالوں کا جھڑنا، سرخ جلد اور موٹی پپڑیاں',
        'انفیکشن کی صورت میں جلد سے بدبو آنا',
      ],
      ps: [
        'پر غوږونو، خېټه او مخ سخت خارښت',
        'د ویښتانو تویدل، سوروالی او غټ پوټکي',
        'د انتان پر مهال بد بوی',
      ],
    },
    earlyWarningSigns: {
      en: ['Ear-margin crusting and nonstop scratching at face/elbows'],
      ur: ['کانوں کے کناروں پر پپڑی اور مسلسل کھجلی'],
      ps: ['د غوږونو پر څنډو پوټکي او پرله پسې خارښت'],
    },
    transmission: {
      en: 'Sarcoptic mange spreads rapidly via direct contact and bedding (and causes temporary itchy bumps on humans).',
      ur: 'سارکوپٹک خارش براہ راست رابطے اور بستر سے پھیلتی ہے اور انسانوں میں بھی عارضی خارش پیدا کر سکتی ہے۔',
      ps: 'Sarcoptic پم د تماس او بستر له لارې خپریږي او انسان ته هم لنډمهاله خارښت ورکوي.',
    },
    diagnosisMethods: {
      en: ['Veterinary deep/superficial skin scraping examined under microscope'],
      ur: ['ڈاکٹر کے ذریعے جلد کی کھرچن کا مائیکروسکوپ معائنہ'],
      ps: ['د پوستکي نمونې مایکروسکوپي معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Veterinarian identifies mite type and prescribes species-safe antiparasitic therapy (spot-on, oral isoxazoline, or medicated wash—NEVER use dog permethrin or cattle dips on cats!).'],
        ur: ['ڈاکٹر مائٹ کی قسم کے مطابق محفوظ دوا اور میڈیکیٹڈ شیمپو تجویز کرتا ہے (تنبیہ: کتوں یا مویشیوں کی دوا بلیوں پر ہرگز استعمال نہ کریں)۔'],
        ps: ['ډاکټر د کنې ډول له مخې خوندي درمل او شامپو ورکوي (خبرداری: د سپیو یا غواګانو درمل هېڅکله پر پیشو مه کاروئ!).'],
      },
      medicineCategories: {
        en: [
          'Species-specific veterinary anti-mite medicines dosed by weight',
          'Medicated anti-seborrheic/antiseptic baths and antibiotics ONLY if deep pyoderma exists',
        ],
        ur: ['جانور کی قسم اور وزن کے مطابق ڈاکٹر کی تجویز کردہ دوا', 'میڈیکیٹڈ غسل اور ضرورت پر اینٹی بایوٹک'],
        ps: ['د حیوان ډول او وزن مطابق ضد کنې درمل', 'طبي مینځل'],
      },
      supportiveCare: {
        en: ['Wash all bedding in hot water; treat ALL in-contact pets simultaneously for Sarcoptic mange; wear gloves'],
        ur: ['بستر گرم پانی سے دھوئیں، ساتھ رہنے والے تمام پالتو جانوروں کا علاج کروائیں اور دستانے پہنیں'],
        ps: ['ټول بستر په ګرمو اوبو ومینځئ، ملګري حیوانات هم درملنه کړئ او دستکشې واغوندئ'],
      },
      isolationRequirements: {
        en: 'Isolate until skin scrapings/itching resolve; practice hand hygiene.',
        ur: 'خارش ٹھیک ہونے تک الگ رکھیں اور ہاتھ دھوئیں۔',
        ps: 'تر رغېدو جلا وساتئ او لاسونه ومینځئ.',
      },
      recoveryMonitoring: {
        en: 'Hair regrowth and itch relief take 3–6 weeks.',
        ur: 'خارش میں کمی اور بال اگنے میں 3 سے 6 ہفتے لگتے ہیں۔',
        ps: 'د ویښتانو بیا وده ۳-۶ اونۍ وخت نیسي.',
      },
      preventionGuidance: {
        en: 'Routine vet-recommended parasite prevention and clean bedding.',
        ur: 'باقاعدہ حفاظتی اسپرے/قطرے اور صاف بستر۔',
        ps: 'منظم وقايوي درملنه او پاک بستر.',
      },
      withdrawalPeriodNote: {
        en: 'If treating livestock mange, strictly follow milk/meat withdrawal periods.',
        ur: 'اگر مویشیوں میں علاج ہو تو دودھ/گوشت کے وقفے پر عمل کریں۔',
        ps: 'که په لویو څارویو کې وي د شیدو/غوښې انتظار موده مراعات کړئ.',
      },
    },
    preventionMethods: {
      en: ['Avoid stray animal contact', 'Wash bedding regularly', 'Regular parasite prevention'],
      ur: ['آوارہ جانوروں سے دوری', 'بستر کی صفائی', 'باقاعدہ تحفظ'],
      ps: ['له کوڅه ډبو حیواناتو لرې ساتل', 'د بستر مینځل', 'منظم مخنیوی'],
    },
    vaccinationInfo: {
      en: 'No vaccine; prevented via hygiene and veterinary parasite control.',
      ur: 'ویکسین نہیں؛ صفائی اور حفاظتی ادویات سے بچاؤ ہوتا ہے۔',
      ps: 'واکسین نلري؛ د پاکوالي او درملو له لارې مخنیوی کیږي.',
    },
    whenToContactVet: {
      en: ['When intense scratching, hair loss, or crusty ears appear (essential to rule out ringworm and allergies)'],
      ur: ['شدید خارش، بال جھڑنے یا کانوں پر پپڑی جمنے پر'],
      ps: ['د سخت خارښت، ویښتانو تویدو یا پوټکو پر مهال'],
    },
    complications: {
      en: ['Deep bleeding skin infections, severe emaciation, household human itching'],
      ur: ['جلد کے گہرے زخم، کمزوری اور گھر والوں کو خارش'],
      ps: ['ژور پوستکی انتان، ډنګروالی او انسانانو ته خارښت'],
    },
    searchKeywords: ['mange', 'scabies', 'itching', 'hair loss', 'mites', 'zoonotic', 'dog', 'cat', 'خارش'],
  },
  {
    id: 'ringworm-pets',
    primaryCategory: 'cats',
    categories: ['cats', 'dogs', 'calves', 'cattle'],
    organSystem: 'skin_hoof',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: true,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Ringworm (Dermatophytosis / Fungal Skin Infection)',
      ur: 'داد / رنگ ورم (فنگل جلد کا مرض)',
      ps: 'رېنګ ورم / فنګسي د پوستکي ناروغي',
    },
    shortExplanation: {
      en: 'ZOONOTIC contagious fungal infection of hair and skin creating circular bald scaly patches in cats, dogs, and calves; easily spreads to humans.',
      ur: 'فنگس سے لگنے والا مرض جو بلیوں، کتوں اور بچھڑوں میں گول گنجے دھبے بناتا ہے اور انسانوں میں بھی تیزی سے منتقل ہوتا ہے۔',
      ps: 'ساري فنګسي ناروغي ده چې په پیشوګانو، سپیو او خوسکیو کې ګرد بې ویښتو داغونه جوړوي او انسانانو ته هم لیږدي.',
    },
    introduction: {
      en: 'Despite the name, Ringworm is NOT a worm—it is a fungal infection (Microsporum or Trichophyton). Cats can carry spores silently while spreading circular red itchy rings to children and adults.',
      ur: 'نام کے برعکس یہ کیڑا نہیں بلکہ فنگس ہے۔ بلیاں اکثر بغیر واضح علامات کے بھی انسانوں اور بچوں کو داد پھیلا سکتی ہیں۔',
      ps: 'سره له نامه، دا چینجی نه بلکې فنګس دی. پیشوګانې په اسانۍ سره ماشومانو او لویانو ته دا فنګسي حلقې لیږدولای شي.',
    },
    causes: {
      en: ['Dermatophyte fungi (Microsporum canis, Trichophyton)', 'Humid environments, contaminated combs/bedding'],
      ur: ['ڈرمیٹوفائٹ فنگس', 'نمی اور آلودہ کنگھی یا بستر'],
      ps: ['Dermatophyte فنګس', 'لوند چاپېریال او ککړ بستر'],
    },
    symptoms: {
      en: [
        'Circular or irregular hairless patches with scaly, crusty, or gray edges',
        'Broken stubbly hairs around face, ears, paws, or cattle head/neck',
        'Mild or variable itching',
      ],
      ur: [
        'گول گنجے دھبے جن کے کنارے خشک اور کھردرے ہوں',
        'چہرے، کانوں اور پنجوں پر ٹوٹے ہوئے بال',
        'ہلکی یا درمیانی خارش',
      ],
      ps: [
        'ګرد بې ویښتانو داغونه له وچو پوټکو سره',
        'پر مخ، غوږونو او پښو مات شوي ویښتان',
        'لږ یا منځنی خارښت',
      ],
    },
    earlyWarningSigns: {
      en: ['Small circular bald spot on ear tip, nose, or paw'],
      ur: ['کان یا ناک پر چھوٹا گول گنجا دھبہ'],
      ps: ['پر غوږ یا پزه کوچنی ګرد بې ویښتو داغ'],
    },
    transmission: {
      en: 'Direct contact and fungal spores in dust/carpets/brushes lasting months. Zoonotic to humans.',
      ur: 'براہ راست چھونے، قالین، بستر اور برش سے انسانوں اور دیگر جانوروں میں پھیلتی ہے۔',
      ps: 'د لمس کولو، بستر، غالۍ او برش له لارې انسانانو او نورو حیواناتو ته خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary Wood’s lamp exam, microscopic hair check, and fungal culture'],
      ur: ['ویٹرنری ووڈز لیمپ، مائیکروسکوپ اور فنگل کلچر ٹیسٹ'],
      ps: ['د ډاکټر Wood’s lamp او فنګسي کلچر معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Requires combined veterinary topical antifungal dips/shampoos AND vet-prescribed oral antifungal medication when widespread, plus thorough home decontamination.'],
        ur: ['ڈاکٹر کے مشورے سے اینٹی فنگل شیمپو/مرہم اور ضرورت پر کھانے والی اینٹی فنگل دوا، ساتھ گھر و بستر کی صفائی۔'],
        ps: ['د ډاکټر په مشوره ضد فنګس شامپو/ملهم او که اړتیا وي خولې درمل، او د کور بشپړ پاکول.'],
      },
      medicineCategories: {
        en: [
          'Veterinarian-prescribed topical antifungal washes/ointments',
          'Systemic oral veterinary antifungal agents ONLY under vet supervision (liver/pregnancy precautions)',
        ],
        ur: ['ڈاکٹر کی تجویز کردہ اینٹی فنگل لوشن اور ادویات'],
        ps: ['د ډاکټر ضد فنګس مینځل او درمل'],
      },
      supportiveCare: {
        en: ['Wear gloves when applying treatments; vacuum and disinfect floors/brushes thoroughly'],
        ur: ['دوا لگاتے وقت دستانے پہنیں اور گھر و برش اچھی طرح صاف کریں'],
        ps: ['د درملو لګولو پر مهال دستکشې واغوندئ او کور ښه پاک کړئ'],
      },
      isolationRequirements: {
        en: 'Keep infected pets in an easily cleanable tiled room away from young children until fungal cure.',
        ur: 'مکمل ٹھیک ہونے تک متاثرہ جانور کو بچوں سے دور صاف کمرے میں رکھیں۔',
        ps: 'تر رغېدو پورې ناروغه حیوان له ماشومانو جلا وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Treatment typically continues 4–6 weeks until negative fungal culture.',
        ur: 'علاج عموماً 4 سے 6 ہفتے جاری رہتا ہے۔',
        ps: 'درملنه ۴-۶ اونۍ دوام کوي.',
      },
      preventionGuidance: {
        en: 'Inspect new kittens/puppies before bringing home; wash hands after touching stray animals.',
        ur: 'نئی بلی یا پِلّے کو گھر لانے سے پہلے معائنہ کروائیں۔',
        ps: 'د نوي حیوان تر راوستو مخکې یې معاینه وکړئ.',
      },
      withdrawalPeriodNote: {
        en: 'ZOONOTIC ALERT: Family members with circular itchy skin rings should consult a human doctor.',
        ur: 'انتباہ: اگر گھر کے کسی فرد کی جلد پر گول دھبے بنیں تو انسانی ڈاکٹر سے رجوع کریں۔',
        ps: 'خبرداری: که د کورنۍ پر غړو ګرد خارښت لرونکي داغونه راغلل انساني ډاکټر ته لاړ شئ.',
      },
    },
    preventionMethods: {
      en: ['Check new pets', 'Don’t share brushes/bedding', 'Keep housing dry and sunlit'],
      ur: ['نئے جانوروں کا معائنہ', 'برش اور بستر الگ رکھنا', 'خشک اور روشن جگہ'],
      ps: ['د نویو حیواناتو کتنه', 'جلا برش او بستر', 'وچ او لمرین ځای'],
    },
    vaccinationInfo: {
      en: 'Hygiene and quarantine are the primary preventives.',
      ur: 'صفائی اور احتیاط ہی اصل بچاؤ ہے۔',
      ps: 'پاکوالی او قرنطین اصلي مخنیوی دی.',
    },
    whenToContactVet: {
      en: ['On noticing circular hairless scaly patches on cats, dogs, or calves'],
      ur: ['بلی، کتے یا بچھڑے پر گول گنجے دھبے دیکھتے ہی'],
      ps: ['د ګردو بې ویښتو داغونو په لیدو سمدستي'],
    },
    complications: {
      en: ['Widespread family human infection', 'Secondary bacterial skin infection'],
      ur: ['گھر کے افراد میں پھیلاؤ', 'جلد کا ثانوی انفیکشن'],
      ps: ['کورنۍ ته لیږد', 'ثانوي باکتریایي انتان'],
    },
    searchKeywords: ['ringworm', 'fungal', 'circular hair loss', 'zoonotic', 'cat', 'dog', 'داد'],
  },
  {
    id: 'ear-infections-pets',
    primaryCategory: 'dogs',
    categories: ['dogs', 'cats'],
    organSystem: 'skin_hoof',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Ear Infections (Otitis Externa)',
      ur: 'کان کا انفیکشن (اوٹائٹس)',
      ps: 'د غوږ انتان (Otitis)',
    },
    shortExplanation: {
      en: 'Painful ear canal inflammation from ear mites, yeast, bacteria, or trapped water causing head shaking, ear scratching, and foul odor.',
      ur: 'کان کی نالی کی سوزش (کیڑوں، فنگس یا بیکٹیریا سے) جس میں جانور سر جھٹکتا ہے، کان کھجاتا ہے اور کان سے بدبو آتی ہے۔',
      ps: 'د غوږ د نل التهاب (د کنو، فنګس یا باکتریا له امله) دی چې حیوان سر خوځوي، غوږ ګروي او بد بوی ترې راځي.',
    },
    introduction: {
      en: 'Floppy-eared dogs and outdoor cats frequently suffer from ear infections caused by ear mites (Otodectes), yeast, bacteria, or moisture/grass awns trapped in the ear canal.',
      ur: 'لمبے کان والے کتوں اور بلیوں میں کان کے مائٹس، فنگس یا پانی پھنسنے سے کان کا انفیکشن عام ہے۔',
      ps: 'په اوږدو غوږونو سپیو او پیشوګانو کې د غوږ کنې، فنګس یا اوبه پاتې کیدل د غوږ انتان راولي.',
    },
    causes: {
      en: ['Ear mites (common in cats/puppies), yeast (Malassezia), or bacteria', 'Trapped bath water, allergies, or grass seeds'],
      ur: ['کان کے مائٹس، ییسٹ یا بیکٹیریا', 'نہلاتے وقت کان میں پانی جانا یا الرجی'],
      ps: ['د غوږ کنې، فنګس یا باکتریا', 'د لمبلو پر مهال غوږ ته اوبه تګ'],
    },
    symptoms: {
      en: [
        'Frequent head shaking and scratching at one or both ears',
        'Dark coffee-ground wax (mites) or yellow/brown foul-smelling discharge',
        'Redness, swelling, pain when ear is touched, head tilt',
      ],
      ur: [
        'بار بار سر جھٹکنا اور کان کھجانا',
        'کافی جیسا کالا میل یا پیلا بدبودار مواد',
        'کان کا سرخ و گرم ہونا اور چھونے پر درد، سر ایک طرف جھکانا',
      ],
      ps: [
        'پرله پسې د سر خوځول او غوږ ګرول',
        'تور قهوه یي موم یا ژېړ بدبویه مواد',
        'سوروالی، درد او سر کږول',
      ],
    },
    earlyWarningSigns: {
      en: ['Mild head shaking and dark ear wax buildup'],
      ur: ['ہلکا سر جھٹکنا اور کان میں میل جمع ہونا'],
      ps: ['لږ سر خوځول او په غوږ کې موم جمع کیدل'],
    },
    transmission: {
      en: 'Ear mites spread easily between cats and dogs; yeast/bacterial otitis is non-contagious.',
      ur: 'کان کے مائٹس بلیوں اور کتوں میں آپس میں لگ سکتے ہیں۔',
      ps: 'د غوږ کنې د سپیو او پیشوګانو ترمنځ انتقالیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary otoscope exam (to verify eardrum is intact!) and ear swab microscopy'],
      ur: ['ویٹرنری اوٹواسکوپ سے کان کے پردے کا معائنہ اور مائیکروسکوپ ٹیسٹ'],
      ps: ['د ډاکټر لخوا د اوټوسکوپ او مایکروسکوپ معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['NEVER pour random drops or cotton swabs deep into an ear before a vet checks that the eardrum is intact. Vet prescribes targeted anti-mite, antifungal, or antibiotic drops based on swab exam.'],
        ur: ['کان کا پردہ چیک کروائے بغیر کوئی قطرہ یا کاٹن بڈ اندر نہ ڈالیں۔ ڈاکٹر معائنے کے مطابق مائٹس، فنگس یا بیکٹیریا کے مخصوص قطرے دیتا ہے۔'],
        ps: ['تر هغو چې ډاکټر د غوږ پرده نه وي کتلي هېڅ څاڅکي مه اچوئ. ډاکټر د معاینې له مخې مناسب درمل ورکوي.'],
      },
      medicineCategories: {
        en: ['Vet-prescribed species-safe ear cleaner + targeted ear drops/anti-mite therapy'],
        ur: ['ڈاکٹر کے تجویز کردہ کان صاف کرنے کا محلول اور مخصوص قطرے'],
        ps: ['د ډاکټر د غوږ پاکوونکی محلول او ځانګړي څاڅکي'],
      },
      supportiveCare: {
        en: ['Keep ears dry after baths; use protective e-collar if pet scratches ear raw'],
        ur: ['نہانے کے بعد کان خشک رکھیں اور زیادہ کھجانے سے روکنے کے لیے کالر استعمال کریں'],
        ps: ['تر لمبلو وروسته غوږونه وچ وساتئ'],
      },
      isolationRequirements: {
        en: 'If ear mites are found, check and treat all cats/dogs in the household.',
        ur: 'مائٹس کی صورت میں گھر کے تمام پالتو جانوروں کا معائنہ کروائیں۔',
        ps: 'که کنې وي د کور ټول حیوانات معاینه کړئ.',
      },
      recoveryMonitoring: {
        en: 'Recheck with vet after treatment course to confirm infection fully cleared.',
        ur: 'کورس مکمل ہونے پر ڈاکٹر سے دوبارہ چیک کروائیں۔',
        ps: 'د درملنې تر پایه بیا ډاکټر ته وښایئ.',
      },
      preventionGuidance: {
        en: 'Dry ears gently after swimming/baths and keep long ear hair tidy per vet advice.',
        ur: 'نہانے کے بعد کان نرم کپڑے سے خشک رکھیں۔',
        ps: 'تر لمبلو وروسته غوږونه په نرم ټوکر وچ کړئ.',
      },
      withdrawalPeriodNote: {
        en: 'Companion animals only.',
        ur: 'پالتو جانوروں کے لیے۔',
        ps: 'د کورنيو حیواناتو لپاره.',
      },
    },
    preventionMethods: {
      en: ['Dry ears after bathing', 'Routine monthly ear check', 'Treat ear mites promptly'],
      ur: ['نہانے کے بعد کان خشک کرنا', 'ماہانہ معائنہ', 'مائٹس کا فوری علاج'],
      ps: ['تر لمبلو وروسته غوږ وچول', 'میاشتنۍ کتنه', 'د کنو ژر درملنه'],
    },
    vaccinationInfo: {
      en: 'Not vaccine-preventable.',
      ur: 'ویکسین لاگو نہیں ہوتی۔',
      ps: 'واکسین نلري.',
    },
    whenToContactVet: {
      en: ['Whenever a pet shakes head persistently, cries when ear is touched, tilts head, or has ear discharge'],
      ur: ['جب جانور بار بار سر جھٹکے، سر ایک طرف جھکائے یا کان سے بدبو آئے'],
      ps: ['کله چې سر پرله پسې خوځوي، کږوي یا له غوږه بد بوی راځي'],
    },
    complications: {
      en: ['Ruptured eardrum, inner ear balance loss (head tilt), painful ear hematoma'],
      ur: ['کان کا پردہ پھٹنا، توازن بگڑنا اور کان میں خون کی سوجن'],
      ps: ['د غوږ پردې شلېدل، سر کږېدل او پړسوب'],
    },
    searchKeywords: ['ear infection', 'otitis', 'head shaking', 'ear mites', 'dog', 'cat', 'کان کا انفیکشن'],
  },
  {
    id: 'gi-worms-pets',
    primaryCategory: 'dogs',
    categories: ['dogs', 'cats'],
    organSystem: 'parasitic',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: true,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Gastrointestinal Worms (Dogs & Cats)',
      ur: 'کتوں اور بلیوں کے پیٹ کے کیڑے',
      ps: 'د سپیو او پیشوګانو د خېټې چینجي',
    },
    shortExplanation: {
      en: 'Roundworms, hookworms, and tapeworms causing pot-belly, diarrhea, pale gums, scooting, and visible rice-like segments; some spread to children.',
      ur: 'پیٹ کے گول، ہک اور فیتہ نما کیڑے جو پیٹ پھولنا، دست، خون کی کمی اور کمزوری پیدا کرتے ہیں؛ بعض اقسام بچوں کو بھی لگ سکتی ہیں۔',
      ps: 'د خېټې چینجي چې لویه خېټه، اسهال او کم خوني راولي؛ ځینې ډولونه ماشومانو ته هم لیږدېدلای شي.',
    },
    introduction: {
      en: 'Puppies and kittens often acquire roundworms and hookworms from their mother, while fleas transmit tapeworms. Because Toxocara roundworms and hookworms can infect humans (especially children playing in contaminated soil), routine veterinary deworming protects both pets and families.',
      ur: 'پِلّوں اور بلی کے بچوں میں ماں سے گول کیڑے آ جاتے ہیں جبکہ پسو فیتہ نما کیڑے پھیلاتے ہیں۔ بچوں کی حفاظت کے لیے پالتو جانوروں کی باقاعدہ کرم کشی ضروری ہے۔',
      ps: 'واړه سپیان او پیشوګانې ډېری له مور څخه چینجي اخلي او ورږې فیته چینجي خپروي. د ماشومانو د خوندیتوب لپاره منظم چنجي ضد درمل مهم دي.',
    },
    causes: {
      en: ['Roundworms (Toxocara), Hookworms, Whipworms, Tapeworms (Dipylidium)', 'Swallowing soil eggs, infected prey, or fleas'],
      ur: ['گول کیڑے، ہک ورم اور ٹیپ ورم', 'مٹی، شکار یا پسو نگلنے سے'],
      ps: ['ګرد چینجي، هوک ورم او فیته چینجي', 'د خاورې، ښکار یا ورږو خوړل'],
    },
    symptoms: {
      en: [
        'Swollen pot-belly in puppies/kittens with dull coat',
        'Diarrhea (sometimes dark/bloody with hookworms) or vomiting worms',
        'Rice-grain segments around tail/bedding (tapeworms) and scooting',
      ],
      ur: [
        'بچوں کا پیٹ پھولنا اور کھردرے بال',
        'دست یا الٹی میں کیڑے آنا',
        'دم کے قریب چاول کے دانے جیسے سفید ٹکڑے نظر آنا',
      ],
      ps: [
        'په واړه سپیو کې لویه خېټه او خراب ویښتان',
        'اسهال یا په قی کې چینجي',
        'شاته د وریجو دانې ته ورته سپین ټوټې',
      ],
    },
    earlyWarningSigns: {
      en: ['Pot-bellied puppy, pale gums, or rice-like segments near anus'],
      ur: ['پیٹ پھولنا، سفید مسوڑھے یا چاول جیسے کیڑے نظر آنا'],
      ps: ['پړسېدلې خېټه، سپینې ورۍ یا سپین ټوټې'],
    },
    transmission: {
      en: 'Fecal eggs in soil, milk from mother, or fleas; zoonotic hazard to humans via unwashed hands or bare feet on contaminated soil.',
      ur: 'مٹی، ماں کے دودھ اور پسو سے پھیلتا ہے؛ گندے ہاتھوں سے انسانوں کو بھی لگ سکتا ہے۔',
      ps: 'د خاورې، د مور شیدو او ورږو له لارې؛ انسان ته د ناپاکو لاسونو له لارې انتقالیږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary fecal flotation test for worm eggs'],
      ur: ['فضلے کا لیبارٹری معائنہ'],
      ps: ['د فضلې لابراتواري معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Weight-accurate veterinary deworming schedule tailored to puppy/kitten age, plus simultaneous flea control if tapeworms are present.'],
        ur: ['عمر اور وزن کے مطابق ڈاکٹر کے شیڈول سے کرم کش دوا اور پسو کا خاتمہ۔'],
        ps: ['د عمر او وزن له مخې د ډاکټر چنجي ضد درمل او د ورږو کنټرول.'],
      },
      medicineCategories: {
        en: ['Species-specific veterinary broad-spectrum dewormer dosed strictly by weight', 'Flea control if tapeworms diagnosed'],
        ur: ['کتے یا بلی کے وزن کے مطابق مخصوص کرم کش دوا', 'پسو مار دوا'],
        ps: ['د وزن مطابق چنجي ضد درمل', 'د ورږو ضد درمل'],
      },
      supportiveCare: {
        en: ['Scoop pet waste daily, wash hands after petting/gardening, and feed nutritious diet'],
        ur: ['روزانہ فضلہ صاف کریں، ہاتھ دھوئیں اور متوازن خوراک دیں'],
        ps: ['هره ورځ فضله پاکه کړئ، لاسونه ومینځئ او ښه خواړه ورکړئ'],
      },
      isolationRequirements: {
        en: 'Keep children’s sandboxes covered and dispose of feces safely.',
        ur: 'بچوں کے کھیلنے کی جگہ صاف رکھیں۔',
        ps: 'د ماشومانو د لوبو ځای پاک وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Follow repeat deworming interval (typically 2–3 weeks after first dose in young pets).',
        ur: 'ڈاکٹر کے بتائے وقفے (عموماً 2 سے 3 ہفتے) بعد دوسری خوراک دیں۔',
        ps: 'د ډاکټر په مهالویش ۲-۳ اونۍ وروسته دویم ډوز ورکړئ.',
      },
      preventionGuidance: {
        en: 'Routine deworming every 2 weeks in young puppies/kittens (per vet), then quarterly in adults + flea control.',
        ur: 'بچوں میں ڈاکٹر کے مطابق باقاعدہ اور بڑوں میں ہر 3 ماہ بعد کرم کشی۔',
        ps: 'په واړه سپیو کې منظم او په لویانو کې هرو ۳ میاشتو کې چنجي ضد درمل.',
      },
      withdrawalPeriodNote: {
        en: 'ZOONOTIC HYGIENE: Wash hands before eating; deworm pets regularly to protect children.',
        ur: 'صفائی: کھانے سے پہلے ہاتھ دھوئیں اور بچوں کے تحفظ کے لیے پالتو جانوروں کی کرم کشی باقاعدگی سے کروائیں۔',
        ps: 'حفظ الصحه: تر خوړلو مخکې لاسونه ومینځئ او حیوانات منظم درملنه کړئ.',
      },
    },
    preventionMethods: {
      en: ['Scheduled vet deworming', 'Prompt fecal pickup', 'Year-round flea control'],
      ur: ['باقاعدہ کرم کشی', 'فضلہ کی فوری صفائی', 'پسو کنٹرول'],
      ps: ['منظم چنجي ضد درمل', 'د فضلې پاکول', 'د ورږو کنټرول'],
    },
    vaccinationInfo: {
      en: 'Controlled by scheduled deworming, not vaccines.',
      ur: 'ویکسین نہیں؛ باقاعدہ کرم کشی ضروری ہے۔',
      ps: 'واکسین نلري؛ منظم درملنه اړینه ده.',
    },
    whenToContactVet: {
      en: ['When puppies/kittens have pot-bellies, pale gums, diarrhea, or visible worms'],
      ur: ['پیٹ پھولنے، سفید مسوڑھوں یا فضلے میں کیڑے نظر آنے پر'],
      ps: ['د لویې خېټې، سپینو وریو یا د چینجو لیدو پر مهال'],
    },
    complications: {
      en: ['Fatal hookworm anemia in puppies/kittens', 'Intestinal blockage', 'Human visceral/ocular larva migrans'],
      ur: ['شدید خون کی کمی', 'آنت کی بندش', 'انسانوں (خاص طور پر بچوں) میں انفیکشن'],
      ps: ['سخته کم خوني', 'د کولمو بندیدل', 'ماشومانو ته د پرازیت انتان'],
    },
    searchKeywords: ['worms', 'roundworm', 'tapeworm', 'hookworm', 'pot belly', 'zoonotic', 'dog', 'cat', 'کیڑے'],
  },
  {
    id: 'fleas-and-ticks',
    primaryCategory: 'dogs',
    categories: ['dogs', 'cats'],
    organSystem: 'parasitic',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Fleas and Ticks (Dogs & Cats)',
      ur: 'پسو اور چیچڑ (کتوں اور بلیوں میں)',
      ps: 'ورږې او کنې (په سپیو او پیشوګانو کې)',
    },
    shortExplanation: {
      en: 'External blood-feeding parasites causing skin allergies, anemia, tapeworms, and serious tick-borne diseases such as Babesiosis and Ehrlichiosis.',
      ur: 'خون چوسنے والے بیرونی کیڑے جو جلد کی الرجی، خون کی کمی، پیٹ کے کیڑے اور خطرناک ٹک فیور پھیلاتے ہیں۔',
      ps: 'بهرني وینه څښونکي پرازیتونه دي چې د پوستکي الرجي، کم خوني، چینجي او د وینې خطرناکې ناروغۍ لیږدوي.',
    },
    introduction: {
      en: 'Fleas and brown dog ticks thrive in warm weather, hiding in carpets, yard cracks, and kennel bedding. Ticks transmit dangerous blood parasites while heavy flea burdens can cause fatal anemia in kittens and puppies.',
      ur: 'گرم موسم میں پسو اور چیچڑ تیزی سے بڑھتے ہیں اور قالین، بستر اور دیواروں کی دراڑوں میں چھپ جاتے ہیں۔ چیچڑ خون کی خطرناک بیماریاں پھیلاتے ہیں۔',
      ps: 'په ګرم موسم کې ورږې او کنې په چټکۍ زیاتیږي او خطرناکې د وینې ناروغۍ لیږدوي.',
    },
    causes: {
      en: ['Ctenocephalides fleas and Rhipicephalus ticks', 'Warm bedding, tall grass, and untreated kennel cracks'],
      ur: ['پسو اور چیچڑ', 'گندے بستر اور دیواروں کی دراڑیں'],
      ps: ['ورږې او کنې', 'ناپاک بستر او د دیوالونو درزونه'],
    },
    symptoms: {
      en: [
        'Constant scratching, chewing at tail base, and "flea dirt" (black specks turning red on wet paper)',
        'Visible ticks attached around ears, neck, and between toes',
        'Pale gums in heavily infested puppies/kittens',
      ],
      ur: [
        'مسلسل خارش، دم کی جڑ چبانا اور بالوں میں کالے ذرات',
        'کانوں، گردن اور پنجوں کے درمیان چپکے ہوئے چیچڑ',
        'شدید حملے میں سفید مسوڑھے (خون کی کمی)',
      ],
      ps: [
        'پرله پسې خارښت او په ویښتانو کې تورې ذرې',
        'پر غوږونو، غاړه او ګوتو نښتې کنې',
        'سپینې ورۍ (د وینې کمښت)',
      ],
    },
    earlyWarningSigns: {
      en: ['Sudden tail-base scratching or finding a single tick after outdoor walk'],
      ur: ['دم کے پاس اچانک خارش یا باہر سے آنے کے بعد چیچڑ نظر آنا'],
      ps: ['د لکۍ په بیخ کې ناڅاپي خارښت یا د کنې لیدل'],
    },
    transmission: {
      en: 'Acquired from infested lawns, kennels, and untreated animals.',
      ur: 'گھاس، کینل اور دوسرے متاثرہ جانوروں سے لگتے ہیں۔',
      ps: 'له وښو او نورو حیواناتو څخه اخیستل کیږي.',
    },
    diagnosisMethods: {
      en: ['Visual coat inspection, flea combing, and blood screening if fever/lethargy present'],
      ur: ['کنگھی سے معائنہ اور بخار کی صورت میں خون کا ٹیسٹ'],
      ps: ['د ږمنځ په مرسته معاینه او د تبې پر مهال د وینې ټیسټ'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Use species-approved veterinary flea/tick preventives dosed by exact body weight, plus environmental bedding washing. CRITICAL: NEVER apply dog permethrin/deltamethrin spot-ons or sprays to cats (fatal toxicity!).'],
        ur: ['ڈاکٹر کے مشورے سے وزن کے مطابق محفوظ قطرے یا گولی استعمال کریں۔ انتہائی اہم انتباہ: کتوں والی پرمیتھرین/ڈیلٹامیتھرین دوا بلیوں پر ہرگز نہ لگائیں ورنہ بلی کی جان جا سکتی ہے!'],
        ps: ['د ډاکټر په مشوره د وزن مطابق خوندي درمل وکاروئ. خبرداری: د سپیو درمل هېڅکله پر پیشو مه کاروئ!'],
      },
      medicineCategories: {
        en: [
          'Vet-recommended species-specific topical spot-on or oral chewable flea/tick products',
          'Safe household/kennel environmental treatment',
        ],
        ur: ['بلی اور کتے کے لیے الگ الگ محفوظ ویٹرنری ادویات', 'بستر اور کینل کی صفائی'],
        ps: ['د سپیو او پیشوګانو جلا خوندي درمل', 'د بستر او ځای پاکوالی'],
      },
      supportiveCare: {
        en: ['Remove visible ticks gently at the skin line with fine tweezers; wash bedding weekly in hot water'],
        ur: ['چیچڑ کو چمٹی سے نرمی سے جلد کے قریب سے نکالیں اور بستر گرم پانی سے دھوئیں'],
        ps: ['کنې په نرمۍ سره له پوستکي وباسئ او بستر په ګرمو اوبو ومینځئ'],
      },
      isolationRequirements: {
        en: 'Treat all pets in the home together.',
        ur: 'گھر کے تمام پالتو جانوروں کا ایک ساتھ علاج کریں۔',
        ps: 'د کور ټول حیوانات یوځای درملنه کړئ.',
      },
      recoveryMonitoring: {
        en: 'Watch for fever, pale gums, or lethargy for 2–3 weeks after tick bites.',
        ur: 'چیچڑ کاٹنے کے بعد 2 سے 3 ہفتے بخار یا سستی پر نظر رکھیں۔',
        ps: 'تر کنو چیچلو ۲-۳ اونۍ وروسته تبه او سستي وڅارئ.',
      },
      preventionGuidance: {
        en: 'Consistent monthly/quarterly vet-approved parasite prevention.',
        ur: 'باقاعدہ ماہانہ یا سہ ماہی حفاظتی ادویات۔',
        ps: 'منظم میاشتني وقايوي درمل.',
      },
      withdrawalPeriodNote: {
        en: 'Companion animals only; keep cats separated from freshly treated dogs until spot-ons dry.',
        ur: 'جب تک کتے پر لگائی دوا خشک نہ ہو، بلی کو اس سے دور رکھیں۔',
        ps: 'تر هغو چې د سپي درمل نه وي وچ شوي، پیشو ورڅخه لرې وساتئ.',
      },
    },
    preventionMethods: {
      en: ['Year-round vet-approved flea/tick control', 'Wash pet bedding weekly', 'Trim tall grass'],
      ur: ['باقاعدہ تحفظ', 'بستر کی ہفتہ وار دھلائی', 'گھاس تراشنا'],
      ps: ['منظم مخنیوی', 'د بستر اونیزه مینځل', 'واښه لنډول'],
    },
    vaccinationInfo: {
      en: 'Not vaccine-preventable.',
      ur: 'ویکسین لاگو نہیں ہوتی۔',
      ps: 'واکسین نلري.',
    },
    whenToContactVet: {
      en: ['If puppy/kitten has pale gums, or any pet develops fever, lethargy, or dark urine after ticks'],
      ur: ['اگر پِلّے کے مسوڑھے سفید ہوں یا چیچڑوں کے بعد بخار/سستی آئے'],
      ps: ['که ورۍ سپینې شي یا تر کنو وروسته تبه راشي'],
    },
    complications: {
      en: ['Babesiosis, Ehrlichiosis, flea allergy dermatitis, tapeworms, severe anemia'],
      ur: ['خون کے طفیلی امراض، جلد کی الرجی اور خون کی کمی'],
      ps: ['د وینې پرازیتي ناروغۍ، پوستکی الرجي او کم خوني'],
    },
    searchKeywords: ['fleas', 'ticks', 'scratching', 'flea dirt', 'dog', 'cat', 'پسو', 'چیچڑ'],
  },
  {
    id: 'respiratory-infections-pets',
    primaryCategory: 'cats',
    categories: ['cats', 'dogs'],
    organSystem: 'respiratory',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Respiratory Infections (Kennel Cough & Cat Flu)',
      ur: 'پالتو جانوروں کے سانس کے انفیکشن (کینل کف / کیٹ فلو)',
      ps: 'د سپیو او پیشوګانو تنفسي انتانات (کینل ټوخی / پیشو فلو)',
    },
    shortExplanation: {
      en: 'Contagious viral/bacterial colds in dogs (dry honking cough) and cats (sneezing, runny eyes, mouth ulcers, refusing food).',
      ur: 'کتوں میں خشک کھانسی اور بلیوں میں چھینکیں، آنکھوں سے پانی اور نزلہ زکام پیدا کرنے والی متعدی بیماریاں۔',
      ps: 'په سپیو کې وچ ټوخی او په پیشوګانو کې پرنجی، د سترګو اوبه او زکام راوړونکي ساري انتانات دي.',
    },
    introduction: {
      en: 'Dogs catch Kennel Cough (Bordetella / Parainfluenza) in boarding or parks, while cats get Feline Upper Respiratory Infection (Herpesvirus / Calicivirus), which makes them lose smell and stop eating.',
      ur: 'کتوں میں کینل کف اور بلیوں میں کیٹ فلو عام وائرل و جراثیمی نزلہ ہے؛ بلیوں میں ناک بند ہونے سے وہ کھانا سونگھ نہیں پاتیں اور کھانا چھوڑ دیتی ہیں۔',
      ps: 'سپیان کینل ټوخی او پیشوګانې د پیشو فلو نیسي؛ پیشوګانې د پزې بندیدو له امله خواړه نه بویوي او خوړل پرېږدي.',
    },
    causes: {
      en: ['Dogs: Bordetella bronchiseptica, Canine Parainfluenza', 'Cats: Feline Herpesvirus-1, Feline Calicivirus'],
      ur: ['کتوں میں بورڈیٹیلا/پیرا انفلوئنزا', 'بلیوں میں ہرپیز یا کیلیسی وائرس'],
      ps: ['سپیو کې Bordetella/Parainfluenza', 'پیشوګانو کې Herpesvirus/Calicivirus'],
    },
    symptoms: {
      en: [
        'Dogs: dry goose-honk cough, gagging foam',
        'Cats: frequent sneezing, watery or pus eye/nose discharge, mouth/tongue ulcers',
        'Reduced appetite and mild fever',
      ],
      ur: [
        'کتوں میں: بار بار خشک کھانسی اور جھاگ تھوکنا',
        'بلیوں میں: مسلسل چھینکیں، آنکھ و ناک سے رطوبت اور زبان پر چھالے',
        'بھوک کم لگنا اور ہلکا بخار',
      ],
      ps: [
        'په سپیو کې: وچ ټوخی',
        'په پیشوګانو کې: پرله پسې پرنجی، د سترګو/پزې اوبه او د ژبې زخمونه',
        'کم خوراک او لږه تبه',
      ],
    },
    earlyWarningSigns: {
      en: ['Sudden dry cough after pulling on collar (dogs) or watery sneezing (cats)'],
      ur: ['پٹے سے کھینچنے پر خشک کھانسی یا بلی میں مسلسل چھینکیں'],
      ps: ['وچ ټوخی یا پرله پسې پرنجی'],
    },
    transmission: {
      en: 'Airborne droplets and shared water/food bowls.',
      ur: 'چھینک، کھانسی اور مشترکہ برتنوں سے پھیلتا ہے۔',
      ps: 'د پرنجي، ټوخي او ګډو لوښو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary chest auscultation, oral/eye exam, and PCR if severe'],
      ur: ['سینے کا معائنہ، منہ اور آنکھوں کی جانچ'],
      ps: ['د سږو، خولې او سترګو معاینه'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Mild viral cases recover in 1–2 weeks with warm humidified nursing and gentle eye/nose cleaning; vet prescribes antibiotics/antivirals ONLY if bacterial discharge, fever, or pneumonia occurs.'],
        ur: ['ہلکے کیس صاف صفائی اور بھاپ سے 1-2 ہفتے میں ٹھیک ہو جاتے ہیں؛ گاڑھی پیپ یا بخار پر ڈاکٹر اینٹی بایوٹک یا مخصوص دوا دیتا ہے۔'],
        ps: ['نرمې پېښې په پاکوالي او بخار سره په ۱-۲ اونیو کې رغیږي؛ د پیپ یا تبې پر مهال ډاکټر درمل ورکوي.'],
      },
      medicineCategories: {
        en: ['Vet-assessed eye drops/antibiotics ONLY for bacterial secondary infection', 'Never give human cold medicines/paracetamol (deadly to cats/dogs!)'],
        ur: ['صرف ڈاکٹر کے مشورے سے آنکھوں کے قطرے یا دوا (انسانوں کی نزلے کی دوا یا پیراسیٹامول کتوں بلیوں کے لیے زہر ہے!)'],
        ps: ['یوازې د ډاکټر درمل (د انسانانو د زکام درمل لکه پاراسیتامول د پیشو/سپي لپاره زهر دي!)'],
      },
      supportiveCare: {
        en: ['Warm smelly wet food for congested cats; run warm shower steam for 10 min to ease breathing; keep nose/eyes wiped clean'],
        ur: ['بلی کو ہلکی گرم خوشبودار نرم غذا دیں، باتھ روم کی ہلکی بھاپ سانس کھولنے میں مدد دیتی ہے'],
        ps: ['پیشو ته ګرم بوی لرونکي نرم خواړه ورکړئ او سترګې/پوزه یې پاکې وساتئ'],
      },
      isolationRequirements: {
        en: 'Keep away from unvaccinated kittens/puppies and boarding facilities.',
        ur: 'دیگر پالتو جانوروں سے الگ رکھیں۔',
        ps: 'له نورو حیواناتو جلا وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Watch breathing effort and eating; seek vet immediately if open-mouth breathing occurs.',
        ur: 'اگر منہ کھول کر سانس لے یا کھانا بالکل چھوڑ دے تو فوراً ڈاکٹر کو دکھائیں۔',
        ps: 'که په خلاصه خوله ساه اخلي سمدستي ډاکټر ته وښایئ.',
      },
      preventionGuidance: {
        en: 'Routine FVRCP (cats) and DHPPi + Bordetella (dogs) vaccinations.',
        ur: 'بلیوں میں FVRCP اور کتوں میں DHPPi/Bordetella ویکسینیشن۔',
        ps: 'په پیشوګانو کې FVRCP او سپیو کې DHPPi واکسین.',
      },
      withdrawalPeriodNote: {
        en: 'Companion animals only.',
        ur: 'پالتو جانوروں کے لیے۔',
        ps: 'د کورنيو حیواناتو لپاره.',
      },
    },
    preventionMethods: {
      en: ['Core vaccinations', 'Sanitize bowls', 'Quarantine new rescues 14 days'],
      ur: ['ویکسینیشن', 'برتنوں کی صفائی', 'نئے جانور کا 14 دن قرنطینہ'],
      ps: ['واکسین', 'د لوښو مینځل', 'د نوي حیوان ۱۴ ورځنی قرنطین'],
    },
    vaccinationInfo: {
      en: 'FVRCP for cats and DHPPi/Bordetella for dogs per veterinary schedule.',
      ur: 'ویٹرنری شیڈول کے مطابق FVRCP اور DHPPi ویکسین۔',
      ps: 'د ډاکټر مهالویش مطابق FVRCP او DHPPi واکسین.',
    },
    whenToContactVet: {
      en: ['If pet stops eating >24h, has thick yellow/green pus, fever, or open-mouth breathing'],
      ur: ['جب جانور 24 گھنٹے سے زیادہ نہ کھائے، پیپ آئے یا منہ کھول کر سانس لے'],
      ps: ['که له ۲۴ ساعتونو ډېر خواړه ونه خوري یا سخته ساه واخلي'],
    },
    complications: {
      en: ['Secondary pneumonia, corneal ulcers in kittens, dehydration'],
      ur: ['نمونیا، آنکھ کا زخم اور پانی کی کمی'],
      ps: ['سینه بغل، د سترګې زخم او کم اوبولي'],
    },
    searchKeywords: ['kennel cough', 'cat flu', 'sneezing', 'cough', 'dog', 'cat', 'کیٹ فلو'],
  },
  {
    id: 'equine-colic',
    primaryCategory: 'horses',
    categories: ['horses'],
    organSystem: 'digestive',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Equine Colic (Horse Abdominal Pain)',
      ur: 'گھوڑے کا پیٹ درد (کولک)',
      ps: 'د آس د خېټې درد (Colic)',
    },
    shortExplanation: {
      en: 'Potentially fatal abdominal emergency in horses causing pawing, flank-watching, sweating, rolling, and absent gut sounds.',
      ur: 'گھوڑوں میں پیٹ درد کی جان لیوا ایمرجنسی جس میں گھوڑا زمین پر پاؤں مارتا ہے، پسینہ آتا ہے اور بار بار لیٹ کر لوٹتا ہے۔',
      ps: 'په آسونو کې د خېټې بیړنۍ ناروغي ده چې آس ځمکه وهي، خوله کوي، خېټې ته ګوري او رول کیږي.',
    },
    introduction: {
      en: 'Colic means abdominal pain in horses—ranging from gas spasm or sand impaction to a twisted intestine. Because horses cannot vomit, gas and fluid build up quickly, making prompt veterinary assessment life-saving.',
      ur: 'کولک کا مطلب گھوڑے کے پیٹ میں شدید درد ہے جو گیس، ریت، قبض یا آنت بل کھانے سے ہوتا ہے۔ گھوڑا الٹی نہیں کر سکتا اس لیے فوری ویٹرنری معائنہ جان بچانے کے لیے ضروری ہے۔',
      ps: 'کولیک د آس د خېټې شدید درد دی چې د ګاز، شګې یا د کولمې تاوېدو له امله کیږي. آس قی نشي کولای، نو سمدستي وترنري معاینه ژوند ژغوري.',
    },
    causes: {
      en: [
        'Sudden feed changes, moldy feed, or inadequate drinking water',
        'Heavy intestinal worm burden or eating sand off dusty ground',
      ],
      ur: [
        'خوراک میں اچانک تبدیلی، پھپھوندی لگا چارہ یا کم پانی پینا',
        'پیٹ کے کیڑے یا زمین سے مٹی/ریت کھانا',
      ],
      ps: [
        'د خوړو ناڅاپي بدلون، خراب واښه یا د اوبو کمښت',
        'چینجي یا له ځمکې شګه خوړل',
      ],
    },
    symptoms: {
      en: [
        'Pawing the ground, looking back at flanks, kicking belly',
        'Sweating, rapid heart rate (>45–50 bpm), stretching out as if to urinate',
        'Lying down repeatedly and violently rolling',
      ],
      ur: [
        'زمین کھودنا، بار بار پیٹ کی طرف مڑ کر دیکھنا اور پیٹ پر لات مارنا',
        'شدید پسینہ آنا، دل کی تیز دھڑکن',
        'بار بار لیٹنا اور زمین پر لوٹ پوٹ ہونا',
      ],
      ps: [
        'ځمکه کیندل، خېټې ته کتل او پر خېټه لغته وهل',
        'زیاته خوله او د زړه تیز درزا',
        'پرله پسې پرېوتل او رول کېدل',
      ],
    },
    earlyWarningSigns: {
      en: ['Refusing grain, curling upper lip, quiet posture, and reduced manure output'],
      ur: ['دانہ نہ کھانا، اوپری ہونٹ اوپر موڑنا اور گوبر کم آنا'],
      ps: ['دانه نه خوړل او د خوشایي کمېدل'],
    },
    transmission: {
      en: 'Non-infectious digestive emergency.',
      ur: 'متعدی بیماری نہیں ہے۔',
      ps: 'ساري ناروغي نه ده.',
    },
    diagnosisMethods: {
      en: ['Immediate veterinary exam: heart rate, gum color, gut sounds, nasogastric tubing, and rectal palpation'],
      ur: ['فوری ویٹرنری معائنہ: نبض، مسوڑھے، پیٹ کی آوازیں اور ناک کے ذریعے معدے کی ٹیوب'],
      ps: ['سمدستي وترنري معاینه: نبض، ورۍ، د خېټې غږ او ټیوب'],
    },
    treatmentInfo: {
      approaches: {
        en: ['EMERGENCY: Call a veterinarian IMMEDIATELY. Remove all feed and water until vet passes a stomach tube to relieve gas/fluid and checks for impaction vs surgical twist.'],
        ur: ['فوری ایمرجنسی: فوراً ڈاکٹر کو بلائیں۔ تمام چارہ و دانہ ہٹا دیں؛ ڈاکٹر ٹیوب سے گیس نکال کر درد اور رکاوٹ کا درست علاج کرتا ہے۔'],
        ps: ['بیړنۍ پېښه: سمدستي ډاکټر وغواړئ. خواړه لرې کړئ؛ ډاکټر د ټیوب او درملو په مرسته درملنه کوي.'],
      },
      medicineCategories: {
        en: [
          'Veterinarian-administered pain relief (NEVER mask pain repeatedly without vet exam—can hide a twisted gut!)',
          'Nasogastric mineral oil/electrolytes or IV fluids per vet diagnosis',
        ],
        ur: ['ڈاکٹر کے معائنے کے بعد محفوظ درد کی دوا (بغیر معائنے کے بار بار درد کے ٹیکے خطرناک ہیں)', 'ٹیوب کے ذریعے دوا اور ڈرپ'],
        ps: ['د ډاکټر تر کتنې وروسته د درد درمل', 'سیروم او د معدې ټیوب درملنه'],
      },
      supportiveCare: {
        en: ['Walk the horse gently ONLY if safe and calm; NEVER force an exhausted horse to walk endlessly or let it thrash into walls'],
        ur: ['اگر محفوظ ہو تو آہستہ چلائیں؛ تھکے ہوئے گھوڑے کو زبردستی نہ دوڑائیں'],
        ps: ['که خوندي وي په کراره یې وګرځوئ؛ ستړی آس مه ځغلوئ'],
      },
      isolationRequirements: {
        en: 'Place in a safe padded or deep-straw arena/stall away from sharp objects.',
        ur: 'گہرے بھوسے والی کھلی محفوظ جگہ میں رکھیں۔',
        ps: 'په پراخه او نرم بستر لرونکي خوندي ځای کې یې وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Monitor passage of manure, gut sounds, and heart rate every 2 hours.',
        ur: 'ہر 2 گھنٹے بعد گوبر، پیٹ کی آواز اور نبض چیک کریں۔',
        ps: 'هر ۲ ساعته خوشايي او نبض وڅارئ.',
      },
      preventionGuidance: {
        en: 'Constant clean water, gradual feed transitions, dental checks, and routine deworming.',
        ur: 'ہر وقت صاف پانی، خوراک میں آہستہ تبدیلی، دانتوں کی جانچ اور کرم کشی۔',
        ps: 'تل پاکې اوبه، تدریجي خوراک، غاښونو کتنه او چنجي ضد درمل.',
      },
      withdrawalPeriodNote: {
        en: 'Companion/working equine.',
        ur: 'گھوڑوں کے لیے۔',
        ps: 'د آسونو لپاره.',
      },
    },
    preventionMethods: {
      en: ['Unlimited clean water', 'Feed hay off the ground (not on sand)', 'Gradual feed changes & deworming'],
      ur: ['صاف پانی کی مستقل دستیابی', 'ریت پر چارہ نہ ڈالیں', 'باقاعدہ کرم کشی'],
      ps: ['پاکې اوبه', 'پر شګه خواړه مه اچوئ', 'منظم چنجي ضد درمل'],
    },
    vaccinationInfo: {
      en: 'Not vaccine-preventable (managed by diet, water, teeth, and parasite control).',
      ur: 'خوراک، پانی اور کیڑوں کے کنٹرول سے بچاؤ ہوتا ہے۔',
      ps: 'د خوړو، اوبو او چینجو کنټرول له لارې مخنیوی کیږي.',
    },
    whenToContactVet: {
      en: ['IMMEDIATELY at first sign of pawing, flank-watching, sweating, or rolling'],
      ur: ['زمین کھودنے، پسینے یا لوٹنے کی پہلی علامت پر فوراً'],
      ps: ['د ځمکې کیندلو، خولې یا رول کېدو په لیدو سمدستي'],
    },
    complications: {
      en: ['Intestinal twist/strangulation, stomach rupture, fatal endotoxic shock'],
      ur: ['آنت بل کھانا، معدہ پھٹنا اور شاک سے موت'],
      ps: ['د کولمې تاوېدل، د معدې شلېدل او مړینه'],
    },
    searchKeywords: ['colic', 'horse', 'abdominal pain', 'rolling', 'sweating', 'کولک', 'گھوڑا'],
  },
  {
    id: 'tetanus-horses-ruminants',
    primaryCategory: 'horses',
    categories: ['horses', 'sheep', 'goats', 'cattle'],
    organSystem: 'neurological',
    severity: 'urgent',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Tetanus (Lockjaw)',
      ur: 'تشنج / ٹیٹنس (جبڑا بند ہونا)',
      ps: 'ټیټانوس / تیتانوس (د زامې قلف کیدل)',
    },
    shortExplanation: {
      en: 'Deadly bacterial neurotoxin entering deep puncture wounds, causing stiff "sawhorse" stance, protruding third eyelid, and locked jaw.',
      ur: 'گہرے زخموں سے داخل ہونے والے جراثیم کا زہر جو جسم کو لکڑی کی طرح اکڑا دیتا ہے اور جبڑا بند کر دیتا ہے۔',
      ps: 'له ژورو زخمونو څخه عصبي زهر دی چې بدن سختوي، درېیم باڼه راوباسي او زامه قلفوي.',
    },
    introduction: {
      en: 'Tetanus (Clostridium tetani) spores thrive in soil/manure and multiply inside deep puncture wounds (nail pricks in horse hooves, castration/docking wounds in lambs/kids). Horses are the most sensitive species.',
      ur: 'ٹیٹنس کے جراثیم مٹی اور گوبر میں ہوتے ہیں اور گہرے زخموں (جیسے گھوڑے کے سم میں کیل لگنا یا خصی کرنے کا زخم) میں زہر بنا کر اعصاب کو جکڑ لیتے ہیں۔',
      ps: 'د ټیټانوس سپورونه په خاوره کې وي او په ژورو زخمونو کې زهر تولیدوي. آسونه یې تر نورو ډېر حساس دي.',
    },
    causes: {
      en: ['Clostridium tetani neurotoxin', 'Deep puncture wounds, hoof nail injuries, unsterile castration/ear-tagging'],
      ur: ['کلسٹریڈیم ٹیٹنائی کا زہر', 'کیل چبھنے کا زخم یا غیر جراثیم کش آلات سے زخم'],
      ps: ['Clostridium tetani زهر', 'د مېخ یا ژور زخم ټپ'],
    },
    symptoms: {
      en: [
        'Stiff walking, rigid neck, and "sawhorse" leg stance',
        'Protruding white third eyelid across the inner eye corner when startled',
        'Locked jaw (unable to chew/open mouth), flared nostrils, spasms triggered by noise/light',
      ],
      ur: [
        'جسم اور گردن کا اکڑنا اور لکڑی کے گھوڑے جیسی کھڑی حالت',
        'آواز یا روشنی پر آنکھ کے کونے سے تیسری جھلی (سفید جھلی) کا باہر آنا',
        'جبڑا بند ہو جانا اور ذرا سی آواز سے جسم کو جھٹکا لگنا',
      ],
      ps: [
        'د بدن او غاړې کلکېدل',
        'د غږ پر مهال د سترګې درېیم پوټکی راوتل',
        'د زامې بندېدل او د رڼا/غږ له امله عصبي ټکان',
      ],
    },
    earlyWarningSigns: {
      en: ['Stiff ears/tail, slight chewing difficulty, and flashing third eyelid 1–3 weeks after a wound'],
      ur: ['زخم لگنے کے 1 سے 3 ہفتے بعد کانوں کا اکڑنا اور چبانے میں دشواری'],
      ps: ['تر زخم ۱-۳ اونۍ وروسته د غوږونو کلکېدل او د ژوولو ستونزه'],
    },
    transmission: {
      en: 'Not contagious between animals; enters directly via soil-contaminated wounds.',
      ur: 'جانور سے جانور میں نہیں پھیلتا بلکہ زخم میں مٹی لگنے سے ہوتا ہے۔',
      ps: 'له یوه څاروي بل ته نه خپریږي؛ د خاورې له ککړ زخم څخه راځي.',
    },
    diagnosisMethods: {
      en: ['Veterinary clinical diagnosis based on classic muscle rigidity, third eyelid prolapse, and wound history'],
      ur: ['ڈاکٹر کے ذریعے اکڑے ہوئے جسم، تیسری جھلی اور زخم کی تاریخ سے تشخیص'],
      ps: ['د عضلاتو کلکوالي او زخم له مخې تشخیص'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Requires immediate veterinary care: tetanus antitoxin, wound opening/oxygenation, targeted antibiotics, muscle relaxants, and quiet dark stall nursing.'],
        ur: ['فوری ویٹرنری علاج: اینٹی ٹاکسن، زخم کی صفائی، اینٹی بایوٹک، پٹھے ڈھیلے کرنے کی دوا اور اندھیرے پرسکون کمرے میں دیکھ بھال۔'],
        ps: ['سمدستي د ډاکټر درملنه: ټیټانوس انټي ټاکسین، د زخم پاکول، انټي بیوټیک او په تیاره ارام ځای کې ساتنه.'],
      },
      medicineCategories: {
        en: ['Veterinarian-administered Tetanus Antitoxin + antibiotics + sedative/muscle relaxants'],
        ur: ['ڈاکٹر کے ذریعے ٹیٹنس اینٹی ٹاکسن، اینٹی بایوٹک اور سکون آور ادویات'],
        ps: ['د ډاکټر ټیټانوس انټي ټاکسین، انټي بیوټیک او اراموونکي درمل'],
      },
      supportiveCare: {
        en: ['House in a quiet, dark, deeply bedded stall (noise/light triggers painful spasms); support hydration'],
        ur: ['اندھیرے، خاموش اور گہرے بستر والے کمرے میں رکھیں (شور اور روشنی جھٹکے بڑھاتے ہیں)'],
        ps: ['په تیاره، غلي او نرم بستر ځای کې وساتئ (غږ او رڼا ټکانونه زیاتوي)'],
      },
      isolationRequirements: {
        en: 'Keep calm and isolated from sudden loud noises or barking dogs.',
        ur: 'شور شرابے اور کتوں سے دور پرسکون جگہ رکھیں۔',
        ps: 'له شورماشور او سپیو لرې وساتئ.',
      },
      recoveryMonitoring: {
        en: 'Recovery takes 3–6 weeks if survival occurs; monitor swallowing carefully.',
        ur: 'بچ جانے کی صورت میں بحالی میں 3 سے 6 ہفتے لگتے ہیں۔',
        ps: 'رغیدنه ۳-۶ اونۍ وخت نیسي.',
      },
      preventionGuidance: {
        en: 'Annual Tetanus Toxoid vaccination in ALL horses + immediate wound disinfection and vet antitoxin after puncture injuries.',
        ur: 'تمام گھوڑوں کی سالانہ ٹیٹنس ویکسین اور کسی بھی گہرے زخم پر فوری صفائی و اینٹی ٹاکسن۔',
        ps: 'د ټولو آسونو کلنی ټیټانوس واکسین او د ژورو زخمونو سمدستي پاکول.',
      },
      withdrawalPeriodNote: {
        en: 'Follow vet withdrawal guidance if food-producing ruminants are treated.',
        ur: 'بھیڑ بکریوں میں علاج کی صورت میں وقفے کا خیال رکھیں۔',
        ps: 'که په پسونو/وزو کې درملنه شوې وي انتظار موده وګورئ.',
      },
    },
    preventionMethods: {
      en: ['Annual Tetanus Toxoid vaccination for horses', 'Clean puncture wounds promptly', 'Sterile surgical instruments'],
      ur: ['گھوڑوں کی سالانہ ٹیٹنس ویکسین', 'گہرے زخم فوراً صاف کرنا', 'جراثیم کش آلات'],
      ps: ['د آسونو کلنی ټیټانوس واکسین', 'زخمونه ژر پاکول', 'پاک وسایل کارول'],
    },
    vaccinationInfo: {
      en: 'Tetanus Toxoid vaccine: 2 initial doses 4 weeks apart, then annual booster (especially in horses).',
      ur: 'ٹیٹنس ٹاکسائیڈ ویکسین: 4 ہفتے کے وقفے سے 2 خوراکیں، پھر سالانہ بوسٹر۔',
      ps: 'د ټیټانوس واکسین: د ۴ اونیو په وقفه ۲ ډوزونه او بیا کلنی بوسټر.',
    },
    whenToContactVet: {
      en: ['Immediately on stiff gait, locked jaw, protruding third eyelid, or deep hoof puncture'],
      ur: ['جسم اکڑنے، جبڑا بند ہونے، آنکھ میں جھلی آنے یا سم میں گہرے کیل لگنے پر فوراً'],
      ps: ['د بدن کلکېدو، زامې قلفېدو یا ژور ټپ پر مهال سمدستي'],
    },
    complications: {
      en: ['Respiratory muscle paralysis and suffocation (high fatality in horses)'],
      ur: ['سانس کے پٹھوں کا فالج اور موت'],
      ps: ['د ساه عضلاتو فلج او مړینه'],
    },
    searchKeywords: ['tetanus', 'lockjaw', 'horse', 'stiff', 'third eyelid', 'puncture wound', 'ٹیٹنس'],
  },
  {
    id: 'equine-strangles',
    primaryCategory: 'horses',
    categories: ['horses'],
    organSystem: 'respiratory',
    severity: 'high',
    isUrgent: true,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_pets_equine_1797010141889.jpg',
    published: true,
    name: {
      en: 'Strangles (Equine Distemper)',
      ur: 'گھوڑوں کا خناق (اسٹرینگلز)',
      ps: 'د آسونو خناق / سټرنګلز (Strangles)',
    },
    shortExplanation: {
      en: 'Contagious bacterial upper-airway infection in horses causing high fever, thick nasal pus, and large abscessed lymph nodes under the jaw.',
      ur: 'گھوڑوں کی متعدی جراثیمی بیماری جس میں تیز بخار، ناک سے گاڑھی پیپ اور جبڑے کے نیچے بڑے پھوڑے نکل آتے ہیں۔',
      ps: 'د آسونو ساري باکتریایي ناروغي ده چې سخته تبه، د پزې غټ پیپ او تر زامې لاندې پړسېدلې دانې راولي.',
    },
    introduction: {
      en: 'Strangles is caused by Streptococcus equi subsp. equi. It spreads easily through shared water buckets and tack, causing painful throat abscesses that can press on the windpipe ("strangling" sound).',
      ur: 'اسٹرینگلز گھوڑوں میں گلے اور جبڑے کے غدود میں شدید پیپ پیدا کرتی ہے جو سانس کی نالی پر دباؤ ڈال سکتی ہے۔ یہ مشترکہ بالٹیوں اور لگام سے تیزی سے پھیلتی ہے۔',
      ps: 'سټرنګلز تر زامې لاندې په غدو کې پیپ جوړوي چې کله ناکله پر ساه نلکه فشار راولي او له ګډو لوښو څخه ژر خپریږي.',
    },
    causes: {
      en: ['Streptococcus equi bacteria', 'Shared water buckets, brushes, handlers, or carrier horses'],
      ur: ['اسٹریپٹوکوکس ایکوائی جراثیم', 'مشترکہ پانی کی بالٹی، برش یا نئے گھوڑوں سے پھیلاؤ'],
      ps: ['Streptococcus equi باکتریا', 'ګډې سطلونه، برشونه یا نوي آسونه'],
    },
    symptoms: {
      en: [
        'High fever (39.5–40.5°C) and dullness',
        'Thick yellow-white creamy pus pouring from both nostrils',
        'Hot, painful, large swelling under the jaw/throat that ruptures and drains pus',
        'Difficulty swallowing and noisy breathing',
      ],
      ur: [
        'تیز بخار اور سستی',
        'دونوں نتھنوں سے گاڑھی سفید پیپ بہنا',
        'جبڑے اور گلے کے نیچے گرم، دردناک سوجن اور پھوڑے پھٹنا',
        'نگلنے میں تکلیف اور سانس میں آواز',
      ],
      ps: [
        'سخته تبه او سستي',
        'له دواړو پزو غټ سپین پیپ بهېدل',
        'تر زامې لاندې ګرم پړسوب او چاودېدونکې دانې',
        'د تېرولو ستونزه او غږ لرونکې ساه',
      ],
    },
    earlyWarningSigns: {
      en: ['Sudden high fever and reluctance to lower head to eat before nasal pus begins'],
      ur: ['پیپ آنے سے پہلے اچانک تیز بخار اور سر جھکا کر کھانے میں تکلیف'],
      ps: ['تر پیپ مخکې ناڅاپي تبه او د سر ټیټولو درد'],
    },
    transmission: {
      en: 'Direct nose-to-nose contact, shared water troughs, buckets, and groomer hands/clothing.',
      ur: 'ناک سے ناک ملنے، مشترکہ حوضی اور مالش والے کے ہاتھوں/کپڑوں سے پھیلتی ہے۔',
      ps: 'د مخامخ تماس، ګډو اوبو او جامو له لارې خپریږي.',
    },
    diagnosisMethods: {
      en: ['Veterinary exam, nasal swab PCR, and bacterial culture of abscess fluid'],
      ur: ['ویٹرنری معائنہ، ناک کا پی سی آر ٹیسٹ اور پیپ کا کلچر'],
      ps: ['د ډاکټر معاینه، PCR او د پیپ کلچر'],
    },
    treatmentInfo: {
      approaches: {
        en: ['Veterinarian evaluates whether stage requires warm compresses to mature abscesses or targeted veterinary intervention (antibiotics at the wrong stage or without vet oversight can sometimes worsen internal "bastard strangles").'],
        ur: ['ڈاکٹر بیماری کے مرحلے کے مطابق علاج طے کرتا ہے: پھوڑے پکانے کے لیے گرم ٹکور یا شدید سانس کی بندش میں ہنگامی علاج (غلط وقت پر خود سے اینٹی بایوٹک نقصان دہ ہو سکتی ہے)۔'],
        ps: ['ډاکټر د پړاو مطابق پرېکړه کوي (پخپله په غلط وخت انټي بیوټیک کارول خطرناک کیدای شي).'],
      },
      medicineCategories: {
        en: [
          'Veterinarian-guided anti-inflammatory relief for fever and throat pain',
          'Targeted vet antibiotics ONLY when specifically indicated by clinical stage',
        ],
        ur: ['ڈاکٹر کے مشورے سے بخار اور گلے کے درد کی دوا', 'صرف ڈاکٹر کے فیصلے پر مخصوص اینٹی بایوٹک'],
        ps: ['د ډاکټر په مشوره د تبې او درد درمل', 'یوازې د ډاکټر پر پرېکړه انټي بیوټیک'],
      },
      supportiveCare: {
        en: ['Feed soft warm mash at chest height (easier to swallow), clean nostrils gently, and apply warm compresses per vet advice'],
        ur: ['سینے کی اونچائی پر نرم خوراک رکھیں، ناک صاف رکھیں اور ڈاکٹر کی ہدایت پر گرم ٹکور کریں'],
        ps: ['د سینې په لوړوالي نرم خواړه کېږدئ او پوزه پاکه وساتئ'],
      },
      isolationRequirements: {
        en: 'Strict 4–6 week barn quarantine! Separate buckets, brushes, and handlers for sick vs healthy horses.',
        ur: '4 سے 6 ہفتے مکمل قرنطینہ! بیمار گھوڑے کی بالٹی، برش اور دیکھ بھال کرنے والا الگ رکھیں۔',
        ps: '۴-۶ اونۍ بشپړ قرنطین! لوښي او ساتونکی جلا کړئ.',
      },
      recoveryMonitoring: {
        en: 'Monitor breathing ease daily; verify negative nasal swabs with vet before ending quarantine.',
        ur: 'سانس کی نگرانی رکھیں اور قرنطینہ ختم کرنے سے پہلے ڈاکٹر سے تصدیق کروائیں۔',
        ps: 'هره ورځ ساه وڅارئ او د قرنطین تر پایه ډاکټر سره وګورئ.',
      },
      preventionGuidance: {
        en: '3-week quarantine of new horses with daily temperature checks and dedicated gear.',
        ur: 'نئے گھوڑے کا 3 ہفتے قرنطینہ اور روزانہ بخار کی جانچ۔',
        ps: 'د نوي آس ۳ اونۍ قرنطین او ورځنۍ تبه کتل.',
      },
      withdrawalPeriodNote: {
        en: 'Working/sport equine.',
        ur: 'گھوڑوں کے لیے۔',
        ps: 'د آسونو لپاره.',
      },
    },
    preventionMethods: {
      en: ['Quarantine new horses 21 days', 'Never share water buckets at shows/races', 'Disinfect stables'],
      ur: ['نئے گھوڑوں کا 21 دن قرنطینہ', 'مشترکہ بالٹیاں استعمال نہ کریں', 'اصطبل کی صفائی'],
      ps: ['د نویو آسونو ۲۱ ورځنی قرنطین', 'ګډ سطلونه مه کاروئ', 'د غوجل پاکول'],
    },
    vaccinationInfo: {
      en: 'Strangles vaccines available for high-risk stables under veterinary planning.',
      ur: 'بڑے اصطبل میں ڈاکٹر کے مشورے سے ویکسین استعمال کی جاتی ہے۔',
      ps: 'په لویو طویلو کې د ډاکټر په مشوره واکسین شته.',
    },
    whenToContactVet: {
      en: ['Immediately on high fever, thick nasal pus, jaw swelling, or noisy breathing in horses'],
      ur: ['گھوڑے میں تیز بخار، ناک سے پیپ یا جبڑے کے نیچے سوجن پر فوراً'],
      ps: ['په آس کې د تبې، پزې پیپ یا تر زامې لاندې پړسوب په لیدو سمدستي'],
    },
    complications: {
      en: ['Airway obstruction, internal abscessation ("bastard strangles"), purpura hemorrhagica'],
      ur: ['سانس کی نالی بند ہونا اور اندرونی پیپ کے پھوڑے'],
      ps: ['د ساه نلکې بندېدل او داخلي پیپي دانې'],
    },
    searchKeywords: ['strangles', 'horse', 'nasal pus', 'jaw abscess', 'fever', 'اسٹرینگلز', 'خناق'],
  },
];
