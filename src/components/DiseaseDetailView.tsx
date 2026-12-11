import React, { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Syringe,
  PhoneCall,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { DiseaseRecord, Language, PharmacyProduct } from '../types/vet';
import { ANIMAL_CATEGORIES, ORGAN_SYSTEM_LABELS, UI_COPY } from '../data/translations';
import { DiseaseVisual } from './DiseaseVisual';
import { DoctorConsultationSection } from './DoctorConsultationSection';

interface DiseaseDetailViewProps {
  disease: DiseaseRecord;
  lang: Language;
  scrollToTreatment?: boolean;
  relatedProducts: PharmacyProduct[];
  user: User | null;
  onSignIn: () => void;
  onBack: () => void;
  onAddProduct: (product: PharmacyProduct) => void;
}

export const DiseaseDetailView: React.FC<DiseaseDetailViewProps> = ({
  disease,
  lang,
  scrollToTreatment = false,
  relatedProducts,
  user,
  onSignIn,
  onBack,
  onAddProduct,
}) => {
  const t = UI_COPY[lang];
  const treatmentRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (scrollToTreatment && treatmentRef.current) {
      treatmentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [disease.id, scrollToTreatment]);

  const categoryNames = disease.categories
    .map((id) => ANIMAL_CATEGORIES.find((c) => c.id === id)?.label[lang] || id)
    .join(' · ');

  const organLabel = ORGAN_SYSTEM_LABELS[disease.organSystem]?.[lang] || disease.organSystem;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4 shrink-0" />
        <span>{t.backToDiseases}</span>
      </button>

      {/* Main Header & Visual Split */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5">
            <DiseaseVisual
              imageUrl={disease.imageUrl}
              alt={disease.name[lang]}
              organSystem={disease.organSystem}
              primaryCategory={disease.primaryCategory}
              className="h-64 lg:h-full w-full"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-3">
                <span className="font-semibold text-emerald-800">{categoryNames}</span>
                <span aria-hidden="true">·</span>
                <span>{organLabel}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
                {disease.name[lang]}
              </h1>

              <p className="mt-3 text-base text-slate-700 leading-relaxed">
                {disease.shortExplanation[lang]}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  treatmentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors"
              >
                <Stethoscope className="w-4 h-4" />
                <span>{t.treatmentInfoBtn}</span>
              </button>
              <a
                href="#consult-doctors-heading"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{t.consultTitle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Urgent & Zoonotic Safety Alerts */}
      <div className="space-y-4 mb-8">
        {disease.isUrgent && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 flex items-start gap-3.5">
            <AlertTriangle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-rose-900">{t.urgentFlag}</p>
              <p className="text-sm text-rose-800 mt-1 leading-relaxed">
                {t.urgentDiseaseWarning}
              </p>
            </div>
          </div>
        )}

        {disease.isZoonotic && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-start gap-3.5">
            <ShieldAlert className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-amber-900">{t.zoonoticFlag}</p>
              <p className="text-sm text-amber-900 mt-1 leading-relaxed">
                {t.zoonoticWarning}
              </p>
            </div>
          </div>
        )}

        {/* Mandatory Medical Safety Disclaimer */}
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-5 flex items-start gap-3.5">
          <ShieldCheck className="w-5 h-5 text-sky-800 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-sky-950">{t.medicalSafetyTitle}</p>
            <p className="text-sm text-sky-900 mt-1 leading-relaxed">
              {t.medicalSafetyPoints}
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Farmer-Friendly Medical Sections */}
      <div className="space-y-6">
        {/* 1. Introduction */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
          <h2 className="text-xl font-bold text-slate-900 mb-3">{t.secIntroduction}</h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {disease.introduction[lang]}
          </p>
        </section>

        {/* 2. Causes & 3. Transmission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3">{t.secCauses}</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {disease.causes[lang].map((item, i) => (
                <li key={i} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3">{t.secTransmission}</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              {disease.transmission[lang]}
            </p>
          </section>
        </div>

        {/* 4. Symptoms & 5. Early Warning Signs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3">{t.secSymptoms}</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {disease.symptoms[lang].map((item, i) => (
                <li key={i} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-emerald-950 mb-3">{t.secEarlyWarnings}</h2>
            <ul className="space-y-2 text-sm text-emerald-900">
              {disease.earlyWarningSigns[lang].map((item, i) => (
                <li key={i} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 6. Diagnosis Methods */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
          <h2 className="text-lg font-bold text-slate-900 mb-3">{t.secDiagnosis}</h2>
          <ul className="space-y-2 text-sm text-slate-700">
            {disease.diagnosisMethods[lang].map((item, i) => (
              <li key={i} className="leading-relaxed">
                • {item}
              </li>
            ))}
          </ul>
        </section>

        {/* 7. Treatment Information (6 Structured Subsections + Withdrawal Note) */}
        <section
          ref={treatmentRef}
          id="treatment-section"
          className="bg-white border border-emerald-200 rounded-xl p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5 mb-2">
            <Stethoscope className="w-5 h-5 text-emerald-700" />
            <h2 className="text-xl font-bold text-slate-900">{t.secTreatment}</h2>
          </div>
          <p className="text-xs text-slate-500 mb-6">{t.medicalSafetyPoints}</p>

          <div className="space-y-6">
            <div className="pb-5 border-b border-slate-100">
              <h3 className="text-sm font-bold text-emerald-900 mb-2">
                {t.treatApproaches}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {disease.treatmentInfo.approaches[lang].map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pb-5 border-b border-slate-100">
              <h3 className="text-sm font-bold text-emerald-900 mb-2">
                {t.treatMedicines}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {disease.treatmentInfo.medicineCategories[lang].map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pb-5 border-b border-slate-100">
              <h3 className="text-sm font-bold text-emerald-900 mb-2">
                {t.treatSupportive}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {disease.treatmentInfo.supportiveCare[lang].map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-5 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-emerald-900 mb-2">
                  {t.treatIsolation}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {disease.treatmentInfo.isolationRequirements[lang]}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-emerald-900 mb-2">
                  {t.treatRecovery}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {disease.treatmentInfo.recoveryMonitoring[lang]}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-emerald-900 mb-2">
                  {t.treatPrevention}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {disease.treatmentInfo.preventionGuidance[lang]}
                </p>
              </div>
              <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-4">
                <h3 className="text-sm font-bold text-amber-950 mb-1.5">
                  {t.treatWithdrawal}
                </h3>
                <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                  {disease.treatmentInfo.withdrawalPeriodNote[lang]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Prevention & 9. Vaccination */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3">{t.secPrevention}</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {disease.preventionMethods[lang].map((item, i) => (
                <li key={i} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-sky-50/50 border border-sky-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Syringe className="w-5 h-5 text-sky-700" />
              <h2 className="text-lg font-bold text-slate-900">{t.secVaccination}</h2>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {disease.vaccinationInfo[lang]}
            </p>
          </section>
        </div>

        {/* 10. When to Contact Vet & 11. Possible Complications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-rose-50/60 border border-rose-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-rose-950 mb-3">{t.secWhenToCallVet}</h2>
            <ul className="space-y-2 text-sm text-rose-900">
              {disease.whenToContactVet[lang].map((item, i) => (
                <li key={i} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3">{t.secComplications}</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {disease.complications[lang].map((item, i) => (
                <li key={i} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Related Supportive Care / Veterinary Supplies from Adil Veterinary Store */}
      {relatedProducts.length > 0 && (
        <section className="mt-10 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-1">
            {t.pharmacyTitle}
          </h2>
          <p className="text-xs text-slate-500 mb-5">{t.pharmacySubtitle}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedProducts.slice(0, 3).map((prod) => (
              <div
                key={prod.id}
                className="border border-slate-200 rounded-lg p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-medium text-emerald-700">
                    {prod.requiresVetPrescription ? t.rxRequiredBadge : t.otcCareBadge}
                  </p>
                  <h3 className="text-sm font-bold text-slate-900 mt-1">{prod.name[lang]}</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    {prod.usageSafetyNote[lang]}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="font-mono-tabular text-sm font-semibold text-slate-900">
                    PKR {prod.pricePkr.toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddProduct(prod)}
                    className="px-3 py-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md hover:bg-emerald-100"
                  >
                    {t.addToInquiryCart}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Mandatory Doctor Consultation Section at bottom of EVERY disease page */}
      <DoctorConsultationSection
        lang={lang}
        diseaseName={disease.name.en}
        diseaseId={disease.id}
        user={user}
        onSignIn={onSignIn}
      />
    </div>
  );
};
