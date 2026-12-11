import { AnimalCategory, DiseaseRecord, Language } from '../types/vet';

const SYNONYM_MAP: Record<string, string[]> = {
  cow: ['cattle', 'dairy', 'cows', 'bull', 'گائے', 'بیل', 'غوا'],
  cows: ['cattle', 'dairy', 'cow'],
  bull: ['cattle', 'bulls'],
  buffalo: ['buffaloes', 'buffalo', 'bhains', 'بھینس', 'مېښه'],
  buffaloes: ['buffaloes', 'buffalo'],
  goat: ['goats', 'bakri', 'بکری', 'وزه'],
  goats: ['goats', 'goat'],
  sheep: ['sheep', 'lamb', 'bhed', 'بھیڑ', 'پسه', 'مېږه'],
  chicken: ['poultry', 'chickens', 'hen', 'bird', 'birds', 'مرغی', 'چرګه'],
  poultry: ['poultry', 'chicken', 'hen', 'flock'],
  horse: ['horses', 'equine', 'گھوڑا', 'آس'],
  dog: ['dogs', 'puppy', 'کتا', 'سپی'],
  cat: ['cats', 'kitten', 'بلی', 'پيشو'],
  calf: ['calves', 'young', 'بچھڑا', 'خوسکی'],
  calves: ['calves', 'calf'],
  'not eating': ['anorexia', 'appetite', 'off feed', 'refusal to eat', 'چارہ نہیں', 'خواړه نه خوري'],
  fever: ['high fever', 'temperature', 'pyrexia', 'بخار', 'تبه'],
  'high fever': ['fever', 'temperature', 'pyrexia', 'تیز بخار', 'سخته تبه'],
  diarrhea: ['scours', 'watery stool', 'loose motion', 'bloody stool', 'دست', 'اسهال'],
  cough: ['coughing', 'breathing', 'respiratory', 'nasal discharge', 'کھانسی', 'ٹوخ', 'ټوخی'],
  breathing: ['respiratory', 'dyspnea', 'gasping', 'panting', 'سانس', 'ساه'],
  blisters: ['vesicles', 'ulcers', 'mouth lesions', 'salivation', 'drooling', 'چھالے', 'تڼاکې'],
  limping: ['lameness', 'hoof', 'foot', 'لنگڑا', 'ګوډ'],
  milk: ['udder', 'mastitis', 'milk drop', 'clots', 'دودھ', 'حیوانہ', 'شیدې'],
  swelling: ['lump', 'nodules', 'edema', 'bloat', 'سوجن', 'پړسوب'],
  worms: ['parasite', 'weight loss', 'pale gums', 'bottle jaw', 'کیڑے', 'چینجي'],
  ticks: ['tick', 'blood', 'red urine', 'anemia', 'چیچڑ', 'کنه'],
  vomiting: ['vomit', 'الٹی', 'قی'],
  itching: ['scratching', 'hair loss', 'scabs', 'crusts', 'خارش'],
};

const STOP_WORDS = new Set([
  'and',
  'or',
  'the',
  'a',
  'an',
  'is',
  'are',
  'in',
  'on',
  'of',
  'with',
  'my',
  'has',
  'have',
  'not',
  'اور',
  'کی',
  'کے',
  'کو',
  'میں',
  'او',
  'د',
  'په',
]);

export interface SearchMatch {
  disease: DiseaseRecord;
  score: number;
  matchedTerms: string[];
}

export function searchDiseases(
  diseases: DiseaseRecord[],
  rawQuery: string,
  activeCategory: AnimalCategory | 'all',
  lang: Language
): SearchMatch[] {
  const publishedOrVisible = diseases.filter((d) => d.published);
  const categoryFiltered =
    activeCategory === 'all'
      ? publishedOrVisible
      : publishedOrVisible.filter(
          (d) => d.primaryCategory === activeCategory || d.categories.includes(activeCategory)
        );

  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return categoryFiltered.map((disease) => ({
      disease,
      score: disease.isUrgent ? 10 : 5,
      matchedTerms: [],
    }));
  }

  // Extract multi-word phrases + individual tokens
  const phrases: string[] = [];
  for (const key of Object.keys(SYNONYM_MAP)) {
    if (key.includes(' ') && q.includes(key)) {
      phrases.push(key);
    }
  }
  const tokens = q
    .split(/[\s,.;:!?/]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  const expandedTerms = new Set<string>([...phrases, ...tokens]);
  for (const term of [...phrases, ...tokens]) {
    const syns = SYNONYM_MAP[term];
    if (syns) {
      syns.forEach((s) => expandedTerms.add(s.toLowerCase()));
    }
  }

  // Detect animal hint from query (if user searched "cow ..." without selecting category)
  const detectedAnimals = new Set<AnimalCategory>();
  const allAnimalIds: AnimalCategory[] = [
    'cattle',
    'buffaloes',
    'goats',
    'sheep',
    'poultry',
    'horses',
    'dogs',
    'cats',
    'calves',
  ];
  for (const term of expandedTerms) {
    if (allAnimalIds.includes(term as AnimalCategory)) {
      detectedAnimals.add(term as AnimalCategory);
    }
  }

  const results: SearchMatch[] = [];

  for (const d of categoryFiltered) {
    let score = 0;
    const matched = new Set<string>();

    const allNames = `${d.name.en} ${d.name.ur} ${d.name.ps}`.toLowerCase();
    const allSymptoms = [
      ...d.symptoms.en,
      ...d.symptoms.ur,
      ...d.symptoms.ps,
      ...d.earlyWarningSigns.en,
      ...d.earlyWarningSigns.ur,
      ...d.earlyWarningSigns.ps,
    ]
      .join(' ')
      .toLowerCase();
    const allSummary = `${d.shortExplanation.en} ${d.shortExplanation.ur} ${d.shortExplanation.ps} ${d.introduction[lang]}`.toLowerCase();
    const allCauses = [...d.causes.en, ...d.causes.ur, ...d.causes.ps].join(' ').toLowerCase();
    const keywordsStr = d.searchKeywords.join(' ').toLowerCase();

    // Direct full-query match in name
    if (allNames.includes(q)) {
      score += 40;
      matched.add(d.name[lang]);
    }

    // Animal category bonus if user mentioned an animal
    if (detectedAnimals.size > 0) {
      const hasAnimalMatch = d.categories.some((c) => detectedAnimals.has(c));
      if (hasAnimalMatch) {
        score += 18;
      } else {
        score -= 10;
      }
    }

    for (const term of expandedTerms) {
      if (allNames.includes(term)) {
        score += 16;
        matched.add(term);
      }
      if (allSymptoms.includes(term)) {
        score += 10;
        matched.add(term);
      }
      if (keywordsStr.includes(term)) {
        score += 8;
        matched.add(term);
      }
      if (allSummary.includes(term)) {
        score += 4;
        matched.add(term);
      }
      if (allCauses.includes(term)) {
        score += 3;
      }
    }

    if (score > 0) {
      results.push({
        disease: d,
        score,
        matchedTerms: Array.from(matched).slice(0, 4),
      });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}
