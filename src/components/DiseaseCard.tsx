import React from 'react';
import { ArrowRight, Stethoscope, AlertTriangle, ShieldAlert } from 'lucide-react';
import { DiseaseRecord, Language } from '../types/vet';
import { ANIMAL_CATEGORIES, ORGAN_SYSTEM_LABELS, UI_COPY } from '../data/translations';
import { DiseaseVisual } from './DiseaseVisual';

interface DiseaseCardProps {
  disease: DiseaseRecord;
  lang: Language;
  matchedTerms?: string[];
  onReadMore: (disease: DiseaseRecord, jumpToTreatment?: boolean) => void;
}

export const DiseaseCard: React.FC<DiseaseCardProps> = ({
  disease,
  lang,
  matchedTerms,
  onReadMore,
}) => {
  const t = UI_COPY[lang];
  const primaryCatLabel =
    ANIMAL_CATEGORIES.find((c) => c.id === disease.primaryCategory)?.label[lang] ||
    disease.primaryCategory;
  const organLabel = ORGAN_SYSTEM_LABELS[disease.organSystem]?.[lang] || disease.organSystem;
  const symptomsList = disease.symptoms[lang].slice(0, 3);

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-emerald-300 transition-colors">
      <div>
        <DiseaseVisual
          imageUrl={disease.imageUrl}
          alt={disease.name[lang]}
          organSystem={disease.organSystem}
          primaryCategory={disease.primaryCategory}
          isUrgent={disease.isUrgent}
          isZoonotic={disease.isZoonotic}
          className="h-44 w-full"
        />

        <div className="p-5">
          {/* Unboxed clean metadata line (zero-pill rule) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2">
            <span className="font-medium text-emerald-800">{primaryCatLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{organLabel}</span>
            {disease.isUrgent && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {t.urgentFlag}
                </span>
              </>
            )}
          </div>

          <h3 className="text-lg font-bold text-slate-900 leading-snug">
            {disease.name[lang]}
          </h3>

          {disease.isZoonotic && (
            <p className="mt-1.5 text-xs font-medium text-amber-800 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span>{t.zoonoticFlag}</span>
            </p>
          )}

          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
            {disease.shortExplanation[lang]}
          </p>

          {/* Common symptoms preview */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-700 mb-2">
              {t.commonSymptoms}
            </p>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {symptomsList.map((sym, idx) => (
                <li key={idx} className="leading-relaxed">
                  • {sym}
                </li>
              ))}
            </ul>
          </div>

          {matchedTerms && matchedTerms.length > 0 && (
            <p className="mt-3 text-xs text-sky-800">
              Matched: {matchedTerms.join(' · ')}
            </p>
          )}
        </div>
      </div>

      {/* Card actions */}
      <div className="px-5 pb-5 pt-2 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => onReadMore(disease, false)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap"
        >
          <span>{t.readMore}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onReadMore(disease, true)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors whitespace-nowrap"
        >
          <Stethoscope className="w-4 h-4 shrink-0" />
          <span>{t.treatmentInfoBtn}</span>
        </button>
      </div>
    </article>
  );
};
