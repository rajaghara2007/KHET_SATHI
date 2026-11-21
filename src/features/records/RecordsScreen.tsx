import React, { useState, useEffect } from 'react';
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
  X,
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useAppStore } from '../../lib/store';
import { farmService } from '../../services/farmService';
import { caseService } from '../../services/caseService';
import type { Farm, CropCase } from '../../types';

export const RecordsScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { userProfile } = useAppStore();

  const [activeTab, setActiveTab] = useState<'cases' | 'farms'>('cases');
  const [farms, setFarms] = useState<Farm[]>([]);
  const [cases, setCases] = useState<CropCase[]>([]);
  const [isAddFarmOpen, setIsAddFarmOpen] = useState(false);
  const [farmName, setFarmName] = useState('');
  const [farmArea, setFarmArea] = useState('3.0');
  const [farmLocation, setFarmLocation] = useState('');

  const userId = userProfile?.id || 'demo-user-1';

  useEffect(() => {
    loadData();
  }, [userId]);

  const loadData = async () => {
    const f = await farmService.getFarms(userId);
    setFarms(f);
    const c = await caseService.getCases(userId);
    setCases(c);
  };

  const handleAddFarm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!farmName.trim()) return;

    await farmService.addFarm({
      user_id: userId,
      name: farmName,
      area_acres: parseFloat(farmArea) || 1.0,
      location: farmLocation || `${userProfile?.village || 'Gondal'}, ${userProfile?.district || 'Rajkot'}`,
    });

    setFarmName('');
    setIsAddFarmOpen(false);
    await loadData();
  };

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
          onClick={() => setIsAddFarmOpen(!isAddFarmOpen)}
          className="touch-target p-2 bg-emerald-700 text-white rounded-xl shadow-xs hover:bg-emerald-800 transition-colors cursor-pointer"
          title="Add Record"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Add Farm Form Modal */}
      {isAddFarmOpen && (
        <Card className="p-4 border-emerald-300 bg-emerald-50/40 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-extrabold text-sm text-emerald-950">Add New Farm / Plot</h4>
            <button onClick={() => setIsAddFarmOpen(false)} className="p-1 text-slate-500">
              <X className="w-4 h-4" />
            </button>
          </div>
          <form onSubmit={handleAddFarm} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Farm Name / खेत का नाम</label>
              <input
                type="text"
                required
                placeholder="e.g. Canal Plot (नहर वाला खेत)"
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Area (Acres)</label>
                <input
                  type="number"
                  step="0.5"
                  value={farmArea}
                  onChange={(e) => setFarmArea(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Village / Location</label>
                <input
                  type="text"
                  placeholder="e.g. Gondal"
                  value={farmLocation}
                  onChange={(e) => setFarmLocation(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                />
              </div>
            </div>
            <Button type="submit" variant="primary" size="sm" className="w-full font-bold">
              Save Farm Plot
            </Button>
          </form>
        </Card>
      )}

      {/* Tabs */}
      <div className="flex rounded-xl bg-slate-200/80 p-1">
        <button
          onClick={() => setActiveTab('cases')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'cases'
              ? 'bg-white text-emerald-950 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Past Advisory Cases ({cases.length})
        </button>
        <button
          onClick={() => setActiveTab('farms')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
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
          {cases.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              {t('dashboard.no_cases')}
            </div>
          ) : (
            cases.map((c) => (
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
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {c.status === 'answered' ? 'Guidance Ready' : c.status === 'escalated' ? 'Under Expert Review' : 'Needs More Info'}
                    </span>
                    <h4 className="font-bold text-sm text-slate-900 leading-snug">
                      {c.title}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
                      <span className="flex items-center gap-1 font-semibold text-emerald-800">
                        <Sprout className="w-3.5 h-3.5" /> {c.crop_name || 'Crop'}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" /> {new Date(c.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 self-center" />
                </div>
              </Card>
            ))
          )}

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
                      {f.area_acres} Acres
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
