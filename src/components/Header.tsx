import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Globe, Sprout } from 'lucide-react';
import { useAppStore } from '../lib/store';

export const Header: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { language, setIsLangModalOpen, selectedCrop } = useAppStore();

  const isRoot = location.pathname === '/' || location.pathname === '/dashboard';
  const isAuth = location.pathname === '/welcome' || location.pathname === '/language' || location.pathname === '/splash' || location.pathname === '/onboarding';

  const languageLabels: Record<string, string> = {
    en: 'English',
    hi: 'हिन्दी',
    gu: 'ગુજરાતી',
    mr: 'मराठी',
    pa: 'ਪੰਜਾਬੀ',
    bn: 'বাংলা',
    ta: 'தமிழ்',
    te: 'తెలుగు',
  };

  if (location.pathname === '/splash' || location.pathname === '/') return null;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5EAE4] px-4 py-2.5 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {!isRoot && !isAuth && (
          <button
            onClick={() => navigate(-1)}
            aria-label={t('common.back')}
            className="touch-target p-2 -ml-2 rounded-xl text-[#1C2520] hover:bg-[#F6F8F4] active:bg-[#EBF3EE] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
        )}
        <div
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2.5 cursor-pointer select-none group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#1B5E3B] flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
            <Sprout className="w-5 h-5 text-[#A3C76D]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-black text-base leading-tight text-[#14472C] tracking-tight">
                KhetSathi
              </h1>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-[#EBF3EE] text-[#1B5E3B] border border-[#1B5E3B]/20">
                PRO
              </span>
            </div>
            <p className="text-[10px] text-[#2E8B57] font-semibold -mt-0.5">
              {selectedCrop ? `${selectedCrop.names.en} Advisory` : 'AI Kisan Sahayak'}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => setIsLangModalOpen(true)}
        className="touch-target flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6F8F4] border border-[#E5EAE4] text-[#14472C] text-xs font-bold hover:bg-[#EBF3EE] active:bg-[#E8F5EE] transition-colors cursor-pointer shadow-2xs"
      >
        <Globe className="w-3.5 h-3.5 text-[#2E8B57]" />
        <span>{languageLabels[language] || 'English'}</span>
      </button>
    </header>
  );
};
