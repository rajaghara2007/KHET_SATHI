import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FileSpreadsheet, Download, Plus, AlertCircle, Camera } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useAppStore } from '../../lib/store';
import { generateDamagePdf } from '../../lib/pdfGenerator';
import { damageService } from '../../services/damageService';
import type { DamageReport } from '../../types';

export const DamageReportScreen: React.FC = () => {
  const { t } = useTranslation();
  const { userProfile, selectedCrop } = useAppStore();

  const [reports, setReports] = useState<DamageReport[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [damageType, setDamageType] = useState<DamageReport['damage_type']>('pest');
  const [eventDate, setEventDate] = useState(new Date().toISOString().split('T')[0] || '');
  const [area, setArea] = useState('2.5');
  const [lossAmount, setLossAmount] = useState('45000');
  const [description, setDescription] = useState(
    'Unseasonal heavy rainfall followed by severe pink bollworm pest infestation damaged opening cotton bolls.'
  );

  const userId = userProfile?.id || 'demo-user-1';

  useEffect(() => {
    loadReports();
  }, [userId]);

  const loadReports = async () => {
    const list = await damageService.getDamageReports(userId);
    setReports(list);
  };

  const handleCreateReport = async () => {
    const newReport = await damageService.createDamageReport({
      user_id: userId,
      crop_id: selectedCrop?.id || 'crop-cotton',
      crop_name: selectedCrop?.names.en || 'Cotton',
      damage_type: damageType,
      event_date: eventDate,
      affected_area_acres: parseFloat(area) || 1.0,
      estimated_loss_inr: parseFloat(lossAmount) || 10000,
      description,
      photo_paths: ['evidence-1.jpg', 'evidence-2.jpg'],
      status: 'final',
    });

    setIsFormOpen(false);
    await loadReports();
    // Auto-generate PDF preview
    generateDamagePdf(newReport, userProfile?.display_name || 'Ramesh Patel');
  };

  return (
    <div className="flex-1 p-4 pb-20 space-y-4 bg-slate-50">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-amber-700" />
            {t('damage.title')}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Crop loss documentation & downloadable PDF claim evidence
          </p>
        </div>

        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="touch-target px-3 py-1.5 bg-amber-600 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-xs hover:bg-amber-700 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{isFormOpen ? t('common.cancel') : t('damage.new_report')}</span>
        </button>
      </div>

      {/* New Report Form */}
      {isFormOpen && (
        <Card className="p-4 border-amber-300 bg-amber-50/20 shadow-md">
          <h3 className="font-extrabold text-sm text-slate-900 mb-3 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-amber-700" />
            Record New Crop Loss
          </h3>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('damage.cause_label')}
              </label>
              <select
                value={damageType}
                onChange={(e) => setDamageType(e.target.value as DamageReport['damage_type'])}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white font-medium"
              >
                <option value="pest">Pest Attack (कीट प्रकोप)</option>
                <option value="disease">Fungal / Viral Disease (फसल रोग)</option>
                <option value="unseasonal_rain">Unseasonal Rain (बेमौसम बारिश)</option>
                <option value="flood">Flood / Waterlogging (जलभराव)</option>
                <option value="drought">Drought (सूखा)</option>
                <option value="hail">Hailstorm (ओलावृष्टि)</option>
                <option value="other">Other (अन्य)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('damage.date_label')}
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t('damage.area_label')}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('damage.loss_label')}
              </label>
              <input
                type="number"
                value={lossAmount}
                onChange={(e) => setLossAmount(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-bold text-amber-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t('damage.desc_label')}
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white resize-none"
              />
            </div>

            <Button
              variant="accent"
              size="md"
              onClick={handleCreateReport}
              className="w-full font-bold cursor-pointer"
            >
              Save Report & Generate PDF
            </Button>
          </div>
        </Card>
      )}

      {/* Saved Reports Card */}
      <div className="space-y-3">
        {reports.map((report) => (
          <Card key={report.id} className="p-4 border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-red-100 text-red-800">
                    {report.damage_type.toUpperCase()}
                  </span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs text-slate-500">{report.event_date}</span>
                </div>
                <h4 className="font-extrabold text-base text-slate-900 mt-1">
                  {report.crop_name}: {report.affected_area_acres} Acres damaged
                </h4>
                <p className="text-sm font-extrabold text-amber-800 mt-0.5">
                  Estimated Loss: ₹{report.estimated_loss_inr.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2">
                  {report.description}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Camera className="w-3.5 h-3.5 text-slate-400" /> Evidence Photos Attached
              </span>

              <Button
                variant="outline"
                size="sm"
                leftIcon={<Download className="w-4 h-4 text-emerald-700" />}
                onClick={() => generateDamagePdf(report, userProfile?.display_name || 'Ramesh Patel')}
                className="text-xs font-bold cursor-pointer"
              >
                {t('damage.generate_pdf')}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Legal Disclaimer Box */}
      <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-950 text-xs leading-relaxed">
        <span className="font-bold block mb-1">⚠️ Farmer Notice:</span>
        {t('damage.disclaimer')}
      </div>
    </div>
  );
};
