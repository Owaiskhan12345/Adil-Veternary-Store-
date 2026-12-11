export type Language = 'en' | 'ur' | 'ps';

export type AnimalCategory =
  | 'cattle'
  | 'buffaloes'
  | 'goats'
  | 'sheep'
  | 'poultry'
  | 'horses'
  | 'dogs'
  | 'cats'
  | 'calves';

export type OrganSystem =
  | 'systemic'
  | 'respiratory'
  | 'digestive'
  | 'skin_hoof'
  | 'reproductive_udder'
  | 'neurological'
  | 'vector_blood'
  | 'parasitic'
  | 'metabolic';

export type DiseaseSeverity = 'urgent' | 'high' | 'moderate';

export interface LocalizedText {
  en: string;
  ur: string;
  ps: string;
}

export interface LocalizedList {
  en: string[];
  ur: string[];
  ps: string[];
}

export interface TreatmentInfo {
  approaches: LocalizedList;
  medicineCategories: LocalizedList;
  supportiveCare: LocalizedList;
  isolationRequirements: LocalizedText;
  recoveryMonitoring: LocalizedText;
  preventionGuidance: LocalizedText;
  withdrawalPeriodNote: LocalizedText;
}

export interface DiseaseRecord {
  id: string;
  primaryCategory: AnimalCategory;
  categories: AnimalCategory[];
  organSystem: OrganSystem;
  severity: DiseaseSeverity;
  isUrgent: boolean;
  isZoonotic: boolean;
  withdrawalRelevant: boolean;
  imageUrl: string;
  published: boolean;
  name: LocalizedText;
  shortExplanation: LocalizedText;
  introduction: LocalizedText;
  causes: LocalizedList;
  symptoms: LocalizedList;
  earlyWarningSigns: LocalizedList;
  transmission: LocalizedText;
  diagnosisMethods: LocalizedList;
  treatmentInfo: TreatmentInfo;
  preventionMethods: LocalizedList;
  vaccinationInfo: LocalizedText;
  whenToContactVet: LocalizedList;
  complications: LocalizedList;
  searchKeywords: string[];
  authorUid?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  isFromDatabase?: boolean;
}

export interface EducationalArticle {
  id: string;
  animalCategory: string;
  topic: string;
  imageUrl: string;
  authorName: string;
  published: boolean;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText;
  authorUid?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface VaccinationSchedule {
  id: string;
  animalCategory: AnimalCategory;
  targetDisease: string;
  vaccineName: LocalizedText;
  firstDoseAge: LocalizedText;
  boosterSchedule: LocalizedText;
  notes: LocalizedText;
  published: boolean;
  authorUid?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ProductCategory =
  | 'vaccines'
  | 'supplements'
  | 'dewormers'
  | 'wound_hygiene'
  | 'diagnostics';

export interface PharmacyProduct {
  id: string;
  category: ProductCategory;
  animalCategories: AnimalCategory[];
  pricePkr: number;
  unit: string;
  inStock: boolean;
  requiresVetPrescription: boolean;
  imageUrl: string;
  published: boolean;
  name: LocalizedText;
  description: LocalizedText;
  usageSafetyNote: LocalizedText;
  authorUid?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FarmerInquiry {
  id: string;
  ownerId: string;
  farmerName: string;
  phone: string;
  animalType: string;
  diseaseId: string;
  message: string;
  status: 'submitted' | 'reviewed' | 'cancelled';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CartItem {
  product: PharmacyProduct;
  quantity: number;
}

/**
 * Synchronized verbatim with firebase-blueprint.json & firestore.rules boundaries.
 */
export const FIELD_LIMITS = {
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  ID_MIN: 2,
  ID_MAX: 128,
  IMAGE_URL_MAX: 500,
  NAME_MAX: 200,
  SHORT_EXPLANATION_MAX: 600,
  INTRODUCTION_MAX: 2500,
  TRANSMISSION_MAX: 1800,
  VACCINATION_MAX: 1500,
  TREATMENT_NOTE_MAX: 1200,
  ARTICLE_TITLE_MAX: 250,
  ARTICLE_SUMMARY_MAX: 600,
  ARTICLE_BODY_MAX: 8000,
  INQUIRY_NAME_MAX: 100,
  INQUIRY_PHONE_MAX: 24,
  INQUIRY_MESSAGE_MAX: 1500,
  MAX_CATEGORIES: 9,
  MAX_KEYWORDS: 25,
} as const;
