import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Photo, ProgressBar, Badge } from '../components';
import { mockPlots, Plot } from '../data/mock';
import {
  ArrowLeft,
  Zap,
  ZapOff,
  Info,
  ChevronDown,
  Layers,
  Image as ImageIcon,
  Sparkles,
  Scan,
  X,
  Check,
} from 'lucide-react';

export const ScanPage: React.FC = () => {
  const navigate = useNavigate();
  const [isFlashOn, setIsFlashOn] = useState<boolean>(false);
  const [isMultiLeaf, setIsMultiLeaf] = useState<boolean>(false);
  const [selectedPlot, setSelectedPlot] = useState<Plot>(mockPlots[0]);
  const [isSheetOpen, setIsSheetOpen] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisProgress, setAnalysisProgress] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Shutter action triggering 1.5s analysis overlay
  const handleShutterClick = () => {
    if (isAnalyzing) return;
    setIsAnalyzing(true);
    setAnalysisProgress(15);

    const step1 = setTimeout(() => setAnalysisProgress(45), 350);
    const step2 = setTimeout(() => setAnalysisProgress(75), 750);
    const step3 = setTimeout(() => setAnalysisProgress(95), 1150);
    const stepDone = setTimeout(() => {
      setAnalysisProgress(100);
      navigate('/diagnosis');
    }, 1500);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
      clearTimeout(stepDone);
    };
  };

  return (
    <div className="relative w-full h-full min-h-[750px] flex flex-col justify-between overflow-hidden bg-black text-white select-none">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[350px] bg-forest text-white px-4 py-3 rounded-card shadow-2xl border border-leaf/40 flex items-center gap-2.5 animate-fadeIn">
          <div className="w-6 h-6 rounded-full bg-leaf text-forest flex items-center justify-center shrink-0">
            <Check size={14} strokeWidth={3} />
          </div>
          <span className="text-caption font-bold leading-snug">{toastMessage}</span>
        </div>
      )}
      {/* 1. Full-Bleed Dark Viewfinder with SVG Banana Leaf & Sigatoka Spots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Dynamic Dark Green to Black Camera Sensor Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-[#081C13]/90 to-black/95 z-0" />

        {/* Realistic Botanical Banana Leaf Vector with Sigatoka Necrotic Spots */}
        <svg
          viewBox="0 0 400 700"
          className="absolute inset-0 w-full h-full object-cover opacity-70 z-0"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            {/* Natural Leaf Gradient */}
            <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E5C3E" />
              <stop offset="50%" stopColor="#174A32" />
              <stop offset="100%" stopColor="#0D3020" />
            </linearGradient>

            {/* Sigatoka Lesion Halo Gradient */}
            <radialGradient id="sigatokaHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#451A03" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#92400E" stopOpacity="0.9" />
              <stop offset="75%" stopColor="#D97706" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#F5C83B" stopOpacity="0.0" />
            </radialGradient>
          </defs>

          {/* Broad Banana Leaf Blade */}
          <path
            d="M200,30 Q360,180 340,480 Q290,640 200,680 Q110,640 60,480 Q40,180 200,30 Z"
            fill="url(#leafGrad)"
          />

          {/* Central Thick Midrib (Rachis) */}
          <path
            d="M200,30 Q202,350 200,680"
            stroke="#2B7A52"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Parallel Lateral Veins */}
          <g stroke="#266B48" strokeWidth="2" opacity="0.65">
            <line x1="200" y1="120" x2="310" y2="180" />
            <line x1="200" y1="180" x2="330" y2="260" />
            <line x1="200" y1="240" x2="335" y2="340" />
            <line x1="200" y1="300" x2="325" y2="420" />
            <line x1="200" y1="360" x2="305" y2="500" />
            <line x1="200" y1="420" x2="280" y2="570" />

            <line x1="200" y1="120" x2="90" y2="180" />
            <line x1="200" y1="180" x2="70" y2="260" />
            <line x1="200" y1="240" x2="65" y2="340" />
            <line x1="200" y1="300" x2="75" y2="420" />
            <line x1="200" y1="360" x2="95" y2="500" />
            <line x1="200" y1="420" x2="120" y2="570" />
          </g>

          {/* Realistic Sigatoka Yellow-Brown Lesion Spots */}
          {/* Main cluster in center viewport */}
          <ellipse cx="185" cy="330" rx="34" ry="14" transform="rotate(-25 185 330)" fill="url(#sigatokaHalo)" />
          <ellipse cx="230" cy="310" rx="28" ry="11" transform="rotate(-20 230 310)" fill="url(#sigatokaHalo)" />
          <ellipse cx="160" cy="375" rx="26" ry="10" transform="rotate(-30 160 375)" fill="url(#sigatokaHalo)" />
          <ellipse cx="225" cy="385" rx="32" ry="13" transform="rotate(-15 225 385)" fill="url(#sigatokaHalo)" />
          <ellipse cx="205" cy="270" rx="22" ry="9" transform="rotate(-25 205 270)" fill="url(#sigatokaHalo)" />
          <ellipse cx="150" cy="285" rx="18" ry="7" transform="rotate(-35 150 285)" fill="url(#sigatokaHalo)" />
          <ellipse cx="250" cy="350" rx="20" ry="8" transform="rotate(-18 250 350)" fill="url(#sigatokaHalo)" />
        </svg>

        {/* Darkened Vignette Overlay */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'radial-gradient(circle at center, transparent 35%, rgba(0,0,0,0.85) 100%)',
          }}
        />
      </div>

      {/* 2. Top Header Bar: Glass Back Button, Title, Flash Toggle */}
      <div className="relative z-20 flex items-center justify-between px-5 pt-4 pb-2">
        {/* Circular Glass Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/60 active:scale-95 transition-all shadow-soft cursor-pointer"
          title="Back"
        >
          <ArrowLeft size={20} strokeWidth={2} />
        </button>

        {/* White Centered Title */}
        <h1 className="text-section font-bold text-white tracking-tight">
          Scan Crop
        </h1>

        {/* Flash Toggle */}
        <button
          type="button"
          onClick={() => setIsFlashOn(!isFlashOn)}
          className={`w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center transition-all cursor-pointer ${
            isFlashOn
              ? 'bg-banana/30 border-banana text-banana shadow-[0_0_12px_rgba(245,200,59,0.5)]'
              : 'bg-black/45 border-white/20 text-white hover:bg-black/60'
          }`}
          title={isFlashOn ? 'Turn Flash Off' : 'Turn Flash On'}
        >
          {isFlashOn ? (
            <Zap size={18} strokeWidth={2} className="fill-banana" />
          ) : (
            <ZapOff size={18} strokeWidth={1.75} className="text-white/80" />
          )}
        </button>
      </div>

      {/* 3. Center Section: Viewfinder Reticle & Guide */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-2">
        {/* Rounded-Square Scan Frame */}
        <div className="relative w-[260px] h-[260px] rounded-card overflow-hidden flex items-center justify-center">
          {/* Subtle Viewfinder Grid Tint */}
          <div className="absolute inset-0 border border-white/10 rounded-card bg-white/[0.02]" />

          {/* Banana-Yellow Corner Brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-[3.5px] border-l-[3.5px] border-banana rounded-tl-xl shadow-sm" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-[3.5px] border-r-[3.5px] border-banana rounded-tr-xl shadow-sm" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-[3.5px] border-l-[3.5px] border-banana rounded-bl-xl shadow-sm" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-[3.5px] border-r-[3.5px] border-banana rounded-br-xl shadow-sm" />

          {/* Animated Horizontal Scan Line */}
          <div
            className="absolute left-2 right-2 h-1 bg-gradient-to-r from-transparent via-banana to-transparent rounded-full animate-scanline"
            style={{
              boxShadow: '0 0 14px rgba(245, 200, 59, 0.85), 0 0 4px rgba(255, 255, 255, 0.9)',
            }}
          />

          {/* Subtle Center Focus Crosshair */}
          <div className="w-6 h-6 border border-white/20 rounded-full flex items-center justify-center pointer-events-none opacity-40">
            <div className="w-1 h-1 bg-white rounded-full" />
          </div>
        </div>

        {/* Caption Pill Below Frame */}
        <div className="mt-3.5 px-3.5 py-1 rounded-pill bg-black/55 backdrop-blur-md border border-white/15 text-white/90 text-caption font-semibold flex items-center gap-1.5 shadow-soft">
          <Scan size={13} className="text-banana" />
          <span>Keep the leaf inside the frame</span>
        </div>
      </div>

      {/* 4. Bottom Information & Controls Layer */}
      <div className="relative z-20 px-5 pb-6 space-y-3.5">
        {/* Glass Tip Card */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-card p-3 text-caption text-white/95 flex items-center gap-2.5 shadow-soft">
          <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center shrink-0 text-banana">
            <Info size={16} strokeWidth={2} />
          </div>
          <span className="leading-snug">
            Tip: Take the photo in daylight, 20 cm from the leaf.
          </span>
        </div>

        {/* Plot Selector Chip */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setIsSheetOpen(true)}
            className="rounded-pill px-4 py-1.5 bg-black/55 backdrop-blur-md border border-white/20 text-white hover:bg-black/75 active:scale-95 transition-all flex items-center gap-2 shadow-soft cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-leaf" />
            <span className="text-caption font-semibold">
              {selectedPlot.name} · {selectedPlot.variety}
            </span>
            <ChevronDown size={14} className="text-white/70" />
          </button>
        </div>

        {/* Controls Row: Gallery Button (Left) | Large Shutter (Center) | Multi-Leaf (Right) */}
        <div className="flex items-center justify-between px-6 pt-1">
          {/* Gallery Thumbnail Button */}
          <button
            type="button"
            onClick={() => showToast('Opening photo gallery...')}
            className="w-12 h-12 rounded-14 bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center overflow-hidden hover:bg-black/70 active:scale-95 transition-all shadow-soft cursor-pointer"
            title="Choose from Gallery"
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden">
              <Photo tone="leaf" rounded="14" className="w-full h-full" />
            </div>
          </button>

          {/* Large Shutter (White Ring, Banana Core) - The SINGLE yellow element on this page */}
          <button
            type="button"
            onClick={handleShutterClick}
            disabled={isAnalyzing}
            className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1.5 hover:scale-105 active:scale-90 transition-all shadow-xl cursor-pointer disabled:opacity-50"
            title="Capture Leaf Photo"
          >
            <div className="w-full h-full rounded-full bg-banana shadow-md active:brightness-90 transition-all flex items-center justify-center" />
          </button>

          {/* Multi-Leaf Toggle */}
          <button
            type="button"
            onClick={() => setIsMultiLeaf(!isMultiLeaf)}
            className={`w-12 h-12 rounded-14 backdrop-blur-md border flex flex-col items-center justify-center transition-all cursor-pointer ${
              isMultiLeaf
                ? 'bg-tint-success/20 border-leaf text-leaf'
                : 'bg-black/50 border-white/20 text-white/80 hover:bg-black/70'
            }`}
            title="Multi-Leaf Scan Mode"
          >
            <Layers size={18} strokeWidth={1.75} />
            <span className="text-[9px] font-bold mt-0.5 uppercase tracking-tighter">
              {isMultiLeaf ? 'Multi' : 'Single'}
            </span>
          </button>
        </div>

        {/* Footer Text */}
        <p className="text-[11px] text-white/60 font-semibold tracking-wider uppercase text-center select-none pt-0.5">
          Gemini AI · ICAR-NRCB grounded
        </p>
      </div>

      {/* 5. Plot Selection Bottom Sheet */}
      {isSheetOpen && (
        <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-sm flex flex-col justify-end animate-fadeIn">
          {/* Backdrop Click to dismiss */}
          <div className="flex-1" onClick={() => setIsSheetOpen(false)} />

          <div className="bg-card rounded-t-28 p-5 text-ink space-y-4 shadow-2xl border-t border-[#E5EBE3]">
            {/* Sheet Handle */}
            <div className="w-10 h-1 bg-muted/30 rounded-pill mx-auto mb-1" />

            <div className="flex items-center justify-between pb-1">
              <div>
                <h3 className="text-section font-bold text-ink">
                  Select Banana Plot
                </h3>
                <p className="text-caption text-muted">
                  Tag scan results to your registered farm plot
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSheetOpen(false)}
                className="w-8 h-8 rounded-full bg-bg flex items-center justify-center text-muted hover:text-ink cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* List of Plots A, B, C */}
            <div className="space-y-2">
              {mockPlots.map((plot) => {
                const isSelected = selectedPlot.id === plot.id;
                return (
                  <div
                    key={plot.id}
                    onClick={() => {
                      setSelectedPlot(plot);
                      setIsSheetOpen(false);
                    }}
                    className={`flex items-center justify-between p-3.5 rounded-card border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-green bg-tint-success/50 shadow-soft'
                        : 'border-[#E5EBE3] bg-card hover:bg-bg'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-14 overflow-hidden shrink-0 border border-leaf/30">
                        <Photo tone={plot.tone} rounded="14" className="w-full h-full" />
                      </div>
                      <div>
                        <h4 className="text-card-title font-bold text-ink">
                          {plot.name} · {plot.variety}
                        </h4>
                        <p className="text-caption text-muted">
                          {plot.acres} acres · Day {plot.plantedDay} ({plot.stage})
                        </p>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-forest text-leaf flex items-center justify-center">
                        <Check size={14} strokeWidth={2.5} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 6. "Analysing leaf..." Overlay with Progress Bar (1.5s) */}
      {isAnalyzing && (
        <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center px-8 text-center animate-fadeIn">
          <div className="relative w-20 h-20 rounded-full bg-forest/30 border-2 border-banana flex items-center justify-center mb-5 shadow-[0_0_24px_rgba(245,200,59,0.4)]">
            <Sparkles size={36} className="text-banana animate-pulse" />
          </div>

          <h3 className="text-title font-bold text-white mb-1.5">
            Analysing leaf...
          </h3>

          <p className="text-caption text-white/80 max-w-[270px] leading-relaxed mb-6">
            Extracting necrotic lesion patterns & matching with ICAR-NRCB banana disease catalog.
          </p>

          {/* 1.5s Progress Bar */}
          <div className="w-full max-w-[280px] space-y-2">
            <ProgressBar value={analysisProgress} tone="banana" height={8} />
            <div className="flex justify-between text-caption font-semibold text-banana">
              <span>{selectedPlot.name} Sample</span>
              <span>{analysisProgress}%</span>
            </div>
          </div>

          <div className="mt-6">
            <Badge variant="banana" size="sm">
              Sigatoka Spot Recognition In Progress
            </Badge>
          </div>
        </div>
      )}
    </div>
  );
};