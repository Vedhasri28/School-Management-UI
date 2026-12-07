import React from 'react';
import { MasteryStatus, MealStatus } from '../../types';

export const BrandLeafMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <rect width="40" height="40" rx="12" fill="#C86446" />
    <path
      d="M20 30V18M20 18C20 12.5 25 9.5 29.5 10C29.5 15.5 26 20 20 18ZM20 21C20 16 15.5 13 10.5 13.5C10.5 18.5 14 22.5 20 21Z"
      stroke="#FAF7F2"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="30" r="1.8" fill="#F4EFE6" />
  </svg>
);

export const MontessoriPhotoArt: React.FC<{
  theme: 'wood' | 'garden' | 'art' | 'beads' | 'reading' | 'sports';
  className?: string;
  isVideo?: boolean;
}> = ({ theme, className = 'h-36 w-full', isVideo }) => {
  const palettes = {
    wood: { bg: 'from-[#F5E8D7] via-[#EFE0CC] to-[#E4CFB4]', accent1: '#C86446', accent2: '#4A7C59', label: 'Practical Life · Wooden Tray' },
    garden: { bg: 'from-[#E4F0E6] via-[#D6E8D9] to-[#C2DEC7]', accent1: '#4A7C59', accent2: '#D99B26', label: 'Botany & Kitchen Garden' },
    art: { bg: 'from-[#FBF0DC] via-[#F6E2C0] to-[#EED3A7]', accent1: '#D99B26', accent2: '#C86446', label: 'Natural Pigment Arts' },
    beads: { bg: 'from-[#F8EAE4] via-[#F2DCD3] to-[#E8C8BB]', accent1: '#C86446', accent2: '#D99B26', label: 'Sensorial Pink Tower & Beads' },
    reading: { bg: 'from-[#E7EFF4] via-[#D9E6EE] to-[#C6DAE6]', accent1: '#3B7A9E', accent2: '#C86446', label: 'Bilingual Story Circle' },
    sports: { bg: 'from-[#EEF3E4] via-[#E1EBD1] to-[#D2E2BC]', accent1: '#4A7C59', accent2: '#C86446', label: 'Outdoor Movement' },
  };
  const p = palettes[theme];

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${p.bg} flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 280 140" className="w-full h-full object-cover opacity-90" preserveAspectRatio="xMidYMid slice">
        <circle cx="235" cy="28" r="46" fill={p.accent2} opacity="0.16" />
        <circle cx="42" cy="118" r="54" fill={p.accent1} opacity="0.14" />
        {theme === 'wood' && (
          <g>
            <rect x="65" y="72" width="150" height="14" rx="7" fill="#B5835A" />
            <rect x="92" y="42" width="32" height="30" rx="6" fill="#FAF7F2" stroke="#9C6B43" strokeWidth="2.5" />
            <path d="M124 48 C134 48 134 62 124 62" stroke="#9C6B43" strokeWidth="2.5" fill="none" />
            <path d="M97 56 Q108 50 119 56 L119 69 L97 69 Z" fill="#63A5C9" opacity="0.55" />
            <rect x="150" y="46" width="28" height="26" rx="5" fill="#FAF7F2" stroke="#9C6B43" strokeWidth="2.5" />
            <path d="M155 60 Q164 56 173 60 L173 69 L155 69 Z" fill="#63A5C9" opacity="0.55" />
          </g>
        )}
        {theme === 'beads' && (
          <g>
            <rect x="122" y="24" width="18" height="16" rx="3" fill="#D87D6A" />
            <rect x="114" y="42" width="34" height="18" rx="3" fill="#CE6D58" />
            <rect x="104" y="62" width="54" height="20" rx="4" fill="#C86446" />
            <rect x="92" y="84" width="78" height="22" rx="4" fill="#B25236" />
            <circle cx="204" cy="76" r="9" fill="#D99B26" />
            <circle cx="204" cy="96" r="9" fill="#D99B26" />
            <circle cx="224" cy="96" r="9" fill="#D99B26" />
          </g>
        )}
        {theme === 'garden' && (
          <g>
            <path d="M70 110 Q140 85 210 110 Z" fill="#7D5A3C" opacity="0.4" />
            <path d="M140 105 V52" stroke="#4A7C59" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="122" cy="68" rx="20" ry="11" transform="rotate(-24 122 68)" fill="#4A7C59" />
            <ellipse cx="158" cy="64" rx="20" ry="11" transform="rotate(24 158 64)" fill="#5C946D" />
            <circle cx="140" cy="44" r="12" fill="#D99B26" />
          </g>
        )}
        {theme === 'art' && (
          <g>
            <rect x="86" y="26" width="108" height="78" rx="10" fill="#FAF7F2" stroke="#D1C1AA" strokeWidth="2.5" />
            <path d="M100 84 Q122 44 148 68 T182 48" stroke="#C86446" strokeWidth="6" strokeLinecap="round" fill="none" />
            <circle cx="118" cy="48" r="10" fill="#D99B26" opacity="0.85" />
            <circle cx="164" cy="78" r="9" fill="#4A7C59" opacity="0.8" />
          </g>
        )}
        {theme === 'reading' && (
          <g>
            <path d="M84 44 C108 38 128 42 140 50 C152 42 172 38 196 44 V102 C172 96 152 100 140 108 C128 100 108 96 84 102 Z" fill="#FAF7F2" stroke="#3B7A9E" strokeWidth="2.5" />
            <line x1="140" y1="50" x2="140" y2="108" stroke="#3B7A9E" strokeWidth="2" />
            <text x="102" y="78" fill="#C86446" fontSize="18" fontWeight="700">அ</text>
            <text x="158" y="78" fill="#3B7A9E" fontSize="18" fontWeight="700">Aa</text>
          </g>
        )}
        {theme === 'sports' && (
          <g>
            <rect x="64" y="88" width="152" height="12" rx="6" fill="#A6754B" />
            <rect x="84" y="100" width="14" height="16" rx="3" fill="#8C5E38" />
            <rect x="182" y="100" width="14" height="16" rx="3" fill="#8C5E38" />
            <circle cx="140" cy="46" r="14" fill="#C86446" />
            <path d="M140 60 L140 86 M120 72 L160 68" stroke="#2C241E" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}
      </svg>
      {isVideo && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#2C241E]/20">
          <div className="w-12 h-12 rounded-full bg-white/95 shadow-lg flex items-center justify-center">
            <div className="w-0 h-0 border-y-[7px] border-y-transparent border-l-[12px] border-l-[#C86446] ml-1" />
          </div>
        </div>
      )}
      <span className="absolute bottom-2 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/85 text-[#2C241E] backdrop-blur-xs">
        {p.label}
      </span>
    </div>
  );
};

