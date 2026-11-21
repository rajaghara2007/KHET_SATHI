import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button';
import { useAppStore } from '../../lib/store';
import type { LanguageCode } from '../../types';

export const LanguageScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { language, setLanguage } = useAppStore();

  const languages: { code: LanguageCode; name: string; native: string; subtitle: string }[] = [
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', subtitle: 'उत्तर व मध्य भारत' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', subtitle: 'ગુજરાત રાજ્ય' },
    { code: 'mr', name: 'Marathi', native: 'मराठी', subtitle: 'महाराष्ट्र राज्य' },
    { code: 'en', name: 'English', native: 'English', subtitle: 'Indian Agricultural Standard' },
  ];

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    i18n.changeLanguage(code);
    localStorage.setItem('khetsathi_lang', code);
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-white">
      <div className="pt-4">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          {t('lang_screen.title')}
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          {t('lang_screen.subtitle')}
        </p>

        <div className="grid grid-cols-1 gap-3.5 mt-6">
          {languages.map((item) => {
            const isSelected = language === item.code;
            return (
              <div
                key={item.code}
                onClick={() => handleSelect(item.code)}
                className={`touch-target cursor-pointer flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'border-emerald-700 bg-emerald-50/70 shadow-sm ring-1 ring-emerald-700'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-extrabold text-xl text-slate-900">{item.native}</span>
                    <span className="text-xs font-semibold text-slate-500">({item.name})</span>
                  </div>
                  <span className="text-xs text-slate-600 block mt-0.5">{item.subtitle}</span>
                </div>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-emerald-700 text-white' : 'border border-slate-300 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-6 pb-2">
        <Button
          variant="primary"
          size="lg"
          rightIcon={<ArrowRight className="w-5 h-5" />}
          onClick={() => navigate('/crops')}
          className="w-full"
        >
          {t('common.continue')}
        </Button>
      </div>
    </div>
  );
};
