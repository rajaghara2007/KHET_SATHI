import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TopBarInner,
  Card,
  StatusPill,
  ProgressRing,
  SectionHeader,
  IconTile,
  Chip,
  Button,
} from '../components';
import { mockDiagnosis, mockWeather } from '../data/mock';
import {
  Share2,
  Calendar,
  Volume2,
  Bookmark,
  ShieldCheck,
  ArrowRight,
  ThumbsUp,
  ThumbsDown,
  Check,
  Sprout,
  Wind,
  Sparkles,
} from 'lucide-react';

export const DiagnosisPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isScheduled, setIsScheduled] = useState<boolean>(false);

  // Show temporary toast notification
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'KhetSathi Diagnosis - Sigatoka Leaf Spot',
        text: 'AI diagnosis report for Plot A Grand Naine: Sigatoka Leaf Spot (92% match).',
        url: window.location.href,
      }).catch(() => triggerToast('Link copied to clipboard!'));
    } else {
      triggerToast('Diagnosis report link copied to clipboard!');
    }
  };

  const handleAddToSchedule = () => {
    setIsScheduled(true);
    triggerToast('Added to schedule for tomorrow 6-9 AM');
  };

  const handleAudioPlayback = () => {
    setIsPlayingAudio(true);
    triggerToast('Playing spoken ICAR guidance in Hindi...');
    setTimeout(() => setIsPlayingAudio(false), 3000);
  };

  const actionsMeta = [
    {
      title: mockDiagnosis.actions[0] || 'Spray Propiconazole 25% EC (1 ml/L)',
      desc: 'Systemic triazole fungicide providing rapid curative & protective control.',
    },
    {
      title: mockDiagnosis.actions[1] || 'Best window Tomorrow 6-9 AM (Wind 8 km/h)',
      desc: `High relative humidity (${mockWeather.humidity}%) & low wind speed avoid drift.`,
    },
    {
      title: mockDiagnosis.actions[2] || 'Remove and burn heavily spotted lower leaves',
      desc: 'Sanitation practice to stop conidial spore showers onto younger leaves.',
    },
  ];

  return (
    <div className="flex-1 flex flex-col pb-8 bg-bg relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[350px] bg-forest text-white px-4 py-3 rounded-card shadow-2xl border border-leaf/40 flex items-center gap-2.5 animate-fadeIn">
          <div className="w-6 h-6 rounded-full bg-leaf text-forest flex items-center justify-center shrink-0">
            <Check size={14} strokeWidth={3} />
          </div>
          <span className="text-caption font-bold leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* TopBarInner: Title "Diagnosis" & Share Icon on the Right */}
      <TopBarInner
        title="Diagnosis"
        rightAction={<Share2 size={18} className="text-forest" />}
        onRightActionClick={handleShare}
      />

      <div className="px-5 space-y-4 pt-1">
        {/* 1. Leaf Photo Card with 3 Red Circular Markers on Affected Spots & Caption Chip */}
        <div className="relative w-full h-[210px] rounded-card overflow-hidden border border-[#E5EBE3] shadow-soft bg-gradient-to-br from-[#123824] via-[#0E2F1F] to-[#081C12]">
          {/* Botanical Banana Leaf SVG with Sigatoka Necrotic Halo Spots */}
          <svg
            viewBox="0 0 360 210"
            className="absolute inset-0 w-full h-full object-cover opacity-85"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="diagLeafGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#25754E" />
                <stop offset="60%" stopColor="#1B5E3E" />
                <stop offset="100%" stopColor="#113D28" />
              </linearGradient>
              <radialGradient id="diagSpot" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3E1A05" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#854D0E" stopOpacity="0.9" />
                <stop offset="85%" stopColor="#D97706" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#F5C83B" stopOpacity="0.0" />
              </radialGradient>
            </defs>

            {/* Banana Leaf Blade */}
            <path
              d="M-20,105 Q120,20 280,35 Q370,105 320,175 Q160,190 -20,105 Z"
              fill="url(#diagLeafGrad)"
            />

            {/* Central Midrib */}
            <path
              d="M-20,105 Q180,105 380,105"
              stroke="#2E8B57"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Veins */}
            <g stroke="#266B48" strokeWidth="1.5" opacity="0.6">
              <line x1="60" y1="105" x2="110" y2="45" />
              <line x1="120" y1="105" x2="180" y2="40" />
              <line x1="180" y1="105" x2="250" y2="45" />
              <line x1="240" y1="105" x2="310" y2="60" />
              <line x1="60" y1="105" x2="100" y2="165" />
              <line x1="120" y1="105" x2="170" y2="170" />
              <line x1="180" y1="105" x2="240" y2="165" />
              <line x1="240" y1="105" x2="290" y2="150" />
            </g>

            {/* Necrotic lesion clusters */}
            <ellipse cx="110" cy="72" rx="22" ry="10" transform="rotate(-20 110 72)" fill="url(#diagSpot)" />
            <ellipse cx="195" cy="135" rx="26" ry="11" transform="rotate(-15 195 135)" fill="url(#diagSpot)" />
            <ellipse cx="260" cy="80" rx="24" ry="10" transform="rotate(-25 260 80)" fill="url(#diagSpot)" />
          </svg>

          {/* 3 Red Circular Markers on the Affected Spots */}
          {/* Marker 1 */}
          <div className="absolute top-[34%] left-[30%] -translate-x-1/2 -translate-y-1/2">
            <span className="relative flex h-5 w-5 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-[#DC2626] border-2 border-white shadow-md items-center justify-center text-[9px] font-extrabold text-white">
                1
              </span>
            </span>
          </div>

          {/* Marker 2 */}
          <div className="absolute top-[64%] left-[54%] -translate-x-1/2 -translate-y-1/2">
            <span className="relative flex h-5 w-5 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75 [animation-delay:0.3s]" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-[#DC2626] border-2 border-white shadow-md items-center justify-center text-[9px] font-extrabold text-white">
                2
              </span>
            </span>
          </div>

          {/* Marker 3 */}
          <div className="absolute top-[38%] left-[72%] -translate-x-1/2 -translate-y-1/2">
            <span className="relative flex h-5 w-5 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75 [animation-delay:0.6s]" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-[#DC2626] border-2 border-white shadow-md items-center justify-center text-[9px] font-extrabold text-white">
                3
              </span>
            </span>
          </div>

          {/* Top-Right AI Detection Tag */}
          <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-pill bg-black/60 backdrop-blur-md border border-white/20 text-leaf text-[11px] font-bold flex items-center gap-1 select-none">
            <Sparkles size={11} className="text-leaf" />
            <span>AI Spot Detection</span>
          </div>

          {/* Bottom-Left Caption Chip: "Plot A · Today 9:41 AM" */}
          <div className="absolute bottom-3 left-3 px-3 py-1 rounded-pill bg-black/65 backdrop-blur-md border border-white/20 text-white text-caption font-semibold flex items-center gap-1.5 shadow-soft select-none">
            <Calendar size={12} className="text-banana" />
            <span>Plot A · Today 9:41 AM</span>
          </div>
        </div>

        {/* 2. Diagnosis Card */}
        <Card className="p-4 space-y-3 border-forest/15 shadow-soft">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-title font-bold text-ink leading-tight">
                  {mockDiagnosis.disease}
                </h3>
                <StatusPill status="moderate" label="Moderate severity" />
              </div>

              <p className="text-caption font-semibold text-muted">
                सिगाटोका पत्ती धब्बा (Mycosphaerella musicola)
              </p>
            </div>

            {/* ProgressRing: 92% match */}
            <div className="shrink-0 text-center">
              <ProgressRing
                percent={mockDiagnosis.confidence}
                tone="green"
                sublabel="match"
                size={62}
                strokeWidth={5}
              />
            </div>
          </div>

          <p className="text-body text-ink/85 pt-1 border-t border-[#E5EBE3] leading-relaxed">
            Foliar necrotic lesions with yellowish halos observed on middle canopy. Lesion density matches early stage Sigatoka infestation. Immediate protective fungicidal application advised.
          </p>
        </Card>

        {/* 3. SectionHeader "Recommended Actions" with 3 Numbered Rows */}
        <section className="space-y-2.5 pt-1">
          <SectionHeader title="Recommended Actions" />

          <div className="space-y-2.5">
            {actionsMeta.map((act, index) => (
              <Card key={index} className="p-3.5 flex items-start gap-3 shadow-soft">
                <IconTile
                  tone="forest"
                  size="md"
                  icon={
                    <span className="text-card-title font-extrabold text-forest">
                      {index + 1}
                    </span>
                  }
                />
                <div className="flex-1 space-y-0.5">
                  <h4 className="text-card-title font-bold text-ink leading-snug">
                    {act.title}
                  </h4>
                  <p className="text-caption text-muted leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. SectionHeader "Prevention" with 2 Tip Chips */}
        <section className="space-y-2 pt-1">
          <SectionHeader title="Prevention" />

          <div className="flex flex-wrap gap-2">
            <Chip
              label="Improve drainage to prevent standing water"
              icon={<Sprout size={14} className="text-green" />}
            />
            <Chip
              label="Maintain 2m spacing for air circulation"
              icon={<Wind size={14} className="text-green" />}
            />
          </div>
        </section>

        {/* 5. Source Line & Low-Confidence Helper */}
        <div className="py-2 px-1 flex items-center justify-between gap-2 flex-wrap border-t border-b border-[#E5EBE3]">
          <div className="flex items-center gap-1.5 text-caption font-semibold text-forest">
            <ShieldCheck size={16} className="text-green shrink-0" />
            <span>Grounded in ICAR-NRCB guidelines</span>
          </div>

          <button
            type="button"
            onClick={() => navigate('/experts')}
            className="text-caption font-semibold text-green hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Not sure? Talk to an expert</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* "Was this correct?" Thumbs Up/Down Row */}
        <div className="p-3.5 rounded-card bg-card border border-[#E5EBE3] shadow-soft flex items-center justify-between gap-2">
          <div>
            <span className="text-card-title font-semibold text-ink block leading-tight">
              Was this diagnosis correct?
            </span>
            <span className="text-caption text-muted">
              Helps improve ICAR AI models for farmers
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setFeedback('yes');
                triggerToast('Thank you for confirming diagnosis accuracy!');
              }}
              className={`p-2 rounded-full border transition-all cursor-pointer ${
                feedback === 'yes'
                  ? 'bg-tint-success border-green text-green'
                  : 'bg-card border-[#E5EBE3] text-muted hover:text-ink'
              }`}
              title="Yes, accurate"
            >
              <ThumbsUp size={18} />
            </button>

            <button
              type="button"
              onClick={() => {
                setFeedback('no');
                triggerToast('Feedback recorded. Connect with an expert below.');
              }}
              className={`p-2 rounded-full border transition-all cursor-pointer ${
                feedback === 'no'
                  ? 'bg-tint-danger border-[#DC2626] text-[#DC2626]'
                  : 'bg-card border-[#E5EBE3] text-muted hover:text-ink'
              }`}
              title="No, incorrect"
            >
              <ThumbsDown size={18} />
            </button>
          </div>
        </div>

        {/* 6. Action Row: Secondary Listen, Secondary Save, and the ONLY Primary Full-Width Button */}
        <div className="space-y-3 pt-2">
          {/* Secondary Buttons Row */}
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              fullWidth
              icon={<Volume2 size={16} className={isPlayingAudio ? 'text-green animate-pulse' : ''} />}
              onClick={handleAudioPlayback}
            >
              {isPlayingAudio ? 'Playing...' : 'Listen'}
            </Button>

            <Button
              variant="secondary"
              fullWidth
              icon={
                <Bookmark
                  size={16}
                  className={isSaved ? 'fill-forest text-forest' : ''}
                />
              }
              onClick={() => {
                setIsSaved(!isSaved);
                triggerToast(isSaved ? 'Removed from saved reports' : 'Diagnosis saved to Crop History!');
              }}
            >
              {isSaved ? 'Saved' : 'Save'}
            </Button>
          </div>

          {/* The ONLY Primary Full-Width Button on Screen */}
          <Button
            variant="primary"
            fullWidth
            icon={isScheduled ? <Check size={20} strokeWidth={2.5} /> : undefined}
            onClick={handleAddToSchedule}
          >
            {isScheduled ? 'Scheduled for Tomorrow 6-9 AM' : 'Add to Spray Schedule'}
          </Button>
        </div>
      </div>
    </div>
  );
};