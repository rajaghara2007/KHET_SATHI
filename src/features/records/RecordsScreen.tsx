import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  FolderArchive,
  Plus,
  Sprout,
  Calendar,
  MapPin,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useAppStore } from '../../lib/store';

export const RecordsScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { userProfile } = useAppStore();

  const [activeTab, setActiveTab] = useState<'cases' | 'farms'>('cases');

  // Realistic sample records
  const farms = [
    {
      id: 'farm-1',
      name: 'North Canal Farm (उत्तर बाड़ी)',
      area: 4.5,
      location: `${userProfile?.village || 'Gondal'}, ${userProfile?.district || 'Rajkot'}`,
      crops: ['Cotton (कपास)', 'Wheat (गेहूं)'],
    },
    {
      id: 'farm-2',
      name: 'Well Plot (कुआं वाला खेत)',
      area: 2.0,
      location: `${userProfile?.village || 'Gondal'}, ${userProfile?.district || 'Rajkot'}`,
      crops: ['Groundnut (મગફળી)'],
    },
  ];

  const cases = [
    {
      id: 'demo-case-1',
      title: 'Pink Bollworm damage in developing bolls',
      crop: 'Cotton (कपास)',
      date: 'Today, 10:30 AM',
      status: 'answered',
      statusLabel: 'Guidance Ready',
    },
    {
      id: 'demo-case-2',
      title: 'Leaf curling and yellow mosaic virus spotting',
      crop: 'Soybean (सोयाबीन)',
      date: '18 Nov 2026',
      status: 'escalated',
      statusLabel: 'Under Expert Review',
    },
    {
      id: 'demo-case-3',
      title: 'Nitrogen deficiency chlorosis on leaves',
      crop: 'Wheat (गेहूं)',
      date: '12 Nov 2026',
      status: 'closed',
      statusLabel: 'Resolved',
    },
  ];

  return (
    <div className="flex-1 p-4 pb-20 space-y-4 bg-slate-50">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <FolderArchive className="w-5 h-5 text-emerald-700" />
            {t('dashboard.records_title')}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Your plots, past questions & saved guidance
          </p>
        </div>

        <button
          onClick={() => alert('New farm registration modal')}
          className="touch-target p-2 bg-emerald-700 text-white rounded-xl shadow-xs hover:bg-emerald-800 transition-colors"
          title="Add Record"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex rounded-xl bg-slate-200/80 p-1">
        <button
          onClick={() => setActiveTab('cases')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'cases'
              ? 'bg-white text-emerald-950 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Past Advisory Cases ({cases.length})
        </button>
        <button
          onClick={() => setActiveTab('farms')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'farms'
              ? 'bg-white text-emerald-950 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          My Farms & Plots ({farms.length})
        </button>
      </div>

      {/* Cases List */}
      {activeTab === 'cases' && (
        <div className="space-y-3">
          {cases.map((c) => (
            <Card
              key={c.id}
              interactive
              onClick={() => navigate(`/case/${c.id}`)}
              className="p-4 border-slate-200 hover:border-emerald-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span
                    className={`inline-block text-[10px] font-black uppercase px-2 py-0.5 rounded-full mb-1.5 ${
                      c.status === 'answered'
                        ? 'bg-emerald-100 text-emerald-800'
                        : c.status === 'escalated'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {c.statusLabel}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 leading-snug">
                    {c.title}
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
                    <span className="flex items-center gap-1 font-semibold text-emerald-800">
                      <Sprout className="w-3.5 h-3.5" /> {c.crop}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> {c.date}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 self-center" />
              </div>
            </Card>
          ))}

          <Button
            variant="outline"
            size="md"
            leftIcon={<Sparkles className="w-4 h-4 text-emerald-700" />}
            onClick={() => navigate('/ask')}
            className="w-full mt-2 font-bold text-xs"
          >
            + Ask New Question for Another Crop
          </Button>
        </div>
      )}

      {/* Farms List */}
      {activeTab === 'farms' && (
        <div className="space-y-3">
          {farms.map((f) => (
            <Card key={f.id} className="p-4 border-slate-200">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-base text-slate-900">
                    {f.name}
                  </h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {f.location}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 font-bold text-xs rounded-lg border border-emerald-200/60">
                      {f.area} Acres
                    </span>
                    <span className="text-xs text-slate-600 font-medium">
                      Grows: {f.crops.join(', ')}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
