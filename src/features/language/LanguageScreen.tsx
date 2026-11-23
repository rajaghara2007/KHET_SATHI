import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, Globe } from 'lucide-react';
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
    { code: 'en', name: 'English', native: 'English', subtitle: 'All India Agricultural Standard' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', subtitle: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', subtitle: 'পশ্চিমবঙ্গ ও ত্রিপুরা' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', subtitle: 'தமிழ்நாடு' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు', subtitle: 'ఆంధ్రప్రదేశ్ & తెలంగాణ' },
  ];

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    i18n.changeLanguage(code);
    localStorage.setItem('khetsathi_lang', code);
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-[#F6F8F4] min-h-[100dvh]">
      <div className="pt-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-xl bg-[#EBF3EE] text-[#1B5E3B] flex items-center justify-center font-bold">
            <Globe className="w-4 h-4" />
          </div>
          <span className="text-xs font-black tracking-wider text-[#1B5E3B] uppercase">
            Language Settings / भाषा
          </span>
        </div>

        <h2 className="text-2xl font-black text-[#1C2520] tracking-tight">
          Choose Your Language
        </h2>
        <p className="text-xs text-[#68736C] font-medium mt-1">
          अपनी पसंदीदा भाषा चुनें • Select preferred language for advice
        </p>

        <div className="grid grid-cols-2 gap-2.5 mt-5">
          {languages.map((item) => {
            const isSelected = language === item.code;
            return (
              <div
                key={item.code}
                onClick={() => handleSelect(item.code)}
                className={`touch-target cursor-pointer flex flex-col justify-between p-3.5 rounded-2xl border transition-all ${
                  isSelected
                    ? 'border-[#1B5E3B] bg-[#EBF3EE] shadow-sm ring-1 ring-[#1B5E3B]'
                    : 'border-[#E5EAE4] bg-white hover:border-[#1B5E3B]/30 hover:bg-[#F4F8EE]/50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-black text-lg text-[#1C2520]">{item.native}</span>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-[#1B5E3B] text-white' : 'border border-[#E5EAE4] bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>

                <div className="mt-2">
                  <span className="text-[11px] font-bold text-[#68736C] block">{item.name}</span>
                  <span className="text-[10px] text-[#68736C]/80 block truncate">{item.subtitle}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-6 pb-4">
        <Button
          variant="primary"
          size="lg"
          rightIcon={<ArrowRight className="w-5 h-5 stroke-[2.5]" />}
          onClick={() => navigate('/dashboard')}
          className="w-full font-black text-sm shadow-md"
        >
          CONTINUE / आगे बढ़ें
        </Button>
      </div>
    </div>
  );
};
