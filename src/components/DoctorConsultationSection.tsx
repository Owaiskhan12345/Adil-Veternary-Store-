import React, { useState } from 'react';
import { Phone, MessageCircle, CheckCircle2, LogIn } from 'lucide-react';
import { User } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { DOCTORS, UI_COPY } from '../data/translations';
import { Language } from '../types/vet';
import {
  db,
  buildInquiryFirestorePayload,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';

interface DoctorConsultationSectionProps {
  lang: Language;
  diseaseName?: string;
  diseaseId?: string;
  user: User | null;
  onSignIn: () => void;
}

export const DoctorConsultationSection: React.FC<DoctorConsultationSectionProps> = ({
  lang,
  diseaseName,
  diseaseId = 'general',
  user,
  onSignIn,
}) => {
  const t = UI_COPY[lang];
  const [farmerName, setFarmerName] = useState(user?.displayName || '');
  const [phone, setPhone] = useState('');
  const [animalType, setAnimalType] = useState('Cattle');
  const [message, setMessage] = useState(
    diseaseName ? `Consultation inquiry regarding ${diseaseName}` : ''
  );
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const [formError, setFormError] = useState('');

  const buildWhatsAppLink = (whatsappNum: string, docName: string) => {
    const topic = diseaseName
      ? `Assalam-o-Alaikum ${docName}, I would like veterinary consultation regarding "${diseaseName}" from Adil Veterinary Store.`
      : `Assalam-o-Alaikum ${docName}, I would like a veterinary consultation inquiry via Adil Veterinary Store.`;
    return `https://wa.me/${whatsappNum}?text=${encodeURIComponent(topic)}`;
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmittedOk(false);

    if (!user) return;
    if (farmerName.trim().length < 2 || phone.trim().length < 7 || message.trim().length < 5) {
      setFormError('Please enter your name, valid phone number, and case details.');
      return;
    }

    setSubmitting(true);
    const inquiryId = `inq-${Date.now()}`;
    const path = `inquiries/${inquiryId}`;
    try {
      const payload = buildInquiryFirestorePayload({
        id: inquiryId,
        ownerId: user.uid,
        farmerName,
        phone,
        animalType,
        diseaseId,
        message,
      });
      await setDoc(doc(db, 'inquiries', inquiryId), payload);
      setSubmittedOk(true);
      setMessage('');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="consult-doctors-heading"
      className="bg-sky-50/70 border border-sky-200 rounded-xl p-6 sm:p-8 mt-10"
    >
      <div className="max-w-3xl mb-6">
        <p className="text-xs font-semibold tracking-wide text-sky-800 mb-1">
          {t.brand}
        </p>
        <h2
          id="consult-doctors-heading"
          className="text-2xl font-bold text-slate-900 text-balance"
        >
          {t.consultTitle}
        </h2>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          {t.consultSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DOCTORS.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {doctor.name[lang]}
              </h3>
              <p className="text-sm text-slate-600 mt-1">{doctor.role[lang]}</p>

              <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">{t.phoneLabel}:</span>
                  <span className="font-mono-tabular font-semibold text-slate-900" dir="ltr">
                    {doctor.phoneDisplay}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">{t.whatsappLabel}:</span>
                  <span className="text-emerald-700 font-medium">
                    {t.whatsappCta}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink(doctor.whatsappNumber, doctor.name.en)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.whatsappCta}</span>
              </a>

              <a
                href={`tel:${doctor.phoneTel}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-sky-900 bg-sky-100 border border-sky-200 rounded-lg hover:bg-sky-200/70 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{t.callCta}</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Optional Tracked Case Inquiry (Firestore-persisted when signed in) */}
      <div className="mt-6 bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {t.inquiryFormTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{t.inquirySignInHint}</p>
          </div>
          {!user && (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
            >
              <LogIn className="w-4 h-4" />
              <span>{t.signInGoogle}</span>
            </button>
          )}
        </div>

        {user && (
          <form onSubmit={handleSubmitInquiry} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              required
              maxLength={100}
              value={farmerName}
              onChange={(e) => setFarmerName(e.target.value)}
              placeholder="Your Name"
              className="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <input
              type="tel"
              required
              maxLength={24}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone / WhatsApp (e.g. 03001234567)"
              className="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <select
              value={animalType}
              onChange={(e) => setAnimalType(e.target.value)}
              className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="Cattle">Cattle</option>
              <option value="Buffalo">Buffalo</option>
              <option value="Goat">Goat</option>
              <option value="Sheep">Sheep</option>
              <option value="Poultry">Poultry</option>
              <option value="Horse">Horse</option>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Calf">Calf / Young Animal</option>
            </select>
            <textarea
              required
              maxLength={1500}
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe animal age, symptoms, duration, and fever status..."
              className="sm:col-span-2 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <div className="flex items-end">
              <button
                type="submit"
                disabled={submitting}
                className="w-full px-4 py-2.5 text-sm font-medium text-white bg-sky-700 rounded-lg hover:bg-sky-800 disabled:opacity-50 transition-colors"
              >
                {submitting ? 'Saving...' : 'Save Case Inquiry'}
              </button>
            </div>
            {formError && (
              <p className="sm:col-span-3 text-xs text-rose-700">{formError}</p>
            )}
            {submittedOk && (
              <p className="sm:col-span-3 text-xs text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Case inquiry saved permanently. For urgent symptoms, also message Dr. Mirrahman or Dr. Abdul Mussavir on WhatsApp above.</span>
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};
