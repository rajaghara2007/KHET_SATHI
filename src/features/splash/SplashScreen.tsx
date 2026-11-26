import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout } from 'lucide-react';

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    // Automatically transition to the Login screen (/welcome) after 2.5 seconds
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
      className="relative flex-1 w-full min-h-[100dvh] flex flex-col justify-between overflow-hidden cursor-pointer select-none bg-[#F2F7ED]"
    >
      {/* 1. Full-bleed background from the official user mockup */}
      <img
        src="/splash-bg.jpg"
        alt="KhetSathi Splash"
        onLoad={() => setImgLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover object-top z-0 pointer-events-none"
      />

      {/* 2. Top Status Bar placeholder matching 9:41 mockup */}
      <div className="relative z-10 w-full px-6 pt-3 flex items-center justify-between text-[#1C2520] font-semibold text-xs opacity-90">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          {/* Signal bars */}
          <span className="flex items-end gap-0.5 h-3">
            <span className="w-0.5 h-1 bg-[#1C2520] rounded-xs" />
            <span className="w-0.5 h-1.5 bg-[#1C2520] rounded-xs" />
            <span className="w-0.5 h-2 bg-[#1C2520] rounded-xs" />
            <span className="w-0.5 h-2.5 bg-[#1C2520] rounded-xs" />
          </span>
          {/* Wifi */}
          <span className="text-[10px]">📶</span>
          {/* Battery */}
          <div className="w-5 h-2.5 border border-[#1C2520] rounded-xs p-0.5 flex items-center">
            <div className="w-full h-full bg-[#1C2520] rounded-2xs" />
          </div>
        </div>
      </div>

      {/* 3. Middle Area - allows full visibility of the farmer looking at sunrise and "Grow Smarter Farm Better" */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-start pt-6">
        {/* If image takes a moment to load, crisp CSS/SVG backup rendered here */}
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

      {/* 4. Bottom Card with active rotating spinner & Powered by KhetSathi */}
      <div className="relative z-10 w-full pt-6 pb-6 px-4 flex flex-col items-center text-center">
        {/* Live Animated Conic Spinner matching mockup position */}
        <div className="relative w-11 h-11 flex items-center justify-center mb-2.5">
          <div className="w-10 h-10 rounded-full border-3 border-emerald-500/25 border-t-[#34D399] border-r-[#34D399] animate-spin" />
        </div>

        {/* Loading text with gentle pulse */}
        <span className="text-xs font-semibold text-white/95 tracking-wider mb-5 drop-shadow-xs">
          Loading...
        </span>

        {/* Footer */}
        <div className="flex items-center justify-center gap-2 text-[11px] text-white/70 font-medium mb-3">
          <span className="w-10 h-px bg-white/30" />
          <span className="flex items-center gap-1">
            Powered by <span className="text-[#A3C76D]">🍃</span> <strong className="text-white font-bold">KhetSathi</strong>
          </span>
          <span className="w-10 h-px bg-white/30" />
        </div>

        {/* iOS Home Indicator Bar */}
        <div className="w-32 h-1 bg-white/60 rounded-full mx-auto" />
      </div>
    </div>
  );
};
