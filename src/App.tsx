/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  AlertTriangle,
  ShieldCheck,
  Globe,
  Stethoscope,
  ShoppingBag,
} from 'lucide-react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from 'firebase/firestore';
import {
  AnimalCategory,
  CartItem,
  DiseaseRecord,
  EducationalArticle,
  FarmerInquiry,
  Language,
  PharmacyProduct,
  VaccinationSchedule,
} from './types/vet';
import {
  ANIMAL_CATEGORIES,
  UI_COPY,
} from './data/translations';
import { SEED_DISEASES } from './data/seedDiseases';
import {
  SEED_ARTICLES,
  SEED_PRODUCTS,
  SEED_SCHEDULES,
} from './data/seedExtras';
import { searchDiseases } from './utils/diseaseSearch';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from './lib/firebase';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TopBar, AppSection } from './components/TopBar';
import { DiseaseCard } from './components/DiseaseCard';
import { DiseaseDetailView } from './components/DiseaseDetailView';
import { DoctorConsultationSection } from './components/DoctorConsultationSection';
import { PharmacyStoreSection } from './components/PharmacyStoreSection';
import {
  ArticlesSection,
  VaccinationSchedulesSection,
} from './components/SchedulesAndArticlesSection';
import { AdminPanel } from './components/AdminPanel';

function mergeById<T extends { id: string }>(
  baseline: T[],
  cloudDocs: T[],
  markDatabaseFlag = false
): T[] {
  const map = new Map<string, T>();
  for (const item of baseline) {
    map.set(item.id, item);
  }
  for (const cloudItem of cloudDocs) {
    const merged = markDatabaseFlag
      ? ({ ...cloudItem, isFromDatabase: true } as T)
      : cloudItem;
    map.set(cloudItem.id, merged);
  }
  return Array.from(map.values());
}

