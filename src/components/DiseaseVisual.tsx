import React, { useState } from 'react';
import { AnimalCategory, OrganSystem } from '../types/vet';

interface DiseaseVisualProps {
  imageUrl?: string;
  alt: string;
  organSystem: OrganSystem;
  primaryCategory: AnimalCategory;
  isUrgent?: boolean;
  isZoonotic?: boolean;
  className?: string;
}

const SYSTEM_PALETTE: Record<
  OrganSystem,
  { bgFrom: string; bgTo: string; stroke: string; accent: string }
> = {
  systemic: { bgFrom: '#ECFDF5', bgTo: '#E0F2FE', stroke: '#047857', accent: '#0284C7' },
  respiratory: { bgFrom: '#E0F2FE', bgTo: '#F0FDF4', stroke: '#0369A1', accent: '#059669' },
  digestive: { bgFrom: '#F0FDF4', bgTo: '#ECFEFF', stroke: '#15803D', accent: '#0284C7' },
  skin_hoof: { bgFrom: '#ECFDF5', bgTo: '#F8FAFC', stroke: '#047857', accent: '#0EA5E9' },
  reproductive_udder: { bgFrom: '#F0F9FF', bgTo: '#ECFDF5', stroke: '#0369A1', accent: '#10B981' },
  neurological: { bgFrom: '#F0F9FF', bgTo: '#F1F5F9', stroke: '#1D4ED8', accent: '#059669' },
  vector_blood: { bgFrom: '#FEF2F2', bgTo: '#F0F9FF', stroke: '#B91C1C', accent: '#0284C7' },
  parasitic: { bgFrom: '#F0FDF4', bgTo: '#F0F9FF', stroke: '#0F766E', accent: '#0369A1' },
  metabolic: { bgFrom: '#ECFEFF', bgTo: '#F0FDF4', stroke: '#0E7490', accent: '#059669' },
};

export const DiseaseVisual: React.FC<DiseaseVisualProps> = ({
  imageUrl,
  alt,
  organSystem,
  primaryCategory,
  className = 'h-48 w-full',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const palette = SYSTEM_PALETTE[organSystem] || SYSTEM_PALETTE.systemic;

  // Use crisp uploaded/custom URL if provided and not one of the generic category photos, or show real photo cleanly when present
  const showPhoto = Boolean(imageUrl && !imgFailed);

  return (
    <div
      className={`relative overflow-hidden bg-sky-50 border-b border-slate-100 ${className}`}
      style={{
        background: `linear-gradient(135deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
      }}
    >
      {showPhoto ? (
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center p-4">
          <svg
            viewBox="0 0 240 140"
            className="w-full h-full max-w-[220px]"
            role="img"
            aria-label={alt}
          >
            <defs>
              <pattern id={`grid-${organSystem}`} width="16" height="16" patternUnits="userSpaceOnUse">
                <path
                  d="M 16 0 L 0 0 0 16"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="0.5"
                  strokeOpacity="0.45"
                />
              </pattern>
            </defs>
            <rect width="240" height="140" rx="8" fill={`url(#grid-${organSystem})`} />
            {/* Medical Cross & System Diagram */}
            <circle cx="120" cy="70" r="44" fill="#FFFFFF" stroke={palette.stroke} strokeWidth="2" />
            <circle cx="120" cy="70" r="36" fill="none" stroke={palette.accent} strokeWidth="1" strokeDasharray="3 3" />
            {organSystem === 'respiratory' && (
              <g stroke={palette.stroke} strokeWidth="2.2" fill="none" strokeLinecap="round">
                <path d="M120 44 v18" />
                <path d="M120 62 c-10 4 -18 14 -18 24 c0 6 5 10 11 10 c4 0 7-4 7-10 v-24z" fill="#E0F2FE" />
                <path d="M120 62 c10 4 18 14 18 24 c0 6 -5 10 -11 10 c-4 0 -7-4 -7-10 v-24z" fill="#E0F2FE" />
              </g>
            )}
            {organSystem === 'digestive' && (
              <g stroke={palette.stroke} strokeWidth="2.2" fill="#ECFDF5" strokeLinecap="round">
                <path d="M104 52 c0-8 16-10 24-2 c8 8 14 22 4 34 c-8 8 -24 6 -28-6 c-4-10 0-18 0-26z" />
                <path d="M112 72 c6 4 14 2 16-4" fill="none" stroke={palette.accent} />
              </g>
            )}
            {organSystem === 'vector_blood' && (
              <g>
                <path
                  d="M120 42 C120 42 100 66 100 79 C100 90 109 98 120 98 C131 98 140 90 140 79 C140 66 120 42 120 42 Z"
                  fill="#FEE2E2"
                  stroke="#B91C1C"
                  strokeWidth="2"
                />
                <path d="M114 78 h12 M120 72 v12" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round" />
              </g>
            )}
            {organSystem === 'neurological' && (
              <g stroke={palette.stroke} strokeWidth="2" fill="#EFF6FF">
                <ellipse cx="120" cy="68" rx="22" ry="17" />
                <path d="M105 68 c5-6 12-6 15 0 c3 6 10 6 15 0" fill="none" stroke={palette.accent} />
                <path d="M120 85 v14" strokeLinecap="round" />
              </g>
            )}
            {organSystem === 'reproductive_udder' && (
              <g stroke={palette.stroke} strokeWidth="2" fill="#F0FDF4">
                <path d="M98 56 h44 c0 18-10 26-22 26 s-22-8-22-26z" />
                <path d="M108 80 v12 M132 80 v12" strokeLinecap="round" />
              </g>
            )}
            {organSystem !== 'respiratory' &&
              organSystem !== 'digestive' &&
              organSystem !== 'vector_blood' &&
              organSystem !== 'neurological' &&
              organSystem !== 'reproductive_udder' && (
                <g stroke={palette.stroke} strokeWidth="2.5" strokeLinecap="round">
                  <rect x="115" y="50" width="10" height="40" rx="2" fill={palette.stroke} stroke="none" />
                  <rect x="100" y="65" width="40" height="10" rx="2" fill={palette.stroke} stroke="none" />
                </g>
              )}
            <text
              x="120"
              y="128"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#475569"
              style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}
            >
              {primaryCategory}
            </text>
          </svg>
        </div>
      )}
    </div>
  );
};
