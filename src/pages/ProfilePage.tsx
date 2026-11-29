import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TopBarTab,
  Card,
  Photo,
  Badge,
  IconTile,
  HeroCard,
  Button,
} from '../components';
import { currentUser, mockPlots } from '../data/mock';
import { useAuth } from '../hooks/useAuth';
import {
  Settings,
  Check,
  Globe,
  Volume2,
  Bell,
  Droplets,
  Bookmark,
  HelpCircle,
  ChevronRight,
  Crown,
  LogOut,
  X,
  ShieldCheck,
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  // Settings states
  const [selectedLanguage, setSelectedLanguage] = useState<string>('हिन्दी');
  const [isLanguageSheetOpen, setIsLanguageSheetOpen] = useState<boolean>(false);
  const [voiceReadAloud, setVoiceReadAloud] = useState<boolean>(true);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const totalPlots = mockPlots.length;
  const totalAcres = mockPlots.reduce((sum, p) => sum + p.acres, 0).toFixed(1);

  const languagesList = [
    { code: 'hi', label: 'हिन्दी', sublabel: 'Hindi' },
    { code: 'gu', label: 'ગુજરાતી', sublabel: 'Gujarati' },
    { code: 'mr', label: 'मराठी', sublabel: 'Marathi' },
    { code: 'en', label: 'English', sublabel: 'English' },
  ];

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

      {/* 1. TopBarTab: "Profile" with Gear Icon as the single right action (no language button here) */}
      <TopBarTab
        title="Profile"
        rightNode={
          <button
            type="button"
            onClick={() => showToast('App version: KhetSathi v2.4 (Build 2026)')}
            className="w-10 h-10 rounded-full bg-card border border-[#E5EBE3] flex items-center justify-center text-ink shadow-soft hover:bg-tint-success/40 active:scale-95 transition-all cursor-pointer"
            title="Settings"
          >
            <Settings size={18} strokeWidth={1.75} className="text-forest" />
          </button>
        }
      />

      <div className="px-5 space-y-4 pt-1">
        {/* 2. Large Circular Avatar with Verified Tick + Gold PRO Pill + Name + Location + Join Date */}
        <div className="flex flex-col items-center text-center space-y-2 py-2">
          {/* Large Avatar with Verified Tick */}
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden border-[3px] border-forest/20 shadow-soft">
              <Photo tone="farmer" rounded="full" className="w-full h-full" alt={currentUser.name} />
            </div>
            <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-green text-white flex items-center justify-center ring-2 ring-card shadow-2xs">
              <Check size={14} strokeWidth={3} />
            </div>
          </div>

          {/* Name & Gold PRO Pill */}
          <div className="space-y-0.5">
            <div className="flex items-center justify-center gap-1.5">
              <h2 className="text-title font-bold text-ink tracking-tight">
                {currentUser.name}
              </h2>
              <Badge variant="banana" size="sm">
                PRO
              </Badge>
            </div>

            <p className="text-caption font-semibold text-muted">
              {currentUser.role} · {currentUser.location}
            </p>

            <p className="text-[11px] text-muted/80 font-medium">
              Member since {currentUser.memberSince}
            </p>
          </div>
        </div>

        {/* 3. Stats Row of 3 Equal Cards: 3 Plots, 6.0 Acres, 24 Scans */}
        <div className="grid grid-cols-3 gap-2.5">
          <Card className="p-3 text-center space-y-0.5 shadow-soft border-forest/15">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider block">
              Plots
            </span>
            <span className="text-title font-extrabold text-forest block">
              {totalPlots}
            </span>
            <span className="text-[10px] font-semibold text-muted/70 block">
              Registered
            </span>
          </Card>

          <Card className="p-3 text-center space-y-0.5 shadow-soft border-forest/15">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider block">
              Acres
            </span>
            <span className="text-title font-extrabold text-forest block">
              {totalAcres}
            </span>
            <span className="text-[10px] font-semibold text-muted/70 block">
              Grand Naine
            </span>
          </Card>

          <Card className="p-3 text-center space-y-0.5 shadow-soft border-forest/15">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider block">
              Scans
            </span>
            <span className="text-title font-extrabold text-forest block">
              {currentUser.scansCount}
            </span>
            <span className="text-[10px] font-semibold text-muted/70 block">
              AI Checks
            </span>
          </Card>
        </div>

        {/* 4. Grouped Settings Card with IconTile Rows & Chevrons */}
        <Card className="p-0 overflow-hidden shadow-soft border-forest/15 divide-y divide-[#E5EBE3]">
          {/* Row 1: Language */}
          <div
            onClick={() => setIsLanguageSheetOpen(true)}
            className="flex items-center justify-between p-3.5 hover:bg-bg active:bg-tint-success/30 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
              <IconTile tone="forest" size="sm" icon={<Globe size={18} />} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-card-title font-bold text-ink block leading-tight">
                  Language
                </span>
                <span className="text-[11px] text-muted font-medium block leading-snug">
                  App display & advisory language
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-caption font-bold text-forest">
                {selectedLanguage}
              </span>
              <ChevronRight size={16} className="text-muted shrink-0" />
            </div>
          </div>

          {/* Row 2: Voice Read-Aloud (Working Toggle, on) */}
          <div className="flex items-center justify-between p-3.5">
            <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
              <IconTile tone="green" size="sm" icon={<Volume2 size={18} />} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-card-title font-bold text-ink block leading-tight">
                  Voice Read-Aloud
                </span>
                <span className="text-[11px] text-muted font-medium block leading-snug">
                  Auto-speak diagnoses in chosen language
                </span>
              </div>
            </div>

            {/* Toggle Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={voiceReadAloud}
              onClick={() => {
                const nextVal = !voiceReadAloud;
                setVoiceReadAloud(nextVal);
                showToast(
                  nextVal ? 'Voice Read-Aloud enabled.' : 'Voice Read-Aloud disabled.'
                );
              }}
              className={`w-11 h-6 rounded-pill p-0.5 transition-colors duration-200 ease-in-out cursor-pointer shrink-0 ${
                voiceReadAloud ? 'bg-forest' : 'bg-muted/40'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ease-in-out ${
                  voiceReadAloud ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Row 3: Notifications */}
          <div
            onClick={() => showToast('Push notifications are enabled.')}
            className="flex items-center justify-between p-3.5 hover:bg-bg active:bg-tint-success/30 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
              <IconTile tone="info" size="sm" icon={<Bell size={18} />} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-card-title font-bold text-ink block leading-tight">
                  Notifications
                </span>
                <span className="text-[11px] text-muted font-medium block leading-snug">
                  Weather window & mandi price updates
                </span>
              </div>
            </div>
            <ChevronRight size={16} className="text-muted shrink-0" />
          </div>

          {/* Row 4: Spray and Irrigation Alerts */}
          <div
            onClick={() => showToast('Optimal spray window alerts are active for 6-9 AM.')}
            className="flex items-center justify-between p-3.5 hover:bg-bg active:bg-tint-success/30 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
              <IconTile tone="banana" size="sm" icon={<Droplets size={18} />} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-card-title font-bold text-ink block leading-tight">
                  Spray and Irrigation Alerts
                </span>
                <span className="text-[11px] text-muted font-medium block leading-snug">
                  Low wind & optimal humidity reminders
                </span>
              </div>
            </div>
            <ChevronRight size={16} className="text-muted shrink-0" />
          </div>

          {/* Row 5: Saved Advice */}
          <div
            onClick={() => navigate('/history')}
            className="flex items-center justify-between p-3.5 hover:bg-bg active:bg-tint-success/30 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
              <IconTile tone="leaf" size="sm" icon={<Bookmark size={18} />} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-card-title font-bold text-ink block leading-tight">
                  Saved Advice
                </span>
                <span className="text-[11px] text-muted font-medium block leading-snug">
                  Bookmarked fungicide & nutrient schedules
                </span>
              </div>
            </div>
            <ChevronRight size={16} className="text-muted shrink-0" />
          </div>

          {/* Row 6: Help and Support */}
          <div
            onClick={() => navigate('/experts')}
            className="flex items-center justify-between p-3.5 hover:bg-bg active:bg-tint-success/30 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
              <IconTile tone="forest" size="sm" icon={<HelpCircle size={18} />} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-card-title font-bold text-ink block leading-tight">
                  Help and Support
                </span>
                <span className="text-[11px] text-muted font-medium block leading-snug">
                  Connect with KVK agronomy helpline
                </span>
              </div>
            </div>
            <ChevronRight size={16} className="text-muted shrink-0" />
          </div>
        </Card>

        {/* 5. PRO HeroCard */}
        <HeroCard className="p-4 space-y-3 shadow-soft">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-1.5 text-banana">
                <Crown size={18} className="fill-banana" />
                <span className="text-caption font-extrabold uppercase tracking-wide">
                  Active Subscription
                </span>
              </div>
              <h3 className="text-title font-bold text-white leading-tight">
                KhetSathi PRO active
              </h3>
              <p className="text-caption text-white/85 leading-snug">
                Unlock premium features: unlimited AI leaf scans, direct ICAR scientist audio calls, and PMFBY claim dossiers.
              </p>
            </div>
          </div>

          {/* White outline "Manage plan" button (NOT primary yellow) */}
          <div className="pt-1">
            <Button
              variant="outline"
              fullWidth
              onClick={() => showToast('Plan valid through January 2027.')}
              className="border-white text-white hover:bg-white/20 active:bg-white/30 font-semibold"
            >
              Manage plan
            </Button>
          </div>
        </HeroCard>

        {/* 6. Quiet Red Text Button "Log out" & Muted "Delete account" Link */}
        <div className="pt-2 pb-4 space-y-3 text-center">
          <button
            type="button"
            onClick={() => setIsLogoutDialogOpen(true)}
            className="text-card-title font-bold text-[#DC2626] hover:underline flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
          >
            <LogOut size={16} />
            <span>Log out</span>
          </button>

          <button
            type="button"
            onClick={() =>
              showToast('Account deletion requests are processed by KhetSathi support within 48h.')
            }
            className="text-[11px] font-semibold text-muted/70 hover:text-muted underline cursor-pointer block mx-auto"
          >
            Delete account
          </button>
        </div>

        {/* Bottom clearance spacer */}
        <div className="h-8 shrink-0" />
      </div>

      {/* Language Selection Bottom Sheet */}
      {isLanguageSheetOpen && (
        <div className="fixed inset-0 w-full max-w-[390px] mx-auto z-50 bg-black/70 backdrop-blur-xs flex flex-col justify-end animate-fadeIn">
          <div className="flex-1" onClick={() => setIsLanguageSheetOpen(false)} />
          <div className="bg-card rounded-t-28 p-5 text-ink space-y-4 shadow-2xl border-t border-[#E5EBE3] max-h-[85%] overflow-y-auto no-scrollbar">
            <div className="w-10 h-1 bg-muted/30 rounded-pill mx-auto mb-1" />
            <div className="flex items-center justify-between pb-1">
              <div>
                <h3 className="text-section font-bold text-ink">
                  Select Language / भाषा चुनें
                </h3>
                <p className="text-caption text-muted">
                  Choose your preferred regional advisory language
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLanguageSheetOpen(false)}
                className="w-8 h-8 rounded-full bg-bg flex items-center justify-center text-muted hover:text-ink cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2">
              {languagesList.map((lang) => {
                const isSelected = selectedLanguage === lang.label;
                return (
                  <div
                    key={lang.code}
                    onClick={() => {
                      setSelectedLanguage(lang.label);
                      setIsLanguageSheetOpen(false);
                      showToast(`Language set to ${lang.label} (${lang.sublabel}).`);
                    }}
                    className={`p-3.5 rounded-card border flex items-center justify-between cursor-pointer transition-all ${
                      isSelected
                        ? 'border-green bg-tint-success/60 shadow-soft'
                        : 'border-[#E5EBE3] hover:bg-bg'
                    }`}
                  >
                    <div>
                      <h4 className="text-card-title font-bold text-ink">{lang.label}</h4>
                      <p className="text-caption text-muted">{lang.sublabel}</p>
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

      {/* Logout Confirmation Dialog */}
      {isLogoutDialogOpen && (
        <div className="fixed inset-0 w-full max-w-[390px] mx-auto z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-5 animate-fadeIn">
          <div className="bg-card rounded-card p-5 max-w-[320px] w-full text-ink space-y-4 shadow-2xl border border-[#E5EBE3]">
            <div className="w-12 h-12 rounded-full bg-tint-danger text-[#DC2626] flex items-center justify-center mx-auto">
              <LogOut size={22} />
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-section font-bold text-ink">
                Log out of KhetSathi?
              </h3>
              <p className="text-caption text-muted leading-relaxed">
                Are you sure you want to log out? You can sign back in anytime using your mobile number.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <Button
                variant="outline"
                className="flex-1 text-caption h-10"
                onClick={() => setIsLogoutDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="secondary"
                className="flex-1 text-caption h-10 bg-tint-danger text-[#DC2626] border border-[#F7BEB5] font-bold"
                onClick={() => {
                  logout();
                  setIsLogoutDialogOpen(false);
                  navigate('/login');
                }}
              >
                Log Out
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};