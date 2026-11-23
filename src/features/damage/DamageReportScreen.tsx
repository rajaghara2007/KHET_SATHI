import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FileSpreadsheet,
  Download,
  Plus,
  AlertTriangle,
  Camera,
  Image as ImageIcon,
  CheckCircle2,
  Calendar,
  Layers,
  MapPin,
  TrendingDown,
  Info,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { useAppStore } from '../../lib/store';
import { generateDamagePdf } from '../../lib/pdfGenerator';
import { damageService } from '../../services/damageService';
import { farmService } from '../../services/farmService';
import type { DamageReport, Farm } from '../../types';

export const DamageReportScreen: React.FC = () => {
  const { t } = useTranslation();
  const { userProfile, selectedCrop } = useAppStore();

  const [reports, setReports] = useState<DamageReport[]>([]);
  const [farms, setFarms] = useState<Farm[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(true);

  // Form states matching 2026 AgriTech standards
  const [selectedPlot, setSelectedPlot] = useState('Wheat (गेहूं) - BLOCK A');
  const [eventDate, setEventDate] = useState('2024-11-08');
  const [affectedArea, setAffectedArea] = useState('2.5');
  const [areaUnit, setAreaUnit] = useState<'Acres' | 'Bigha' | 'Guntha'>('Acres');
  const [estimatedLossInr, setEstimatedLossInr] = useState('45000');
  const [lossPercentage, setLossPercentage] = useState('35');
  const [description, setDescription] = useState(
    'Unseasonal heavy rainfall followed by severe pink bollworm pest infestation damaged opening crop bolls.'
  );
  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=400&q=80',
  ]);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const userId = userProfile?.id || 'demo-user-1';

  useEffect(() => {
    loadData();
  }, [userId]);

  const loadData = async () => {
    const [fetchedReports, fetchedFarms] = await Promise.all([
      damageService.getDamageReports(userId),
      farmService.getFarms(userId),
    ]);
    setReports(fetchedReports);
    setFarms(fetchedFarms);
  };

  const handleSimulatePhoto = (source: 'camera' | 'gallery') => {
    const samplePhotos = [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1592982537447-6f2a6a0c5c1c?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=400&q=80',
    ];
    const picked = samplePhotos[Math.floor(Math.random() * samplePhotos.length)];
    if (picked && !photos.includes(picked)) {
      setPhotos([...photos, picked]);
    }
  };

  const handleSaveDamageRecord = async () => {
    const cropName = selectedPlot.split(' - ')[0] || selectedCrop?.names.en || 'Wheat (गेहूं)';
    const newReport = await damageService.createDamageReport({
      user_id: userId,
      crop_id: selectedCrop?.id || 'crop-wheat',
      crop_name: cropName,
      damage_type: 'pest',
      event_date: eventDate,
      affected_area_acres: parseFloat(affectedArea) || 2.5,
      estimated_loss_inr: parseFloat(estimatedLossInr) || 45000,
      description,
      photo_paths: photos,
      status: 'final',
    });

    setSaveSuccess(true);
    await loadData();
    setTimeout(() => {
      setSaveSuccess(false);
      // Auto export PDF
      generateDamagePdf(newReport, userProfile?.display_name || 'Ramesh Patel');
    }, 1200);
  };

  return (
    <div className="flex-1 p-4 pb-24 space-y-4 bg-[#F6F8F4]">
      {/* Screen Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-[#1C2520] tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-[#1B5E3B]" />
            Crop Damage Records
          </h2>
          <p className="text-xs text-[#68736C] font-semibold mt-0.5">
            फसल नुकसान रिकॉर्ड • Estimate and record crop damage
          </p>
        </div>

        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="touch-target px-3 py-1.5 bg-[#1B5E3B] text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm hover:bg-[#14472C] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{isFormOpen ? 'View Records' : 'New Report'}</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="p-3.5 bg-[#EBF3EE] border border-[#1B5E3B] rounded-2xl flex items-center gap-2.5 text-[#1B5E3B] animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-5 h-5 shrink-0 stroke-[2.5]" />
          <div className="text-xs font-bold">
            Damage record saved! Generating official PDF claim document...
          </div>
        </div>
      )}

      {/* Main Damage Assessment Form */}
      {isFormOpen ? (
        <Card className="p-4 border-[#E5EAE4] shadow-sm space-y-4 bg-white">
          {/* 1. Select Affected Crop & Plot */}
          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1.5 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-[#1B5E3B]" />
              Select Affected Crop & Plot
            </label>
            <select
              value={selectedPlot}
              onChange={(e) => setSelectedPlot(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-xs bg-[#F6F8F4] font-semibold text-[#1C2520] focus:outline-none focus:border-[#1B5E3B]"
            >
              <option value="Wheat (गेहूं) - BLOCK A">Wheat (गेहूं) - BLOCK A</option>
              <option value="Rice (धान) - BLOCK B">Rice (धान) - BLOCK B</option>
              <option value="Cotton (कपास) - SOUTH PLOT">Cotton (कपास) - SOUTH PLOT</option>
              <option value="Soybean (सोयाबीन) - NORTH FIELD">Soybean (सोयाबीन) - NORTH FIELD</option>
              {farms.map((p) => (
                <option key={p.id} value={`${p.crop_name || 'Crop'} - ${p.name}`}>
                  {p.crop_name || 'Crop'} - {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Select Date of Occurrence */}
          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#1B5E3B]" />
              Select Date of Occurrence
            </label>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs bg-[#F6F8F4] font-semibold text-[#1C2520] focus:outline-none focus:border-[#1B5E3B]"
            />
          </div>

          {/* 3. Estimated Affected Area */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-[#1C2520] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#1B5E3B]" />
                Estimated Affected Area
              </label>
              <span className="text-[10px] text-[#68736C] font-semibold">e.g. 2.5 Acres or 100 Sq. Mtr</span>
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                step="0.1"
                value={affectedArea}
                onChange={(e) => setAffectedArea(e.target.value)}
                placeholder="2.5"
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs bg-[#F6F8F4] font-bold text-[#1C2520] focus:outline-none focus:border-[#1B5E3B]"
              />
              <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                {(['Acres', 'Bigha', 'Guntha'] as const).map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setAreaUnit(unit)}
                    className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                      areaUnit === unit
                        ? 'bg-[#1B5E3B] text-white shadow-xs'
                        : 'text-[#68736C] hover:text-[#1C2520]'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Farmer-estimated Loss & Damage Ratio */}
          <div className="space-y-3 pt-1">
            <div>
              <label className="block text-xs font-bold text-[#1C2520] mb-1.5 flex items-center gap-1">
                <TrendingDown className="w-3.5 h-3.5 text-[#E9A23B]" />
                Farmer-estimated Loss Amount (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-[#68736C] font-black text-sm">₹</span>
                <input
                  type="number"
                  value={estimatedLossInr}
                  onChange={(e) => setEstimatedLossInr(e.target.value)}
                  className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-base font-black text-[#1B5E3B] bg-[#F6F8F4] focus:outline-none focus:border-[#1B5E3B]"
                  placeholder="45000"
                />
              </div>
            </div>

            {/* Estimated Loss % with confidence pill */}
            <div className="p-3 bg-[#EBF3EE] border border-[#1B5E3B]/20 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black text-[#68736C] uppercase tracking-wider block">
                  Estimated Crop Loss Ratio
                </span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-lg font-black text-[#1B5E3B]">~{lossPercentage}%</span>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={lossPercentage}
                    onChange={(e) => setLossPercentage(e.target.value)}
                    className="w-24 accent-[#1B5E3B] cursor-pointer"
                  />
                </div>
              </div>
              <div className="text-right">
                <Badge variant="success" size="md">
                  Damage: ~{lossPercentage}% • High Conf.
                </Badge>
              </div>
            </div>
          </div>

          {/* 5. Upload Damage Photographs */}
          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1">
              Upload Damage Photographs
            </label>
            <p className="text-[10px] text-[#68736C] mb-2">
              Upload clear images of the damaged crop areas for official records.
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleSimulatePhoto('camera')}
                className="touch-target py-3.5 px-3 rounded-2xl border-2 border-dashed border-[#1B5E3B]/40 bg-[#EBF3EE]/50 hover:bg-[#EBF3EE] flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-[#1B5E3B] group-hover:scale-110 transition-transform">
                  <Camera className="w-4 h-4" />
                </div>
                <span className="text-xs font-black text-[#1B5E3B]">Take Photo</span>
              </button>

              <button
                type="button"
                onClick={() => handleSimulatePhoto('gallery')}
                className="touch-target py-3.5 px-3 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-[#68736C] group-hover:scale-110 transition-transform">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <span className="text-xs font-black text-[#68736C]">Upload Gallery</span>
              </button>
            </div>

            {/* Thumbnail previews */}
            {photos.length > 0 && (
              <div className="flex gap-2 mt-2.5 overflow-x-auto pb-1">
                {photos.map((src, i) => (
                  <div key={i} className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#E5EAE4] shrink-0">
                    <img src={src} alt="Evidence" className="w-full h-full object-cover" />
                    <span className="absolute bottom-0 right-0 bg-black/70 text-white text-[8px] px-1 font-bold rounded-tl">
                      #{i + 1}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 6. Add Notes */}
          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1.5">
              Damage Causes & Notes
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe causes (e.g. unseasonal rain, pests, frost) or specific observations..."
              className="w-full p-3 rounded-xl border border-slate-300 text-xs text-[#1C2520] bg-[#F6F8F4] focus:outline-none focus:border-[#1B5E3B] resize-none font-medium"
            />
          </div>

          {/* 7. Disclaimer Notice Box */}
          <div className="p-3 bg-[#FDF6EC] border border-[#E9A23B]/30 rounded-2xl text-[11px] text-[#B87114] flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-[#E9A23B] mt-0.5 shrink-0" />
            <p className="leading-snug font-medium">
              <strong className="font-bold">Note:</strong> These damage estimates are for farmer self-record keeping and agricultural guidance. They do not constitute official insurance or compensation claims.
            </p>
          </div>

          {/* 8. Full Width Save Action Button */}
          <Button
            type="button"
            variant="primary"
            size="xl"
            onClick={handleSaveDamageRecord}
            leftIcon={<CheckCircle2 className="w-5 h-5 stroke-[2.5]" />}
            className="w-full font-black text-sm tracking-wide shadow-md"
          >
            SAVE DAMAGE RECORD & EXPORT PDF
          </Button>
        </Card>
      ) : null}

      {/* Existing Saved Damage Reports */}
      <div className="space-y-3 pt-2">
        <h3 className="font-black text-sm text-[#1C2520] flex items-center gap-1.5">
          <Info className="w-4 h-4 text-[#1B5E3B]" />
          Previous Damage Claims & Records ({reports.length})
        </h3>

        {reports.length === 0 ? (
          <div className="p-6 text-center bg-white rounded-2xl border border-[#E5EAE4] text-[#68736C] text-xs">
            No crop damage records saved yet.
          </div>
        ) : (
          reports.map((report) => (
            <Card key={report.id} className="p-4 border-[#E5EAE4] bg-white space-y-2.5 shadow-2xs">
              <div className="flex items-start justify-between">
                <div>
                  <Badge variant="primary" size="sm" className="mb-1">
                    {report.crop_name || 'Wheat (गेहूं)'}
                  </Badge>
                  <h4 className="font-black text-xs text-[#1C2520]">
                    Loss Date: {report.event_date}
                  </h4>
                  <p className="text-[11px] text-[#68736C] font-semibold mt-0.5">
                    Area: {report.affected_area_acres} Acres • Est. Loss: ₹{report.estimated_loss_inr.toLocaleString('en-IN')}
                  </p>
                </div>
                <Badge variant="neutral" size="sm">
                  {report.status}
                </Badge>
              </div>

              <p className="text-xs text-[#68736C] bg-[#F6F8F4] p-2.5 rounded-xl font-medium">
                {report.description}
              </p>

              <button
                type="button"
                onClick={() => generateDamagePdf(report, userProfile?.display_name || 'Ramesh Patel')}
                className="touch-target w-full py-2.5 px-3 bg-[#EBF3EE] hover:bg-[#D9EADF] text-[#1B5E3B] border border-[#1B5E3B]/20 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Official PDF Claim Evidence
              </button>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
