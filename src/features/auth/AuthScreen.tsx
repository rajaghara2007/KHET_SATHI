import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Sprout, ShieldCheck, Zap, AlertCircle } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useAppStore } from '../../lib/store';
import { authService } from '../../services/authService';

export const AuthScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { setUserProfile, language } = useAppStore();

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDemoLogin = async () => {
    // 1-Click Farmer Demo Login for buildathon judges & immediate demonstration
    const demoProfile = {
      id: 'demo-farmer-id-1234',
      display_name: 'Ramesh Patel (किसान मित्र)',
      preferred_language: language,
      phone: '+91 98765 43210',
      state: 'Gujarat',
      district: 'Rajkot',
      village: 'Gondal',
      created_at: new Date().toISOString(),
    };
    setUserProfile(demoProfile);
    localStorage.setItem('khetsathi_user_profile', JSON.stringify(demoProfile));
    navigate('/dashboard');
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (isRegister) {
        const { profile, error } = await authService.signUp(email, password, name || 'Farmer', language);
        if (error) {
          setErrorMsg(error);
        } else if (profile) {
          setUserProfile(profile);
          navigate('/dashboard');
        }
      } else {
        const { profile, error } = await authService.signIn(email, password);
        if (error) {
          setErrorMsg(error);
        } else if (profile) {
          setUserProfile(profile);
          navigate('/dashboard');
        }
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-gradient-to-b from-emerald-50/70 to-white">
      <div className="pt-8 text-center">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-700 flex items-center justify-center text-white shadow-lg shadow-emerald-700/20 mb-4 animate-in zoom-in duration-300">
          <Sprout className="w-12 h-12 stroke-[2.2]" />
        </div>
        <h2 className="text-3xl font-extrabold text-emerald-950 tracking-tight">
          {t('app_name')}
        </h2>
        <p className="text-sm text-emerald-800/80 font-medium mt-1 max-w-xs mx-auto">
          {t('auth.welcome_subtitle')}
        </p>

        <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-100/60 py-1.5 px-3 rounded-full w-fit mx-auto">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>Made for Indian Farmers</span>
        </div>
      </div>

      <div className="my-6">
        <Card className="border-emerald-100/80 shadow-md">
          {errorMsg && (
            <div className="p-3 mb-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-3.5">
            {isRegister && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Farmer Name / नाम
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Patel"
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 text-slate-900 text-sm outline-none transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('auth.email_label')}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kisan@khetsathi.in"
                className="w-full px-3.5 py-3 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 text-slate-900 text-sm outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('auth.password_label')}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-3 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 text-slate-900 text-sm outline-none transition-all"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              className="w-full mt-2"
            >
              {isRegister ? t('auth.register_btn') : t('auth.login_btn')}
            </Button>
          </form>

          <div className="mt-3 text-center">
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setErrorMsg(null);
              }}
              className="text-xs font-bold text-emerald-700 hover:underline p-1 cursor-pointer"
            >
              {isRegister ? t('auth.switch_to_login') : t('auth.switch_to_register')}
            </button>
          </div>
        </Card>

        {/* 1-Click Farmer Demo Login */}
        <div className="mt-4">
          <Button
            type="button"
            variant="accent"
            size="md"
            leftIcon={<Zap className="w-5 h-5 text-amber-100 fill-amber-100" />}
            onClick={handleDemoLogin}
            className="w-full font-bold shadow-sm"
          >
            {t('auth.demo_login_btn')}
          </Button>
          <p className="text-[11px] text-center text-slate-500 mt-1.5">
            {t('auth.demo_login_note')}
          </p>
        </div>
      </div>

      <div className="text-center text-[11px] text-slate-400 pb-2">
        KhetSathi v1.0 • Protected by Supabase Row Level Security
      </div>
    </div>
  );
};
