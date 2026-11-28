import React from 'react';

export type PhotoTone = 'banana' | 'field' | 'leaf' | 'soil' | 'farmer' | 'disease';

export interface PhotoProps {
  tone?: PhotoTone;
  className?: string;
  rounded?: 'card' | '14' | 'full' | 'none';
  alt?: string;
}

export const Photo: React.FC<PhotoProps> = ({
  tone = 'banana',
  className = 'w-full h-full',
  rounded = 'card',
  alt = 'Agricultural visual',
}) => {
  const roundedClass = {
    card: 'rounded-card',
    '14': 'rounded-14',
    full: 'rounded-full',
    none: 'rounded-none',
  }[rounded];

  // Inline SVG visual tailored for each agricultural tone
  const renderGraphic = () => {
    switch (tone) {
      case 'banana':
        return (
          <div className={`relative w-full h-full bg-gradient-to-br from-[#FFF5C0] via-[#FCE38A] to-[#F5C83B] flex items-center justify-center overflow-hidden ${roundedClass}`}>
            <svg viewBox="0 0 100 100" className="w-4/5 h-4/5 text-[#B48400]" fill="currentColor" opacity="0.85">
              {/* Stylized Banana Bunch Vector */}
              <path d="M48,15 C52,15 54,22 52,30 C58,35 68,48 64,68 C60,85 45,90 38,90 C36,90 35,88 36,86 C40,82 52,75 54,62 C56,50 48,38 44,30 C42,24 45,15 48,15 Z" />
              <path d="M38,22 C42,22 46,28 44,36 C50,42 58,56 52,74 C47,88 35,92 30,92 C28,92 27,90 28,88 C32,84 42,78 44,66 C46,55 40,44 35,36 C33,30 35,22 38,22 Z" opacity="0.7" />
              <path d="M58,26 C62,28 65,34 62,42 C67,48 74,62 68,78 C63,90 52,94 48,94 C46,94 45,92 46,90 C50,86 58,80 60,68 C62,58 56,48 52,42 C50,36 54,28 58,26 Z" opacity="0.5" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-t from-forest/20 to-transparent pointer-events-none" />
          </div>
        );

      case 'leaf':
        return (
          <div className={`relative w-full h-full bg-gradient-to-br from-[#E6F4EA] via-[#BFE6CC] to-[#7ED957] flex items-center justify-center overflow-hidden ${roundedClass}`}>
            <svg viewBox="0 0 100 100" className="w-4/5 h-4/5 text-forest" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.75">
              {/* Broad Tropical Banana Leaf Vector */}
              <path d="M50,90 Q48,45 80,15 C50,25 20,45 50,90 Z" fill="currentColor" fillOpacity="0.4" />
              <line x1="50" y1="90" x2="78" y2="17" strokeWidth="3" />
              <line x1="53" y1="75" x2="68" y2="60" />
              <line x1="50" y1="70" x2="35" y2="58" />
              <line x1="57" y1="60" x2="74" y2="45" />
              <line x1="53" y1="50" x2="38" y2="40" />
              <line x1="63" y1="42" x2="76" y2="30" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-t from-forest/15 to-transparent pointer-events-none" />
          </div>
        );

      case 'field':
        return (
          <div className={`relative w-full h-full bg-gradient-to-br from-[#E2F0D9] via-[#C5E1A5] to-[#1E7A56] flex items-center justify-center overflow-hidden ${roundedClass}`}>
            <svg viewBox="0 0 100 100" className="w-full h-full text-forest" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.65">
              {/* Agricultural Farm Furrow Lines & Hills */}
              <path d="M0,60 Q50,40 100,55 L100,100 L0,100 Z" fill="currentColor" fillOpacity="0.3" />
              <path d="M10,100 Q45,65 100,75" strokeWidth="2.5" />
              <path d="M25,100 Q55,70 100,80" strokeWidth="2" />
              <path d="M45,100 Q70,75 100,85" strokeWidth="1.5" />
              <circle cx="80" cy="30" r="12" fill="#F5C83B" opacity="0.8" stroke="none" />
            </svg>
          </div>
        );

      case 'soil':
        return (
          <div className={`relative w-full h-full bg-gradient-to-br from-[#EFEBE9] via-[#D7CCC8] to-[#8D6E63] flex items-center justify-center overflow-hidden ${roundedClass}`}>
            <svg viewBox="0 0 100 100" className="w-4/5 h-4/5 text-[#4E342E]" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.7">
              {/* Soil Layers and Seedling */}
              <path d="M0,70 Q50,65 100,72 L100,100 L0,100 Z" fill="currentColor" fillOpacity="0.4" />
              <path d="M50,70 Q50,45 50,30" strokeWidth="3" />
              <path d="M50,40 C65,30 65,20 50,22 C35,20 35,30 50,40 Z" fill="#7ED957" />
              <circle cx="35" cy="85" r="2" fill="currentColor" />
              <circle cx="65" cy="80" r="3" fill="currentColor" />
              <circle cx="50" cy="92" r="2.5" fill="currentColor" />
            </svg>
          </div>
        );

      case 'farmer':
        return (
          <div className={`relative w-full h-full bg-gradient-to-br from-[#E6F4EA] via-[#CCE8D4] to-[#1E7A56] flex items-center justify-center overflow-hidden ${roundedClass}`}>
            <svg viewBox="0 0 100 100" className="w-4/5 h-4/5 text-forest" fill="currentColor" opacity="0.8">
              {/* Indian Farmer Silhouette with Turban */}
              <circle cx="50" cy="32" r="14" />
              <path d="M35,28 C35,16 65,16 65,28 C68,26 70,22 64,18 C58,14 42,14 36,18 C30,22 32,26 35,28 Z" opacity="0.9" />
              <path d="M22,78 C22,58 35,52 50,52 C65,52 78,58 78,78 L78,92 L22,92 Z" />
              <line x1="72" y1="42" x2="30" y2="88" stroke="#F5C83B" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </div>
        );

      case 'disease':
        return (
          <div className={`relative w-full h-full bg-gradient-to-br from-[#FEF3C7] via-[#FDE68A] to-[#DC2626]/20 flex items-center justify-center overflow-hidden ${roundedClass}`}>
            <svg viewBox="0 0 100 100" className="w-4/5 h-4/5 text-forest" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8">
              {/* Banana Leaf with Sigatoka Necrotic Spots */}
              <path d="M50,90 Q48,45 80,15 C50,25 20,45 50,90 Z" fill="#7ED957" fillOpacity="0.4" />
              <line x1="50" y1="90" x2="78" y2="17" strokeWidth="2.5" />
              {/* Necrotic Disease Spots */}
              <ellipse cx="60" cy="45" rx="6" ry="3" fill="#DC2626" opacity="0.85" stroke="none" />
              <ellipse cx="44" cy="62" rx="7" ry="2.5" fill="#991B1B" opacity="0.8" stroke="none" />
              <ellipse cx="65" cy="30" rx="4" ry="2" fill="#B45309" opacity="0.9" stroke="none" />
              <ellipse cx="38" cy="72" rx="5" ry="2" fill="#DC2626" opacity="0.75" stroke="none" />
            </svg>
            <div className="absolute top-1 left-1.5 px-1.5 py-0.5 rounded-sm bg-tint-danger text-[#C53030] text-[8px] font-black uppercase">
              AI Symptom
            </div>
          </div>
        );
    }
  };

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative inline-block select-none shrink-0 overflow-hidden ${roundedClass} ${className}`}
    >
      {renderGraphic()}
    </div>
  );
};
