import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Globe, Sprout } from 'lucide-react';
import { useAppStore } from '../lib/store';

export const Header: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { language, setIsLangModalOpen } = useAppStore();

  const isRoot = location.pathname === '/' || location.pathname === '/dashboard';
  const isAuth = location.pathname === '/welcome';

  const languageLabels: Record<string, string> = {
    en: 'English',
    hi: 'हिन्दी',
    gu: 'ગુજરાતી',
    mr: 'मराठी',
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {!isRoot && !isAuth && (
          <button
            onClick={() => navigate(-1)}
            aria-label={t('common.back')}
            className="touch-target p-2 -ml-2 rounded-lg text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        <div 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-700 flex items-center justify-center text-white shadow-xs">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg leading-tight text-emerald-900 tracking-tight">
              {t('app_name')}
            </h1>
            <p className="text-[10px] text-emerald-700 font-medium -mt-0.5">
              AI Kisan Sahayak
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => setIsLangModalOpen(true)}
        className="touch-target flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 active:bg-emerald-200 transition-colors"
      >
        <Globe className="w-3.5 h-3.5 text-emerald-700" />
        <span>{languageLabels[language] || 'Language'}</span>
      </button>
    </header>
  );
};
