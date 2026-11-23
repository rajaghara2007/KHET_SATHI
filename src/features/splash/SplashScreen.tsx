import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, Sparkles, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../../lib/store';

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();
  const { userProfile } = useAppStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (userProfile) {
        navigate('/dashboard');
      } else {
        navigate('/onboarding');
      }
    }, 2200);
    return () => clearTimeout(timer);
  }, [navigate, userProfile]);

  return (
    <div className="flex-1 flex flex-col justify-between items-center p-8 bg-gradient-to-b from-[#14472C] via-[#1B5E3B] to-[#0F3521] text-white min-h-[100dvh]">
      <div className="w-full flex justify-end">
        <span className="text-[11px] font-bold tracking-widest text-[#A3C76D] uppercase">
          Buildathon 2026
        </span>
      </div>

      <div className="flex flex-col items-center text-center space-y-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl animate-pulse-gentle">
            <Sprout className="w-14 h-14 text-[#A3C76D] stroke-[2.2]" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#A3C76D] text-[#14472C] flex items-center justify-center font-black shadow-md">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight text-white">
            KhetSathi
          </h1>
          <p className="text-sm font-semibold text-[#A3C76D]">
            AI Kisan Sahayak • Smart Farming Assistant
          </p>
          <p className="text-xs text-white/70 max-w-xs mx-auto leading-relaxed pt-1">
            Multilingual agricultural intelligence for farmers across India
          </p>
        </div>
      </div>

      <div className="w-full max-w-xs space-y-4 text-center">
        {/* Subtle loader bar */}
        <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-[#A3C76D] rounded-full animate-[shimmer_1.8s_infinite] w-2/3" />
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-white/60">
          <ShieldCheck className="w-3.5 h-3.5 text-[#A3C76D]" />
          <span>ICAR-Grounded & Cloud-Synchronized</span>
        </div>
      </div>
    </div>
  );
};
