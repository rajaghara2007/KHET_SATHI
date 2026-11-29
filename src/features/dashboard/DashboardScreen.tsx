import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Camera,
  Mic,
  FolderArchive,
  Clock,
  FileSpreadsheet,
  Headset,
  Sun,
  Sprout,
  Droplets,
  Wind,
  CloudRain,
  Globe,
  Bell,
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  X,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { useAppStore } from '../../lib/store';
import { CROPS_CATALOG } from '../../lib/cropCatalog';

const CROP_EMOJIS: Record<string, string> = {
  banana: '🍌',
  cotton: '☁️',
  wheat: '🌾',
  rice: '🌾',
  groundnut: '🥜',
  tomato: '🍅',
  potato: '🥔',
  onion: '🧅',
  sugarcane: '🎋',
  maize: '🌽',
  bajra: '🌾',
  soybean: '🌱',
  chilli: '🌶️',
  mustard: '🌼',
  gram: '🫘',
  pigeonpea: '🫘',
  mango: '🥭',
};

const GREETINGS: Record<string, string> = {
  en: 'Namaste,',
  hi: 'नमस्ते,',
  gu: 'નમસ્તે,',
  mr: 'नमस्ते,',
  pa: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ,',
  bn: 'নমস্কার,',
  ta: 'வணக்கம்,',
  te: 'నమస్కారం,',
};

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