export const MasteryBadge: React.FC<{ status: MasteryStatus; label?: string; interactive?: boolean }> = ({
  status,
  label,
  interactive,
}) => {
  const styles: Record<MasteryStatus, string> = {
    Introduced: 'bg-[#EBF4F9] text-[#2F6686] border-[#C5DFEE]',
    Practicing: 'bg-[#FDF5E2] text-[#A46B0E] border-[#F0D69A]',
    Mastered: 'bg-[#E9F4EC] text-[#326141] border-[#BCDCC4]',
  };
  const dot: Record<MasteryStatus, string> = {
    Introduced: 'bg-[#3B7A9E]',
    Practicing: 'bg-[#D99B26]',
    Mastered: 'bg-[#4A7C59]',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${styles[status]} ${
        interactive ? 'cursor-pointer active:scale-95 transition-transform shadow-xs' : ''
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${dot[status]}`} />
      {label || status}
    </span>
  );
};

export const MealBadge: React.FC<{ meal: MealStatus; label?: string }> = ({ meal, label }) => {
  const styles: Record<MealStatus, string> = {
    'Ate well': 'bg-[#E9F4EC] text-[#326141]',
    Partially: 'bg-[#FDF5E2] text-[#A46B0E]',
    'Not much': 'bg-[#FCECE9] text-[#B34331]',
  };
  const emoji: Record<MealStatus, string> = {
    'Ate well': '🥣',
    Partially: '🥄',
    'Not much': '🍃',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${styles[meal]}`}>
      <span>{emoji[meal]}</span>
      <span>{label || meal}</span>
    </span>
  );
};
