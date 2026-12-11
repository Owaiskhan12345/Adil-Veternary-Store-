import React, { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Save,
  CloudUpload,
  LogIn,
  LogOut,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { User } from 'firebase/auth';
import {
  doc,
  setDoc,
  deleteDoc,
  writeBatch,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  AnimalCategory,
  DiseaseRecord,
  DiseaseSeverity,
  EducationalArticle,
  FarmerInquiry,
  Language,
  OrganSystem,
  PharmacyProduct,
  ProductCategory,
  VaccinationSchedule,
} from '../types/vet';
import { ANIMAL_CATEGORIES, ORGAN_SYSTEM_LABELS, UI_COPY } from '../data/translations';
import {
  db,
  buildDiseaseFirestorePayload,
  buildArticleFirestorePayload,
  buildScheduleFirestorePayload,
  buildProductFirestorePayload,
  handleFirestoreError,
  OperationType,
  sanitizeSlugId,
} from '../lib/firebase';

interface AdminPanelProps {
  lang: Language;
  user: User | null;
  isAdmin: boolean;
  diseases: DiseaseRecord[];
  articles: EducationalArticle[];
  schedules: VaccinationSchedule[];
  products: PharmacyProduct[];
  inquiries: FarmerInquiry[];
  onSignIn: () => void;
  onSignOut: () => void;
  onRefreshData: () => Promise<void>;
}

type AdminTab = 'diseases' | 'schedules' | 'articles' | 'products' | 'inquiries';

const IMAGE_PRESETS = [
  { label: 'Veterinarian & Cow/Calf', url: '/src/assets/images/hero_veterinary_care_1797010143266.jpg' },
  { label: 'Cattle & Buffalo Herd', url: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg' },
  { label: 'Goats & Sheep Pasture', url: '/src/assets/images/cat_goat_sheep_1797010141387.jpg' },
  { label: 'Poultry Flock', url: '/src/assets/images/cat_poultry_flock_1797010140747.jpg' },
  { label: 'Dogs, Cats & Horse', url: '/src/assets/images/cat_pets_equine_1797010141889.jpg' },
  { label: 'Veterinary Pharmacy', url: '/src/assets/images/pharmacy_vet_supplies_1797010142685.jpg' },
];

function createEmptyDisease(): DiseaseRecord {
  return {
    id: `disease-${Date.now()}`,
    primaryCategory: 'cattle',
    categories: ['cattle'],
    organSystem: 'systemic',
    severity: 'moderate',
    isUrgent: false,
    isZoonotic: false,
    withdrawalRelevant: false,
    imageUrl: '/src/assets/images/cat_cattle_buffalo_1797010141038.jpg',
    published: true,
    name: { en: '', ur: '', ps: '' },
    shortExplanation: { en: '', ur: '', ps: '' },
    introduction: { en: '', ur: '', ps: '' },
    causes: { en: [], ur: [], ps: [] },
    symptoms: { en: [], ur: [], ps: [] },
    earlyWarningSigns: { en: [], ur: [], ps: [] },
    transmission: { en: '', ur: '', ps: '' },
    diagnosisMethods: { en: [], ur: [], ps: [] },
    treatmentInfo: {
      approaches: { en: [], ur: [], ps: [] },
      medicineCategories: { en: [], ur: [], ps: [] },
      supportiveCare: { en: [], ur: [], ps: [] },
      isolationRequirements: { en: '', ur: '', ps: '' },
      recoveryMonitoring: { en: '', ur: '', ps: '' },
      preventionGuidance: { en: '', ur: '', ps: '' },
      withdrawalPeriodNote: { en: '', ur: '', ps: '' },
    },
    preventionMethods: { en: [], ur: [], ps: [] },
    vaccinationInfo: { en: '', ur: '', ps: '' },
    whenToContactVet: { en: [], ur: [], ps: [] },
    complications: { en: [], ur: [], ps: [] },
    searchKeywords: [],
  };
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  lang,
  user,
  isAdmin,
  diseases,
  articles,
  schedules,
  products,
  inquiries,
  onSignIn,
  onSignOut,
  onRefreshData,
}) => {
  const t = UI_COPY[lang];
  const [activeTab, setActiveTab] = useState<AdminTab>('diseases');
  const [editLang, setEditLang] = useState<Language>('en');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [saving, setSaving] = useState(false);

  // Disease editor state
  const [editingDisease, setEditingDisease] = useState<DiseaseRecord | null>(null);
  const [isNewDisease, setIsNewDisease] = useState(false);

  // Article editor state
  const [editingArticle, setEditingArticle] = useState<EducationalArticle | null>(null);
  const [isNewArticle, setIsNewArticle] = useState(false);

  // Schedule editor state
  const [editingSchedule, setEditingSchedule] = useState<VaccinationSchedule | null>(null);
  const [isNewSchedule, setIsNewSchedule] = useState(false);

  // Product editor state
  const [editingProduct, setEditingProduct] = useState<PharmacyProduct | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);

  const linesToArray = (val: string) =>
    val
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

  if (!user) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900">{t.adminTitle}</h2>
          <p className="text-sm text-slate-600 mt-2 mb-6 leading-relaxed">
            Sign in with your authorized administrator Google account to add or edit diseases, treatment guidelines, vaccination schedules, educational articles, images, and English/Urdu/Pashto translations in the permanent Firestore database.
          </p>
          <button
            type="button"
            onClick={onSignIn}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>{t.signInGoogle}</span>
          </button>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-white border border-rose-200 rounded-xl p-8 text-center">
          <AlertCircle className="w-8 h-8 text-rose-600 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-slate-900">Administrator Access Required</h2>
          <p className="text-sm text-slate-600 mt-2 mb-6">
            Signed in as <span className="font-semibold">{user.email}</span>. Only authorized Adil Veterinary Store administrators can modify the permanent knowledge base.
          </p>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.signOut}</span>
          </button>
        </div>
      </section>
    );
  }

  const handleSyncBaselineToFirestore = async () => {
    setSaving(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      // Write items in safe batches of 20
      const ops: Array<{ col: string; id: string; data: Record<string, unknown> }> = [];
      for (const d of diseases) {
        if (!d.isFromDatabase) {
          ops.push({
            col: 'diseases',
            id: sanitizeSlugId(d.id),
            data: buildDiseaseFirestorePayload(d, user.uid, true),
          });
        }
      }
      for (const a of articles) {
        if (!a.authorUid) {
          ops.push({
            col: 'articles',
            id: sanitizeSlugId(a.id),
            data: buildArticleFirestorePayload(a, user.uid, true),
          });
        }
      }
      for (const s of schedules) {
        if (!s.authorUid) {
          ops.push({
            col: 'vaccinationSchedules',
            id: sanitizeSlugId(s.id),
            data: buildScheduleFirestorePayload(s, user.uid, true),
          });
        }
      }
      for (const p of products) {
        if (!p.authorUid) {
          ops.push({
            col: 'products',
            id: sanitizeSlugId(p.id),
            data: buildProductFirestorePayload(p, user.uid, true),
          });
        }
      }

      for (let i = 0; i < ops.length; i += 20) {
        const batch = writeBatch(db);
        const chunk = ops.slice(i, i + 20);
        for (const op of chunk) {
          batch.set(doc(db, op.col, op.id), op.data);
        }
        await batch.commit();
      }

      await onRefreshData();
      setStatusMsg(
        ops.length > 0
          ? `Successfully synced ${ops.length} baseline records to permanent Firestore database.`
          : 'All baseline records are already persisted in Firestore.'
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'diseases');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveDisease = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDisease) return;
    if (!editingDisease.name.en.trim()) {
      setErrorMsg('English disease name is required.');
      return;
    }
    setSaving(true);
    setStatusMsg('');
    setErrorMsg('');
    const id = sanitizeSlugId(editingDisease.id || editingDisease.name.en);
    const path = `diseases/${id}`;
    try {
      const actuallyNew = isNewDisease || !editingDisease.isFromDatabase;
      const payload = buildDiseaseFirestorePayload(
        { ...editingDisease, id },
        editingDisease.authorUid || user.uid,
        actuallyNew
      );
      await setDoc(doc(db, 'diseases', id), payload, { merge: !actuallyNew });
      await onRefreshData();
      setEditingDisease(null);
      setStatusMsg(`Saved "${editingDisease.name.en}" permanently to Firestore.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteDisease = async (d: DiseaseRecord) => {
    setSaving(true);
    setStatusMsg('');
    const path = `diseases/${d.id}`;
    try {
      if (d.isFromDatabase) {
        await deleteDoc(doc(db, 'diseases', d.id));
      } else {
        // Persist hidden state for seeded baseline item so it stays unpublished across redeploys
        const payload = buildDiseaseFirestorePayload({ ...d, published: false }, user.uid, true);
        await setDoc(doc(db, 'diseases', d.id), payload);
      }
      await onRefreshData();
      setStatusMsg(`Removed "${d.name.en}" from public view.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;
    setSaving(true);
    setStatusMsg('');
    const id = sanitizeSlugId(editingArticle.id || editingArticle.title.en);
    const path = `articles/${id}`;
    try {
      const actuallyNew = isNewArticle || !editingArticle.authorUid;
      const payload = buildArticleFirestorePayload(
        { ...editingArticle, id },
        editingArticle.authorUid || user.uid,
        actuallyNew
      );
      await setDoc(doc(db, 'articles', id), payload, { merge: !actuallyNew });
      await onRefreshData();
      setEditingArticle(null);
      setStatusMsg(`Article "${editingArticle.title.en}" saved permanently.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSchedule) return;
    setSaving(true);
    setStatusMsg('');
    const id = sanitizeSlugId(editingSchedule.id || editingSchedule.targetDisease);
    const path = `vaccinationSchedules/${id}`;
    try {
      const actuallyNew = isNewSchedule || !editingSchedule.authorUid;
      const payload = buildScheduleFirestorePayload(
        { ...editingSchedule, id },
        editingSchedule.authorUid || user.uid,
        actuallyNew
      );
      await setDoc(doc(db, 'vaccinationSchedules', id), payload, { merge: !actuallyNew });
      await onRefreshData();
      setEditingSchedule(null);
      setStatusMsg(`Vaccination schedule "${editingSchedule.targetDisease}" saved permanently.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setSaving(true);
    setStatusMsg('');
    const id = sanitizeSlugId(editingProduct.id || editingProduct.name.en);
    const path = `products/${id}`;
    try {
      const actuallyNew = isNewProduct || !editingProduct.authorUid;
      const payload = buildProductFirestorePayload(
        { ...editingProduct, id },
        editingProduct.authorUid || user.uid,
        actuallyNew
      );
      await setDoc(doc(db, 'products', id), payload, { merge: !actuallyNew });
      await onRefreshData();
      setEditingProduct(null);
      setStatusMsg(`Product "${editingProduct.name.en}" saved permanently.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateInquiryStatus = async (inq: FarmerInquiry, status: 'reviewed' | 'cancelled') => {
    const path = `inquiries/${inq.id}`;
    try {
      await updateDoc(doc(db, 'inquiries', inq.id), {
        status,
        updatedAt: serverTimestamp(),
      });
      await onRefreshData();
      setStatusMsg(`Inquiry ${inq.id} marked as ${status}.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-slate-200 rounded-xl p-6 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-emerald-800">
              Admin: {user.email}
            </p>
            <h2 className="text-2xl font-bold text-slate-900 mt-0.5">{t.adminTitle}</h2>
            <p className="text-sm text-slate-600 mt-1">{t.adminSubtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={saving}
              onClick={handleSyncBaselineToFirestore}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 disabled:opacity-50 whitespace-nowrap"
            >
              <CloudUpload className="w-4 h-4" />
              <span>Sync Baseline to Cloud DB</span>
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.signOut}</span>
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-lg text-sm text-rose-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Admin Section Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {(
            [
              { id: 'diseases', label: `Diseases & Translations (${diseases.length})` },
              { id: 'schedules', label: `Vaccination Schedules (${schedules.length})` },
              { id: 'articles', label: `Educational Articles (${articles.length})` },
              { id: 'products', label: `Pharmacy Products (${products.length})` },
              { id: 'inquiries', label: `Farmer Inquiries (${inquiries.length})` },
            ] as { id: AdminTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: DISEASES & TRANSLATIONS */}
      {activeTab === 'diseases' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">
              Manage Veterinary Diseases, Treatments & Translations
            </h3>
            <button
              type="button"
              onClick={() => {
                setIsNewDisease(true);
                setEditingDisease(createEmptyDisease());
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Disease</span>
            </button>
          </div>

          {editingDisease && (
            <form
              onSubmit={handleSaveDisease}
              className="bg-white border border-emerald-300 rounded-xl p-6 mb-8 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <h4 className="text-lg font-bold text-slate-900">
                  {isNewDisease ? 'Add New Disease' : `Edit: ${editingDisease.name.en}`}
                </h4>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['en', 'ur', 'ps'] as Language[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setEditLang(code)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md ${
                        editLang === code ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600'
                      }`}
                    >
                      {code === 'en' ? 'English' : code === 'ur' ? 'اردو (Urdu)' : 'پښتو (Pashto)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Document ID (Slug)
                  </label>
                  <input
                    type="text"
                    required
                    disabled={!isNewDisease}
                    value={editingDisease.id}
                    onChange={(e) =>
                      setEditingDisease({ ...editingDisease, id: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg disabled:bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Primary Animal Category
                  </label>
                  <select
                    value={editingDisease.primaryCategory}
                    onChange={(e) => {
                      const cat = e.target.value as AnimalCategory;
                      const cats = editingDisease.categories.includes(cat)
                        ? editingDisease.categories
                        : [cat, ...editingDisease.categories];
                      setEditingDisease({
                        ...editingDisease,
                        primaryCategory: cat,
                        categories: cats.slice(0, 9),
                      });
                    }}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {ANIMAL_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label.en}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Organ System
                  </label>
                  <select
                    value={editingDisease.organSystem}
                    onChange={(e) =>
                      setEditingDisease({
                        ...editingDisease,
                        organSystem: e.target.value as OrganSystem,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {Object.entries(ORGAN_SYSTEM_LABELS).map(([key, val]) => (
                      <option key={key} value={key}>
                        {val.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Disease Image URL (or choose preset)
                  </label>
                  <input
                    type="text"
                    maxLength={500}
                    value={editingDisease.imageUrl}
                    onChange={(e) =>
                      setEditingDisease({ ...editingDisease, imageUrl: e.target.value })
                    }
                    placeholder="/src/assets/images/..."
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {IMAGE_PRESETS.map((p) => (
                      <button
                        key={p.url}
                        type="button"
                        onClick={() =>
                          setEditingDisease({ ...editingDisease, imageUrl: p.url })
                        }
                        className="px-2 py-1 text-xs bg-sky-50 text-sky-900 border border-sky-200 rounded hover:bg-sky-100"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Applicable Animal Categories
                  </label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {ANIMAL_CATEGORIES.map((c) => {
                      const active = editingDisease.categories.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            const next = active
                              ? editingDisease.categories.filter((x) => x !== c.id)
                              : [...editingDisease.categories, c.id];
                            if (next.length > 0) {
                              setEditingDisease({ ...editingDisease, categories: next });
                            }
                          }}
                          className={`px-2.5 py-1 text-xs rounded border ${
                            active
                              ? 'bg-emerald-700 text-white border-emerald-700'
                              : 'bg-white text-slate-600 border-slate-200'
                          }`}
                        >
                          {c.id}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Safety flags */}
              <div className="flex flex-wrap gap-6 bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingDisease.isUrgent}
                    onChange={(e) =>
                      setEditingDisease({
                        ...editingDisease,
                        isUrgent: e.target.checked,
                        severity: e.target.checked ? 'urgent' : ('moderate' as DiseaseSeverity),
                      })
                    }
                  />
                  <span>Urgent Veterinary Attention Required</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingDisease.isZoonotic}
                    onChange={(e) =>
                      setEditingDisease({ ...editingDisease, isZoonotic: e.target.checked })
                    }
                  />
                  <span>Zoonotic (Spreads to Humans)</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingDisease.withdrawalRelevant}
                    onChange={(e) =>
                      setEditingDisease({
                        ...editingDisease,
                        withdrawalRelevant: e.target.checked,
                      })
                    }
                  />
                  <span>Milk / Meat Withdrawal Applies</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingDisease.published}
                    onChange={(e) =>
                      setEditingDisease({ ...editingDisease, published: e.target.checked })
                    }
                  />
                  <span>Published</span>
                </label>
              </div>

              {/* Localized Fields for Active Language Tab */}
              <div className="space-y-4" dir={editLang === 'en' ? 'ltr' : 'rtl'}>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Disease Name ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    required={editLang === 'en'}
                    value={editingDisease.name[editLang]}
                    onChange={(e) =>
                      setEditingDisease({
                        ...editingDisease,
                        name: { ...editingDisease.name, [editLang]: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Short Explanation ({editLang.toUpperCase()})
                  </label>
                  <textarea
                    rows={2}
                    value={editingDisease.shortExplanation[editLang]}
                    onChange={(e) =>
                      setEditingDisease({
                        ...editingDisease,
                        shortExplanation: {
                          ...editingDisease.shortExplanation,
                          [editLang]: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Introduction & Simple Explanation ({editLang.toUpperCase()})
                  </label>
                  <textarea
                    rows={3}
                    value={editingDisease.introduction[editLang]}
                    onChange={(e) =>
                      setEditingDisease({
                        ...editingDisease,
                        introduction: {
                          ...editingDisease.introduction,
                          [editLang]: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Common Symptoms — 1 per line ({editLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={4}
                      value={editingDisease.symptoms[editLang].join('\n')}
                      onChange={(e) =>
                        setEditingDisease({
                          ...editingDisease,
                          symptoms: {
                            ...editingDisease.symptoms,
                            [editLang]: linesToArray(e.target.value),
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Causes — 1 per line ({editLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={4}
                      value={editingDisease.causes[editLang].join('\n')}
                      onChange={(e) =>
                        setEditingDisease({
                          ...editingDisease,
                          causes: {
                            ...editingDisease.causes,
                            [editLang]: linesToArray(e.target.value),
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Early Warning Signs — 1 per line ({editLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={3}
                      value={editingDisease.earlyWarningSigns[editLang].join('\n')}
                      onChange={(e) =>
                        setEditingDisease({
                          ...editingDisease,
                          earlyWarningSigns: {
                            ...editingDisease.earlyWarningSigns,
                            [editLang]: linesToArray(e.target.value),
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Diagnosis Methods — 1 per line ({editLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={3}
                      value={editingDisease.diagnosisMethods[editLang].join('\n')}
                      onChange={(e) =>
                        setEditingDisease({
                          ...editingDisease,
                          diagnosisMethods: {
                            ...editingDisease.diagnosisMethods,
                            [editLang]: linesToArray(e.target.value),
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    How It Spreads ({editLang.toUpperCase()})
                  </label>
                  <textarea
                    rows={2}
                    value={editingDisease.transmission[editLang]}
                    onChange={(e) =>
                      setEditingDisease({
                        ...editingDisease,
                        transmission: {
                          ...editingDisease.transmission,
                          [editLang]: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>

                {/* Treatment Info Subsections */}
                <div className="bg-emerald-50/50 border border-emerald-200 rounded-lg p-4 space-y-4">
                  <p className="text-sm font-bold text-emerald-950">
                    Treatment & Safety Guidance ({editLang.toUpperCase()})
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Standard Treatment Approaches (1/line)
                      </label>
                      <textarea
                        rows={3}
                        value={editingDisease.treatmentInfo.approaches[editLang].join('\n')}
                        onChange={(e) =>
                          setEditingDisease({
                            ...editingDisease,
                            treatmentInfo: {
                              ...editingDisease.treatmentInfo,
                              approaches: {
                                ...editingDisease.treatmentInfo.approaches,
                                [editLang]: linesToArray(e.target.value),
                              },
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Common Medicine Categories (1/line)
                      </label>
                      <textarea
                        rows={3}
                        value={editingDisease.treatmentInfo.medicineCategories[editLang].join('\n')}
                        onChange={(e) =>
                          setEditingDisease({
                            ...editingDisease,
                            treatmentInfo: {
                              ...editingDisease.treatmentInfo,
                              medicineCategories: {
                                ...editingDisease.treatmentInfo.medicineCategories,
                                [editLang]: linesToArray(e.target.value),
                              },
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Supportive Care & Nutrition (1/line)
                      </label>
                      <textarea
                        rows={3}
                        value={editingDisease.treatmentInfo.supportiveCare[editLang].join('\n')}
                        onChange={(e) =>
                          setEditingDisease({
                            ...editingDisease,
                            treatmentInfo: {
                              ...editingDisease.treatmentInfo,
                              supportiveCare: {
                                ...editingDisease.treatmentInfo.supportiveCare,
                                [editLang]: linesToArray(e.target.value),
                              },
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Isolation Requirements
                      </label>
                      <textarea
                        rows={3}
                        value={editingDisease.treatmentInfo.isolationRequirements[editLang]}
                        onChange={(e) =>
                          setEditingDisease({
                            ...editingDisease,
                            treatmentInfo: {
                              ...editingDisease.treatmentInfo,
                              isolationRequirements: {
                                ...editingDisease.treatmentInfo.isolationRequirements,
                                [editLang]: e.target.value,
                              },
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Recovery & Monitoring
                      </label>
                      <textarea
                        rows={2}
                        value={editingDisease.treatmentInfo.recoveryMonitoring[editLang]}
                        onChange={(e) =>
                          setEditingDisease({
                            ...editingDisease,
                            treatmentInfo: {
                              ...editingDisease.treatmentInfo,
                              recoveryMonitoring: {
                                ...editingDisease.treatmentInfo.recoveryMonitoring,
                                [editLang]: e.target.value,
                              },
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Withdrawal Period Note
                      </label>
                      <textarea
                        rows={2}
                        value={editingDisease.treatmentInfo.withdrawalPeriodNote[editLang]}
                        onChange={(e) =>
                          setEditingDisease({
                            ...editingDisease,
                            treatmentInfo: {
                              ...editingDisease.treatmentInfo,
                              withdrawalPeriodNote: {
                                ...editingDisease.treatmentInfo.withdrawalPeriodNote,
                                [editLang]: e.target.value,
                              },
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Prevention Guidelines — 1 per line ({editLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={3}
                      value={editingDisease.preventionMethods[editLang].join('\n')}
                      onChange={(e) =>
                        setEditingDisease({
                          ...editingDisease,
                          preventionMethods: {
                            ...editingDisease.preventionMethods,
                            [editLang]: linesToArray(e.target.value),
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Vaccination Information ({editLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={3}
                      value={editingDisease.vaccinationInfo[editLang]}
                      onChange={(e) =>
                        setEditingDisease({
                          ...editingDisease,
                          vaccinationInfo: {
                            ...editingDisease.vaccinationInfo,
                            [editLang]: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      When to Contact Vet — 1 per line ({editLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={3}
                      value={editingDisease.whenToContactVet[editLang].join('\n')}
                      onChange={(e) =>
                        setEditingDisease({
                          ...editingDisease,
                          whenToContactVet: {
                            ...editingDisease.whenToContactVet,
                            [editLang]: linesToArray(e.target.value),
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Possible Complications — 1 per line ({editLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={3}
                      value={editingDisease.complications[editLang].join('\n')}
                      onChange={(e) =>
                        setEditingDisease({
                          ...editingDisease,
                          complications: {
                            ...editingDisease.complications,
                            [editLang]: linesToArray(e.target.value),
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingDisease(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : 'Save Permanently to Firestore'}</span>
                </button>
              </div>
            </form>
          )}

          {/* Disease Management Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                    <th className="py-3 px-4">Disease Name</th>
                    <th className="py-3 px-4">Primary Category</th>
                    <th className="py-3 px-4">Safety Flags</th>
                    <th className="py-3 px-4">Storage</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {diseases.map((d) => (
                    <tr key={d.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-semibold text-slate-900">
                        {d.name[lang] || d.name.en}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{d.primaryCategory}</td>
                      <td className="py-3 px-4 text-xs text-slate-600">
                        {[
                          d.isUrgent ? 'Urgent' : null,
                          d.isZoonotic ? 'Zoonotic' : null,
                          !d.published ? 'Unpublished' : null,
                        ]
                          .filter(Boolean)
                          .join(' · ') || 'Standard'}
                      </td>
                      <td className="py-3 px-4 text-xs font-mono-tabular">
                        {d.isFromDatabase ? 'Cloud Firestore' : 'Baseline'}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setIsNewDisease(false);
                              setEditingDisease(d);
                              window.scrollTo({ top: 180, behavior: 'smooth' });
                            }}
                            className="p-1.5 text-sky-700 hover:bg-sky-50 rounded"
                            title="Edit Disease & Translations"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteDisease(d)}
                            className="p-1.5 text-rose-700 hover:bg-rose-50 rounded"
                            title="Unpublish / Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VACCINATION SCHEDULES */}
      {activeTab === 'schedules' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Manage Vaccination Schedules</h3>
            <button
              type="button"
              onClick={() => {
                setIsNewSchedule(true);
                setEditingSchedule({
                  id: `sched-${Date.now()}`,
                  animalCategory: 'cattle',
                  targetDisease: '',
                  vaccineName: { en: '', ur: '', ps: '' },
                  firstDoseAge: { en: '', ur: '', ps: '' },
                  boosterSchedule: { en: '', ur: '', ps: '' },
                  notes: { en: '', ur: '', ps: '' },
                  published: true,
                });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800"
            >
              <Plus className="w-4 h-4" />
              <span>Add Schedule</span>
            </button>
          </div>

          {editingSchedule && (
            <form
              onSubmit={handleSaveSchedule}
              className="bg-white border border-emerald-300 rounded-xl p-6 mb-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900">
                  {isNewSchedule ? 'New Vaccination Schedule' : 'Edit Schedule'}
                </h4>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['en', 'ur', 'ps'] as Language[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setEditLang(code)}
                      className={`px-3 py-1 text-xs font-semibold rounded ${
                        editLang === code ? 'bg-white text-emerald-800' : 'text-slate-600'
                      }`}
                    >
                      {code.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  value={editingSchedule.animalCategory}
                  onChange={(e) =>
                    setEditingSchedule({
                      ...editingSchedule,
                      animalCategory: e.target.value as AnimalCategory,
                    })
                  }
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  {ANIMAL_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label.en}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Target Disease (e.g. Foot and Mouth Disease)"
                  value={editingSchedule.targetDisease}
                  onChange={(e) =>
                    setEditingSchedule({ ...editingSchedule, targetDisease: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                <input
                  type="text"
                  placeholder={`Vaccine Name (${editLang})`}
                  value={editingSchedule.vaccineName[editLang]}
                  onChange={(e) =>
                    setEditingSchedule({
                      ...editingSchedule,
                      vaccineName: { ...editingSchedule.vaccineName, [editLang]: e.target.value },
                    })
                  }
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                <input
                  type="text"
                  placeholder={`First Dose Age (${editLang})`}
                  value={editingSchedule.firstDoseAge[editLang]}
                  onChange={(e) =>
                    setEditingSchedule({
                      ...editingSchedule,
                      firstDoseAge: { ...editingSchedule.firstDoseAge, [editLang]: e.target.value },
                    })
                  }
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                <input
                  type="text"
                  placeholder={`Booster Schedule (${editLang})`}
                  value={editingSchedule.boosterSchedule[editLang]}
                  onChange={(e) =>
                    setEditingSchedule({
                      ...editingSchedule,
                      boosterSchedule: {
                        ...editingSchedule.boosterSchedule,
                        [editLang]: e.target.value,
                      },
                    })
                  }
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                <input
                  type="text"
                  placeholder={`Safety Notes (${editLang})`}
                  value={editingSchedule.notes[editLang]}
                  onChange={(e) =>
                    setEditingSchedule({
                      ...editingSchedule,
                      notes: { ...editingSchedule.notes, [editLang]: e.target.value },
                    })
                  }
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingSchedule(null)}
                  className="px-4 py-2 text-sm bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 text-sm font-medium text-white bg-emerald-700 rounded-lg"
                >
                  Save Schedule
                </button>
              </div>
            </form>
          )}

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {schedules.map((s) => (
              <div key={s.id} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900">
                    {s.animalCategory.toUpperCase()} — {s.targetDisease}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {s.vaccineName[lang]} · {s.firstDoseAge[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsNewSchedule(false);
                    setEditingSchedule(s);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-sky-800 bg-sky-50 rounded-lg"
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: EDUCATIONAL ARTICLES */}
      {activeTab === 'articles' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Publish & Edit Educational Articles</h3>
            <button
              type="button"
              onClick={() => {
                setIsNewArticle(true);
                setEditingArticle({
                  id: `art-${Date.now()}`,
                  animalCategory: 'cattle',
                  topic: 'Disease Prevention',
                  imageUrl: '/src/assets/images/hero_veterinary_care_1797010143266.jpg',
                  authorName: 'Dr. Mirrahman',
                  published: true,
                  title: { en: '', ur: '', ps: '' },
                  summary: { en: '', ur: '', ps: '' },
                  body: { en: '', ur: '', ps: '' },
                });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800"
            >
              <Plus className="w-4 h-4" />
              <span>Publish New Article</span>
            </button>
          </div>

          {editingArticle && (
            <form
              onSubmit={handleSaveArticle}
              className="bg-white border border-emerald-300 rounded-xl p-6 mb-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900">
                  {isNewArticle ? 'Publish Educational Article' : 'Edit Article'}
                </h4>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['en', 'ur', 'ps'] as Language[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setEditLang(code)}
                      className={`px-3 py-1 text-xs font-semibold rounded ${
                        editLang === code ? 'bg-white text-emerald-800' : 'text-slate-600'
                      }`}
                    >
                      {code.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Topic (e.g. Biosecurity)"
                  value={editingArticle.topic}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, topic: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Author Name"
                  value={editingArticle.authorName}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, authorName: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Image URL"
                  value={editingArticle.imageUrl}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, imageUrl: e.target.value })
                  }
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>

              <input
                type="text"
                required={editLang === 'en'}
                placeholder={`Article Title (${editLang})`}
                value={editingArticle.title[editLang]}
                onChange={(e) =>
                  setEditingArticle({
                    ...editingArticle,
                    title: { ...editingArticle.title, [editLang]: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
              <textarea
                rows={2}
                placeholder={`Summary (${editLang})`}
                value={editingArticle.summary[editLang]}
                onChange={(e) =>
                  setEditingArticle({
                    ...editingArticle,
                    summary: { ...editingArticle.summary, [editLang]: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
              <textarea
                rows={5}
                placeholder={`Full Article Content (${editLang})`}
                value={editingArticle.body[editLang]}
                onChange={(e) =>
                  setEditingArticle({
                    ...editingArticle,
                    body: { ...editingArticle.body, [editLang]: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingArticle(null)}
                  className="px-4 py-2 text-sm bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 text-sm font-medium text-white bg-emerald-700 rounded-lg"
                >
                  Publish Article
                </button>
              </div>
            </form>
          )}

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {articles.map((a) => (
              <div key={a.id} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900">{a.title[lang] || a.title.en}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {a.topic} · {a.authorName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsNewArticle(false);
                    setEditingArticle(a);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-sky-800 bg-sky-50 rounded-lg"
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: PHARMACY PRODUCTS */}
      {activeTab === 'products' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Manage Adil Veterinary Store Products</h3>
            <button
              type="button"
              onClick={() => {
                setIsNewProduct(true);
                setEditingProduct({
                  id: `prod-${Date.now()}`,
                  category: 'supplements',
                  animalCategories: ['cattle'],
                  pricePkr: 500,
                  unit: 'Pack',
                  inStock: true,
                  requiresVetPrescription: false,
                  imageUrl: '/src/assets/images/pharmacy_vet_supplies_1797010142685.jpg',
                  published: true,
                  name: { en: '', ur: '', ps: '' },
                  description: { en: '', ur: '', ps: '' },
                  usageSafetyNote: { en: '', ur: '', ps: '' },
                });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800"
            >
              <Plus className="w-4 h-4" />
              <span>Add Pharmacy Item</span>
            </button>
          </div>

          {editingProduct && (
            <form
              onSubmit={handleSaveProduct}
              className="bg-white border border-emerald-300 rounded-xl p-6 mb-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900">
                  {isNewProduct ? 'New Pharmacy Item' : 'Edit Pharmacy Item'}
                </h4>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['en', 'ur', 'ps'] as Language[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setEditLang(code)}
                      className={`px-3 py-1 text-xs font-semibold rounded ${
                        editLang === code ? 'bg-white text-emerald-800' : 'text-slate-600'
                      }`}
                    >
                      {code.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value as ProductCategory,
                    })
                  }
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  <option value="supplements">Supplements</option>
                  <option value="vaccines">Vaccines</option>
                  <option value="dewormers">Dewormers</option>
                  <option value="wound_hygiene">Wound & Hygiene</option>
                  <option value="diagnostics">Diagnostics</option>
                </select>
                <input
                  type="number"
                  min={0}
                  value={editingProduct.pricePkr}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, pricePkr: Number(e.target.value) })
                  }
                  placeholder="Price PKR"
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                <input
                  type="text"
                  value={editingProduct.unit}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, unit: e.target.value })
                  }
                  placeholder="Unit (e.g. 1 Liter)"
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
                <label className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={editingProduct.requiresVetPrescription}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        requiresVetPrescription: e.target.checked,
                      })
                    }
                  />
                  <span>Requires Vet Assessment</span>
                </label>
              </div>

              <input
                type="text"
                placeholder={`Product Name (${editLang})`}
                value={editingProduct.name[editLang]}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    name: { ...editingProduct.name, [editLang]: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
              <textarea
                rows={2}
                placeholder={`Description (${editLang})`}
                value={editingProduct.description[editLang]}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    description: { ...editingProduct.description, [editLang]: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
              <textarea
                rows={2}
                placeholder={`Usage Safety Note (${editLang})`}
                value={editingProduct.usageSafetyNote[editLang]}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    usageSafetyNote: {
                      ...editingProduct.usageSafetyNote,
                      [editLang]: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 text-sm bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 text-sm font-medium text-white bg-emerald-700 rounded-lg"
                >
                  Save Product
                </button>
              </div>
            </form>
          )}

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {products.map((p) => (
              <div key={p.id} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900">{p.name[lang] || p.name.en}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    PKR {p.pricePkr.toLocaleString()} · {p.unit}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsNewProduct(false);
                    setEditingProduct(p);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-sky-800 bg-sky-50 rounded-lg"
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: FARMER INQUIRIES */}
      {activeTab === 'inquiries' && (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
          {inquiries.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">No saved farmer inquiries yet.</p>
          ) : (
            inquiries.map((inq) => (
              <div key={inq.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {inq.farmerName} · <span className="font-mono-tabular">{inq.phone}</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Animal: {inq.animalType} · Disease Ref: {inq.diseaseId} · Status: {inq.status}
                  </p>
                  <p className="text-sm text-slate-700 mt-2">{inq.message}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  {inq.status === 'submitted' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateInquiryStatus(inq, 'reviewed')}
                      className="px-3 py-1.5 text-xs font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800"
                    >
                      Mark Reviewed
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
};
