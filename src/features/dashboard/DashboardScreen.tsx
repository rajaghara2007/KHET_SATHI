import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Camera,
  FolderArchive,
  FileSpreadsheet,
  Headset,
  ArrowRight,
  Sun,
  Sprout,
  CheckCircle2,
  Clock,
  ChevronRight,
  Plus,
  ScanLine,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { useAppStore } from '../../lib/store';
import { CROPS_CATALOG } from '../../lib/cropCatalog';

export const DashboardScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { selectedCrop, userProfile, language } = useAppStore();

  const currentCrop = selectedCrop || CROPS_CATALOG[0]!;
  const farmerName = userProfile?.display_name || 'Ramesh Patel';
  const stateLocation = userProfile?.district
    ? `${userProfile.district}, ${userProfile.state || 'India'}`
    : 'Rajkot, Gujarat';

  // Sample farmer crops
  const farmerCrops = [
    {
      id: 'crop-cotton',
      name: 'Cotton (कपास)',
      stage: 'Boll Development',
      area: '2.5 Acres',
      health: 'Good',
      statusVariant: 'success' as const,
      image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'crop-wheat',
      name: 'Wheat (गेहूं)',
      stage: 'Vegetative Phase',
      area: '1.5 Acres',
      health: 'Under Watch',
      statusVariant: 'warning' as const,
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'crop-groundnut',
      name: 'Groundnut (मूंगफली)',
      stage: 'Early Flowering',
      area: '0.8 Acres',
      health: 'Normal',
      statusVariant: 'primary' as const,
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=300&q=80',
    },
  ];

  return (
    <div className="flex-1 p-4 pb-24 space-y-4 bg-[#F6F8F4]">
      {/* 1. Header Greeting & Weather Strip */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=120&q=80"
              alt="Farmer avatar"
              className="w-12 h-12 rounded-2xl object-cover border-2 border-[#1B5E3B] shadow-xs"
            />
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#1B5E3B] border-2 border-white flex items-center justify-center text-[8px] font-black text-white">
              ✓
            </span>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-extrabold text-[#68736C] uppercase tracking-wide">
                Namaste, Kisan Mitra
              </span>
            </div>
            <h2 className="text-base font-black text-[#1C2520] leading-tight">
              {farmerName}
            </h2>
          </div>
        </div>

        {/* Crop Badge Pill */}
        <button
          onClick={() => navigate('/crops')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF3EE] border border-[#1B5E3B]/20 text-[#1B5E3B] text-xs font-bold hover:bg-[#D9EADF] transition-colors cursor-pointer shadow-2xs"
        >
          <Sprout className="w-3.5 h-3.5 text-[#1B5E3B]" />
          <span>{currentCrop.names[language] || currentCrop.names.en}</span>
          <span className="text-[10px] text-[#2E8B57]">▾</span>
        </button>
      </div>

      {/* Weather Strip */}
      <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#E5EAE4] text-xs shadow-2xs">
        <div className="flex items-center gap-2 font-bold text-[#1B5E3B]">
          <Sun className="w-4 h-4 text-[#E9A23B] fill-[#E9A23B]" />
          <span>📍 {stateLocation} • 28°C Sunny</span>
        </div>
        <span className="text-[11px] font-semibold text-[#68736C]">Ideal for Spraying</span>
      </div>

      {/* 2. Hero Action Card: "Ask KhetSathi" */}
      <div
        onClick={() => navigate('/ask')}
        className="touch-target cursor-pointer rounded-3xl bg-gradient-to-br from-[#1B5E3B] via-[#14472C] to-[#0F3521] text-white p-4.5 shadow-lg shadow-[#1B5E3B]/20 relative overflow-hidden group transition-all duration-200 active:scale-[0.99]"
      >
        {/* Subtle decorative leaf watermark */}
        <Sprout className="w-36 h-36 text-white/5 absolute -bottom-8 -right-6 pointer-events-none group-hover:scale-110 transition-transform duration-500" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[#A3C76D] text-[10px] font-black uppercase tracking-wider flex items-center gap-1 border border-white/20">
              <Sparkles className="w-3 h-3 text-[#A3C76D]" />
              Gemini AI Active
            </span>
            <span className="text-[11px] font-bold text-white/70">
              Hindi • Guj • Mar • Eng
            </span>
          </div>

          <h3 className="font-black text-lg text-white leading-tight">
            How can we help your farm today?
          </h3>
          <p className="text-xs text-[#EBF3EE] mt-1 leading-snug font-medium">
            Ask any crop problem by photo, text or voice for instant ICAR-grounded solutions.
          </p>

          <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/15">
            <div className="flex items-center gap-3 text-xs font-bold text-[#A3C76D]">
              <span className="flex items-center gap-1">
                <Camera className="w-3.5 h-3.5" /> Photo Scan
              </span>
              <span>•</span>
              <span>Voice Read-Aloud</span>
            </div>

            <div className="flex items-center gap-1 text-xs font-black text-white bg-white/20 px-3 py-1.5 rounded-xl backdrop-blur-xs group-hover:bg-[#A3C76D] group-hover:text-[#14472C] transition-colors">
              <span>Ask Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Main Feature Grid (6 Cards) */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h4 className="text-xs font-black text-[#1C2520] uppercase tracking-wider">
            Farm Services & Tools
          </h4>
          <span className="text-[11px] text-[#68736C] font-semibold">6 Services</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {/* Card 1: Ask AI */}
          <Card
            interactive
            onClick={() => navigate('/ask')}
            className="p-3.5 border-[#E5EAE4] hover:border-[#1B5E3B]/40 bg-white shadow-2xs"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EBF3EE] text-[#1B5E3B] flex items-center justify-center mb-2">
              <Sparkles className="w-5 h-5 text-[#1B5E3B]" />
            </div>
            <h5 className="font-extrabold text-xs text-[#1C2520] leading-tight">
              Ask KhetSathi
            </h5>
            <p className="text-[10px] text-[#68736C] mt-0.5 font-medium">
              Voice & text agri chat
            </p>
          </Card>

          {/* Card 2: Scan Crop */}
          <Card
            interactive
            onClick={() => navigate('/scan')}
            className="p-3.5 border-[#E5EAE4] hover:border-[#1B5E3B]/40 bg-white shadow-2xs"
          >
            <div className="w-9 h-9 rounded-xl bg-[#F4F8EE] text-[#1B5E3B] flex items-center justify-center mb-2 border border-[#A3C76D]/30">
              <ScanLine className="w-5 h-5 text-[#1B5E3B]" />
            </div>
            <h5 className="font-extrabold text-xs text-[#1C2520] leading-tight">
              Scan Crop
            </h5>
            <p className="text-[10px] text-[#68736C] mt-0.5 font-medium">
              Camera disease scanner
            </p>
          </Card>

          {/* Card 3: My Farms */}
          <Card
            interactive
            onClick={() => navigate('/records')}
            className="p-3.5 border-[#E5EAE4] hover:border-[#1B5E3B]/40 bg-white shadow-2xs"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-2">
              <FolderArchive className="w-5 h-5" />
            </div>
            <h5 className="font-extrabold text-xs text-[#1C2520] leading-tight">
              My Farms
            </h5>
            <p className="text-[10px] text-[#68736C] mt-0.5 font-medium">
              Plots & growth stages
            </p>
          </Card>

          {/* Card 4: Crop History */}
          <Card
            interactive
            onClick={() => navigate('/history')}
            className="p-3.5 border-[#E5EAE4] hover:border-[#1B5E3B]/40 bg-white shadow-2xs"
          >
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center mb-2">
              <Clock className="w-5 h-5" />
            </div>
            <h5 className="font-extrabold text-xs text-[#1C2520] leading-tight">
              Crop History
            </h5>
            <p className="text-[10px] text-[#68736C] mt-0.5 font-medium">
              Past diagnoses & queries
            </p>
          </Card>

          {/* Card 5: Report Crop Damage */}
          <Card
            interactive
            onClick={() => navigate('/damage')}
            className="p-3.5 border-[#E5EAE4] hover:border-[#1B5E3B]/40 bg-white shadow-2xs"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-2">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h5 className="font-extrabold text-xs text-[#1C2520] leading-tight">
              Report Crop Damage
            </h5>
            <p className="text-[10px] text-[#68736C] mt-0.5 font-medium">
              Acreage loss & PDF claims
            </p>
          </Card>

          {/* Card 6: Expert Assistance */}
          <Card
            interactive
            onClick={() => navigate('/expert')}
            className="p-3.5 border-[#E5EAE4] hover:border-[#1B5E3B]/40 bg-white shadow-2xs"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-2">
              <Headset className="w-5 h-5" />
            </div>
            <h5 className="font-extrabold text-xs text-[#1C2520] leading-tight">
              Expert Assistance
            </h5>
            <p className="text-[10px] text-[#68736C] mt-0.5 font-medium">
              KVK Agronomist desk
            </p>
          </Card>
        </div>
      </div>

      {/* 4. "My Crops" Section */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h4 className="text-xs font-black text-[#1C2520] uppercase tracking-wider">
            My Registered Crops ({farmerCrops.length})
          </h4>
          <button
            onClick={() => navigate('/crops')}
            className="text-xs font-bold text-[#1B5E3B] hover:underline cursor-pointer flex items-center gap-0.5"
          >
            <span>+ Add Crop</span>
          </button>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {farmerCrops.map((crop) => (
            <div
              key={crop.id}
              onClick={() => navigate('/records')}
              className="min-w-[170px] bg-white rounded-2xl border border-[#E5EAE4] p-3 shadow-2xs hover:border-[#1B5E3B]/40 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-center gap-2 mb-2">
                <img
                  src={crop.image}
                  alt={crop.name}
                  className="w-9 h-9 rounded-xl object-cover border border-[#E5EAE4]"
                />
                <div className="flex-1 truncate">
                  <h6 className="font-extrabold text-xs text-[#1C2520] truncate">
                    {crop.name.split(' (')[0]}
                  </h6>
                  <span className="text-[10px] text-[#68736C] block truncate">
                    {crop.area}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E5EAE4] flex items-center justify-between">
                <span className="text-[10px] text-[#68736C] font-semibold truncate">
                  {crop.stage}
                </span>
                <Badge variant={crop.statusVariant} size="sm">
                  {crop.health}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Recent Activity Section */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h4 className="text-xs font-black text-[#1C2520] uppercase tracking-wider">
            Recent Farm Activity
          </h4>
          <button
            onClick={() => navigate('/history')}
            className="text-xs font-bold text-[#1B5E3B] hover:underline cursor-pointer"
          >
            See All
          </button>
        </div>

        <div className="space-y-2.5">
          <Card
            interactive
            onClick={() => navigate('/case/demo-case-1')}
            className="p-3.5 border-[#E5EAE4] hover:border-[#1B5E3B]/40 bg-white shadow-2xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <Badge variant="success" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
                    Answered by Gemini
                  </Badge>
                  <span className="text-[10px] text-[#68736C] font-semibold">92% Match</span>
                </div>
                <h5 className="font-extrabold text-xs text-[#1C2520] leading-snug">
                  "Why are my wheat leaves turning yellow?"
                </h5>
                <p className="text-[11px] text-[#68736C] mt-1 flex items-center gap-2">
                  <span>Nov 21, 2024</span>
                  <span>•</span>
                  <span className="font-bold text-[#1B5E3B]">Wheat (गेहूं)</span>
                  <span>•</span>
                  <span>Plot A</span>
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#68736C] self-center shrink-0" />
            </div>
          </Card>

          <Card
            interactive
            onClick={() => navigate('/case/demo-case-2')}
            className="p-3.5 border-[#E5EAE4] hover:border-[#1B5E3B]/40 bg-white shadow-2xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <Badge variant="warning" size="sm" icon={<Clock className="w-3 h-3" />}>
                    Needs Follow-up
                  </Badge>
                  <span className="text-[10px] text-[#68736C] font-semibold">Symptoms noted</span>
                </div>
                <h5 className="font-extrabold text-xs text-[#1C2520] leading-snug">
                  "Cotton leaves curling with black necrotic spots"
                </h5>
                <p className="text-[11px] text-[#68736C] mt-1 flex items-center gap-2">
                  <span>Yesterday</span>
                  <span>•</span>
                  <span className="font-bold text-[#1B5E3B]">Cotton (कपास)</span>
                  <span>•</span>
                  <span>South Plot</span>
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#68736C] self-center shrink-0" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
