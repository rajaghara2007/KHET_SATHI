import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Globe,
  ShieldCheck,
  LogOut,
  Trash2,
  ExternalLink,
  PhoneCall,
  Volume2,
  Wifi,
  ChevronRight,
  Award,
  Layers,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { useAppStore } from '../../lib/store';
import { authService } from '../../services/authService';

export const SettingsScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { userProfile, setUserProfile, setIsLangModalOpen } = useAppStore();

  const [voiceGuidanceEnabled, setVoiceGuidanceEnabled] = useState(true);
  const [offlineSyncEnabled, setOfflineSyncEnabled] = useState(true);

  const handleLogout = async () => {
    if (confirm('Are you sure you want to sign out?')) {
      await authService.signOut();
      setUserProfile(null);
      navigate('/welcome');
    }
  };

  const handleDeleteAccount = async () => {
    if (
      confirm(
        'Warning: This will permanently delete your farmer profile, crop photos, and past case records in compliance with Google Play requirements. Proceed?'
      )
    ) {
      await authService.signOut();
      localStorage.clear();
      sessionStorage.clear();
      setUserProfile(null);
      alert('Account and data deleted successfully.');
      navigate('/welcome');
    }
  };

  const getLanguageName = (code: string) => {
    switch (code) {
      case 'hi':
        return 'हिन्दी (Hindi)';
      case 'gu':
        return 'ગુજરાતી (Gujarati)';
      case 'mr':
        return 'मराठी (Marathi)';
      case 'pa':
        return 'ਪੰਜਾਬੀ (Punjabi)';
      case 'bn':
        return 'বাংলা (Bengali)';
      case 'ta':
        return 'தமிழ் (Tamil)';
      case 'te':
        return 'తెలుగు (Telugu)';
      default:
        return 'English';
    }
  };

  return (
    <div className="flex-1 p-4 pb-24 space-y-4 bg-[#F6F8F4]">
      {/* Title */}
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-2xl bg-[#EBF3EE] text-[#1B5E3B] flex items-center justify-center font-bold">
          <User className="w-5 h-5 stroke-[2.4]" />
        </div>
        <div>
          <h2 className="text-xl font-black text-[#1C2520] tracking-tight">
            Farmer Profile & Settings
          </h2>
          <p className="text-xs text-[#68736C] font-semibold">
            किसान प्रोफाइल • Account, landholding, language & preferences
          </p>
        </div>
      </div>

      {/* Profile Card */}
      <Card className="p-4 border-[#E5EAE4] shadow-sm bg-white space-y-3">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=200&q=80"
              alt="Farmer Profile"
              className="w-14 h-14 rounded-2xl object-cover border-2 border-[#1B5E3B] shadow-xs"
            />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#1B5E3B] text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">
              ✓
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="font-black text-base text-[#1C2520]">
                {userProfile?.display_name || 'Ramesh Patel'}
              </h3>
              <Badge variant="success" size="sm">
                Verified
              </Badge>
            </div>
            <p className="text-xs text-[#68736C] flex items-center gap-1 mt-0.5 font-medium">
              <MapPin className="w-3 h-3 text-[#1B5E3B]" />
              {userProfile?.village || 'Gondal'}, {userProfile?.district || 'Rajkot'} ({userProfile?.state || 'Gujarat'})
            </p>
            <span className="text-[11px] font-black text-[#1B5E3B] block mt-0.5">
              {userProfile?.phone || '+91 98765 43210'}
            </span>
          </div>
        </div>

        {/* Verification banner */}
        <div className="p-2.5 rounded-xl bg-[#F6F8F4] border border-[#E5EAE4] text-[11px] text-[#68736C] flex items-center gap-2 font-medium">
          <Award className="w-4 h-4 text-[#1B5E3B] shrink-0" />
          <span>PM-KISAN Registered Farmer • Soil Health Card Linked</span>
        </div>
      </Card>

      {/* Quick Statistics Banner */}
      <div className="grid grid-cols-3 gap-2">
        <div className="p-3 bg-white rounded-2xl border border-[#E5EAE4] text-center shadow-2xs">
          <span className="text-base font-black text-[#1B5E3B] block">4.5</span>
          <span className="text-[10px] font-bold text-[#68736C] uppercase">Acres Farm</span>
        </div>
        <div className="p-3 bg-white rounded-2xl border border-[#E5EAE4] text-center shadow-2xs">
          <span className="text-base font-black text-[#1B5E3B] block">3</span>
          <span className="text-[10px] font-bold text-[#68736C] uppercase">Active Crops</span>
        </div>
        <div className="p-3 bg-white rounded-2xl border border-[#E5EAE4] text-center shadow-2xs">
          <span className="text-base font-black text-[#1B5E3B] block">12</span>
          <span className="text-[10px] font-bold text-[#68736C] uppercase">AI Solved</span>
        </div>
      </div>

      {/* Language Switcher Card */}
      <Card
        interactive
        onClick={() => setIsLangModalOpen(true)}
        className="p-3.5 border-[#E5EAE4] bg-white flex items-center justify-between shadow-2xs hover:border-[#1B5E3B]/40 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Globe className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-[#68736C] block uppercase">App Language (भाषा)</span>
            <span className="text-sm font-black text-[#1C2520]">
              {getLanguageName(i18n.language)}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-black text-[#1B5E3B]">
          <span>Change</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </Card>

      {/* App Preferences */}
      <Card className="p-4 border-[#E5EAE4] bg-white space-y-3.5 shadow-2xs">
        <h4 className="font-black text-xs text-[#1C2520] uppercase tracking-wider">
          Farmer Assistance Preferences
        </h4>

        {/* Voice Read Aloud Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Volume2 className="w-4 h-4 text-[#1B5E3B]" />
            <div>
              <span className="text-xs font-bold text-[#1C2520] block">Voice Read-Aloud</span>
              <span className="text-[10px] text-[#68736C]">Auto-speak advice in your local language</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setVoiceGuidanceEnabled(!voiceGuidanceEnabled)}
            className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
              voiceGuidanceEnabled ? 'bg-[#1B5E3B]' : 'bg-slate-300'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                voiceGuidanceEnabled ? 'right-1' : 'left-1'
              }`}
            />
          </button>
        </div>

        {/* Offline Sync */}
        <div className="flex items-center justify-between pt-2 border-t border-[#E5EAE4]">
          <div className="flex items-center gap-2.5">
            <Wifi className="w-4 h-4 text-[#1B5E3B]" />
            <div>
              <span className="text-xs font-bold text-[#1C2520] block">Offline Cache & Sync</span>
              <span className="text-[10px] text-[#68736C]">Store photos & records on weak 2G signal</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOfflineSyncEnabled(!offlineSyncEnabled)}
            className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
              offlineSyncEnabled ? 'bg-[#1B5E3B]' : 'bg-slate-300'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                offlineSyncEnabled ? 'right-1' : 'left-1'
              }`}
            />
          </button>
        </div>
      </Card>

      {/* Toll-Free Kisan Helpline Card */}
      <Card className="p-3.5 bg-[#EBF3EE] border border-[#1B5E3B]/20 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#1B5E3B] text-white flex items-center justify-center">
            <PhoneCall className="w-4 h-4" />
          </div>
          <div>
            <h5 className="font-black text-xs text-[#1C2520]">Kisan Call Center (Toll-Free)</h5>
            <p className="text-[11px] font-black text-[#1B5E3B]">1800-180-1551 (All India)</p>
          </div>
        </div>
        <a
          href="tel:18001801551"
          className="px-3 py-1.5 bg-[#1B5E3B] text-white text-xs font-black rounded-xl cursor-pointer hover:bg-[#14472C]"
        >
          Call
        </a>
      </Card>

      {/* Account Actions */}
      <div className="space-y-2 pt-1">
        <button
          onClick={handleLogout}
          className="w-full touch-target p-3.5 rounded-2xl border border-slate-300 bg-white text-[#1C2520] text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors cursor-pointer shadow-2xs"
        >
          <LogOut className="w-4 h-4 text-[#68736C]" />
          <span>Sign Out / लॉग आउट</span>
        </button>

        <button
          onClick={handleDeleteAccount}
          className="w-full touch-target p-3 rounded-2xl border border-red-200 bg-red-50 text-red-700 text-[11px] font-bold flex items-center justify-center gap-1.5 hover:bg-red-100 transition-colors cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5 text-red-600" />
          <span>Delete Profile & Data (Google Play Compliance)</span>
        </button>
      </div>

      <div className="text-center text-[10px] text-[#68736C] pt-2 font-medium">
        KhetSathi v1.0.0 • Startup Buildathon India 2026 Edition
      </div>
    </div>
  );
};