export const DashboardScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { selectedCrop, userProfile, language, setIsLangModalOpen } = useAppStore();

  const [activeTab, setActiveTab] = useState<'health' | 'mandi' | 'alert'>('health');
  const [showAlertModal, setShowAlertModal] = useState(false);

  // Default to banana as in the user's uploaded mockup, or use selected crop
  const defaultCrop = CROPS_CATALOG.find((c) => c.slug === 'banana') || CROPS_CATALOG[0]!;
  const currentCrop = selectedCrop || defaultCrop;
  const currentCropEmoji = CROP_EMOJIS[currentCrop.slug] || '🌱';
  const currentCropName = currentCrop.names[language] || currentCrop.names.en;

  const farmerName = userProfile?.display_name || 'Ramesh Patel';
  const greetingText = GREETINGS[language] || 'नमस्ते,';

  // Registered crops
  const registeredCrops = [
    {
      id: 'plot-a',
      cropSlug: 'banana',
      plotName: 'Plot A',
      area: '2.5 Acres',
      stage: 'Day 62 (Vegetative)',
      progress: 62,
      health: 'Good (92%)',
      statusVariant: 'success' as const,
      image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'plot-b',
      cropSlug: 'cotton',
      plotName: 'Plot B',
      area: '1.8 Acres',
      stage: 'Boll Development',
      progress: 75,
      health: 'Watch (84%)',
      statusVariant: 'warning' as const,
      image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'plot-c',
      cropSlug: 'wheat',
      plotName: 'North Field',
      area: '3.0 Acres',
      stage: 'Tillering Phase',
      progress: 45,
      health: 'Optimal (96%)',
      statusVariant: 'success' as const,
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=300&q=80',
    },
  ];

  return (
    <div className="relative flex-1 pb-24 bg-[#F8F9F5] overflow-x-hidden">
      {/* 0. Aesthetic Organic Sage-Green Background Wave at the top right */}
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
        {/* 1. Integrated Header matching mockup */}
        <div className="flex items-center justify-between">
          {/* Logo & App Title */}
          <div
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1B5E3B] flex items-center justify-center text-white shadow-xs">
              <Sprout className="w-5 h-5 text-[#A3C76D]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-black text-base leading-tight text-[#14472C] tracking-tight">
                  KhetSathi
                </h1>
                <span className="px-1.5 py-0.2 rounded text-[9px] font-black bg-[#FDE68A] text-[#854D0E] border border-[#F59E0B]/30 tracking-wider">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-[#2E8B57] font-semibold -mt-0.5">
                {currentCropName} Advisory
              </p>
            </div>
          </div>

          {/* Right Controls: Language Button & Notification Bell */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsLangModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#E5EAE4] text-[#14472C] text-xs font-bold hover:bg-white active:bg-[#EBF3EE] transition-colors cursor-pointer shadow-2xs"
            >
              <Globe className="w-3.5 h-3.5 text-[#2E8B57]" />
              <span>{LANGUAGE_LABELS[language] || 'हिन्दी'}</span>
            </button>

            <button
              onClick={() => setShowAlertModal(true)}
              aria-label="Notifications"
              className="relative p-2 rounded-full bg-white/90 backdrop-blur-xs border border-[#E5EAE4] text-[#1C2520] hover:bg-white active:bg-gray-100 transition-colors cursor-pointer shadow-2xs"
            >
              <Bell className="w-4 h-4 text-[#1C2520]" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#E9A23B] ring-2 ring-white" />
            </button>
          </div>
        </div>

        {/* 2. Warm Cream Greeting & Weather Card */}
        <div className="rounded-2xl bg-[#FAF5EC] border border-[#EDE3D5] p-3.5 shadow-2xs">
          {/* Top Row: Farmer Profile & Quick Crop Switcher */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=120&q=80"
                  alt="Farmer Crop Avatar"
                  className="w-12 h-12 rounded-xl object-cover border border-[#EDE3D5] shadow-2xs"
                />
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#1B5E3B] border-2 border-[#FAF5EC] flex items-center justify-center text-[8px] font-black text-white">
                  ✓
                </span>
              </div>

              <div>
                <span className="text-xs text-[#68736C] font-medium">
                  {greetingText}
                </span>
                <h2 className="text-sm font-black text-[#1C2520] leading-tight">
                  {farmerName}
                </h2>
              </div>
            </div>

            {/* Quick Crop Selector Button */}
            <button
              onClick={() => navigate('/crops')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 border border-[#EDE3D5] text-xs font-bold text-[#1C2520] hover:bg-white transition-all cursor-pointer shadow-2xs active:scale-95"
            >
              <span>{currentCropEmoji}</span>
              <span>{currentCropName}</span>
              <span className="text-[10px] text-[#68736C]">▾</span>
            </button>
          </div>

          {/* Divider */}
          <div className="border-t border-[#EDE3D5]/80 my-2.5" />

          {/* Bottom Row: Weather Info */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#1C2520]">
                <Sun className="w-4 h-4 text-[#E9A23B] fill-[#E9A23B] shrink-0" />
                <span>Rajkot, Gujarat • 28°C Sunny</span>
              </div>

              <span className="px-2 py-0.5 rounded-full bg-[#14472C] text-[#A3C76D] text-[10px] font-extrabold tracking-tight">
                Ideal for Spraying (6–8 AM)
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-semibold text-[#68736C] pt-0.5">
              <span className="flex items-center gap-1">
                <Droplets className="w-3 h-3 text-sky-500" />
                54%
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Wind className="w-3 h-3 text-emerald-600" />
                8 km/h
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <CloudRain className="w-3 h-3 text-blue-400" />
                0%
              </span>
            </div>
          </div>
        </div>

        {/* 3. Hero AI Assistant Card ("Need help with your banana crop?") */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0D472B] via-[#0A3B23] to-[#072C1A] text-white p-4 shadow-lg shadow-[#0D472B]/20 relative overflow-hidden">
          {/* Subtle background sprout watermark */}
          <Sprout className="w-36 h-36 text-white/5 absolute -bottom-8 -right-6 pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <div>
              <h3 className="font-black text-base text-white leading-tight">
                Need help with your {currentCropName.toLowerCase()} crop?
              </h3>
              <p className="text-xs text-[#D1E7DD] font-medium mt-1 leading-snug">
                ICAR-grounded instant answers in Hindi, Gujarati, Marathi & English
              </p>
            </div>

            {/* Two Action Buttons: Scan Crop & Speak */}
            <div className="grid grid-cols-2 gap-2.5 pt-0.5">
              <button
                onClick={() => navigate('/scan')}
                className="py-2.5 px-3 rounded-xl bg-[#EAA335] hover:bg-[#D99326] active:scale-[0.98] text-[#1C2520] font-black text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Camera className="w-4 h-4 stroke-[2.5]" />
                <span>Scan Crop</span>
              </button>

              <button
                onClick={() => navigate('/ask?mode=voice')}
                className="py-2.5 px-3 rounded-xl bg-white hover:bg-white/95 active:scale-[0.98] text-[#0D472B] font-black text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Mic className="w-4 h-4 text-[#0D472B] stroke-[2.5]" />
                <span>Speak</span>
              </button>
            </div>

            {/* Bottom Row: Text input launcher & Gemini badge */}
            <div className="flex items-center gap-2 pt-1">
              <div
                onClick={() => navigate('/ask')}
                className="flex-1 bg-black/25 hover:bg-black/35 border border-white/10 rounded-xl px-3 py-2 text-xs text-white/75 flex items-center justify-between cursor-pointer transition-colors"
              >
                <span className="truncate">Ask KhetSathi by typing...</span>
                <span className="text-white/80 font-bold ml-1">→</span>
              </div>

              <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EAA335]/20 border border-[#EAA335]/40 text-[#F5C067] text-[10px] font-extrabold shrink-0">
                <Sparkles className="w-3 h-3 text-[#EAA335]" />
                <span>Gemini AI Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Quick Metric Chips Row */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          <button
            onClick={() => setActiveTab('health')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap shadow-2xs ${
              activeTab === 'health'
                ? 'bg-[#0D472B] text-white shadow-xs'
                : 'bg-white border border-[#E5EAE4] text-[#1C2520] hover:bg-gray-50'
            }`}
          >
            Farm Health (86%)
          </button>

          <button
            onClick={() => setActiveTab('mandi')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 shadow-2xs ${
              activeTab === 'mandi'
                ? 'bg-[#0D472B] text-white shadow-xs'
                : 'bg-white border border-[#E5EAE4] text-[#1C2520] hover:bg-gray-50'
            }`}
          >
            <span>Mandi ₹2,150</span>
            <span className="text-emerald-600 font-black text-[10px]">▲</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('alert');
              setShowAlertModal(true);
            }}
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#FDF2F0] border border-[#F5C2B9] text-[#D9534F] hover:bg-[#FBE7E4] transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 shadow-2xs"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-[#D9534F]" />
            <span>1 Alert</span>
          </button>
        </div>

        {/* 5. Farm Health Summary Card matching mockup */}
        <div className="bg-white rounded-2xl border border-[#E5EAE4] p-3.5 shadow-2xs flex items-center justify-between">
          {/* Left: Circular health metric */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-100"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-[#0D472B]"
                  strokeDasharray="86, 100"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-[11px] font-black text-[#0D472B]">86%</span>
            </div>

            <div>
              <h4 className="text-xs font-black text-[#1C2520] leading-tight">
                86% Healthy
              </h4>
              <span className="text-[10px] font-bold text-[#2E8B57]">
                [+4 this week]
              </span>
            </div>
          </div>

          {/* Right: Quick indicators */}
          <div className="flex items-center gap-2.5 text-[11px] font-semibold text-[#1C2520]">
            <div className="flex items-center gap-1">
              <span className="text-amber-700">🪵</span>
              <span>Soil: Optimal</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <span className="text-emerald-700">🐛</span>
              <span>Pest: Low</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <span className="text-blue-600">💧</span>
              <span>Water: Tomorrow</span>
            </div>
          </div>
        </div>

        {/* 6. FARM SERVICES & TOOLS (2x2 Grid) */}
        <div>
          <div className="flex items-center justify-between mb-2 px-0.5">
            <h4 className="text-xs font-black text-[#1C2520] uppercase tracking-wider">
              Farm Services & Tools
            </h4>
            <button
              onClick={() => navigate('/records')}
              className="text-xs font-bold text-[#1B5E3B] hover:underline cursor-pointer"
            >
              View all 6 →
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {/* Card 1: My Farms */}
            <div
              onClick={() => navigate('/records')}
              className="bg-white rounded-2xl border border-[#E5EAE4] p-3 shadow-2xs hover:border-[#1B5E3B]/40 active:scale-[0.99] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
                <FolderArchive className="w-4 h-4" />
              </div>
              <div>
                <h5 className="font-black text-xs text-[#1C2520] leading-tight">
                  My Farms
                </h5>
                <p className="text-[10px] text-[#68736C] font-medium mt-0.5">
                  Plots & stages
                </p>
              </div>
            </div>

            {/* Card 2: Crop History */}
            <div
              onClick={() => navigate('/history')}
              className="bg-white rounded-2xl border border-[#E5EAE4] p-3 shadow-2xs hover:border-[#1B5E3B]/40 active:scale-[0.99] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-2">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h5 className="font-black text-xs text-[#1C2520] leading-tight">
                  Crop History
                </h5>
                <p className="text-[10px] text-[#68736C] font-medium mt-0.5">
                  Past diagnoses
                </p>
              </div>
            </div>

            {/* Card 3: Report Crop Damage */}
            <div
              onClick={() => navigate('/damage')}
              className="bg-white rounded-2xl border border-[#E5EAE4] p-3 shadow-2xs hover:border-[#1B5E3B]/40 active:scale-[0.99] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-2">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <div>
                <h5 className="font-black text-xs text-[#1C2520] leading-tight">
                  Report Crop Damage
                </h5>
                <p className="text-[10px] text-[#68736C] font-medium mt-0.5">
                  Acreage & claims
                </p>
              </div>
            </div>

            {/* Card 4: Expert Assistance */}
            <div
              onClick={() => navigate('/expert')}
              className="bg-white rounded-2xl border border-[#E5EAE4] p-3 shadow-2xs hover:border-[#1B5E3B]/40 active:scale-[0.99] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-2">
                <Headset className="w-4 h-4" />
              </div>
              <div>
                <h5 className="font-black text-xs text-[#1C2520] leading-tight">
                  Expert Assistance (KVK)
                </h5>
                <p className="text-[10px] text-[#68736C] font-medium mt-0.5">
                  Agronomist desk
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 7. MY REGISTERED CROPS Section */}
        <div>
          <div className="flex items-center justify-between mb-2 px-0.5">
            <h4 className="text-xs font-black text-[#1C2520] uppercase tracking-wider">
              My Registered Crops ({registeredCrops.length})
            </h4>
            <button
              onClick={() => navigate('/crops')}
              className="text-xs font-bold text-[#1B5E3B] hover:underline cursor-pointer flex items-center gap-0.5"
            >
              <span>+ Add Crop</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {registeredCrops.map((crop) => (
              <div
                key={crop.id}
                onClick={() => navigate('/records')}
                className="bg-white rounded-2xl border border-[#E5EAE4] p-3 shadow-2xs hover:border-[#1B5E3B]/40 transition-all cursor-pointer flex items-center gap-3"
              >
                <img
                  src={crop.image}
                  alt={crop.plotName}
                  className="w-12 h-12 rounded-xl object-cover border border-[#E5EAE4] shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <h5 className="font-black text-xs text-[#1C2520] truncate">
                      {crop.plotName} • {crop.area}
                    </h5>
                    <Badge variant={crop.statusVariant} size="sm">
                      {crop.health}
                    </Badge>
                  </div>

                  <p className="text-[10px] text-[#68736C] font-medium mb-1.5 truncate">
                    {crop.stage}
                  </p>

                  {/* Growth Progress Bar */}
                  <div className="w-full h-1.5 bg-[#E5EAE4] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1B5E3B] rounded-full transition-all duration-500"
                      style={{ width: `${crop.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alert / Notification Modal */}
      {showAlertModal && (
        <div className="fixed inset-0 max-w-[390px] mx-auto z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-4 border border-[#E5EAE4]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <h4 className="font-black text-sm text-[#1C2520]">
                  Agricultural Notice
                </h4>
              </div>
              <button
                onClick={() => setShowAlertModal(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs text-[#1C2520]">
              <div className="p-3 rounded-xl bg-[#FAF5EC] border border-[#EDE3D5]">
                <p className="font-bold text-[#14472C] mb-1">
                  🌾 Mandi Price Alert • Rajkot APMC
                </p>
                <p className="text-[#68736C] leading-relaxed">
                  Banana prices rose by ₹120 to ₹2,150/quintal today with high wholesale demand.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#EBF3EE] border border-[#1B5E3B]/20">
                <p className="font-bold text-[#14472C] mb-1">
                  ☀️ Weather & Spraying Window
                </p>
                <p className="text-[#68736C] leading-relaxed">
                  Relative humidity is at 54% with zero rain probability. Ideal for foliar nutrition application between 6:00 AM – 8:00 AM.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowAlertModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#1B5E3B] text-white font-black text-xs hover:bg-[#14472C] transition-colors cursor-pointer"
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
