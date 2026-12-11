import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  DiseaseRecord,
  EducationalArticle,
  VaccinationSchedule,
  PharmacyProduct,
  FarmerInquiry,
  FIELD_LIMITS,
  LocalizedText,
  LocalizedList,
} from '../types/vet';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const BOOTSTRAPPED_ADMIN_EMAIL = 'owaiskhanmmd1@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

// --- Defensive Payload Sanitizers Matching firestore.rules & firebase-blueprint.json ---

export function sanitizeSlugId(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
  return cleaned.length >= 2 ? cleaned : `item-${Date.now()}`;
}

function clampStr(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

function clampLocalizedText(obj: Partial<LocalizedText> | undefined, max: number): LocalizedText {
  return {
    en: clampStr(obj?.en ?? '', max),
    ur: clampStr(obj?.ur ?? '', max),
    ps: clampStr(obj?.ps ?? '', max),
  };
}

function clampStringList(arr: unknown, maxItems: number, maxItemLen = 400): string[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((item) => clampStr(item, maxItemLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function clampLocalizedList(obj: Partial<LocalizedList> | undefined, maxItems: number): LocalizedList {
  return {
    en: clampStringList(obj?.en, maxItems),
    ur: clampStringList(obj?.ur, maxItems),
    ps: clampStringList(obj?.ps, maxItems),
  };
}

export function buildDiseaseFirestorePayload(
  record: DiseaseRecord,
  authorUid: string,
  isNew: boolean
) {
  const id = sanitizeSlugId(record.id);
  const categories = record.categories.slice(0, FIELD_LIMITS.MAX_CATEGORIES);
  if (categories.length === 0) categories.push(record.primaryCategory);

  const base = {
    id,
    primaryCategory: record.primaryCategory,
    categories,
    organSystem: record.organSystem,
    severity: record.severity,
    isUrgent: Boolean(record.isUrgent),
    isZoonotic: Boolean(record.isZoonotic),
    withdrawalRelevant: Boolean(record.withdrawalRelevant),
    imageUrl: clampStr(record.imageUrl, FIELD_LIMITS.IMAGE_URL_MAX),
    published: Boolean(record.published),
    name: clampLocalizedText(record.name, FIELD_LIMITS.NAME_MAX),
    shortExplanation: clampLocalizedText(record.shortExplanation, FIELD_LIMITS.SHORT_EXPLANATION_MAX),
    introduction: clampLocalizedText(record.introduction, FIELD_LIMITS.INTRODUCTION_MAX),
    causes: clampLocalizedList(record.causes, 12),
    symptoms: clampLocalizedList(record.symptoms, 16),
    earlyWarningSigns: clampLocalizedList(record.earlyWarningSigns, 12),
    transmission: clampLocalizedText(record.transmission, FIELD_LIMITS.TRANSMISSION_MAX),
    diagnosisMethods: clampLocalizedList(record.diagnosisMethods, 12),
    treatmentInfo: {
      approaches: clampLocalizedList(record.treatmentInfo.approaches, 10),
      medicineCategories: clampLocalizedList(record.treatmentInfo.medicineCategories, 10),
      supportiveCare: clampLocalizedList(record.treatmentInfo.supportiveCare, 10),
      isolationRequirements: clampLocalizedText(
        record.treatmentInfo.isolationRequirements,
        FIELD_LIMITS.TREATMENT_NOTE_MAX
      ),
      recoveryMonitoring: clampLocalizedText(
        record.treatmentInfo.recoveryMonitoring,
        FIELD_LIMITS.TREATMENT_NOTE_MAX
      ),
      preventionGuidance: clampLocalizedText(
        record.treatmentInfo.preventionGuidance,
        FIELD_LIMITS.TREATMENT_NOTE_MAX
      ),
      withdrawalPeriodNote: clampLocalizedText(
        record.treatmentInfo.withdrawalPeriodNote,
        FIELD_LIMITS.TREATMENT_NOTE_MAX
      ),
    },
    preventionMethods: clampLocalizedList(record.preventionMethods, 12),
    vaccinationInfo: clampLocalizedText(record.vaccinationInfo, FIELD_LIMITS.VACCINATION_MAX),
    whenToContactVet: clampLocalizedList(record.whenToContactVet, 12),
    complications: clampLocalizedList(record.complications, 12),
    searchKeywords: clampStringList(record.searchKeywords, FIELD_LIMITS.MAX_KEYWORDS, 100),
    updatedAt: serverTimestamp(),
  };

  if (isNew) {
    return {
      ...base,
      authorUid,
      createdAt: serverTimestamp(),
    };
  }
  return base;
}

export function buildArticleFirestorePayload(
  article: EducationalArticle,
  authorUid: string,
  isNew: boolean
) {
  const id = sanitizeSlugId(article.id);
  const base = {
    id,
    animalCategory: clampStr(article.animalCategory, 40) || 'cattle',
    topic: clampStr(article.topic, 60) || 'Prevention',
    imageUrl: clampStr(article.imageUrl, FIELD_LIMITS.IMAGE_URL_MAX),
    authorName: clampStr(article.authorName, 100) || 'Dr. Mirrahman',
    published: Boolean(article.published),
    title: clampLocalizedText(article.title, FIELD_LIMITS.ARTICLE_TITLE_MAX),
    summary: clampLocalizedText(article.summary, FIELD_LIMITS.ARTICLE_SUMMARY_MAX),
    body: clampLocalizedText(article.body, FIELD_LIMITS.ARTICLE_BODY_MAX),
    updatedAt: serverTimestamp(),
  };
  if (isNew) {
    return { ...base, authorUid, createdAt: serverTimestamp() };
  }
  return base;
}

export function buildScheduleFirestorePayload(
  schedule: VaccinationSchedule,
  authorUid: string,
  isNew: boolean
) {
  const id = sanitizeSlugId(schedule.id);
  const base = {
    id,
    animalCategory: schedule.animalCategory,
    targetDisease: clampStr(schedule.targetDisease, 120),
    vaccineName: clampLocalizedText(schedule.vaccineName, 250),
    firstDoseAge: clampLocalizedText(schedule.firstDoseAge, 300),
    boosterSchedule: clampLocalizedText(schedule.boosterSchedule, 400),
    notes: clampLocalizedText(schedule.notes, 1000),
    published: Boolean(schedule.published),
    updatedAt: serverTimestamp(),
  };
  if (isNew) {
    return { ...base, authorUid, createdAt: serverTimestamp() };
  }
  return base;
}

export function buildProductFirestorePayload(
  product: PharmacyProduct,
  authorUid: string,
  isNew: boolean
) {
  const id = sanitizeSlugId(product.id);
  const animalCategories = product.animalCategories.slice(0, 9);
  if (animalCategories.length === 0) animalCategories.push('cattle');
  const base = {
    id,
    category: product.category,
    animalCategories,
    pricePkr: Math.max(0, Math.min(1000000, Number(product.pricePkr) || 0)),
    unit: clampStr(product.unit, 60) || 'Pack',
    inStock: Boolean(product.inStock),
    requiresVetPrescription: Boolean(product.requiresVetPrescription),
    imageUrl: clampStr(product.imageUrl, FIELD_LIMITS.IMAGE_URL_MAX),
    published: Boolean(product.published),
    name: clampLocalizedText(product.name, FIELD_LIMITS.NAME_MAX),
    description: clampLocalizedText(product.description, 1500),
    usageSafetyNote: clampLocalizedText(product.usageSafetyNote, 1000),
    updatedAt: serverTimestamp(),
  };
  if (isNew) {
    return { ...base, authorUid, createdAt: serverTimestamp() };
  }
  return base;
}

export function buildInquiryFirestorePayload(
  inquiry: Omit<FarmerInquiry, 'createdAt' | 'updatedAt' | 'status'>
) {
  return {
    id: sanitizeSlugId(inquiry.id),
    ownerId: inquiry.ownerId,
    farmerName: clampStr(inquiry.farmerName, FIELD_LIMITS.INQUIRY_NAME_MAX),
    phone: clampStr(inquiry.phone, FIELD_LIMITS.INQUIRY_PHONE_MAX),
    animalType: clampStr(inquiry.animalType, 50),
    diseaseId: clampStr(inquiry.diseaseId, 100),
    message: clampStr(inquiry.message, FIELD_LIMITS.INQUIRY_MESSAGE_MAX),
    status: 'submitted' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}
