import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Search, Check, Sprout, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { useAppStore } from '../../lib/store';
import { CROPS_CATALOG } from '../../lib/cropCatalog';
import type { Crop } from '../../types';

export const CropSelectionScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { selectedCrop, setSelectedCrop, language } = useAppStore();

  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'commercial' | 'cereal' | 'vegetable' | 'oilseed' | 'pulse' | 'fruit'>('all');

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
    <div className="flex-1 flex flex-col justify-between p-4 pb-6 bg-[#F6F8F4] min-h-[100dvh]">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-xl bg-[#EBF3EE] text-[#1B5E3B] flex items-center justify-center font-bold">
            <Sprout className="w-4 h-4 text-[#1B5E3B]" />
          </div>
          <span className="text-xs font-black tracking-wider text-[#1B5E3B] uppercase">
            Crop Selection / फसल चयन
          </span>
        </div>

        <h2 className="text-2xl font-black text-[#1C2520] tracking-tight">
          Select Your Crop
        </h2>
        <p className="text-xs text-[#68736C] font-semibold mt-0.5">
          अपनी फसल चुनें • Tailor disease diagnostics and guidance
        </p>

        {/* Search Input */}
        <div className="relative mt-3.5">
          <Search className="w-4 h-4 text-[#68736C] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crops (e.g. Wheat, Cotton, Rice)..."
            className="w-full pl-10 pr-4 py-2.5 bg-white rounded-2xl border border-[#E5EAE4] text-xs font-semibold text-[#1C2520] placeholder:text-[#68736C] focus:outline-none focus:border-[#1B5E3B] shadow-2xs"
          />
        </div>

        {/* Category Filter Chips */}
        <div className="flex gap-1.5 overflow-x-auto py-3 no-scrollbar">
          {(['all', 'commercial', 'cereal', 'oilseed', 'vegetable', 'pulse', 'fruit'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveTab(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize whitespace-nowrap transition-all cursor-pointer ${
                activeTab === cat
                  ? 'bg-[#1B5E3B] text-white shadow-xs'
                  : 'bg-white text-[#68736C] border border-[#E5EAE4] hover:bg-slate-50'
              }`}
            >
              {cat === 'all' ? 'All Crops' : cat}
            </button>
          ))}
        </div>

        {/* Crops 2-Column Photo Cards Grid */}
        <div className="grid grid-cols-2 gap-3 mt-1 max-h-[58vh] overflow-y-auto pb-4 pr-0.5">
          {filteredCrops.map((crop) => {
            const isSelected = selectedCrop?.id === crop.id;
            return (
              <div
                key={crop.id}
                onClick={() => handleSelect(crop)}
                className={`touch-target cursor-pointer rounded-2xl border p-2.5 transition-all flex flex-col justify-between select-none ${
                  isSelected
                    ? 'border-[#1B5E3B] bg-[#EBF3EE] shadow-sm ring-2 ring-[#1B5E3B]/30'
                    : 'border-[#E5EAE4] bg-white hover:border-[#1B5E3B]/40 hover:shadow-2xs'
                }`}
              >
                {/* Photo with category badge */}
                <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-slate-100 border border-[#E5EAE4] mb-2">
                  <img
                    src={crop.image || 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=300&q=80'}
                    alt={crop.names.en}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-black/60 text-white backdrop-blur-xs">
                    {crop.category}
                  </span>

                  {isSelected && (
                    <div className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#1B5E3B] text-white flex items-center justify-center shadow-md">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="font-black text-xs text-[#1C2520] truncate">
                    {crop.names[language] || crop.names.en}
                  </h4>
                  <span className="text-[10px] text-[#68736C] font-semibold block truncate">
                    {crop.names.en}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-3 border-t border-[#E5EAE4]">
        <Button
          variant="primary"
          size="lg"
          rightIcon={<ArrowRight className="w-5 h-5 stroke-[2.5]" />}
          onClick={() => navigate('/dashboard')}
          className="w-full font-black text-sm shadow-md"
        >
          CONFIRM CROP SELECTION
        </Button>
      </div>
    </div>
  );
};
