import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TopBarInner,
  HeroCard,
  Card,
  Stepper,
  Photo,
  Chip,
  Button,
  Badge,
  ProgressRing,
} from '../components';
import { mockPlots, Plot } from '../data/mock';
import {
  HelpCircle,
  MapPin,
  Calendar,
  ChevronDown,
  Activity,
  Bug,
  Waves,
  Wind,
  Sun,
  MoreHorizontal,
  Minus,
  Plus,
  ShieldCheck,
  Check,
  Camera,
  X,
  ArrowRight,
  ArrowLeft,
  FileText,
  Download,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';

export const ReportPage: React.FC = () => {
  const navigate = useNavigate();

  // 3-step state machine: 0 = Details, 1 = Photos, 2 = Review
  const [currentStep, setCurrentStep] = useState<number>(0);

  // Form State
  const [selectedPlot, setSelectedPlot] = useState<Plot>(mockPlots[0]);
  const [isPlotSheetOpen, setIsPlotSheetOpen] = useState<boolean>(false);
  const [causes, setCauses] = useState<string[]>(['Disease']);
  const [severityIndex, setSeverityIndex] = useState<number>(1); // 0=Low, 1=Moderate, 2=High, 3=Severe
  const [affectedAcres, setAffectedAcres] = useState<number>(1.2);
  const [damageDate, setDamageDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [photosList, setPhotosList] = useState<Array<{ id: string; tone: 'leaf' | 'banana' | 'disease'; isAiTagged?: boolean }>>([
    { id: 'p1', tone: 'disease', isAiTagged: true },
    { id: 'p2', tone: 'leaf' },
  ]);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdayStr = yesterdayDate.toISOString().split('T')[0];

  // Auto-calculated values
  const plotAcres = selectedPlot.acres;
  const acreagePercent = Math.min(100, Math.round((affectedAcres / plotAcres) * 100));
  // Mandi-based loss estimation (e.g. 1.2 acres * ₹32,000/acre typical loss)
  const estimatedLoss = Math.round(affectedAcres * 32000);

  const severityOptions = [
    { label: 'Low', desc: 'Low · Under 15% of plants affected' },
    { label: 'Moderate', desc: 'Moderate · 30-50% of plants affected' },
    { label: 'High', desc: 'High · 50-70% of plants affected' },
    { label: 'Severe', desc: 'Severe · Over 70% of plants affected' },
  ];

  const handleToggleCause = (cause: string) => {
    if (causes.includes(cause)) {
      if (causes.length > 1) {
        setCauses(causes.filter((c) => c !== cause));
      }
    } else {
      setCauses([...causes, cause]);
    }
  };

  const handleRemovePhoto = (id: string) => {
    setPhotosList(photosList.filter((p) => p.id !== id));
  };

  const handleAddPhoto = () => {
    if (photosList.length >= 5) {
      showToast('Maximum 5 photos allowed.');
      return;
    }
    const newP = { id: `p-${Date.now()}`, tone: 'disease' as const, isAiTagged: false };
    setPhotosList([...photosList, newP]);
    showToast('Photo added from camera roll.');
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 bg-bg relative overflow-hidden">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[350px] bg-forest text-white px-4 py-3 rounded-card shadow-2xl border border-leaf/40 flex items-center gap-2.5 animate-fadeIn">
          <div className="w-6 h-6 rounded-full bg-leaf text-forest flex items-center justify-center shrink-0">
            <Check size={14} strokeWidth={3} />
          </div>
          <span className="text-caption font-bold leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* Top Header Layer (Fixed at top of screen) */}
      <div className="shrink-0 z-10 bg-bg">
        {/* TopBarInner: Centered One-Line Title & Help Icon */}
        <TopBarInner
          title="Report Crop Damage"
          rightAction={<HelpCircle size={18} className="text-forest" />}
          onRightActionClick={() =>
            showToast('PMFBY Guide: Document loss within 72 hours of damage event.')
          }
        />

        {/* Stepper Header */}
        <div className="px-5 pt-1 pb-3 space-y-1 bg-card border-b border-[#E5EBE3]">
          <Stepper
            stages={['Details', 'Photos', 'Review']}
            currentStageIndex={currentStep}
          />
          <p className="text-caption text-muted text-center font-semibold pt-0.5 select-none">
            {currentStep === 0 && 'Step 1 of 3 · About 2 minutes'}
            {currentStep === 1 && 'Step 2 of 3 · About 1 minute'}
            {currentStep === 2 && 'Step 3 of 3 · Verification & PDF'}
          </p>
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-4 no-scrollbar">
        {/* ================= STEP 1: DETAILS ================= */}
        {currentStep === 0 && (
          <>
            {/* 1. Context HeroCard */}
            <HeroCard className="p-4 space-y-3 shadow-soft">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-14 overflow-hidden shrink-0 border border-leaf/30 shadow-2xs">
                    <Photo tone={selectedPlot.tone} rounded="14" className="w-full h-full" alt={selectedPlot.name} />
                  </div>
                  <div>
                    <h3 className="text-card-title font-bold text-white leading-tight">
                      {selectedPlot.name} · {selectedPlot.variety}
                    </h3>
                    <p className="text-caption text-white/80 font-medium mt-0.5">
                      {selectedPlot.acres} acres · Day {selectedPlot.plantedDay}
                    </p>
                  </div>
                </div>

                {/* "Change plot" Pill */}
                <button
                  type="button"
                  onClick={() => setIsPlotSheetOpen(true)}
                  className="px-3 py-1.5 rounded-pill bg-white/20 border border-white/25 text-white text-caption font-semibold flex items-center gap-1.5 hover:bg-white/30 active:scale-95 transition-all cursor-pointer select-none"
                >
                  <span>Change plot</span>
                  <ChevronDown size={14} className="text-white/80" />
                </button>
              </div>

              {/* 3 Glass Chips: GPS tagged, Rajkot Gujarat, Today 9:41 AM */}
              <div className="flex items-center gap-2 flex-wrap pt-1">
                <div className="px-2.5 py-1 rounded-pill bg-white/15 border border-white/20 text-white/95 text-[11px] font-semibold flex items-center gap-1">
                  <MapPin size={11} className="text-leaf" />
                  <span>GPS tagged</span>
                </div>
                <div className="px-2.5 py-1 rounded-pill bg-white/15 border border-white/20 text-white/95 text-[11px] font-semibold">
                  Rajkot, Gujarat
                </div>
                <div className="px-2.5 py-1 rounded-pill bg-white/15 border border-white/20 text-white/95 text-[11px] font-semibold flex items-center gap-1">
                  <Calendar size={11} className="text-banana" />
                  <span>Today 9:41 AM</span>
                </div>
              </div>
            </HeroCard>

            {/* 2. "What caused the damage?" Multi-Select Chips + AI Suggestion Banner */}
            <Card className="p-4 space-y-3 shadow-soft">
              <div>
                <h4 className="text-card-title font-bold text-ink">
                  What caused the damage?
                </h4>
                <p className="text-caption text-muted">
                  Select all that apply
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Chip
                  label="Disease"
                  icon={<Activity size={14} />}
                  selected={causes.includes('Disease')}
                  onClick={() => handleToggleCause('Disease')}
                />
                <Chip
                  label="Pest"
                  icon={<Bug size={14} />}
                  selected={causes.includes('Pest')}
                  onClick={() => handleToggleCause('Pest')}
                />
                <Chip
                  label="Flood"
                  icon={<Waves size={14} />}
                  selected={causes.includes('Flood')}
                  onClick={() => handleToggleCause('Flood')}
                />
                <Chip
                  label="Wind"
                  icon={<Wind size={14} />}
                  selected={causes.includes('Wind')}
                  onClick={() => handleToggleCause('Wind')}
                />
                <Chip
                  label="Drought"
                  icon={<Sun size={14} />}
                  selected={causes.includes('Drought')}
                  onClick={() => handleToggleCause('Drought')}
                />
                <Chip
                  label="Other"
                  icon={<MoreHorizontal size={14} />}
                  selected={causes.includes('Other')}
                  onClick={() => handleToggleCause('Other')}
                />
              </div>

              {/* Danger-Tint AI Banner */}
              <div className="p-3 rounded-card bg-tint-danger border border-[#F7BEB5] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={16} className="text-[#C53030] shrink-0" />
                  <span className="text-caption font-semibold text-[#8C1D18] leading-tight">
                    AI suggests: Sigatoka Leaf Spot, matched from your scan today
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCauses(['Disease']);
                    showToast('Applied AI suggestion: Disease (Sigatoka)');
                  }}
                  className="px-2.5 py-1 text-caption font-bold text-[#C53030] bg-white rounded-pill border border-[#F7BEB5] hover:bg-tint-danger active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  Use
                </button>
              </div>
            </Card>

            {/* 3. "How severe is it?" 4-Stop Track & Live Label */}
            <Card className="p-4 space-y-3.5 shadow-soft">
              <h4 className="text-card-title font-bold text-ink">
                How severe is it?
              </h4>

              {/* 4-Stop Track */}
              <div className="space-y-2">
                <div className="relative h-2 rounded-pill bg-gradient-to-r from-green via-banana to-[#DC2626] mx-3">
                  {/* Stop Points */}
                  <div className="absolute inset-0 flex items-center justify-between -mx-2">
                    {severityOptions.map((opt, idx) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSeverityIndex(idx)}
                        className={`w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${
                          severityIndex === idx
                            ? 'bg-card border-forest scale-110 shadow-md ring-2 ring-forest/30'
                            : 'bg-card border-[#E5EBE3] hover:scale-105'
                        }`}
                        title={opt.label}
                      >
                        {severityIndex === idx && (
                          <div className="w-2.5 h-2.5 rounded-full bg-forest" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Labels under stops */}
                <div className="flex justify-between text-[11px] font-bold text-muted px-1 select-none pt-1">
                  <span>Low</span>
                  <span>Moderate</span>
                  <span>High</span>
                  <span>Severe</span>
                </div>
              </div>

              {/* Live Label Pill */}
              <div className="p-2.5 rounded-pill bg-tint-warning/80 border border-banana/50 text-center">
                <span className="text-caption font-bold text-[#854D0E]">
                  {severityOptions[severityIndex].desc}
                </span>
              </div>
            </Card>

            {/* 4. "Affected acreage": Stepper + ProgressRing + Date Picker */}
            <Card className="p-4 space-y-3.5 shadow-soft">
              <h4 className="text-card-title font-bold text-ink">
                Affected acreage
              </h4>

              <div className="flex items-center justify-between gap-4">
                {/* Stepper */}
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAffectedAcres((prev) => Math.max(0.1, Number((prev - 0.1).toFixed(1))))}
                      className="w-10 h-10 rounded-14 bg-bg border border-[#E5EBE3] text-ink flex items-center justify-center hover:bg-tint-success/40 active:scale-95 transition-all cursor-pointer"
                    >
                      <Minus size={16} strokeWidth={2.5} />
                    </button>

                    <div className="flex-1 h-10 bg-bg border border-[#E5EBE3] rounded-card flex items-center justify-center font-bold text-card-title text-forest">
                      {affectedAcres} acres
                    </div>

                    <button
                      type="button"
                      onClick={() => setAffectedAcres((prev) => Math.min(plotAcres, Number((prev + 0.1).toFixed(1))))}
                      className="w-10 h-10 rounded-14 bg-bg border border-[#E5EBE3] text-ink flex items-center justify-center hover:bg-tint-success/40 active:scale-95 transition-all cursor-pointer"
                    >
                      <Plus size={16} strokeWidth={2.5} />
                    </button>
                  </div>

                  <p className="text-[11px] font-semibold text-muted">
                    Plot total: {plotAcres} acres
                  </p>
                </div>

                {/* ProgressRing Auto-computed */}
                <div className="text-center shrink-0">
                  <ProgressRing
                    percent={acreagePercent}
                    tone="forest"
                    sublabel={`of ${selectedPlot.name}`}
                    size={64}
                    strokeWidth={5}
                  />
                </div>
              </div>

              {/* Date Field with Today / Yesterday Chips */}
              <div className="space-y-2 pt-2 border-t border-[#E5EBE3]">
                <div className="flex items-center justify-between">
                  <label className="text-caption font-bold text-ink">
                    Damage Observed On
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDamageDate(todayStr)}
                      className={`px-2.5 py-0.5 rounded-pill text-[11px] font-semibold transition-all cursor-pointer ${
                        damageDate === todayStr
                          ? 'bg-forest text-white'
                          : 'bg-bg border border-[#E5EBE3] text-ink'
                      }`}
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={() => setDamageDate(yesterdayStr)}
                      className={`px-2.5 py-0.5 rounded-pill text-[11px] font-semibold transition-all cursor-pointer ${
                        damageDate === yesterdayStr
                          ? 'bg-forest text-white'
                          : 'bg-bg border border-[#E5EBE3] text-ink'
                      }`}
                    >
                      Yesterday
                    </button>
                  </div>
                </div>

                <input
                  type="date"
                  value={damageDate}
                  max={todayStr}
                  onChange={(e) => setDamageDate(e.target.value)}
                  className="w-full h-10 px-3 bg-bg border border-[#E5EBE3] rounded-card text-caption text-ink font-semibold focus:outline-none focus:border-green cursor-pointer"
                />
              </div>
            </Card>

            {/* 5. Info-Tint Card "Auto-attached evidence" */}
            <div className="p-3.5 rounded-card bg-tint-info/70 border border-[#BFDBFE] space-y-2.5 shadow-2xs">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#1D4ED8]" />
                <h4 className="text-card-title font-bold text-[#1D4ED8]">
                  Auto-attached evidence
                </h4>
              </div>
              <p className="text-caption text-[#1E3A8A]">
                Weather log, Scan record & Spray history verified by KhetSathi engine.
              </p>

              <div className="space-y-1.5 pt-1 border-t border-[#BFDBFE]/60">
                <div className="flex items-center gap-2 text-caption font-semibold text-[#1E3A8A]">
                  <div className="w-4 h-4 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
                    <Check size={10} strokeWidth={3} />
                  </div>
                  <span>Weather log: 28°C, Humidity 54%, Wind 8 km/h</span>
                </div>
                <div className="flex items-center gap-2 text-caption font-semibold text-[#1E3A8A]">
                  <div className="w-4 h-4 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
                    <Check size={10} strokeWidth={3} />
                  </div>
                  <span>Scan record: Sigatoka Leaf Spot · 92% match (Plot A)</span>
                </div>
                <div className="flex items-center gap-2 text-caption font-semibold text-[#1E3A8A]">
                  <div className="w-4 h-4 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
                    <Check size={10} strokeWidth={3} />
                  </div>
                  <span>Spray history: Last spray 12 days ago (Mancozeb 75%)</span>
                </div>
              </div>
            </div>

            {/* 6. Photos Card "Add photos 2 of 5" */}
            <Card className="p-4 space-y-3 shadow-soft">
              <div className="flex items-center justify-between">
                <h4 className="text-card-title font-bold text-ink">
                  Add photos
                </h4>
                <span className="text-caption font-bold text-muted">
                  {photosList.length} of 5
                </span>
              </div>

              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
                {/* Dashed Add Tile */}
                <button
                  type="button"
                  onClick={handleAddPhoto}
                  className="w-20 h-20 rounded-14 border-2 border-dashed border-[#CBD5E1] bg-bg flex flex-col items-center justify-center text-muted hover:text-forest hover:border-forest active:scale-95 transition-all shrink-0 cursor-pointer"
                >
                  <Camera size={20} strokeWidth={1.75} />
                  <span className="text-[10px] font-bold mt-1">Add photo</span>
                </button>

                {/* Thumbnails with Remove & AI Tagged */}
                {photosList.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className="relative w-20 h-20 rounded-14 overflow-hidden border border-[#E5EBE3] shrink-0 shadow-2xs"
                  >
                    <Photo tone={photo.tone} rounded="14" className="w-full h-full" />

                    {/* AI Tagged Label */}
                    {photo.isAiTagged && (
                      <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-sm bg-forest/85 backdrop-blur-xs text-leaf text-[8px] font-extrabold uppercase tracking-tight">
                        AI tagged
                      </span>
                    )}

                    {/* Remove Button */}
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(photo.id)}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black active:scale-90 transition-all cursor-pointer"
                      title="Remove"
                    >
                      <X size={12} strokeWidth={2.5} />
                    </button>
                  </div>
                ))}
              </div>
            </Card>

            {/* 7. Warning-Tint Loss Estimation & Claim Readiness Card */}
            <div className="p-4 rounded-card bg-tint-warning/80 border border-banana/50 shadow-soft flex items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-14 bg-banana/30 text-[#854D0E] flex items-center justify-center font-bold text-[18px] shrink-0">
                  ₹
                </div>

                <div className="space-y-0.5">
                  <span className="text-caption font-semibold text-[#854D0E] block">
                    Estimated loss
                  </span>
                  <h3 className="text-title font-extrabold text-[#854D0E] leading-tight">
                    ₹ {estimatedLoss.toLocaleString('en-IN')}
                  </h3>
                  <p className="text-[11px] text-[#854D0E]/80 font-medium">
                    Based on {affectedAcres} acres at Rajkot mandi rates
                  </p>
                </div>
              </div>

              {/* Claim Readiness Ring 70% */}
              <div className="text-center shrink-0">
                <ProgressRing
                  percent={70}
                  tone="banana"
                  sublabel="Ready"
                  size={58}
                  strokeWidth={4.5}
                />
                <span className="text-[10px] font-bold text-[#854D0E] block mt-0.5">
                  70% Claim
                </span>
              </div>
            </div>
          </>
        )}

        {/* ================= STEP 2: PHOTOS ================= */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <Card className="p-4 space-y-3 shadow-soft">
              <h3 className="text-card-title font-bold text-ink">
                Foliar & Canopy Evidence
              </h3>
              <p className="text-caption text-muted">
                Photos are geotagged and timestamped for PMFBY verification.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="space-y-1 text-center">
                  <div className="h-28 rounded-14 overflow-hidden border border-[#E5EBE3] relative">
                    <Photo tone="disease" rounded="14" className="w-full h-full" />
                    <Badge variant="forest" size="sm" className="absolute bottom-1.5 left-1.5">
                      Lesions 92%
                    </Badge>
                  </div>
                  <span className="text-caption font-semibold text-ink">Close-up Spot</span>
                </div>

                <div className="space-y-1 text-center">
                  <div className="h-28 rounded-14 overflow-hidden border border-[#E5EBE3] relative">
                    <Photo tone="banana" rounded="14" className="w-full h-full" />
                    <Badge variant="forest" size="sm" className="absolute bottom-1.5 left-1.5">
                      Canopy Area
                    </Badge>
                  </div>
                  <span className="text-caption font-semibold text-ink">Row Overview</span>
                </div>
              </div>
            </Card>

            <div className="p-3.5 rounded-card bg-tint-success border border-[#C7E5D0] flex items-center gap-2.5">
              <Sparkles size={18} className="text-green shrink-0" />
              <p className="text-caption text-forest font-medium">
                AI has auto-classified necrosis grade and verified daylight illumination.
              </p>
            </div>
          </div>
        )}

        {/* ================= STEP 3: REVIEW ================= */}
        {currentStep === 2 && (
          <div className="space-y-4">
            {isSubmitted ? (
              <Card className="p-6 text-center space-y-4 shadow-soft border-green/30">
                <div className="w-16 h-16 rounded-full bg-tint-success text-forest mx-auto flex items-center justify-center">
                  <Check size={32} strokeWidth={3} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-title font-bold text-forest">
                    Damage Report Generated!
                  </h3>
                  <p className="text-caption font-semibold text-muted">
                    Dossier ID: #KS-2026-9041 · PMFBY Ready
                  </p>
                </div>

                <div className="p-3.5 rounded-card bg-bg border border-[#E5EBE3] text-left space-y-1 text-caption text-ink font-medium">
                  <div className="flex justify-between">
                    <span>Plot:</span>
                    <span className="font-bold">{selectedPlot.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Claim:</span>
                    <span className="font-bold text-forest">₹ {estimatedLoss.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Evidence Attached:</span>
                    <span className="font-bold">3 records + {photosList.length} photos</span>
                  </div>
                </div>

                <Button
                  variant="primary"
                  fullWidth
                  icon={<Download size={18} />}
                  onClick={() => showToast('Downloading PMFBY Loss Assessment PDF...')}
                >
                  Download Dossier PDF
                </Button>

                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="text-caption font-bold text-green hover:underline cursor-pointer block mx-auto pt-1"
                >
                  Back to Dashboard
                </button>
              </Card>
            ) : (
              <>
                <Card className="p-4 space-y-3.5 shadow-soft">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E5EBE3]">
                    <h3 className="text-card-title font-bold text-ink">
                      Claim Dossier Summary
                    </h3>
                    <Badge variant="banana">70% Ready</Badge>
                  </div>

                  <div className="space-y-2 text-caption text-ink">
                    <div className="flex justify-between py-1 border-b border-[#E5EBE3]/50">
                      <span className="text-muted">Plot & Crop</span>
                      <span className="font-bold">{selectedPlot.name} · {selectedPlot.variety}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E5EBE3]/50">
                      <span className="text-muted">Cause</span>
                      <span className="font-bold">{causes.join(', ')}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E5EBE3]/50">
                      <span className="text-muted">Severity</span>
                      <span className="font-bold">{severityOptions[severityIndex].label}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E5EBE3]/50">
                      <span className="text-muted">Affected Acreage</span>
                      <span className="font-bold">{affectedAcres} of {plotAcres} acres ({acreagePercent}%)</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-muted">Estimated Loss</span>
                      <span className="font-bold text-forest">₹ {estimatedLoss.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </Card>

                <div className="p-3.5 rounded-card bg-card border border-[#E5EBE3] shadow-soft flex items-center gap-2.5">
                  <ShieldCheck size={20} className="text-green shrink-0" />
                  <p className="text-caption text-ink font-medium leading-tight">
                    I declare that the reported damage information and evidence are accurate as per PMFBY norms.
                  </p>
                </div>
              </>
            )}
          </div>
        )}

        {/* Bottom clearance spacer inside scrollable area */}
        <div className="h-4 shrink-0" />
      </div>

      {/* Sticky Bottom Bar (Contained in phone screen) - The ONLY Primary Button on Screen */}
      {!isSubmitted && (
        <div className="shrink-0 bg-card/95 backdrop-blur-md border-t border-[#E5EBE3] p-4 shadow-soft space-y-2 z-20">
          {currentStep === 0 && (
            <Button
              variant="primary"
              fullWidth
              icon={<ArrowRight size={18} />}
              iconPosition="right"
              onClick={() => setCurrentStep(1)}
              className="font-bold shadow-soft"
            >
              Continue to Photos →
            </Button>
          )}

          {currentStep === 1 && (
            <div className="space-y-2">
              <Button
                variant="primary"
                fullWidth
                icon={<ArrowRight size={18} />}
                iconPosition="right"
                onClick={() => setCurrentStep(2)}
                className="font-bold shadow-soft"
              >
                Continue to Review →
              </Button>
              <button
                type="button"
                onClick={() => setCurrentStep(0)}
                className="text-caption font-semibold text-muted hover:text-ink cursor-pointer text-center block w-full"
              >
                ← Back to Details
              </button>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-2">
              <Button
                variant="primary"
                fullWidth
                icon={<FileText size={18} />}
                onClick={() => setIsSubmitted(true)}
                className="font-bold shadow-soft"
              >
                Generate PDF Report
              </Button>
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-caption font-semibold text-muted hover:text-ink cursor-pointer text-center block w-full"
              >
                ← Back to Photos
              </button>
            </div>
          )}

          {currentStep === 0 && (
            <button
              type="button"
              onClick={() => showToast('Draft saved to Crop Damage records.')}
              className="text-caption font-semibold text-forest hover:underline cursor-pointer text-center block w-full pt-0.5 select-none"
            >
              Save draft
            </button>
          )}
        </div>
      )}

      {/* Plot Selection Bottom Sheet */}
      {isPlotSheetOpen && (
        <div className="fixed inset-0 w-full max-w-[390px] mx-auto z-50 bg-black/70 backdrop-blur-xs flex flex-col justify-end animate-fadeIn">
          <div className="flex-1" onClick={() => setIsPlotSheetOpen(false)} />
          <div className="bg-card rounded-t-28 p-5 text-ink space-y-4 shadow-2xl border-t border-[#E5EBE3] max-h-[85%] overflow-y-auto no-scrollbar">
            <div className="w-10 h-1 bg-muted/30 rounded-pill mx-auto mb-1" />
            <div className="flex items-center justify-between pb-1">
              <h3 className="text-section font-bold text-ink">Select Plot for Claim</h3>
              <button
                type="button"
                onClick={() => setIsPlotSheetOpen(false)}
                className="w-8 h-8 rounded-full bg-bg flex items-center justify-center text-muted hover:text-ink"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2">
              {mockPlots.map((plot) => (
                <div
                  key={plot.id}
                  onClick={() => {
                    setSelectedPlot(plot);
                    setAffectedAcres(Math.min(1.2, plot.acres));
                    setIsPlotSheetOpen(false);
                  }}
                  className={`p-3.5 rounded-card border flex items-center justify-between cursor-pointer transition-all ${
                    selectedPlot.id === plot.id
                      ? 'border-green bg-tint-success/50'
                      : 'border-[#E5EBE3] hover:bg-bg'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-14 overflow-hidden border border-leaf/30">
                      <Photo tone={plot.tone} rounded="14" className="w-full h-full" />
                    </div>
                    <div>
                      <h4 className="text-card-title font-bold text-ink">{plot.name} · {plot.variety}</h4>
                      <p className="text-caption text-muted">{plot.acres} acres · Day {plot.plantedDay}</p>
                    </div>
                  </div>
                  {selectedPlot.id === plot.id && (
                    <div className="w-6 h-6 rounded-full bg-forest text-leaf flex items-center justify-center">
                      <Check size={14} strokeWidth={2.5} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};