const AppContent: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<AppSection>('diseases');
  const [activeCategory, setActiveCategory] = useState<AnimalCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDisease, setSelectedDisease] = useState<DiseaseRecord | null>(null);
  const [jumpToTreatment, setJumpToTreatment] = useState(false);

  // Auth & Admin state
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState('');

  // Merged catalog state (instant seed baseline + permanent Firestore overrides)
  const [diseases, setDiseases] = useState<DiseaseRecord[]>(SEED_DISEASES);
  const [articles, setArticles] = useState<EducationalArticle[]>(SEED_ARTICLES);
  const [schedules, setSchedules] = useState<VaccinationSchedule[]>(SEED_SCHEDULES);
  const [products, setProducts] = useState<PharmacyProduct[]>(SEED_PRODUCTS);
  const [inquiries, setInquiries] = useState<FarmerInquiry[]>([]);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  // Pharmacy order list state
  const [cart, setCart] = useState<CartItem[]>([]);

  if (fatalError) {
    throw fatalError;
  }

  const t = UI_COPY[lang];
  const isRtl = lang !== 'en';

  const checkAdminStatus = useCallback(async (currentUser: User | null): Promise<boolean> => {
    if (!currentUser || !currentUser.emailVerified) return false;
    if (currentUser.email === BOOTSTRAPPED_ADMIN_EMAIL) return true;
    try {
      const snap = await getDoc(doc(db, 'admins', currentUser.uid));
      return snap.exists();
    } catch {
      return false;
    }
  }, []);

  const loadCloudData = useCallback(
    async (currentUser: User | null, adminFlag: boolean) => {
      try {
        const diseasesQ = adminFlag
          ? query(collection(db, 'diseases'), limit(100))
          : query(
              collection(db, 'diseases'),
              where('published', '==', true),
              limit(100)
            );
        const articlesQ = adminFlag
          ? query(collection(db, 'articles'), limit(100))
          : query(
              collection(db, 'articles'),
              where('published', '==', true),
              limit(100)
            );
        const schedulesQ = adminFlag
          ? query(collection(db, 'vaccinationSchedules'), limit(100))
          : query(
              collection(db, 'vaccinationSchedules'),
              where('published', '==', true),
              limit(100)
            );
        const productsQ = adminFlag
          ? query(collection(db, 'products'), limit(100))
          : query(
              collection(db, 'products'),
              where('published', '==', true),
              limit(100)
            );

        const [dSnap, aSnap, sSnap, pSnap] = await Promise.all([
          getDocs(diseasesQ).catch((e) =>
            handleFirestoreError(e, OperationType.LIST, 'diseases')
          ),
          getDocs(articlesQ).catch((e) =>
            handleFirestoreError(e, OperationType.LIST, 'articles')
          ),
          getDocs(schedulesQ).catch((e) =>
            handleFirestoreError(e, OperationType.LIST, 'vaccinationSchedules')
          ),
          getDocs(productsQ).catch((e) =>
            handleFirestoreError(e, OperationType.LIST, 'products')
          ),
        ]);

        const cloudDiseases = dSnap.docs.map((d) => d.data() as DiseaseRecord);
        const cloudArticles = aSnap.docs.map((d) => d.data() as EducationalArticle);
        const cloudSchedules = sSnap.docs.map((d) => d.data() as VaccinationSchedule);
        const cloudProducts = pSnap.docs.map((d) => d.data() as PharmacyProduct);

        setDiseases(mergeById(SEED_DISEASES, cloudDiseases, true));
        setArticles(mergeById(SEED_ARTICLES, cloudArticles));
        setSchedules(mergeById(SEED_SCHEDULES, cloudSchedules));
        setProducts(mergeById(SEED_PRODUCTS, cloudProducts));

        if (currentUser) {
          const inqQ = adminFlag
            ? query(collection(db, 'inquiries'), limit(50))
            : query(
                collection(db, 'inquiries'),
                where('ownerId', '==', currentUser.uid),
                limit(50)
              );
          const iSnap = await getDocs(inqQ).catch((e) =>
            handleFirestoreError(e, OperationType.LIST, 'inquiries')
          );
          setInquiries(iSnap.docs.map((d) => d.data() as FarmerInquiry));
        } else {
          setInquiries([]);
        }
      } catch (err) {
        setFatalError(err instanceof Error ? err : new Error(String(err)));
      }
    },
    []
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      const adminFlag = await checkAdminStatus(nextUser);
      setIsAdmin(adminFlag);
      await loadCloudData(nextUser, adminFlag);
    });
    return () => unsubscribe();
  }, [checkAdminStatus, loadCloudData]);

  const handleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to sign in with Google.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleNavigate = (section: AppSection) => {
    setSelectedDisease(null);
    setJumpToTreatment(false);
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDisease = (disease: DiseaseRecord, toTreatment = false) => {
    setSelectedDisease(disease);
    setJumpToTreatment(toTreatment);
    setActiveSection('diseases');
  };

  const handleAddToCart = (product: PharmacyProduct) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => setCart([]);

  // Counts per animal category (published records only)
  const categoryCounts = useMemo(() => {
    const published = diseases.filter((d) => d.published);
    const counts: Record<AnimalCategory | 'all', number> = {
      all: published.length,
      cattle: 0,
      buffaloes: 0,
      goats: 0,
      sheep: 0,
      poultry: 0,
      horses: 0,
      dogs: 0,
      cats: 0,
      calves: 0,
    };
    for (const d of published) {
      for (const cat of d.categories) {
        if (cat in counts) {
          counts[cat] += 1;
        }
      }
    }
    return counts;
  }, [diseases]);

  // Live symptom, animal, category & disease search
  const searchMatches = useMemo(
    () => searchDiseases(diseases, searchQuery, activeCategory, lang),
    [diseases, searchQuery, activeCategory, lang]
  );

  // Related products when viewing a specific disease
  const relatedProductsForSelected = useMemo(() => {
    if (!selectedDisease) return [];
    return products.filter(
      (p) =>
        p.published &&
        p.animalCategories.some((cat) => selectedDisease.categories.includes(cat))
    );
  }, [products, selectedDisease]);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-50 text-slate-900 flex flex-col"
    >
      <TopBar
        lang={lang}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Compact Trilingual Language & Safety Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span className="line-clamp-1">{t.medicalSafetyTitle}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Globe className="w-4 h-4 text-slate-500" />
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5"
            >
              {(
                [
                  { code: 'en', label: 'English' },
                  { code: 'ur', label: 'اردو' },
                  { code: 'ps', label: 'پښتو' },
                ] as { code: Language; label: string }[]
              ).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    lang === item.code
                      ? 'bg-emerald-700 text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {totalCartItems > 0 && (
              <button
                type="button"
                onClick={() => handleNavigate('pharmacy')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="font-mono-tabular">{totalCartItems}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {authError && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-4">
          <div className="bg-rose-50 border border-rose-200 rounded-lg px-4 py-3 text-sm text-rose-800 flex items-center justify-between">
            <span>{authError}</span>
            <button
              type="button"
              onClick={() => setAuthError('')}
              className="text-rose-700 hover:underline text-xs"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* DEDICATED DISEASE DETAIL PAGE */}
        {activeSection === 'diseases' && selectedDisease && (
          <DiseaseDetailView
            disease={selectedDisease}
            lang={lang}
            scrollToTreatment={jumpToTreatment}
            relatedProducts={relatedProductsForSelected}
            user={user}
            onSignIn={handleSignIn}
            onBack={() => {
              setSelectedDisease(null);
              setJumpToTreatment(false);
            }}
            onAddProduct={(prod) => {
              handleAddToCart(prod);
              handleNavigate('pharmacy');
            }}
          />
        )}

        {/* MAIN DISEASES KNOWLEDGE CENTER VIEW */}
        {activeSection === 'diseases' && !selectedDisease && (
          <>
            {/* Two-Column Equal-Height Clinical Hero + Search */}
            <section className="bg-gradient-to-b from-sky-50/80 to-slate-50 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Left: Editorial Headline, Safety Guidance, Powerful Symptom Search */}
                  <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-emerald-800 mb-2">
                        {t.heroKicker}
                      </p>
                      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight text-balance">
                        {t.heroTitle}
                      </h1>
                      <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                        {t.heroSubtitle}
                      </p>
                    </div>

                    {/* Powerful Disease, Animal & Symptom Search */}
                    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <div className="relative flex-1">
                          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t.searchPlaceholder}
                            aria-label={t.searchPlaceholder}
                            className="w-full ps-10 pe-9 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-600"
                          />
                          {searchQuery && (
                            <button
                              type="button"
                              onClick={() => setSearchQuery('')}
                              aria-label={t.clearSearch}
                              className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-slate-400 hover:text-slate-700"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 whitespace-nowrap"
                          >
                            {t.clearSearch}
                          </button>
                        )}
                      </div>

                      {/* Quick Symptom Example Queries */}
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-slate-500 font-medium">
                          {t.exampleQueriesLabel}
                        </span>
                        {[t.example1, t.example2, t.example3, t.example4].map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => {
                              setActiveCategory('all');
                              setSearchQuery(q);
                            }}
                            className="px-2.5 py-1 text-sky-900 bg-sky-50 border border-sky-200 rounded-md hover:bg-sky-100 transition-colors"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Clean 4-Column Summary Strip (Zero Pill Boxes) */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-200/80">
                      <div>
                        <p className="font-mono-tabular text-2xl font-bold text-emerald-900">
                          9
                        </p>
                        <p className="text-xs text-slate-600">Animal Categories</p>
                      </div>
                      <div>
                        <p className="font-mono-tabular text-2xl font-bold text-emerald-900">
                          {categoryCounts.all}
                        </p>
                        <p className="text-xs text-slate-600">{t.diseaseCountLabel}</p>
                      </div>
                      <div>
                        <p className="font-mono-tabular text-2xl font-bold text-sky-900">
                          3
                        </p>
                        <p className="text-xs text-slate-600">EN · اردو · پښتو</p>
                      </div>
                      <div>
                        <p className="font-mono-tabular text-2xl font-bold text-sky-900">
                          2
                        </p>
                        <p className="text-xs text-slate-600">Veterinary Doctors</p>
                      </div>
                    </div>
                  </div>

                  {/* Right: High-Resolution Veterinary Inspection Image */}
                  <div className="lg:col-span-5">
                    <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-white">
                      <img
                        src="/src/assets/images/hero_veterinary_care_1797010143266.jpg"
                        alt={t.heroTitle}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Medical Safety Banner */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
              <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 sm:p-5 flex items-start gap-3">
                <Stethoscope className="w-5 h-5 text-sky-800 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-sky-950 leading-relaxed">
                  <span className="font-bold">{t.medicalSafetyTitle}: </span>
                  <span>{t.medicalSafetyPoints}</span>
                </div>
              </div>
            </section>

            {/* Search Advisory Banner (Shown whenever a search query is entered) */}
            {searchQuery.trim().length > 0 && (
              <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 sm:p-5 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-amber-950">
                      {t.searchAdvisoryTitle}
                    </p>
                    <p className="text-xs sm:text-sm text-amber-900 mt-1 leading-relaxed">
                      {t.searchAdvisoryBody}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* 9 Animal Categories Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {t.browseByAnimal}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {t.browseByAnimalDesc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    activeCategory === 'all'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {t.allCategories} ({categoryCounts.all})
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                {ANIMAL_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() =>
                        setActiveCategory(isActive ? 'all' : cat.id)
                      }
                      className={`text-start rounded-xl border overflow-hidden transition-colors flex flex-col justify-between ${
                        isActive
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-300'
                      }`}
                    >
                      <div className="h-24 w-full bg-slate-100 overflow-hidden">
                        <img
                          src={cat.image}
                          alt={cat.label[lang]}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3">
                        <p className="text-xs sm:text-sm font-bold leading-snug">
                          {cat.label[lang]}
                        </p>
                        <p
                          className={`text-xs mt-1 font-mono-tabular ${
                            isActive ? 'text-emerald-100' : 'text-slate-500'
                          }`}
                        >
                          {categoryCounts[cat.id]} {t.diseaseCountLabel}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Disease Cards Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  {activeCategory === 'all'
                    ? t.allCategories
                    : ANIMAL_CATEGORIES.find((c) => c.id === activeCategory)?.label[lang]}{' '}
                  <span className="text-slate-500 font-mono-tabular text-base font-medium">
                    ({searchMatches.length})
                  </span>
                </h2>
              </div>

              {searchMatches.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
                  <p className="text-base font-semibold text-slate-800">
                    {t.noResults}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                    className="mt-4 px-4 py-2 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800"
                  >
                    {t.allCategories}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {searchMatches.map(({ disease, matchedTerms }) => (
                    <DiseaseCard
                      key={disease.id}
                      disease={disease}
                      lang={lang}
                      matchedTerms={matchedTerms}
                      onReadMore={handleOpenDisease}
                    />
                  ))}
                </div>
              )}

              {/* Bottom Doctor Consultation Banner */}
              <DoctorConsultationSection
                lang={lang}
                user={user}
                onSignIn={handleSignIn}
              />
            </section>
          </>
        )}

        {/* PHARMACY SECTION */}
        {activeSection === 'pharmacy' && (
          <PharmacyStoreSection
            products={products}
            lang={lang}
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateQty}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
          />
        )}

        {/* VACCINATION SCHEDULES SECTION */}
        {activeSection === 'schedules' && (
          <VaccinationSchedulesSection schedules={schedules} lang={lang} />
        )}

        {/* EDUCATIONAL ARTICLES SECTION */}
        {activeSection === 'articles' && (
          <ArticlesSection articles={articles} lang={lang} />
        )}

        {/* DEDICATED CONSULT DOCTORS SECTION */}
        {activeSection === 'consult' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-12">
            <DoctorConsultationSection
              lang={lang}
              user={user}
              onSignIn={handleSignIn}
            />
          </div>
        )}

        {/* ADMIN MANAGEMENT SECTION */}
        {activeSection === 'admin' && (
          <AdminPanel
            lang={lang}
            user={user}
            isAdmin={isAdmin}
            diseases={diseases}
            articles={articles}
            schedules={schedules}
            products={products}
            inquiries={inquiries}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            onRefreshData={() => loadCloudData(user, isAdmin)}
          />
        )}
      </main>

      {/* Clean Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-emerald-900">{t.brand}</p>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {t.footerNotice}
            </p>
          </div>
          <div className="text-xs text-slate-600 font-mono-tabular flex flex-wrap gap-4" dir="ltr">
            <span>Dr. Mirrahman: 03469845394</span>
            <span>Dr. Abdul Mussavir: 03486072590</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
