import React from 'react';
import { useTranslation } from 'react-i18next';
import { Check, X } from 'lucide-react';
import { useAppStore } from '../lib/store';
import type { LanguageCode } from '../types';

export const LanguageSelectorModal: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { language, setLanguage, isLangModalOpen, setIsLangModalOpen } = useAppStore();

  if (!isLangModalOpen) return null;

  const languages: { code: LanguageCode; name: string; native: string; desc: string }[] = [
    { code: 'en', name: 'English', native: 'English', desc: 'Indian Agricultural Standard' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', desc: 'उत्तर और मध्य भारत' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', desc: 'ગુજરાત રાજ્ય' },
    { code: 'mr', name: 'Marathi', native: 'मराठी', desc: 'महाराष्ट्र राज्य' },
  ];

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    i18n.changeLanguage(code);
    localStorage.setItem('khetsathi_lang', code);
    setIsLangModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border border-slate-100">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div>
            <h3 className="font-bold text-lg text-slate-900">{t('lang_screen.title')}</h3>
            <p className="text-xs text-slate-500">{t('lang_screen.subtitle')}</p>
          </div>
          <button
            onClick={() => setIsLangModalOpen(false)}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 touch-target"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {languages.map((item) => {
            const isSelected = language === item.code;
            return (
              <button
                key={item.code}
                onClick={() => handleSelect(item.code)}
                className={`w-full touch-target flex items-center justify-between p-3.5 rounded-2xl border transition-all text-left ${
                  isSelected
                    ? 'border-emerald-700 bg-emerald-50/80 shadow-xs ring-1 ring-emerald-700'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base text-slate-900">{item.native}</span>
                    <span className="text-xs text-slate-500">({item.name})</span>
                  </div>
                  <span className="text-xs text-slate-600 block mt-0.5">{item.desc}</span>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 rounded-full bg-emerald-700 text-white flex items-center justify-center">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
