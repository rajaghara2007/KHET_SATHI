import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBarTab, Card, Badge, IconTile, Photo } from '../components';
import {
  Clock,
  TrendingUp,
  Droplets,
  Sparkles,
  ChevronRight,
  Check,
} from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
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

      <TopBarTab title="History" />

      <div className="px-5 space-y-3 pt-2">
        {/* Top Consultation History Header Card */}
        <Card className="p-4 bg-tint-success/40 border border-leaf/25 space-y-1.5 shadow-soft">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-forest text-leaf flex items-center justify-center shrink-0">
              <Clock size={16} strokeWidth={2.2} />
            </div>
            <div>
              <h3 className="text-card-title font-bold text-forest leading-tight">
                Consultation History
              </h3>
              <p className="text-caption text-muted font-medium">
                Timeline of previous Sigatoka diagnoses, Mandi price checks, and irrigation logs.
              </p>
            </div>
          </div>
        </Card>

        {/* Section Label */}
        <div className="flex items-center justify-between pt-1 px-0.5 select-none">
          <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
            Recent Activity (3)
          </span>
          <span className="text-[11px] font-semibold text-forest">
            Plot A & B Logs
          </span>
        </div>

        {/* Item 1: Sigatoka Leaf Spot check on Plot A */}
        <Card
          interactive
          onClick={() => navigate('/diagnosis')}
          className="p-3.5 space-y-2.5 group"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-14 overflow-hidden border border-leaf/30 shrink-0">
                <Photo tone="disease" rounded="14" className="w-full h-full" alt="Sigatoka Leaf Spot" />
              </div>
              <div className="min-w-0">
                <h4 className="text-card-title font-bold text-ink truncate group-hover:text-forest transition-colors">
                  Sigatoka Leaf Spot Check
                </h4>
                <p className="text-caption text-muted font-medium">
                  Plot A · Today 9:41 AM
                </p>
              </div>
            </div>
            <Badge variant="warning" size="sm" className="shrink-0">
              Moderate · 92%
            </Badge>
          </div>
          <p className="text-caption text-ink/80 leading-snug">
            Foliar lesions inspected. Propiconazole 25% EC spray schedule recommended for tomorrow morning.
          </p>
          <div className="flex items-center justify-between text-[11px] font-semibold text-forest pt-1.5 border-t border-[#0F4D3A]/8">
            <span className="flex items-center gap-1 text-forest">
              <Sparkles size={12} className="text-forest" />
              <span>ICAR-NRCB Grounded</span>
            </span>
            <span className="flex items-center gap-0.5 text-muted group-hover:text-forest transition-colors">
              <span>View Diagnosis</span>
              <ChevronRight size={14} />
            </span>
          </div>
        </Card>

        {/* Item 2: Rajkot APMC Mandi price check ₹2,150/qtl */}
        <Card
          interactive
          onClick={() => showToast('Mandi Rate: Banana at Rajkot APMC is ₹2,150/qtl (+₹120 today)')}
          className="p-3.5 space-y-2.5 group"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <IconTile tone="banana" size="sm" icon={<TrendingUp size={18} className="text-[#854D0E]" />} />
              <div className="min-w-0">
                <h4 className="text-card-title font-bold text-ink truncate group-hover:text-forest transition-colors">
                  Rajkot APMC Mandi Rates
                </h4>
                <p className="text-caption text-muted font-medium">
                  Banana · Today 8:15 AM
                </p>
              </div>
            </div>
            <Badge variant="success" size="sm" icon={<TrendingUp size={10} />} className="shrink-0">
              +₹120 / qtl
            </Badge>
          </div>
          <p className="text-caption text-ink/80 leading-snug">
            Rate quoted at <span className="font-bold text-forest">₹2,150/quintal</span> with strong local trading demand.
          </p>
          <div className="flex items-center justify-between text-[11px] font-semibold text-forest pt-1.5 border-t border-[#0F4D3A]/8">
            <span className="text-muted font-medium">Market: Rajkot APMC Yard</span>
            <span className="flex items-center gap-0.5 text-muted group-hover:text-forest transition-colors">
              <span>Check Trends</span>
              <ChevronRight size={14} />
            </span>
          </div>
        </Card>

        {/* Item 3: Plot B Drip Schedule review */}
        <Card
          interactive
          onClick={() => navigate('/farms/plot-b')}
          className="p-3.5 space-y-2.5 group"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <IconTile tone="forest" size="sm" icon={<Droplets size={18} className="text-leaf" />} />
              <div className="min-w-0">
                <h4 className="text-card-title font-bold text-ink truncate group-hover:text-forest transition-colors">
                  Plot B Drip Schedule Review
                </h4>
                <p className="text-caption text-muted font-medium">
                  Elakki Banana · Yesterday 4:20 PM
                </p>
              </div>
            </div>
            <Badge variant="forest" size="sm" className="shrink-0">
              Optimal Cycle
            </Badge>
          </div>
          <p className="text-caption text-ink/80 leading-snug">
            Drip irrigation cycle: 15 L/day per plant confirmed active. Soil moisture optimal for vegetative stage.
          </p>
          <div className="flex items-center justify-between text-[11px] font-semibold text-forest pt-1.5 border-t border-[#0F4D3A]/8">
            <span className="text-muted font-medium">Target: Plot B (1.5 Acres)</span>
            <span className="flex items-center gap-0.5 text-muted group-hover:text-forest transition-colors">
              <span>Manage Drip</span>
              <ChevronRight size={14} />
            </span>
          </div>
        </Card>

        {/* Bottom clearance spacer */}
        <div className="h-8 shrink-0" />
      </div>
    </div>
  );
};
