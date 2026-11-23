import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Sparkles, FolderArchive, ArrowRight, ChevronRight, Check } from 'lucide-react';
import { Button } from '../../components/Button';

export const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: 'Diagnose Crop Diseases Instantly',
      subtitle: 'फसल रोगों की त्वरित पहचान',
      desc: 'Snap a photo or ask in your voice. AI detects pests, blights, and deficiencies with high scientific confidence.',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=600&q=80',
      icon: Camera,
      badge: 'Vision & Multilingual AI',
    },
    {
      title: 'Get ICAR-Grounded Practical Advice',
      subtitle: 'वैज्ञानिक एवं व्यावहारिक समाधान',
      desc: 'Receive tailored organic and chemical interventions, dosages, weather cautions, and preventative advice.',
      image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80',
      icon: Sparkles,
      badge: 'ICAR Standardized Guidance',
    },
    {
      title: 'Farm Records & Loss Claim Evidence',
      subtitle: 'खेत रिकॉर्ड और नुकसान दस्तावेज',
      desc: 'Track plot cycles, sowing dates, and generate instant official PDF reports for crop damage insurance claims.',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
      icon: FolderArchive,
      badge: 'Instant PDF Export',
    },
  ];

  const current = steps[step]!;

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      navigate('/welcome');
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-[#F6F8F4] min-h-[100dvh]">
      {/* Top Header & Skip */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs font-black tracking-wider text-[#1B5E3B] uppercase">
          KhetSathi Setup
        </span>
        <button
          onClick={() => navigate('/welcome')}
          className="text-xs font-bold text-[#68736C] hover:text-[#1C2520] cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Main Slide Card */}
      <div className="my-auto space-y-5">
        <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#E5EAE4] aspect-4/3 bg-slate-100">
          <img
            src={current.image}
            alt={current.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-extrabold text-[#1B5E3B] flex items-center gap-1.5 shadow-xs">
            <current.icon className="w-3.5 h-3.5 text-[#2E8B57]" />
            <span>{current.badge}</span>
          </div>

          <div className="absolute bottom-3 left-4 right-4 text-white">
            <span className="text-[11px] font-bold text-[#A3C76D] block">
              {current.subtitle}
            </span>
            <h2 className="text-lg font-black leading-snug">
              {current.title}
            </h2>
          </div>
        </div>

        <p className="text-xs text-[#68736C] text-center leading-relaxed px-2 font-medium">
          {current.desc}
        </p>

        {/* Step dots */}
        <div className="flex justify-center items-center gap-2 pt-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === step ? 'w-7 bg-[#1B5E3B]' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5 pb-4">
        <Button
          variant="primary"
          size="lg"
          onClick={handleNext}
          rightIcon={<ChevronRight className="w-5 h-5 stroke-[2.5]" />}
          className="w-full font-black text-sm shadow-md"
        >
          {step === steps.length - 1 ? 'GET STARTED / शुरू करें' : 'NEXT / आगे बढ़ें'}
        </Button>
      </div>
    </div>
  );
};
