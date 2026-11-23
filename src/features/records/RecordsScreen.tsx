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
  Droplets,
  Layers,
  Sparkles,
  TrendingUp,
  FileSpreadsheet,
  X,
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { BottomSheet } from '../../components/BottomSheet';
import { useAppStore } from '../../lib/store';
import { farmService } from '../../services/farmService';
import type { Farm } from '../../types';

export const RecordsScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { userProfile, selectedCrop } = useAppStore();

  const [farms, setFarms] = useState<Farm[]>([]);
  const [isAddFarmOpen, setIsAddFarmOpen] = useState(false);

  // Form states
  const [farmName, setFarmName] = useState('');
  const [cropName, setCropName] = useState('Wheat (गेहूं)');
  const [farmArea, setFarmArea] = useState('2.5');
  const [soilType, setSoilType] = useState('Medium Black Soil (काली मिट्टी)');
  const [irrigation, setIrrigation] = useState('Drip Irrigation (ड्रिप सिंचाई)');
  const [sowingDate, setSowingDate] = useState('2024-11-05');

  const userId = userProfile?.id || 'demo-user-1';

  useEffect(() => {
    loadData();
  }, [userId]);

  const loadData = async () => {
    const f = await farmService.getFarms(userId);
    // Seed default rich plots if empty
    if (f.length === 0) {
      setFarms([
        {
          id: 'farm-plot-1',
          user_id: userId,
          name: 'Block A (Canal Plot)',
          crop_name: 'Wheat (गेहूं)',
          area_acres: 2.5,
          location: 'Gondal, Rajkot (North Field)',
          growth_stage: 'Vegetative Phase',
          sowing_date: 'Nov 05, 2024',
          expected_harvest: 'March 2025',
          status: 'active',
          created_at: new Date().toISOString(),
        },
        {
          id: 'farm-plot-2',
          user_id: userId,
          name: 'Block B (Well Plot)',
          crop_name: 'Cotton (कपास)',
          area_acres: 2.0,
          location: 'Gondal, Rajkot (South Field)',
          growth_stage: 'Boll Development',
          sowing_date: 'July 15, 2024',
          expected_harvest: 'Dec 2024',
          status: 'active',
          created_at: new Date().toISOString(),
        },
      ]);
    } else {
      setFarms(f);
    }
  };

  const handleAddFarm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!farmName.trim()) return;

    await farmService.addFarm({
      user_id: userId,
      name: farmName,
      crop_name: cropName,
      area_acres: parseFloat(farmArea) || 1.0,
      location: `${userProfile?.village || 'Gondal'}, ${userProfile?.district || 'Rajkot'}`,
      growth_stage: 'Vegetative Phase',
      sowing_date: sowingDate,
      expected_harvest: 'Next Quarter',
      status: 'active',
    });

    setFarmName('');
    setIsAddFarmOpen(false);
    await loadData();
  };

  const totalAcreage = farms.reduce((sum, f) => sum + (f.area_acres || 0), 0);

  return (
    <div className="flex-1 p-4 pb-24 space-y-4 bg-[#F6F8F4]">
      {/* Title & Add Farm Action */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-[#1C2520] tracking-tight flex items-center gap-2">
            <Sprout className="w-5 h-5 text-[#1B5E3B]" />
            My Farms & Plots
          </h2>
          <p className="text-xs text-[#68736C] font-semibold">
            खेत और फसल रिकॉर्ड • Farm plots, stages & acreage
          </p>
        </div>

        <button
          onClick={() => setIsAddFarmOpen(true)}
          className="touch-target px-3 py-1.5 bg-[#1B5E3B] text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm hover:bg-[#14472C] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Plot</span>
        </button>
      </div>

      {/* Farm Summary Banner */}
      <div className="p-4 rounded-3xl bg-gradient-to-r from-[#1B5E3B] to-[#2E8B57] text-white shadow-md flex items-center justify-between">
        <div>
          <span className="text-[10px] font-black text-[#A3C76D] uppercase tracking-wider block">
            Total Operational Landholding
          </span>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-2xl font-black tracking-tight">{totalAcreage.toFixed(1)}</span>
            <span className="text-xs font-bold text-white/80">Acres (एकड़)</span>
          </div>
          <span className="text-[11px] text-white/70 block mt-0.5 font-medium">
            {farms.length} Active Plots • {userProfile?.village || 'Gondal'}, Gujarat
          </span>
        </div>

        <div className="text-right">
          <Badge variant="accent" size="sm">
            PM-KISAN Linked
          </Badge>
        </div>
      </div>

      {/* Plots List */}
      <div className="space-y-3">
        {farms.map((farm) => (
          <Card
            key={farm.id}
            className="p-4 border-[#E5EAE4] bg-white shadow-2xs hover:border-[#1B5E3B]/40 transition-all space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-black bg-[#EBF3EE] text-[#1B5E3B] mb-1">
                  {farm.crop_name || 'Mixed Crop'}
                </span>
                <h4 className="font-black text-sm text-[#1C2520]">{farm.name}</h4>
                <p className="text-[11px] text-[#68736C] font-medium flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#1B5E3B]" />
                  {farm.location}
                </p>
              </div>

              <div className="text-right">
                <span className="text-sm font-black text-[#1B5E3B] block">
                  {farm.area_acres} Acres
                </span>
                <Badge variant="success" size="sm">
                  Active Plot
                </Badge>
              </div>
            </div>

            {/* Plot Metrics Grid */}
            <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-[#F6F8F4] border border-[#E5EAE4] text-center">
              <div>
                <span className="text-[9px] font-bold text-[#68736C] uppercase block">
                  Sowing Date
                </span>
                <span className="text-xs font-black text-[#1C2520] block truncate">
                  {farm.sowing_date || 'Nov 2024'}
                </span>
              </div>
              <div>
                <span className="text-[9px] font-bold text-[#68736C] uppercase block">
                  Growth Stage
                </span>
                <span className="text-xs font-black text-[#1C2520] block truncate">
                  {farm.growth_stage || 'Vegetative'}
                </span>
              </div>
              <div>
                <span className="text-[9px] font-bold text-[#68736C] uppercase block">
                  Harvest Est.
                </span>
                <span className="text-xs font-black text-[#1C2520] block truncate">
                  {farm.expected_harvest || 'March 2025'}
                </span>
              </div>
            </div>

            {/* Quick Actions for this Plot */}
            <div className="pt-2 border-t border-[#E5EAE4] flex items-center justify-between">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/ask')}
                  className="px-2.5 py-1 rounded-lg bg-[#EBF3EE] hover:bg-[#D9EADF] text-[11px] font-bold text-[#1B5E3B] transition-colors cursor-pointer"
                >
                  Log Problem
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/damage')}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-[#68736C] transition-colors cursor-pointer"
                >
                  Report Damage
                </button>
              </div>

              <button
                type="button"
                onClick={() => navigate('/history')}
                className="text-[11px] font-bold text-[#1B5E3B] flex items-center gap-0.5 hover:underline cursor-pointer"
              >
                <span>Cases (2)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* Add New Farm BottomSheet Modal */}
      <BottomSheet
        isOpen={isAddFarmOpen}
        onClose={() => setIsAddFarmOpen(false)}
        title="Register New Farm Plot"
        subtitle="नया खेत प्लॉट जोड़ें • Add landholding details"
      >
        <form onSubmit={handleAddFarm} className="space-y-3.5 mt-2">
          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1">
              Plot Name / Identifier
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Block C (Well Plot / कुएं वाला खेत)"
              value={farmName}
              onChange={(e) => setFarmName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 font-semibold focus:border-[#1B5E3B] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-[#1C2520] mb-1">
                Crop Grown
              </label>
              <select
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-semibold outline-none focus:border-[#1B5E3B]"
              >
                <option value="Wheat (गेहूं)">Wheat (गेहूं)</option>
                <option value="Rice (धान)">Rice (धान)</option>
                <option value="Cotton (कपास)">Cotton (कपास)</option>
                <option value="Groundnut (मूंगफली)">Groundnut (मूंगफली)</option>
                <option value="Soybean (सोयाबीन)">Soybean (सोयाबीन)</option>
                <option value="Mustard (सरसों)">Mustard (सरसों)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1C2520] mb-1">
                Area (Acres)
              </label>
              <input
                type="number"
                step="0.1"
                required
                value={farmArea}
                onChange={(e) => setFarmArea(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 font-bold focus:border-[#1B5E3B] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1">
              Soil Type / मिट्टी का प्रकार
            </label>
            <select
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-semibold outline-none focus:border-[#1B5E3B]"
            >
              <option value="Medium Black Soil (काली मिट्टी)">Medium Black Soil (काली मिट्टी)</option>
              <option value="Alluvial Soil (दोमट मिट्टी)">Alluvial Soil (दोमट मिट्टी)</option>
              <option value="Sandy Loam (बलुई दोमट)">Sandy Loam (बलुई दोमट)</option>
              <option value="Red Laterite (लाल मिट्टी)">Red Laterite (लाल मिट्टी)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1">
              Irrigation Source / सिंचाई का साधन
            </label>
            <select
              value={irrigation}
              onChange={(e) => setIrrigation(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-white font-semibold outline-none focus:border-[#1B5E3B]"
            >
              <option value="Drip Irrigation (ड्रिप सिंचाई)">Drip Irrigation (ड्रिप सिंचाई)</option>
              <option value="Borewell / Tube well (नलकूप)">Borewell / Tube well (नलकूप)</option>
              <option value="Canal Water (नहर)">Canal Water (नहर)</option>
              <option value="Rainfed / Dryland (वर्षा आधारित)">Rainfed / Dryland (वर्षा आधारित)</option>
            </select>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full font-black text-sm tracking-wide shadow-md mt-2"
          >
            SAVE FARM PLOT / खेत सुरक्षित करें
          </Button>
        </form>
      </BottomSheet>
    </div>
  );
};
