import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Search, Check, Sprout, ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button';
import { useAppStore } from '../../lib/store';
import { CROPS_CATALOG } from '../../lib/cropCatalog';
import type { Crop } from '../../types';

export const CropSelectionScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { selectedCrop, setSelectedCrop, language } = useAppStore();

  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'commercial' | 'cereal' | 'vegetable' | 'oilseed' | 'pulse'>('all');

  const filteredCrops = CROPS_CATALOG.filter((crop) => {
    const localizedName = crop.names[language] || crop.names.en;
    const matchesSearch =
      localizedName.toLowerCase().includes(search.toLowerCase()) ||
      crop.names.en.toLowerCase().includes(search.toLowerCase()) ||
      crop.names.hi.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = activeTab === 'all' || crop.category === activeTab;
    return matchesSearch && matchesCategory;
  });

  const handleSelect = (crop: Crop) => {
    setSelectedCrop(crop);
    navigate('/dashboard');
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-4 bg-white">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          {t('crops.title')}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {t('crops.all_crops')}
        </p>

        {/* Search Input */}
        <div className="relative mt-4">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('crops.search_placeholder')}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 rounded-2xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 transition-all"
          />
        </div>

        {/* Category Filter Chips */}
        <div className="flex gap-2 overflow-x-auto py-3 no-scrollbar">
          {(['all', 'commercial', 'cereal', 'oilseed', 'vegetable', 'pulse'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize whitespace-nowrap transition-colors ${
                activeTab === cat
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Crops Grid */}
        <div className="grid grid-cols-2 gap-3 mt-1 max-h-[60vh] overflow-y-auto pb-4">
          {filteredCrops.map((crop) => {
            const isSelected = selectedCrop?.id === crop.id;
            return (
              <div
                key={crop.id}
                onClick={() => handleSelect(crop)}
                className={`touch-target cursor-pointer p-3.5 rounded-2xl border-2 flex items-center justify-between transition-all ${
                  isSelected
                    ? 'border-emerald-700 bg-emerald-50/70 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Sprout className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-extrabold text-sm text-slate-900 block leading-tight">
                      {crop.names[language] || crop.names.en}
                    </span>
                    <span className="text-[10px] text-slate-500 block">
                      {crop.names.en}
                    </span>
                  </div>
                </div>

                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100">
        <Button
          variant="primary"
          size="lg"
          rightIcon={<ArrowRight className="w-5 h-5" />}
          onClick={() => navigate('/dashboard')}
          className="w-full"
        >
          {t('common.continue')}
        </Button>
      </div>
    </div>
  );
};
