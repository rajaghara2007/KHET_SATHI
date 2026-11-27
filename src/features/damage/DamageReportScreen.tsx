import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Globe,
  Bell,
  MapPin,
  Calendar,
  ShieldCheck,
  Camera,
  Check,
  ChevronRight,
  Minus,
  Plus,
  X,
  CheckCircle2,
  AlertTriangle,
  Download,
} from 'lucide-react';
import { useAppStore } from '../../lib/store';
import { damageService } from '../../services/damageService';
import { generateDamagePdf } from '../../lib/pdfGenerator';
import type { DamageReport } from '../../types';

interface PlotOption {
  id: string;
  name: string;
  variety: string;
  totalAcres: number;
  stage: string;
  cropName: string;
  image: string;
  ratePerAcre: number;
}

const AVAILABLE_PLOTS: PlotOption[] = [
  {
    id: 'plot-a',
    name: 'Plot A',
    variety: 'Grand Naine',
    totalAcres: 2.5,
    stage: 'Day 62',
    cropName: 'Banana',
    image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=300&q=80',
    ratePerAcre: 32000,
  },
  {
    id: 'plot-b',
    name: 'Plot B',
    variety: 'Bt RCH-2',
    totalAcres: 1.8,
    stage: 'Day 85 (Boll)',
    cropName: 'Cotton',
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=300&q=80',
    ratePerAcre: 28000,
  },
  {
    id: 'plot-c',
    name: 'North Field',
    variety: 'Sharbati HD-2967',
    totalAcres: 3.0,
    stage: 'Day 45 (Tillering)',
    cropName: 'Wheat',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=300&q=80',
    ratePerAcre: 24000,
  },
];

const DAMAGE_CAUSES = [
  { id: 'disease', label: 'Disease', icon: '🦠' },
  { id: 'pest', label: 'Pest', icon: '🐛' },
  { id: 'flood', label: 'Flood', icon: '🌊' },
  { id: 'wind', label: 'Wind', icon: '💨' },
  { id: 'drought', label: 'Drought', icon: '☀️' },
  { id: 'other', label: 'Other', icon: '•••' },
];

const SEVERITY_LEVELS = [
  { id: 'low', label: 'Low', pctText: 'Low • 10-25% of plants affected', multiplier: 0.2 },
  { id: 'moderate', label: 'Moderate', pctText: 'Moderate • 30-50% of plants affected', multiplier: 0.4 },
  { id: 'high', label: 'High', pctText: 'High • 50-70% of plants affected', multiplier: 0.65 },
  { id: 'severe', label: 'Severe', pctText: 'Severe • Over 70% of crop destroyed', multiplier: 0.85 },
];

const LANGUAGE_LABELS: Record<string, string> = {
  en: 'English',
  hi: 'हिन्दी',
  gu: 'ગુજરાતી',
  mr: 'मराठी',
  pa: 'ਪੰਜਾਬੀ',
  bn: 'বাংলা',
  ta: 'தமிழ்',
  te: 'తెలుగు',
};

