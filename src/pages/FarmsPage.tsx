import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TopBarTab,
  Card,
  ProgressRing,
  ProgressBar,
  StatusPill,
  Button,
  Photo,
  EmptyState,
} from '../components';
import { mockPlots, mockFarmHealth, Plot } from '../data/mock';
import {
  Plus,
  Droplets,
  Calendar,
  Clock,
  Camera,
  X,
  Check,
  ChevronRight,
  Sprout,
  Minus,
} from 'lucide-react';

export const FarmsPage: React.FC = () => {
  const navigate = useNavigate();
  const [plots, setPlots] = useState<Plot[]>(mockPlots);
  const [isAddSheetOpen, setIsAddSheetOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form states for "+ Add Crop" sheet
  const [formName, setFormName] = useState<string>('');
  const [formVariety, setFormVariety] = useState<string>('Grand Naine');
  const [formAcres, setFormAcres] = useState<number>(2.0);
  const [formPlantingDate, setFormPlantingDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [formError, setFormError] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const totalAcres = plots.reduce((acc, p) => acc + p.acres, 0).toFixed(1);

  const handleAddPlotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      setFormError('Please enter a plot name (e.g. Plot D)');
      return;
    }

    const newPlot: Plot = {
      id: `plot-${Date.now()}`,
      name: formName.trim(),
      variety: formVariety,
      acres: formAcres,
      plantedDay: 1,
      totalDays: 110,
      stage: 'Establishment',
      harvestInDays: 109,
      expectedYield: '26 t/acre',
      status: 'Healthy',
      statusType: 'healthy',
      tone: 'leaf',
    };

    setPlots((prev) => [...prev, newPlot]);
    setIsAddSheetOpen(false);
    setFormName('');
    setFormError(null);
    showToast(`Added ${newPlot.name} (${newPlot.acres} acres) to My Farms!`);
  };

  return (
    <div className="flex-1 flex flex-col pb-32 bg-bg relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[350px] bg-forest text-white px-4 py-3 rounded-card shadow-2xl border border-leaf/40 flex items-center gap-2.5 animate-fadeIn">
          <div className="w-6 h-6 rounded-full bg-leaf text-forest flex items-center justify-center shrink-0">
            <Check size={14} strokeWidth={3} />
          </div>
          <span className="text-caption font-bold leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* 1. TopBarTab: Title "My Farms" + Caption + "+ Add Crop" Forest Pill at Right */}
      <TopBarTab
        title="My Farms"
        subtitle={`${plots.length} Registered Plots · ${totalAcres} Acres`}
        rightNode={
          <button
            type="button"
            onClick={() => setIsAddSheetOpen(true)}
            className="px-3.5 py-1.5 rounded-pill bg-forest text-leaf text-caption font-bold flex items-center gap-1.5 shadow-soft hover:brightness-110 active:scale-95 transition-all cursor-pointer select-none"
          >
            <Plus size={15} strokeWidth={2.5} />
            <span>Add Crop</span>
          </button>
        }
      />

      <div className="px-5 space-y-4 pt-1">
        {/* 2. Overall Farm Health Card */}
        <Card className="p-4 space-y-3.5 border-forest/15 shadow-soft">
          <div className="flex items-center gap-3.5">
            <ProgressRing
              percent={mockFarmHealth}
              tone="forest"
              size={58}
              strokeWidth={5}
            />
            <div>
              <h3 className="text-card-title font-bold text-forest leading-tight">
                Overall Farm Health: {mockFarmHealth}%
              </h3>
              <p className="text-caption text-muted font-medium mt-0.5">
                Composite vigour score across {plots.length} active banana blocks
              </p>
            </div>
          </div>

          {/* 3 Stat Tiles Separated by Dividers */}
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E5EBE3] text-center">
            {/* Tile 1: Soil Optimal */}
            <div className="space-y-0.5">
              <div className="flex items-center justify-center gap-1 text-caption text-muted font-medium">
                <Droplets size={12} className="text-green" />
                <span>Soil</span>
              </div>
              <p className="text-caption font-bold text-ink">Optimal (68%)</p>
            </div>

            {/* Tile 2: Next Water Tomorrow */}
            <div className="space-y-0.5 border-l border-[#E5EBE3]">
              <div className="flex items-center justify-center gap-1 text-caption text-muted font-medium">
                <Calendar size={12} className="text-[#1D4ED8]" />
                <span>Next Water</span>
              </div>
              <p className="text-caption font-bold text-ink">Tomorrow</p>
            </div>

            {/* Tile 3: Harvest Est. 48 Days */}
            <div className="space-y-0.5 border-l border-[#E5EBE3]">
              <div className="flex items-center justify-center gap-1 text-caption text-muted font-medium">
                <Clock size={12} className="text-[#854D0E]" />
                <span>Harvest Est.</span>
              </div>
              <p className="text-caption font-bold text-forest">48 Days</p>
            </div>
          </div>
        </Card>

        {/* 3. Plot Cards List OR EmptyState if plots is empty */}
        {plots.length === 0 ? (
          <EmptyState
            title="Add your first plot"
            message="Track crop growth stages, soil moisture, and spray schedules across your banana blocks."
            actionText="+ Add Farm Plot"
            onActionClick={() => setIsAddSheetOpen(true)}
          />
        ) : (
          <div className="space-y-3.5">
            {plots.map((plot, index) => {
              const isPlotA = index === 0;
              const plotProgress = Math.round((plot.plantedDay / plot.totalDays) * 100);

              return (
                <Card
                  key={plot.id}
                  className="p-4 space-y-3 shadow-soft group hover:border-green/40 transition-all"
                >
                  {/* Top Details (Clickable -> /farms/:plotId) */}
                  <div
                    onClick={() => navigate(`/farms/${plot.id}`)}
                    className="flex items-start gap-3 cursor-pointer"
                  >
                    {/* Photo Thumbnail */}
                    <div className="w-16 h-16 rounded-14 overflow-hidden shrink-0 border border-leaf/30 shadow-2xs">
                      <Photo tone={plot.tone} rounded="14" className="w-full h-full" alt={plot.name} />
                    </div>

                    <div className="flex-1 min-w-0 space-y-0.5">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-card-title font-bold text-ink leading-snug group-hover:text-forest transition-colors">
                          {plot.name} · {plot.variety}
                        </h4>
                        <div className="shrink-0 pt-0.5">
                          <StatusPill
                            status={plot.statusType === 'watch' ? 'watch' : 'healthy'}
                            label={plot.status}
                          />
                        </div>
                      </div>

                      <p className="text-caption text-muted font-medium">
                        Banana · {plot.acres} acres
                      </p>

                      <div className="flex items-center justify-between text-caption font-semibold text-forest pt-0.5">
                        <span>Day {plot.plantedDay} of {plot.totalDays} · {plot.stage} Stage</span>
                        <span>{plotProgress}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Progress Bar */}
                  <div
                    onClick={() => navigate(`/farms/${plot.id}`)}
                    className="cursor-pointer"
                  >
                    <ProgressBar value={plotProgress} tone="forest" height={6} />
                  </div>

                  {/* Buttons Row */}
                  <div className="pt-1 flex items-center gap-2">
                    {isPlotA ? (
                      <>
                        {/* Drip Schedule: Secondary */}
                        <Button
                          variant="secondary"
                          className="flex-1 text-caption h-10 px-3"
                          icon={<Droplets size={14} className="text-forest" />}
                          onClick={() => showToast('Drip cycle: 15 L/day per plant active for Plot A')}
                        >
                          Drip Schedule
                        </Button>

                        {/* Scan Plot: THE ONLY PRIMARY BUTTON ON SCREEN */}
                        <Button
                          variant="primary"
                          className="flex-1 text-caption h-10 px-3 font-bold shadow-soft"
                          icon={<Camera size={14} />}
                          onClick={() => navigate('/scan')}
                        >
                          Scan Plot
                        </Button>
                      </>
                    ) : (
                      /* Other Plots get a single secondary "Scan Plot" */
                      <Button
                        variant="secondary"
                        fullWidth
                        className="text-caption h-10 px-3"
                        icon={<Camera size={14} />}
                        onClick={() => navigate('/scan')}
                      >
                        Scan Plot
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Bottom clearance spacer */}
        <div className="h-8 shrink-0" />
      </div>

      {/* 4. "+ Add Crop" Bottom Sheet Form */}
      {isAddSheetOpen && (
        <div className="fixed inset-0 w-full max-w-[390px] mx-auto z-50 bg-black/70 backdrop-blur-xs flex flex-col justify-end animate-fadeIn">
          {/* Dismiss Backdrop */}
          <div className="flex-1" onClick={() => setIsAddSheetOpen(false)} />

          <div className="bg-card rounded-t-28 p-5 text-ink space-y-4 shadow-2xl border-t border-[#E5EBE3] max-h-[85%] overflow-y-auto no-scrollbar">
            {/* Sheet Handle */}
            <div className="w-10 h-1 bg-muted/30 rounded-pill mx-auto mb-1" />

            <div className="flex items-center justify-between pb-1">
              <div>
                <h3 className="text-section font-bold text-ink">
                  Add New Banana Plot
                </h3>
                <p className="text-caption text-muted">
                  Register block details for AI advisory and weather scheduling
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddSheetOpen(false)}
                className="w-8 h-8 rounded-full bg-bg flex items-center justify-center text-muted hover:text-ink cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleAddPlotSubmit} className="space-y-4 pt-1">
              {/* Plot Name Input */}
              <div className="space-y-1">
                <label className="text-caption font-bold text-ink block">
                  Plot Name *
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => {
                    setFormName(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="e.g. Plot D - North Field"
                  className="w-full h-11 px-3.5 bg-bg border border-[#E5EBE3] rounded-card text-body text-ink placeholder:text-muted/60 focus:outline-none focus:border-green focus:ring-1 focus:ring-green transition-all"
                />
                {formError && (
                  <p className="text-[11px] font-semibold text-[#DC2626]">
                    {formError}
                  </p>
                )}
              </div>

              {/* Variety Select */}
              <div className="space-y-1">
                <label className="text-caption font-bold text-ink block">
                  Banana Variety
                </label>
                <select
                  value={formVariety}
                  onChange={(e) => setFormVariety(e.target.value)}
                  className="w-full h-11 px-3.5 bg-bg border border-[#E5EBE3] rounded-card text-body text-ink focus:outline-none focus:border-green focus:ring-1 focus:ring-green transition-all cursor-pointer"
                >
                  <option value="Grand Naine">Grand Naine (Tissue Culture)</option>
                  <option value="Elakki Banana">Elakki Banana (Yelakki)</option>
                  <option value="Robusta Banana">Robusta Banana (Harichhal)</option>
                  <option value="Red Banana">Red Banana (Chenkadali)</option>
                  <option value="Nendran">Nendran (Plantain)</option>
                </select>
              </div>

              {/* Acres Stepper */}
              <div className="space-y-1">
                <label className="text-caption font-bold text-ink block">
                  Land Area (Acres)
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFormAcres((prev) => Math.max(0.5, Number((prev - 0.5).toFixed(1))))}
                    className="w-11 h-11 rounded-14 bg-bg border border-[#E5EBE3] text-ink flex items-center justify-center hover:bg-tint-success/40 active:scale-95 transition-all cursor-pointer"
                  >
                    <Minus size={18} strokeWidth={2.2} />
                  </button>

                  <div className="flex-1 h-11 bg-bg border border-[#E5EBE3] rounded-card flex items-center justify-center font-bold text-card-title text-forest">
                    {formAcres} Acres
                  </div>

                  <button
                    type="button"
                    onClick={() => setFormAcres((prev) => Number((prev + 0.5).toFixed(1)))}
                    className="w-11 h-11 rounded-14 bg-bg border border-[#E5EBE3] text-ink flex items-center justify-center hover:bg-tint-success/40 active:scale-95 transition-all cursor-pointer"
                  >
                    <Plus size={18} strokeWidth={2.2} />
                  </button>
                </div>
              </div>

              {/* Planting Date */}
              <div className="space-y-1">
                <label className="text-caption font-bold text-ink block">
                  Planting Date
                </label>
                <input
                  type="date"
                  value={formPlantingDate}
                  onChange={(e) => setFormPlantingDate(e.target.value)}
                  className="w-full h-11 px-3.5 bg-bg border border-[#E5EBE3] rounded-card text-body text-ink focus:outline-none focus:border-green focus:ring-1 focus:ring-green transition-all cursor-pointer"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="secondary"
                  fullWidth
                  className="bg-forest text-leaf hover:bg-forest/90 font-bold"
                >
                  Save & Register Plot
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};