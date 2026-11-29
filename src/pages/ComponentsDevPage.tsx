import React, { useState } from 'react';
import {
  TopBarTab,
  TopBarInner,
  Button,
  Chip,
  StatusPill,
  Badge,
  Card,
  HeroCard,
  IconTile,
  SectionHeader,
  ProgressBar,
  ProgressRing,
  Stepper,
  Photo,
  EmptyState,
  Skeleton,
} from '../components';
import {
  Sparkles,
  Camera,
  Share2,
  Calendar,
  Layers,
  Sprout,
  Sun,
  ShieldCheck,
  TrendingUp,
  Check,
} from 'lucide-react';

export const ComponentsDevPage: React.FC = () => {
  const [selectedChip, setSelectedChip] = useState<string>('banana');
  const [stepperStep, setStepperStep] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="flex-1 flex flex-col pb-12 bg-bg relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[350px] bg-forest text-white px-4 py-3 rounded-card shadow-2xl border border-leaf/40 flex items-center gap-2.5 animate-fadeIn">
          <div className="w-6 h-6 rounded-full bg-leaf text-forest flex items-center justify-center shrink-0">
            <Check size={14} strokeWidth={3} />
          </div>
          <span className="text-caption font-bold leading-snug">{toastMessage}</span>
        </div>
      )}
      {/* 1. TopBar Demos */}
      <div className="border-b border-[#E5EBE3] pb-2 mb-4 bg-card">
        <span className="text-[10px] font-bold text-muted uppercase tracking-wider px-5 pt-2 block">
          Component: TopBarTab (Logo Variant)
        </span>
        <TopBarTab isHomeLogo subtitle="Banana Advisory" />

        <span className="text-[10px] font-bold text-muted uppercase tracking-wider px-5 pt-3 block">
          Component: TopBarTab (Title Variant)
        </span>
        <TopBarTab title="History" />

        <span className="text-[10px] font-bold text-muted uppercase tracking-wider px-5 pt-3 block">
          Component: TopBarInner (With Back & Action)
        </span>
        <TopBarInner
          title="Plot A • Grand Naine"
          rightAction={<Share2 size={18} />}
          onRightActionClick={() => showToast('Share clicked')}
        />
      </div>

      <div className="px-5 space-y-6">
        {/* Intro */}
        <div className="space-y-1">
          <h2 className="text-title text-forest">Design System Showcase</h2>
          <p className="text-body text-muted">
            All shared components rendered in every token variant. Zero hardcoded colors or radii.
          </p>
        </div>

        {/* 2. HeroCard */}
        <section className="space-y-2">
          <SectionHeader title="1. HeroCard" />
          <HeroCard>
            <div className="space-y-2">
              <Badge variant="banana" icon={<Sparkles size={12} />}>
                Gemini AI Active
              </Badge>
              <h3 className="text-title font-bold text-white">
                Need help with your banana crop?
              </h3>
              <p className="text-caption text-white/80">
                ICAR-grounded instant answers in Hindi, Gujarati, Marathi & English.
              </p>
              <div className="pt-2">
                <Button variant="primary" size="sm">
                  Scan Crop Photo
                </Button>
              </div>
            </div>
          </HeroCard>
        </section>

        {/* 3. Button Variants */}
        <section className="space-y-3">
          <SectionHeader title="2. Button Variants" />
          <Card className="space-y-3">
            <div>
              <span className="text-caption font-bold text-muted block mb-1.5">
                Primary (Banana #F5C83B, Forest Text, 52px, Full Pill):
              </span>
              <Button variant="primary" fullWidth icon={<Sparkles size={20} />}>
                Primary Action (One Per Screen)
              </Button>
            </div>

            <div>
              <span className="text-caption font-bold text-muted block mb-1.5">
                Secondary (Success Tint #E6F4EA, Forest Text):
              </span>
              <Button variant="secondary" fullWidth icon={<Camera size={20} />}>
                Secondary Action
              </Button>
            </div>

            <div>
              <span className="text-caption font-bold text-muted block mb-1.5">
                Outline (Forest Border & Text):
              </span>
              <Button variant="outline" fullWidth>
                Outline Action
              </Button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-caption font-bold text-muted">Ghost / Text:</span>
              <Button variant="ghost" size="sm">
                Save Draft
              </Button>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Button variant="primary" size="sm">
                Small
              </Button>
              <Button variant="primary" size="md">
                Medium (52px)
              </Button>
              <Button variant="secondary" size="sm" loading>
                Loading
              </Button>
            </div>
          </Card>
        </section>

        {/* 4. Chips & Selectables */}
        <section className="space-y-2">
          <SectionHeader title="3. Chip" />
          <Card className="space-y-2">
            <span className="text-caption text-muted block">Interactive selectable chips:</span>
            <div className="flex flex-wrap gap-2">
              <Chip
                label="Banana (Grand Naine)"
                selected={selectedChip === 'banana'}
                onClick={() => setSelectedChip('banana')}
                icon={<Sprout size={14} />}
              />
              <Chip
                label="Sigatoka Disease"
                selected={selectedChip === 'disease'}
                onClick={() => setSelectedChip('disease')}
              />
              <Chip
                label="Weather Window"
                selected={selectedChip === 'weather'}
                onClick={() => setSelectedChip('weather')}
                icon={<Sun size={14} />}
              />
              <Chip
                label="Mandi APMC"
                selected={selectedChip === 'mandi'}
                onClick={() => setSelectedChip('mandi')}
                icon={<TrendingUp size={14} />}
              />
            </div>
          </Card>
        </section>

        {/* 5. StatusPill & Badges */}
        <section className="space-y-2">
          <SectionHeader title="4. StatusPill & Badge" />
          <Card className="space-y-3">
            <div>
              <span className="text-caption font-bold text-muted block mb-1.5">
                StatusPill (healthy=success, watch=warning, alert/moderate=danger):
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill status="healthy" label="Healthy (Plot A)" />
                <StatusPill status="watch" label="Leaf Spot Watch" />
                <StatusPill status="moderate" label="Moderate" />
                <StatusPill status="alert" label="Severe 70% Alert" />
              </div>
            </div>

            <div className="pt-2 border-t border-[#E5EBE3]">
              <span className="text-caption font-bold text-muted block mb-1.5">
                Badge Variants:
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="forest">Forest</Badge>
                <Badge variant="banana">Banana PRO</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="danger">Danger</Badge>
                <Badge variant="info">Info</Badge>
                <Badge variant="neutral">Neutral 24</Badge>
              </div>
            </div>
          </Card>
        </section>

        {/* 6. IconTile */}
        <section className="space-y-2">
          <SectionHeader title="5. IconTile (Rounded 14)" />
          <Card>
            <div className="flex items-center justify-between gap-1 flex-wrap">
              <IconTile tone="forest" icon={<Sprout size={20} />} />
              <IconTile tone="green" icon={<ShieldCheck size={20} />} />
              <IconTile tone="leaf" icon={<Sparkles size={20} />} />
              <IconTile tone="banana" icon={<Sun size={20} />} />
              <IconTile tone="info" icon={<Calendar size={20} />} />
              <IconTile tone="warning" icon={<Layers size={20} />} />
              <IconTile tone="danger" icon={<Camera size={20} />} />
            </div>
          </Card>
        </section>

        {/* 7. Progress Indicators: Ring & Bar */}
        <section className="space-y-2">
          <SectionHeader title="6. ProgressRing & ProgressBar" />
          <Card className="space-y-4">
            <div className="flex items-center justify-around">
              <div className="text-center space-y-1">
                <ProgressRing percent={86} tone="forest" sublabel="Health" />
                <span className="text-caption font-semibold text-forest block">86% Farm</span>
              </div>
              <div className="text-center space-y-1">
                <ProgressRing percent={48} tone="green" sublabel="Plot A" />
                <span className="text-caption font-semibold text-green block">48% Acres</span>
              </div>
              <div className="text-center space-y-1">
                <ProgressRing percent={70} tone="banana" sublabel="Claim" />
                <span className="text-caption font-semibold text-[#854D0E] block">70% Ready</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#E5EBE3]">
              <span className="text-caption font-bold text-muted block">Horizontal ProgressBar:</span>
              <ProgressBar value={62} tone="forest" showLabel />
              <ProgressBar value={85} tone="leaf" />
              <ProgressBar value={35} tone="banana" />
            </div>
          </Card>
        </section>

        {/* 8. Stepper */}
        <section className="space-y-2">
          <SectionHeader
            title="7. Stepper"
            actionText="Advance Step"
            onActionClick={() => setStepperStep((prev) => (prev + 1) % 3)}
          />
          <Card>
            <Stepper
              stages={['Details', 'Photos', 'Review']}
              currentStageIndex={stepperStep}
            />
          </Card>
        </section>

        {/* 9. Photo Component (No external URLs, pure inline botanical SVGs) */}
        <section className="space-y-2">
          <SectionHeader title="8. Photo (Tone Prop, Zero External URLs)" />
          <Card className="space-y-3">
            <span className="text-caption text-muted block">
              Inline vector placeholders with organic botanical gradients:
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="flex flex-col items-center">
                <Photo tone="banana" className="w-20 h-20" rounded="card" />
                <span className="text-caption font-semibold text-ink mt-1">Banana</span>
              </div>
              <div className="flex flex-col items-center">
                <Photo tone="leaf" className="w-20 h-20" rounded="card" />
                <span className="text-caption font-semibold text-ink mt-1">Leaf</span>
              </div>
              <div className="flex flex-col items-center">
                <Photo tone="field" className="w-20 h-20" rounded="card" />
                <span className="text-caption font-semibold text-ink mt-1">Field</span>
              </div>
              <div className="flex flex-col items-center">
                <Photo tone="disease" className="w-20 h-20" rounded="card" />
                <span className="text-caption font-semibold text-ink mt-1">Disease</span>
              </div>
              <div className="flex flex-col items-center">
                <Photo tone="farmer" className="w-20 h-20" rounded="card" />
                <span className="text-caption font-semibold text-ink mt-1">Farmer</span>
              </div>
              <div className="flex flex-col items-center">
                <Photo tone="soil" className="w-20 h-20" rounded="card" />
                <span className="text-caption font-semibold text-ink mt-1">Soil</span>
              </div>
            </div>
          </Card>
        </section>

        {/* 10. EmptyState & Skeleton */}
        <section className="space-y-2">
          <SectionHeader title="9. EmptyState & Skeleton" />
          <EmptyState
            title="Empty State Verification"
            message="Cleanly structured empty state with standard typography and action."
            actionText="Sample Action"
            onActionClick={() => showToast('EmptyState action clicked')}
          />

          <Card className="space-y-2.5 mt-3">
            <span className="text-caption font-bold text-muted block">Loading Skeletons:</span>
            <div className="flex items-center gap-3">
              <Skeleton width={48} height={48} rounded="card" />
              <div className="flex-1 space-y-1.5">
                <Skeleton height={16} width="65%" rounded="sm" />
                <Skeleton height={12} width="40%" rounded="sm" />
              </div>
            </div>
            <Skeleton height={32} rounded="pill" />
          </Card>
        </section>
      </div>
    </div>
  );
};
