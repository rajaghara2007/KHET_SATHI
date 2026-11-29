import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TopBarTab,
  HeroCard,
  Card,
  Button,
  Badge,
  StatusPill,
  IconTile,
  SectionHeader,
  ProgressBar,
  ProgressRing,
  Photo,
  Skeleton,
} from '../components';
import {
  currentUser,
  mockPlots,
  mockFarmHealth,
  mockWeather,
  mockMandi,
} from '../data/mock';
import {
  Sun,
  Droplets,
  Wind,
  CloudRain,
  Clock,
  Sparkles,
  Camera,
  Mic,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Layers,
  FileWarning,
  Headphones,
  TrendingUp,
  AlertTriangle,
  ChevronDown,
  Check,
  ChevronRight,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // 400ms skeleton loading simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const primaryPlot = mockPlots[0]; // Plot A Grand Naine

  // Calculate vegetative stage progress
  const plotProgress = Math.round(
    (primaryPlot.plantedDay / primaryPlot.totalDays) * 100
  );

  return (
    <div className="flex-1 flex flex-col pb-32 bg-bg relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[350px] bg-forest text-white px-4 py-3 rounded-card shadow-2xl border border-leaf/40 flex items-center gap-2.5 animate-fadeIn">
          <div className="w-6 h-6 rounded-full bg-leaf text-forest flex items-center justify-center shrink-0">
            <Check size={14} strokeWidth={3} />
          </div>
          <span className="text-caption font-bold leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* 1. Header: Logo tile + KhetSathi bold + Banana Advisory + gold PRO pill + Hindi + Bell with red dot */}
      <TopBarTab
        isHomeLogo
        subtitle="Banana Advisory"
        hasUnreadNotification
        onLanguageClick={() => showToast('Language selector: Hindi, Gujarati, Marathi, English')}
        onNotificationClick={() => navigate('/history')}
      />

      <div className="px-5 space-y-4 pt-1">
        {isLoading ? (
          /* ================= SKELETON LOADING STATE (400ms) ================= */
          <div className="space-y-4 animate-pulse">
            {/* Profile Row Skeleton */}
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center gap-3">
                <Skeleton width={48} height={48} rounded="full" />
                <div className="space-y-1.5">
                  <Skeleton width={110} height={12} rounded="sm" />
                  <Skeleton width={140} height={18} rounded="sm" />
                </div>
              </div>
              <Skeleton width={96} height={32} rounded="pill" />
            </div>

            {/* Weather Card Skeleton */}
            <Card className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Skeleton width={32} height={32} rounded="14" />
                  <Skeleton width={160} height={16} rounded="sm" />
                </div>
                <Skeleton width={100} height={22} rounded="pill" />
              </div>
              <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[#E5EBE3]">
                <Skeleton height={28} rounded="md" />
                <Skeleton height={28} rounded="md" />
                <Skeleton height={28} rounded="md" />
                <Skeleton height={28} rounded="md" />
              </div>
            </Card>

            {/* HeroCard Skeleton */}
            <div className="h-56 bg-forest/20 rounded-card p-4 space-y-3">
              <div className="flex justify-between">
                <Skeleton width={110} height={22} rounded="pill" />
                <Skeleton width={100} height={22} rounded="pill" />
              </div>
              <Skeleton width="80%" height={24} rounded="sm" />
              <Skeleton width="95%" height={14} rounded="sm" />
              <div className="flex gap-2 pt-2">
                <Skeleton width="33%" height={32} rounded="pill" />
                <Skeleton width="33%" height={32} rounded="pill" />
                <Skeleton width="33%" height={32} rounded="pill" />
              </div>
              <Skeleton height={52} rounded="pill" />
            </div>

            {/* Farm Health Skeleton */}
            <Card className="flex items-center gap-4">
              <Skeleton width={64} height={64} rounded="full" />
              <div className="flex-1 space-y-2">
                <Skeleton width="60%" height={16} rounded="sm" />
                <Skeleton width="40%" height={12} rounded="sm" />
                <div className="flex gap-1.5">
                  <Skeleton width={60} height={18} rounded="pill" />
                  <Skeleton width={60} height={18} rounded="pill" />
                </div>
              </div>
            </Card>

            {/* 6 Grid Skeleton */}
            <div className="grid grid-cols-2 gap-3">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="h-28 space-y-2">
                  <Skeleton width={36} height={36} rounded="14" />
                  <Skeleton width="70%" height={14} rounded="sm" />
                  <Skeleton width="90%" height={10} rounded="sm" />
                </Card>
              ))}
            </div>
          </div>
        ) : (
          /* ================= LOADED CONTENT ================= */
          <>
            {/* 2. Profile Row */}
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center gap-3">
                {/* Avatar with Verified Tick */}
                <div className="relative shrink-0">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-forest/15 shadow-soft">
                    <Photo tone="farmer" rounded="full" className="w-full h-full" alt="Ramesh Patel" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-green text-white flex items-center justify-center ring-2 ring-card shadow-2xs">
                    <Check size={10} strokeWidth={3} />
                  </div>
                </div>

                {/* Greeting & Name */}
                <div className="select-none">
                  <p className="text-caption text-muted font-medium leading-none">
                    नमस्ते, {currentUser.role}
                  </p>
                  <h2 className="text-title font-bold text-ink leading-tight mt-0.5">
                    {currentUser.name}
                  </h2>
                </div>
              </div>

              {/* Crop Chip with Chevron */}
              <button
                type="button"
                onClick={() => navigate('/farms')}
                className="rounded-pill px-3.5 py-1.5 bg-card border border-[#E5EBE3] shadow-soft inline-flex items-center gap-1.5 hover:bg-tint-success/40 active:scale-95 transition-all cursor-pointer select-none"
              >
                <span className="w-2 h-2 rounded-full bg-banana shrink-0" />
                <span className="text-caption font-semibold text-ink">केला (Banana)</span>
                <ChevronDown size={14} className="text-muted shrink-0" />
              </button>
            </div>

            {/* 3. Weather Card */}
            <Card className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <IconTile
                    size="sm"
                    tone="banana"
                    icon={<Sun size={18} className="text-[#854D0E]" />}
                    className="shrink-0"
                  />
                  <span className="text-[13px] font-bold text-ink whitespace-nowrap">
                    {mockWeather.temp} {mockWeather.condition} · {currentUser.location.split(',')[0]}
                  </span>
                </div>
                <Badge variant="success" size="sm" className="shrink-0 text-[11px] px-2 py-0.5 font-bold">
                  Ideal for Spraying
                </Badge>
              </div>

              {/* 4-Item Weather Row */}
              <div className="grid grid-cols-4 gap-2 pt-2.5 border-t border-[#E5EBE3] text-center">
                <div className="space-y-0.5">
                  <div className="flex items-center justify-center gap-1 text-caption text-muted font-medium">
                    <Droplets size={12} className="text-[#1D4ED8]" />
                    <span>Humidity</span>
                  </div>
                  <p className="text-caption font-bold text-ink">{mockWeather.humidity}%</p>
                </div>

                <div className="space-y-0.5 border-l border-[#E5EBE3]">
                  <div className="flex items-center justify-center gap-1 text-caption text-muted font-medium">
                    <Wind size={12} className="text-green" />
                    <span>Wind</span>
                  </div>
                  <p className="text-caption font-bold text-ink">{mockWeather.wind}</p>
                </div>

                <div className="space-y-0.5 border-l border-[#E5EBE3]">
                  <div className="flex items-center justify-center gap-1 text-caption text-muted font-medium">
                    <CloudRain size={12} className="text-[#1D4ED8]" />
                    <span>Rain</span>
                  </div>
                  <p className="text-caption font-bold text-ink">{mockWeather.rain}%</p>
                </div>

                <div className="space-y-0.5 border-l border-[#E5EBE3]">
                  <div className="flex items-center justify-center gap-1 text-caption text-muted font-medium">
                    <Clock size={12} className="text-[#854D0E]" />
                    <span>Window</span>
                  </div>
                  <p className="text-caption font-bold text-forest">{mockWeather.sprayWindow}</p>
                </div>
              </div>
            </Card>

            {/* 4. HeroCard */}
            <HeroCard className="space-y-4 p-4 shadow-soft">
              {/* Top Row: Gemini Pill + Multi-lingual Chips */}
              <div className="flex items-center justify-between gap-2">
                <Badge
                  variant="banana"
                  icon={<Sparkles size={12} className="text-forest" />}
                  className="bg-banana text-forest font-bold border-0 px-2.5 py-1 shadow-2xs shrink-0 select-none"
                >
                  Gemini AI Active
                </Badge>
                <div className="px-2.5 py-1 rounded-pill bg-white/20 backdrop-blur-xs text-[11px] font-bold text-white border border-white/25 shadow-2xs shrink-0 select-none tracking-tight">
                  हिं · ગુજ · मरा · EN
                </div>
              </div>

              {/* Headline & Subtext */}
              <div className="space-y-1.5">
                <h2 className="text-title font-bold text-white leading-tight">
                  How can we help your farm today?
                </h2>
                <p className="text-caption text-white/85 leading-relaxed">
                  Ask any crop problem by photo, text or voice for instant ICAR-grounded solutions.
                </p>
              </div>

              {/* 3 Small Secondary Action Buttons - Clean Rounded-2xl Glassmorphic Tiles */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/scan')}
                  className="rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 py-3 px-2 flex items-center justify-center gap-1.5 text-white text-[11px] font-bold whitespace-nowrap active:scale-[0.97] transition-all shadow-2xs cursor-pointer select-none"
                >
                  <Camera size={14} className="shrink-0" />
                  <span>Photo Scan</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/ask')}
                  className="rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 py-3 px-2 flex items-center justify-center gap-1.5 text-white text-[11px] font-bold whitespace-nowrap active:scale-[0.97] transition-all shadow-2xs cursor-pointer select-none"
                >
                  <Mic size={14} className="shrink-0" />
                  <span>Voice</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/ask')}
                  className="rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 py-3 px-2 flex items-center justify-center gap-1.5 text-white text-[11px] font-bold whitespace-nowrap active:scale-[0.97] transition-all shadow-2xs cursor-pointer select-none"
                >
                  <MessageSquare size={14} className="shrink-0" />
                  <span>Type</span>
                </button>
              </div>

              {/* The ONLY Primary Button on Screen - Subtle Warm Gradient CTA */}
              <div className="pt-0.5">
                <Button
                  variant="primary"
                  fullWidth
                  icon={<ArrowRight size={18} />}
                  iconPosition="right"
                  onClick={() => navigate('/ask')}
                  className="bg-gradient-to-r from-[#F5C83B] to-[#F0BD24] hover:brightness-105 font-bold shadow-[0_8px_20px_-6px_rgba(245,200,59,0.35)] active:scale-[0.98] transition-all duration-200"
                >
                  Ask Now →
                </Button>
              </div>
            </HeroCard>

            {/* 5. Farm Health Card */}
            <Card className="flex items-center gap-4">
              <div className="shrink-0">
                <ProgressRing
                  percent={mockFarmHealth}
                  tone="forest"
                  size={60}
                  strokeWidth={5}
                />
              </div>

              <div className="flex-1 space-y-1.5 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-card-title font-bold text-forest">
                      {mockFarmHealth}% Healthy
                    </span>
                    <span className="text-caption font-semibold text-green">
                      +4 this week
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-muted">
                    Total 3 Plots
                  </span>
                </div>

                {/* 3 Mini Chips */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Badge variant="success" size="sm" icon={<Droplets size={10} />}>
                    Soil Moisture
                  </Badge>
                  <Badge variant="info" size="sm" icon={<ShieldCheck size={10} />}>
                    Pest Risk (Low)
                  </Badge>
                  <Badge variant="neutral" size="sm" icon={<Calendar size={10} />}>
                    Irrigation (Tomorrow)
                  </Badge>
                </div>
              </div>
            </Card>

            {/* 6. SectionHeader "Farm Services & Tools" with "6 services" + 2-Column Grid */}
            <section className="space-y-2.5 pt-1">
              <SectionHeader
                title="Farm Services & Tools"
                actionText="6 services"
                onActionClick={() => navigate('/farms')}
              />

              <div className="grid grid-cols-2 gap-3">
                {/* 1. Ask KhetSathi */}
                <Card
                  interactive
                  onClick={() => navigate('/ask')}
                  className="flex flex-col justify-between h-[120px] p-3.5 group"
                >
                  <div className="flex items-center justify-between">
                    <IconTile tone="leaf" icon={<Sparkles size={20} />} />
                    <ChevronRight size={16} className="text-muted/60 group-hover:text-forest transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-card-title font-bold text-ink leading-tight">
                      Ask KhetSathi
                    </h4>
                    <p className="text-caption text-muted truncate mt-0.5">
                      AI banana advisor
                    </p>
                  </div>
                </Card>

                {/* 2. Scan Crop with Popular Badge */}
                <Card
                  interactive
                  onClick={() => navigate('/scan')}
                  className="flex flex-col justify-between h-[120px] p-3.5 group relative"
                >
                  <div className="flex items-center justify-between">
                    <IconTile tone="banana" icon={<Camera size={20} />} />
                    <Badge variant="banana" size="sm">
                      Popular
                    </Badge>
                  </div>
                  <div>
                    <h4 className="text-card-title font-bold text-ink leading-tight">
                      Scan Crop
                    </h4>
                    <p className="text-caption text-muted truncate mt-0.5">
                      Instant disease scan
                    </p>
                  </div>
                </Card>

                {/* 3. My Farms */}
                <Card
                  interactive
                  onClick={() => navigate('/farms')}
                  className="flex flex-col justify-between h-[120px] p-3.5 group"
                >
                  <div className="flex items-center justify-between">
                    <IconTile tone="forest" icon={<Layers size={20} />} />
                    <ChevronRight size={16} className="text-muted/60 group-hover:text-forest transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-card-title font-bold text-ink leading-tight">
                      My Farms
                    </h4>
                    <p className="text-caption text-muted truncate mt-0.5">
                      Plots & stages
                    </p>
                  </div>
                </Card>

                {/* 4. Crop History */}
                <Card
                  interactive
                  onClick={() => navigate('/history')}
                  className="flex flex-col justify-between h-[120px] p-3.5 group"
                >
                  <div className="flex items-center justify-between">
                    <IconTile tone="info" icon={<Clock size={20} />} />
                    <ChevronRight size={16} className="text-muted/60 group-hover:text-forest transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-card-title font-bold text-ink leading-tight">
                      Crop History
                    </h4>
                    <p className="text-caption text-muted truncate mt-0.5">
                      Past diagnoses
                    </p>
                  </div>
                </Card>

                {/* 5. Report Crop Damage */}
                <Card
                  interactive
                  onClick={() => navigate('/report')}
                  className="flex flex-col justify-between h-[120px] p-3.5 group"
                >
                  <div className="flex items-center justify-between">
                    <IconTile tone="danger" icon={<FileWarning size={20} />} />
                    <ChevronRight size={16} className="text-muted/60 group-hover:text-forest transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-card-title font-bold text-ink leading-tight">
                      Report Crop Damage
                    </h4>
                    <p className="text-caption text-muted truncate mt-0.5">
                      Loss estimation
                    </p>
                  </div>
                </Card>

                {/* 6. Expert Assistance */}
                <Card
                  interactive
                  onClick={() => navigate('/experts')}
                  className="flex flex-col justify-between h-[120px] p-3.5 group"
                >
                  <div className="flex items-center justify-between">
                    <IconTile tone="green" icon={<Headphones size={20} />} />
                    <ChevronRight size={16} className="text-muted/60 group-hover:text-forest transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-card-title font-bold text-ink leading-tight">
                      Expert Assistance
                    </h4>
                    <p className="text-caption text-muted truncate mt-0.5">
                      Connect with KVK
                    </p>
                  </div>
                </Card>
              </div>
            </section>

            {/* 7. Horizontal Scroll Row: Mandi Card + Leaf Spot Risk Alert Card */}
            <section className="space-y-2 pt-1">
              <div className="flex gap-3 overflow-x-auto pb-1.5 -mx-5 px-5 no-scrollbar snap-x">
                {/* Mandi Card */}
                <Card
                  interactive
                  onClick={() => showToast(`Mandi Rate: ${mockMandi.crop} at ${mockMandi.market} is ₹${mockMandi.price}/${mockMandi.unit}`)}
                  className="w-[270px] shrink-0 p-3.5 space-y-2 snap-start"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-caption font-semibold text-muted">
                      APMC Mandi Rates
                    </span>
                    <Badge variant="success" size="sm" icon={<TrendingUp size={10} />}>
                      {mockMandi.change}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-card-title font-bold text-ink leading-tight">
                        {mockMandi.crop} · Rajkot
                      </h4>
                      <p className="text-[13px] font-bold text-forest mt-0.5">
                        ₹{mockMandi.price.toLocaleString('en-IN')}/{mockMandi.unit}
                      </p>
                    </div>

                    {/* Mini SVG Sparkline */}
                    <div className="w-16 h-7 text-green shrink-0">
                      <svg viewBox="0 0 64 24" className="w-full h-full" fill="none">
                        <defs>
                          <linearGradient id="mandiSpark" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1E7A56" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#1E7A56" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M2,20 Q18,18 32,12 T50,8 T62,3"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M2,20 Q18,18 32,12 T50,8 T62,3 L62,24 L2,24 Z"
                          fill="url(#mandiSpark)"
                        />
                      </svg>
                    </div>
                  </div>
                </Card>

                {/* Leaf Spot Risk Warning Card */}
                <div
                  onClick={() => navigate('/diagnosis')}
                  className="w-[270px] shrink-0 p-3.5 rounded-card bg-tint-warning border border-banana/50 text-[#854D0E] shadow-soft space-y-2 snap-start cursor-pointer hover:border-banana active:scale-[0.99] transition-all select-none"
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="warning" size="sm" icon={<AlertTriangle size={10} />}>
                      Advisory
                    </Badge>
                    <span className="text-[11px] font-semibold text-[#854D0E]/80">
                      High Humidity
                    </span>
                  </div>

                  <div>
                    <h4 className="text-card-title font-bold text-[#854D0E] leading-tight">
                      Leaf spot risk rising in your area
                    </h4>
                    <p className="text-caption text-[#854D0E]/80 mt-0.5 leading-snug">
                      Inspect Plot B lower canopy today
                    </p>
                  </div>
                </div>

                {/* Trailing spacer for end of scroll */}
                <div className="w-2 shrink-0" />
              </div>
            </section>

            {/* 8. SectionHeader "My Registered Crops (3)" with "+ Add Crop" & Plot A Card */}
            <section className="space-y-2.5 pt-1">
              <SectionHeader
                title="My Registered Crops (3)"
                actionText="+ Add Crop"
                onActionClick={() => navigate('/farms')}
              />

              <Card
                interactive
                onClick={() => navigate(`/farms/${primaryPlot.id}`)}
                className="p-3.5 space-y-3 group"
              >
                <div className="flex items-center gap-3">
                  {/* Banana Photo Component */}
                  <div className="w-16 h-16 shrink-0">
                    <Photo tone="banana" rounded="14" className="w-full h-full" alt="Plot A Banana" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-card-title font-bold text-ink truncate group-hover:text-forest transition-colors">
                        {primaryPlot.name} · {primaryPlot.acres} acres
                      </h4>
                      <StatusPill status="healthy" label={primaryPlot.status} />
                    </div>

                    <p className="text-caption text-muted font-medium">
                      Day {primaryPlot.plantedDay} · {primaryPlot.stage} ({primaryPlot.variety})
                    </p>

                    <div className="flex items-center justify-between text-caption font-semibold text-forest pt-0.5">
                      <span>Harvest in {primaryPlot.harvestInDays} days</span>
                      <span>{plotProgress}%</span>
                    </div>
                  </div>
                </div>

                {/* Progress Bar 56% */}
                <ProgressBar value={plotProgress} tone="forest" height={6} />
              </Card>
            </section>

            {/* Bottom clearance spacer */}
            <div className="h-8 shrink-0" />
          </>
        )}
      </div>
    </div>
  );
};