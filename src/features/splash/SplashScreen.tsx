import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout } from 'lucide-react';

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    // Automatically transition to the Login screen (/welcome) after 2.6 seconds
    const timer = setTimeout(() => {
      navigate('/welcome');
    }, 2600);

    return () => clearTimeout(timer);
  }, [navigate]);

  const handleSkip = () => {
    navigate('/welcome');
  };

  return (
    <div
      onClick={handleSkip}
      className="relative flex-1 w-full min-h-[100dvh] flex flex-col justify-between overflow-hidden cursor-pointer select-none bg-[#0A3925]"
    >
      {/* 1. Full-bleed background from official mockup (cleaned: no static duplicate text) */}
      <img
        src="/splash-bg.jpg"
        alt="KhetSathi Splash"
        onLoad={() => setImgLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover object-top z-0 pointer-events-none"
      />

      {/* 2. Top spacer (mockup image already includes status bar & header) */}
      <div className="relative z-10 w-full h-12" />

      {/* 3. Middle Area - SVG fallback shown only while image is downloading */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-start pt-6">
        {!imgLoaded && (
          <div className="flex flex-col items-center text-center space-y-2 mt-4 animate-in fade-in">
            {/* Logo Icon */}
            <div className="relative w-20 h-20 flex items-center justify-center">
              <div className="absolute top-0 w-16 h-8 border-t-4 border-[#E9A23B] rounded-t-full" />
              <div className="w-14 h-14 rounded-2xl bg-[#1B5E3B] flex items-center justify-center text-white shadow-md">
                <Sprout className="w-8 h-8 text-[#A3C76D]" />
              </div>
            </div>

            <div className="flex items-center gap-0.5">
              <h1 className="text-3xl font-black text-[#14472C] tracking-tight">
                KhetSathi
              </h1>
              <span className="text-xs text-[#A3C76D] -mt-3 font-bold">🍃</span>
            </div>

            <p className="text-xs font-bold text-[#1C2520]">
              Smart Farming. Better Future.
            </p>
            <div className="w-24 h-1 border-b-2 border-[#E9A23B] rounded-full mx-auto" />
          </div>
        )}
      </div>

      {/* 4. Bottom Active Controls: Clean animated spinner & branding on pristine dark green card */}
      <div className="relative z-10 w-full pb-7 pt-2 px-4 flex flex-col items-center text-center">
        {/* Crisp animated rotating spinner */}
        <div className="relative w-10 h-10 flex items-center justify-center mb-2">
          <div className="w-9 h-9 rounded-full border-[3px] border-emerald-400/20 border-t-[#34D399] border-r-[#34D399] animate-spin" />
        </div>

        {/* Crisp Loading text */}
        <span className="text-[13px] font-semibold text-white/95 tracking-wide mb-4 drop-shadow-xs">
          Loading...
        </span>

        {/* Crisp Powered by KhetSathi footer */}
        <div className="flex items-center justify-center gap-2 text-[11px] text-white/75 font-medium mb-3">
          <span className="w-12 h-px bg-white/20" />
          <span className="flex items-center gap-1">
            Powered by <span className="text-[#A3C76D]">🍃</span> <strong className="text-white font-bold">KhetSathi</strong>
          </span>
          <span className="w-12 h-px bg-white/20" />
        </div>

        {/* Clean iOS / Android Home Indicator Bar */}
        <div className="w-32 h-1 bg-white/50 rounded-full mx-auto" />
      </div>
    </div>
  );
};
