import React from 'react';
import { useTranslation } from 'react-i18next';
import { Check, X, Globe } from 'lucide-react';
import { useAppStore } from '../lib/store';
import type { LanguageCode } from '../types';

export const LanguageSelectorModal: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { language, setLanguage, isLangModalOpen, setIsLangModalOpen } = useAppStore();

  if (!isLangModalOpen) return null;

  const languages: { code: LanguageCode; name: string; native: string; desc: string }[] = [
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', desc: 'उत्तर और मध्य भारत' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', desc: 'ગુજરાત રાજ્ય' },
    { code: 'mr', name: 'Marathi', native: 'मराठी', desc: 'महाराष्ट्र राज्य' },
    { code: 'en', name: 'English', native: 'English', desc: 'All India Standard' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', desc: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', desc: 'পশ্চিমবঙ্গ ও ত্রিপুরা' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', desc: 'தமிழ்நாடு' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు', desc: 'ఆంధ్రప్రదేశ్ & తెలంగాణ' },
  ];

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    i18n.changeLanguage(code);
    localStorage.setItem('khetsathi_lang', code);
    setIsLangModalOpen(false);
  };

  return (
    <div className="fixed inset-0 max-w-[390px] mx-auto z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs p-3 animate-in fade-in duration-200">
      <div className="w-full max-w-[390px] bg-white rounded-t-3xl p-5 pb-7 shadow-2xl border-t border-[#E5EAE4] max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-250">
        <div className="flex items-center justify-between pb-3 border-b border-[#E5EAE4] mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#EBF3EE] text-[#1B5E3B] flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-black text-base text-[#1C2520]">Choose App Language</h3>
              <p className="text-[11px] text-[#68736C]">अपनी पसंदीदा भाषा चुनें</p>
            </div>
          </div>
          <button
            onClick={() => setIsLangModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-slate-100 text-[#68736C] touch-target cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {languages.map((item) => {
            const isSelected = language === item.code;
            return (
              <button
                key={item.code}
                onClick={() => handleSelect(item.code)}
                className={`touch-target flex flex-col justify-between p-3 rounded-2xl border transition-all text-left cursor-pointer ${
                  isSelected
                    ? 'border-[#1B5E3B] bg-[#EBF3EE] shadow-xs ring-1 ring-[#1B5E3B]'
                    : 'border-[#E5EAE4] bg-white hover:border-[#1B5E3B]/30 hover:bg-[#F6F8F4]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-extrabold text-base text-[#1C2520]">{item.native}</span>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-[#1B5E3B] text-white flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>
                <div className="mt-1">
                  <span className="text-[11px] font-bold text-[#68736C] block">{item.name}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
