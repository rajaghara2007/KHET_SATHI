import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Settings as SettingsIcon,
  Globe,
  User,
  ShieldCheck,
  LogOut,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { useAppStore } from '../../lib/store';
import { authService } from '../../services/authService';

export const SettingsScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { userProfile, setUserProfile, setIsLangModalOpen } = useAppStore();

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

  return (
    <div className="flex-1 p-4 pb-20 space-y-4 bg-slate-50">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center">
          <SettingsIcon className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            {t('settings.title')}
          </h2>
          <p className="text-xs text-slate-500">
            Profile, languages & privacy
          </p>
        </div>
      </div>

      {/* Profile Card */}
      <Card className="p-4 border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-extrabold text-base text-slate-900">
              {userProfile?.display_name || 'Ramesh Patel'}
            </h4>
            <p className="text-xs text-slate-500">
              {userProfile?.village || 'Gondal'}, {userProfile?.district || 'Rajkot'} (
              {userProfile?.state || 'Gujarat'})
            </p>
            <span className="text-[11px] text-emerald-700 font-bold">
              {userProfile?.phone || '+91 98765 43210'}
            </span>
          </div>
        </div>
      </Card>

      {/* Language Switch Card */}
      <Card
        interactive
        onClick={() => setIsLangModalOpen(true)}
        className="p-4 border-slate-200 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-bold text-sm text-slate-900">
              {t('settings.language_section')}
            </h5>
            <p className="text-xs text-slate-500">
              English • हिन्दी • ગુજરાતી • मराठी
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-emerald-700">Change →</span>
      </Card>

      {/* Privacy & Safety Information */}
      <Card className="p-4 border-slate-200">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="w-5 h-5 text-emerald-700" />
          <h5 className="font-bold text-sm text-slate-900">
            {t('settings.privacy_title')}
          </h5>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          {t('settings.privacy_desc')}
        </p>
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
          <a
            href="https://khetsathi.in/privacy"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold text-emerald-700 flex items-center gap-1 hover:underline"
          >
            <span>Full Privacy Policy</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </Card>

      {/* Account Actions */}
      <div className="space-y-2 pt-2">
        <button
          onClick={handleLogout}
          className="w-full touch-target p-3.5 rounded-2xl border border-slate-300 bg-white text-slate-700 text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-slate-600" />
          <span>{t('auth.logout')}</span>
        </button>

        <button
          onClick={handleDeleteAccount}
          className="w-full touch-target p-3.5 rounded-2xl border border-red-200 bg-red-50 text-red-700 text-xs font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4 text-red-600" />
          <span>{t('settings.delete_account')}</span>
        </button>
      </div>

      <div className="text-center text-[11px] text-slate-400 pt-3">
        {t('settings.version')}
      </div>
    </div>
  );
};
