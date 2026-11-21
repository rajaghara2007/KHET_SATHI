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
  Sprout,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { useAppStore } from '../../lib/store';
import { CROPS_CATALOG } from '../../lib/cropCatalog';

export const DashboardScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { selectedCrop, userProfile, language } = useAppStore();

  const currentCrop = selectedCrop || CROPS_CATALOG[0]!;

  return (
    <div className="flex-1 p-4 pb-20 space-y-4">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-emerald-200">
                {t('dashboard.greeting')}
              </span>
              <h2 className="text-xl font-extrabold text-white leading-tight">
                {userProfile?.display_name || 'Kisan Mitra'}
              </h2>
            </div>
            <button
              onClick={() => navigate('/crops')}
              className="px-3 py-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-xs font-bold text-white flex items-center gap-1.5 transition-colors"
            >
              <Sprout className="w-3.5 h-3.5" />
              <span>{currentCrop.names[language] || currentCrop.names.en}</span>
            </button>
          </div>

          <div className="mt-4 pt-3 border-t border-emerald-600/60 flex items-center justify-between text-xs text-emerald-100">
            <span>{userProfile?.district || 'Rajkot'}, {userProfile?.state || 'Gujarat'}</span>
            <button
              onClick={() => navigate('/crops')}
              className="text-amber-300 font-bold hover:underline"
            >
              {t('dashboard.change_crop')} →
            </button>
          </div>
        </div>
      </div>

      {/* Primary Action Card: Ask Problem */}
      <Card
        interactive
        onClick={() => navigate('/ask')}
        className="border-2 border-emerald-600 bg-emerald-50/50 p-5 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Sparkles className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-extrabold text-emerald-950">
                {t('dashboard.ask_problem_title')}
              </h3>
              <span className="bg-emerald-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                AI Fast
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {t('dashboard.ask_problem_desc')}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                <Camera className="w-4 h-4 text-emerald-700" /> Photo Analysis
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-bold text-emerald-800">
                Instant Solutions
              </span>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-emerald-700 self-center" />
        </div>
      </Card>

      {/* Quick Action Grid */}
      <div>
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 px-1">
          {t('dashboard.quick_actions')}
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <Card
            interactive
            onClick={() => navigate('/records')}
            className="p-4 border-slate-200"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-2.5">
              <FolderArchive className="w-5 h-5" />
            </div>
            <h5 className="font-bold text-sm text-slate-900 leading-tight">
              {t('dashboard.records_title')}
            </h5>
            <p className="text-[11px] text-slate-500 mt-1">
              {t('dashboard.records_desc')}
            </p>
          </Card>

          <Card
            interactive
            onClick={() => navigate('/damage')}
            className="p-4 border-slate-200"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-2.5">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h5 className="font-bold text-sm text-slate-900 leading-tight">
              {t('dashboard.damage_title')}
            </h5>
            <p className="text-[11px] text-slate-500 mt-1">
              {t('dashboard.damage_desc')}
            </p>
          </Card>

          <Card
            interactive
            onClick={() => navigate('/expert')}
            className="p-4 border-slate-200 col-span-2 flex items-center gap-3.5 bg-gradient-to-r from-slate-50 to-emerald-50/30"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
              <Headset className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h5 className="font-bold text-sm text-slate-900 leading-tight">
                {t('dashboard.expert_title')}
              </h5>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {t('dashboard.expert_desc')}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </Card>
        </div>
      </div>

      {/* Recent Cases Section */}
      <div>
        <div className="flex items-center justify-between mb-2 px-1">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {t('dashboard.recent_cases')}
          </h4>
          <button
            onClick={() => navigate('/records')}
            className="text-xs font-bold text-emerald-700 hover:underline"
          >
            {t('common.view_all')}
          </button>
        </div>

        <div className="space-y-2.5">
          {/* Sample Active Case for rich demonstration */}
          <Card
            interactive
            onClick={() => navigate('/case/demo-case-1')}
            className="p-3.5 border-slate-200 hover:border-emerald-300"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full mb-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                  Answered by Gemini
                </span>
                <h5 className="font-bold text-sm text-slate-900 leading-tight">
                  Cotton: Pink Bollworm infestation on bolls
                </h5>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> Today, 10:30 AM
                  </span>
                  <span>•</span>
                  <span>Plot 1 (Gondal)</span>
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 self-center" />
            </div>
          </Card>

          <Card
            interactive
            onClick={() => navigate('/case/demo-case-2')}
            className="p-3.5 border-slate-200 hover:border-amber-300"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full mb-1">
                  <Clock className="w-3 h-3 text-amber-700" />
                  Needs More Info (Follow-up)
                </span>
                <h5 className="font-bold text-sm text-slate-900 leading-tight">
                  Wheat: Yellow rust symptoms on lower leaves
                </h5>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> Yesterday
                  </span>
                  <span>•</span>
                  <span>Plot 2</span>
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 self-center" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