export const DamageReportScreen: React.FC = () => {
  const navigate = useNavigate();
  const { language, setIsLangModalOpen, userProfile } = useAppStore();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [selectedPlot, setSelectedPlot] = useState<PlotOption>(AVAILABLE_PLOTS[0]!);
  const [showPlotModal, setShowPlotModal] = useState(false);
  const [selectedCauses, setSelectedCauses] = useState<string[]>(['disease']);
  const [severityIndex, setSeverityIndex] = useState<number>(1); // 1 = Moderate
  const [affectedAcres, setAffectedAcres] = useState<number>(1.2);
  const [selectedDatePreset, setSelectedDatePreset] = useState<'today' | 'yesterday'>('today');
  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=400&q=80',
  ]);
  const [showEvidenceSheet, setShowEvidenceSheet] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Calculations
  const activeSeverity = SEVERITY_LEVELS[severityIndex]!;
  const acreagePercent = Math.min(100, Math.round((affectedAcres / selectedPlot.totalAcres) * 100));
  const estimatedLoss = Math.round(affectedAcres * selectedPlot.ratePerAcre);
  const claimReadiness = 70; // 70% claim readiness matching mockup

  const toggleCause = (id: string) => {
    if (selectedCauses.includes(id)) {
      if (selectedCauses.length > 1) {
        setSelectedCauses(selectedCauses.filter((c) => c !== id));
      }
    } else {
      setSelectedCauses([...selectedCauses, id]);
    }
  };

  const handleAddPhoto = () => {
    const extraSamples = [
      'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1592982537447-6f2a6a0c5c1c?auto=format&fit=crop&w=400&q=80',
    ];
    if (photos.length < 5) {
      const nextPhoto = extraSamples[photos.length % extraSamples.length]!;
      setPhotos([...photos, nextPhoto]);
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSaveAndContinue = async () => {
    const userId = userProfile?.id || 'demo-user-1';
    const primaryCause = (selectedCauses[0] as 'disease' | 'pest' | 'flood' | 'drought' | 'other') || 'disease';
    const reportData: Omit<DamageReport, 'id' | 'created_at'> = {
      user_id: userId,
      crop_id: 'crop-' + selectedPlot.cropName.toLowerCase(),
      crop_name: `${selectedPlot.cropName} (${selectedPlot.variety}) - ${selectedPlot.name}`,
      damage_type: primaryCause,
      event_date: selectedDatePreset === 'today' ? new Date().toISOString().split('T')[0]! : '2026-11-13',
      affected_area_acres: affectedAcres,
      estimated_loss_inr: estimatedLoss,
      description: `${selectedCauses.join(', ')} damage affecting ${affectedAcres} acres of ${selectedPlot.name}. Severity: ${activeSeverity.label}.`,
      photo_paths: photos,
      status: 'final',
    };

    try {
      const saved = await damageService.createDamageReport(reportData);
      setSaveSuccess(true);
      setShowSuccessModal(true);

      // Auto trigger official PDF export
      setTimeout(() => {
        generateDamagePdf(saved, userProfile?.display_name || 'Ramesh Patel');
      }, 500);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="relative flex-1 pb-16 bg-[#F8F9F5] min-h-[100dvh] overflow-x-hidden">
      {/* 0. Aesthetic Organic Sage-Green Background Wave at top-right */}
      <div className="absolute top-0 right-0 w-72 h-72 pointer-events-none z-0">
        <svg
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-[#DFE7DC] opacity-90 fill-current"
        >
          <path
            d="M45.7,-68.8C58.3,-58.5,67,-44.6,72.6,-29.6C78.2,-14.6,80.7,1.5,76.9,16.5C73.1,31.5,63,45.4,50.1,55.4C37.2,65.4,21.5,71.5,4.7,73.1C-12.1,74.7,-24.2,71.8,-37.4,63.8C-50.6,55.8,-64.9,42.7,-72.1,26.7C-79.3,10.7,-79.4,-8.2,-72.6,-23.4C-65.8,-38.6,-52.1,-50.1,-37.8,-59.8C-23.5,-69.5,-8.6,-77.4,4.2,-78.9C17,-80.4,33.1,-79.1,45.7,-68.8Z"
            transform="translate(140 50)"
          />
        </svg>
      </div>

      <div className="relative z-10 px-4 pt-3.5 space-y-3.5">
        {/* 1. Header with back button matching mockup */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              aria-label="Back"
              className="w-10 h-10 rounded-2xl bg-white border border-[#E5EAE4] flex items-center justify-center text-[#1C2520] shadow-2xs hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>

            <h1 className="text-xl font-black text-[#14472C] leading-tight tracking-tight">
              Report Crop<br />Damage
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsLangModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#E5EAE4] text-[#14472C] text-xs font-bold hover:bg-white active:bg-[#EBF3EE] transition-colors cursor-pointer shadow-2xs"
            >
              <Globe className="w-3.5 h-3.5 text-[#2E8B57]" />
              <span>{LANGUAGE_LABELS[language] || 'हिन्दी'}</span>
            </button>

            <button
              onClick={() => navigate('/dashboard')}
              aria-label="Notifications"
              className="relative p-2 rounded-full bg-white/90 backdrop-blur-xs border border-[#E5EAE4] text-[#1C2520] hover:bg-white active:bg-gray-100 transition-colors cursor-pointer shadow-2xs"
            >
              <Bell className="w-4 h-4 text-[#1C2520]" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#E9A23B] ring-2 ring-white" />
            </button>
          </div>
        </div>

        {/* 2. Step Progress Indicator */}
        <div className="py-1">
          <div className="flex items-center justify-between max-w-xs mx-auto px-4">
            {/* Step 1: Details */}
            <div className="flex flex-col items-center">
              <div className="w-7 h-7 rounded-full bg-[#14472C] text-white flex items-center justify-center text-xs font-black shadow-xs">
                1
              </div>
              <span className="text-[11px] font-black text-[#14472C] mt-1">
                Details
              </span>
            </div>

            <div className="flex-1 h-0.5 bg-[#CDE5D6] mx-2 -mt-4" />

            {/* Step 2: Photos */}
            <div className="flex flex-col items-center">
              <div className="w-7 h-7 rounded-full bg-white border border-[#CBD5E1] text-[#64748B] flex items-center justify-center text-xs font-bold">
                2
              </div>
              <span className="text-[11px] font-medium text-[#64748B] mt-1">
                Photos
              </span>
            </div>

            <div className="flex-1 h-0.5 bg-[#E2E8F0] mx-2 -mt-4" />

            {/* Step 3: Review */}
            <div className="flex flex-col items-center">
              <div className="w-7 h-7 rounded-full bg-white border border-[#CBD5E1] text-[#64748B] flex items-center justify-center text-xs font-bold">
                3
              </div>
              <span className="text-[11px] font-medium text-[#64748B] mt-1">
                Review
              </span>
            </div>
          </div>

          <p className="text-[11px] text-[#68736C] text-center mt-1 font-medium">
            Step 1 of 3 • About 2 minutes
          </p>
        </div>

        {/* 3. Plot Summary Card (Dark Forest Green) */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0D472B] via-[#0A3B23] to-[#072C1A] text-white p-3.5 shadow-md shadow-[#0D472B]/20 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={selectedPlot.image}
                alt={selectedPlot.name}
                className="w-13 h-13 rounded-2xl object-cover border border-white/20 shadow-xs shrink-0"
              />
              <div>
                <h3 className="font-black text-sm text-white leading-tight">
                  {selectedPlot.name} • {selectedPlot.variety}
                </h3>
                <p className="text-xs text-[#D1E7DD] font-medium mt-0.5">
                  {selectedPlot.totalAcres} acres • {selectedPlot.stage}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowPlotModal(true)}
              className="px-3 py-1 rounded-full border border-white/30 text-white text-xs font-bold hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
            >
              Change plot ▾
            </button>
          </div>

          <div className="border-t border-white/15 my-2.5" />

          <div className="flex items-center justify-center gap-3 text-xs text-[#EAF5EE] font-medium">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#A3C76D]" />
              Rajkot, Gujarat
            </span>
            <span className="text-white/40">|</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#A3C76D]" />
              Today 9:41 AM
            </span>
          </div>
        </div>

        {/* 4. "What caused the damage?" (Select all that apply) */}
        <div className="bg-white rounded-2xl border border-[#E5EAE4] p-3.5 shadow-2xs space-y-2.5">
          <div>
            <h4 className="text-xs font-black text-[#1C2520] flex items-center gap-1.5">
              <span>🍃</span>
              <span>What caused the damage?</span>
            </h4>
            <p className="text-[10px] text-[#68736C] font-semibold mt-0.5">
              Select all that apply
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {DAMAGE_CAUSES.map((cause) => {
              const isSelected = selectedCauses.includes(cause.id);
              return (
                <button
                  key={cause.id}
                  onClick={() => toggleCause(cause.id)}
                  className={`py-2 px-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#14472C] text-white shadow-xs'
                      : 'bg-white border border-[#E5EAE4] text-[#1C2520] hover:bg-gray-50'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  <span>{cause.icon}</span>
                  <span>{cause.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. "How severe is it?" */}
        <div className="bg-white rounded-2xl border border-[#E5EAE4] p-3.5 shadow-2xs space-y-3">
          <h4 className="text-xs font-black text-[#1C2520] flex items-center gap-1.5">
            <span>📊</span>
            <span>How severe is it?</span>
          </h4>

          {/* Interactive Severity Scale */}
          <div className="relative pt-2 pb-1 px-1">
            {/* Gradient Track */}
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 relative flex items-center justify-between px-2">
              {SEVERITY_LEVELS.map((level, idx) => {
                const isSelected = severityIndex === idx;
                return (
                  <button
                    key={level.id}
                    onClick={() => setSeverityIndex(idx)}
                    className={`w-4 h-4 rounded-full border-2 transition-transform cursor-pointer ${
                      isSelected
                        ? 'bg-[#14472C] border-white ring-2 ring-[#14472C] scale-125'
                        : 'bg-white border-gray-300 hover:scale-110'
                    }`}
                  />
                );
              })}
            </div>

            {/* Labels below nodes */}
            <div className="flex justify-between text-[11px] font-bold text-[#68736C] mt-2 px-0.5">
              {SEVERITY_LEVELS.map((level, idx) => (
                <span
                  key={level.id}
                  onClick={() => setSeverityIndex(idx)}
                  className={`cursor-pointer ${
                    severityIndex === idx ? 'text-[#14472C] font-black' : ''
                  }`}
                >
                  {level.label}
                </span>
              ))}
            </div>
          </div>

          {/* Explainer Pill */}
          <div className="w-fit mx-auto px-3 py-1 rounded-full bg-[#EAF5EE] text-[#1B5E3B] text-xs font-bold text-center shadow-2xs">
            {activeSeverity.pctText}
          </div>
        </div>

        {/* 6. "Affected acreage" */}
        <div className="bg-white rounded-2xl border border-[#E5EAE4] p-3.5 shadow-2xs flex items-center justify-between gap-4">
          <div className="space-y-2">
            <h4 className="text-xs font-black text-[#1C2520] flex items-center gap-1.5">
              <span>🌾</span>
              <span>Affected acreage</span>
            </h4>

            {/* Stepper Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setAffectedAcres(Math.max(0.1, +(affectedAcres - 0.1).toFixed(1)))}
                aria-label="Decrease acres"
                className="w-8 h-8 rounded-full bg-[#F1F5F0] text-[#1C2520] font-black text-lg flex items-center justify-center hover:bg-[#E2EAE1] active:scale-95 transition-all cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>

              <span className="text-xl font-black text-[#1C2520] min-w-[5.5rem] text-center tracking-tight">
                {affectedAcres} acres
              </span>

              <button
                onClick={() => setAffectedAcres(Math.min(selectedPlot.totalAcres, +(affectedAcres + 0.1).toFixed(1)))}
                aria-label="Increase acres"
                className="w-8 h-8 rounded-full bg-[#EAF5EE] text-[#1B5E3B] font-black text-lg flex items-center justify-center hover:bg-[#D5EAD9] active:scale-95 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Date Preset Chips */}
            <div className="flex items-center gap-1.5 text-xs pt-1">
              <span className="px-2.5 py-1 rounded-full bg-[#F8F9F5] border border-[#E5EAE4] text-[11px] font-semibold text-[#1C2520] flex items-center gap-1">
                <span>🗓️</span> 14 Nov 2026
              </span>

              <button
                onClick={() => setSelectedDatePreset('today')}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  selectedDatePreset === 'today'
                    ? 'bg-[#EAF5EE] text-[#1B5E3B] border border-[#CDE5D6]'
                    : 'bg-white border border-[#E5EAE4] text-[#68736C]'
                }`}
              >
                Today
              </button>

              <button
                onClick={() => setSelectedDatePreset('yesterday')}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  selectedDatePreset === 'yesterday'
                    ? 'bg-[#EAF5EE] text-[#1B5E3B] border border-[#CDE5D6]'
                    : 'bg-white border border-[#E5EAE4] text-[#68736C]'
                }`}
              >
                Yesterday
              </button>
            </div>
          </div>

          {/* Right Circular Gauge (e.g. 48% of Plot A) */}
          <div className="flex flex-col items-center justify-center shrink-0">
            <div className="relative w-15 h-15 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-100"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-[#14472C]"
                  strokeDasharray={`${acreagePercent}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-xs font-black text-[#14472C]">
                {acreagePercent}%
              </span>
            </div>
            <span className="text-[10px] text-[#68736C] font-semibold mt-0.5">
              of {selectedPlot.name}
            </span>
          </div>
        </div>

        {/* 7. "Auto-attached evidence" */}
        <div
          onClick={() => setShowEvidenceSheet(!showEvidenceSheet)}
          className="bg-[#EAF5EE]/70 hover:bg-[#EAF5EE] border border-[#CDE5D6] rounded-2xl p-3 flex items-center justify-between cursor-pointer transition-colors shadow-2xs"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#1B5E3B] text-white flex items-center justify-center shrink-0 shadow-xs">
              <ShieldCheck className="w-5 h-5 text-[#A3C76D]" />
            </div>
            <div>
              <h5 className="font-black text-xs text-[#14472C] leading-tight">
                Auto-attached evidence
              </h5>
              <p className="text-[10px] text-[#68736C] font-medium mt-0.5">
                Weather log, Scan record & Spray history
              </p>
            </div>
          </div>

          <ChevronRight className="w-4 h-4 text-[#68736C]" />
        </div>

        {/* Evidence details drawer (if expanded) */}
        {showEvidenceSheet && (
          <div className="p-3 bg-white rounded-2xl border border-[#CDE5D6] space-y-2 text-xs animate-in fade-in">
            <div className="flex items-center justify-between font-bold text-[#14472C]">
              <span>Attached Farm Dossier:</span>
              <span className="text-[10px] text-[#2E8B57] font-black">ICAR Grounded</span>
            </div>
            <ul className="space-y-1 text-[#68736C] text-[11px]">
              <li>✓ IMD Rainfall & Humidity log for Rajkot (past 72 hrs)</li>
              <li>✓ AI Scan diagnostic record #SGT-2024-0941</li>
              <li>✓ KVK agronomist foliar spray recommendation log</li>
            </ul>
          </div>
        )}

        {/* 8. "Add photos" (2 of 5) */}
        <div className="bg-white rounded-2xl border border-[#E5EAE4] p-3.5 shadow-2xs space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-black text-[#1C2520] flex items-center gap-1.5">
              <span>📷</span>
              <span>Add photos</span>
            </h4>
            <span className="text-xs text-[#68736C] font-bold">
              {photos.length} of 5
            </span>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-0.5">
            {/* Add Photo Button */}
            {photos.length < 5 && (
              <button
                onClick={handleAddPhoto}
                className="w-24 h-20 rounded-2xl border-2 border-dashed border-[#CDE5D6] flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-[#1B5E3B] hover:bg-[#F8F9F5] active:scale-95 transition-all cursor-pointer shrink-0"
              >
                <Camera className="w-5 h-5 text-[#1B5E3B]" />
                <span>Add photo</span>
              </button>
            )}

            {/* Photo List */}
            {photos.map((src, index) => (
              <div
                key={index}
                className="relative w-24 h-20 rounded-2xl overflow-hidden border border-[#E5EAE4] shrink-0 shadow-2xs"
              >
                <img
                  src={src}
                  alt={`Damage photo ${index + 1}`}
                  className="w-full h-full object-cover"
                />

                {index === 0 && (
                  <span className="absolute top-0 left-0 bg-[#1B5E3B] text-white text-[8px] font-black px-1.5 py-0.5 rounded-br-lg">
                    AI tagged
                  </span>
                )}

                <button
                  onClick={() => handleRemovePhoto(index)}
                  aria-label="Remove photo"
                  className="absolute top-1 right-1 w-4 h-4 rounded-full bg-black/60 text-white flex items-center justify-center text-[10px] hover:bg-black/80 cursor-pointer"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 9. "Estimated loss & Claim readiness" */}
        <div className="rounded-2xl bg-[#FAF5EC] border border-[#EDE3D5] p-3.5 shadow-2xs flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#14472C] text-white flex items-center justify-center font-black text-base shadow-2xs shrink-0">
              ₹
            </div>
            <div>
              <span className="text-[11px] text-[#68736C] font-semibold block">
                Estimated loss
              </span>
              <h3 className="font-black text-lg text-[#1C2520] tracking-tight leading-tight">
                ₹ {estimatedLoss.toLocaleString('en-IN')}
              </h3>
              <p className="text-[10px] text-[#68736C] font-medium mt-0.5">
                Based on {affectedAcres} acres at Rajkot mandi rates
              </p>
            </div>
          </div>

          <div className="border-l border-[#EDE3D5] h-10 mx-2" />

          <div className="flex flex-col items-center justify-center shrink-0 min-w-[4rem]">
            <span className="text-[10px] text-[#68736C] font-bold block mb-1">
              Claim readiness
            </span>
            <div className="relative w-10 h-10 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-amber-100"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-[#14472C]"
                  strokeDasharray={`${claimReadiness}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-[11px] font-black text-[#14472C]">
                {claimReadiness}%
              </span>
            </div>
          </div>
        </div>

        {/* 10. Bottom Actions */}
        <div className="pt-2 space-y-2">
          <button
            onClick={handleSaveAndContinue}
            className="w-full py-3.5 rounded-2xl bg-[#EAA335] hover:bg-[#D99326] active:scale-[0.99] text-[#1C2520] font-black text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <span>Continue to Photos</span>
            <span className="font-bold">→</span>
          </button>

          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-1 text-xs font-bold text-[#1B5E3B] hover:underline cursor-pointer text-center block"
          >
            Save draft
          </button>
        </div>
      </div>

      {/* Plot Picker Modal */}
      {showPlotModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-4 border border-[#E5EAE4]">
            <div className="flex items-center justify-between">
              <h4 className="font-black text-sm text-[#1C2520]">
                Select Affected Plot
              </h4>
              <button
                onClick={() => setShowPlotModal(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {AVAILABLE_PLOTS.map((plot) => (
                <div
                  key={plot.id}
                  onClick={() => {
                    setSelectedPlot(plot);
                    setAffectedAcres(Math.min(affectedAcres, plot.totalAcres));
                    setShowPlotModal(false);
                  }}
                  className={`p-3 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                    selectedPlot.id === plot.id
                      ? 'border-[#1B5E3B] bg-[#EBF3EE]'
                      : 'border-[#E5EAE4] bg-white hover:bg-gray-50'
                  }`}
                >
                  <img
                    src={plot.image}
                    alt={plot.name}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h5 className="font-black text-xs text-[#1C2520]">
                      {plot.name} • {plot.variety}
                    </h5>
                    <p className="text-[11px] text-[#68736C]">
                      {plot.totalAcres} acres • {plot.cropName}
                    </p>
                  </div>
                  {selectedPlot.id === plot.id && (
                    <CheckCircle2 className="w-5 h-5 text-[#1B5E3B]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Claim Submission Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl space-y-4 text-center border border-[#E5EAE4]">
            <div className="w-14 h-14 rounded-full bg-[#EBF3EE] text-[#1B5E3B] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-black text-[#1C2520]">
                Damage Claim Generated!
              </h3>
              <p className="text-xs text-[#68736C]">
                Your crop damage dossier for {selectedPlot.name} ({affectedAcres} acres) has been saved and your official PDF document has been downloaded.
              </p>
            </div>

            <div className="p-3 bg-[#FAF5EC] border border-[#EDE3D5] rounded-2xl text-left text-xs space-y-1">
              <div className="flex justify-between font-bold text-[#1C2520]">
                <span>Estimated Claim Value:</span>
                <span className="text-[#14472C]">₹ {estimatedLoss.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#68736C]">
                <span>Readiness Score:</span>
                <span className="font-bold text-[#2E8B57]">{claimReadiness}% (Ready for PMFBY)</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => navigate('/history')}
                className="w-full py-3 rounded-xl bg-[#1B5E3B] text-white font-black text-xs hover:bg-[#14472C] transition-colors cursor-pointer"
              >
                View in History
              </button>

              <button
                onClick={() => navigate('/dashboard')}
                className="w-full py-2.5 rounded-xl bg-white border border-[#E5EAE4] text-[#1C2520] font-bold text-xs hover:bg-gray-50 cursor-pointer"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
