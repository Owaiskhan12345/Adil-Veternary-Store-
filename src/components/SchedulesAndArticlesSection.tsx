import React, { useState } from 'react';
import { Syringe, BookOpen, X } from 'lucide-react';
import {
  AnimalCategory,
  EducationalArticle,
  Language,
  VaccinationSchedule,
} from '../types/vet';
import { ANIMAL_CATEGORIES, UI_COPY } from '../data/translations';

interface SchedulesSectionProps {
  schedules: VaccinationSchedule[];
  lang: Language;
}

export const VaccinationSchedulesSection: React.FC<SchedulesSectionProps> = ({
  schedules,
  lang,
}) => {
  const t = UI_COPY[lang];
  const [filterCat, setFilterCat] = useState<AnimalCategory | 'all'>('all');

  const visible = schedules.filter(
    (s) => s.published && (filterCat === 'all' || s.animalCategory === filterCat)
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-emerald-800 mb-1">
          <Syringe className="w-5 h-5" />
          <span className="text-xs font-semibold">{t.navSchedules}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.schedulesTitle}</h2>
        <p className="text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
          {t.schedulesSubtitle}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          onClick={() => setFilterCat('all')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
            filterCat === 'all'
              ? 'bg-emerald-700 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          {t.allCategories}
        </button>
        {ANIMAL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setFilterCat(cat.id)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
              filterCat === cat.id
                ? 'bg-emerald-700 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat.label[lang]}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-sky-50/70 border-b border-slate-200 text-xs font-semibold text-slate-700">
                <th className="py-3.5 px-4">Species</th>
                <th className="py-3.5 px-4">Target Disease</th>
                <th className="py-3.5 px-4">Vaccine</th>
                <th className="py-3.5 px-4">First Dose Age</th>
                <th className="py-3.5 px-4">Booster Schedule</th>
                <th className="py-3.5 px-4">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {visible.map((sched) => {
                const catName =
                  ANIMAL_CATEGORIES.find((c) => c.id === sched.animalCategory)?.label[lang] ||
                  sched.animalCategory;
                return (
                  <tr key={sched.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-semibold text-emerald-900 whitespace-nowrap">
                      {catName}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      {sched.targetDisease}
                    </td>
                    <td className="py-3.5 px-4">{sched.vaccineName[lang]}</td>
                    <td className="py-3.5 px-4 font-mono-tabular text-xs sm:text-sm">
                      {sched.firstDoseAge[lang]}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-xs sm:text-sm">
                      {sched.boosterSchedule[lang]}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 max-w-xs">
                      {sched.notes[lang]}
                    </td>
                  </tr>
                );
              })}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-sm text-slate-500">
                    No schedules listed for this animal category yet. Consult our doctors for custom herd schedules.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

interface ArticlesSectionProps {
  articles: EducationalArticle[];
  lang: Language;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({ articles, lang }) => {
  const t = UI_COPY[lang];
  const [selectedArticle, setSelectedArticle] = useState<EducationalArticle | null>(null);

  const visible = articles.filter((a) => a.published);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-emerald-800 mb-1">
          <BookOpen className="w-5 h-5" />
          <span className="text-xs font-semibold">{t.navArticles}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.articlesTitle}</h2>
        <p className="text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
          {t.articlesSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visible.map((article) => (
          <article
            key={article.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="h-44 bg-slate-100 border-b border-slate-100 overflow-hidden">
                <img
                  src={article.imageUrl || '/src/assets/images/hero_veterinary_care_1797010143266.jpg'}
                  alt={article.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-500 mb-2">
                  <span className="font-medium text-emerald-800">{article.topic}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{article.authorName}</span>
                </p>
                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {article.title[lang]}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {article.summary[lang]}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() => setSelectedArticle(article)}
                className="w-full px-4 py-2 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors"
              >
                {t.readMore}
              </button>
            </div>
          </article>
        ))}
      </div>

      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs text-emerald-800 font-medium">
                  {selectedArticle.topic} · {selectedArticle.authorName}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  {selectedArticle.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {selectedArticle.body[lang]}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
