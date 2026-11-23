import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Camera,
  Image as ImageIcon,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ShieldCheck,
  Headset,
  Save,
  Layers,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { useAppStore } from '../../lib/store';
import { aiService } from '../../services/aiService';
import { caseService } from '../../services/caseService';
import { CROPS_CATALOG } from '../../lib/cropCatalog';
import type { AiGuidanceResponseValidated } from '../../lib/schemas';

export const CropScannerScreen: React.FC = () => {
  const navigate = useNavigate();
  const { selectedCrop, setSelectedCrop, userProfile, language } = useAppStore();

  const [imagePreview, setImagePreview] = useState<string | null>(
    'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80'
  );
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<AiGuidanceResponseValidated | null>(null);
  const [savedCaseId, setSavedCaseId] = useState<string | null>(null);

  const activeCrop = selectedCrop || CROPS_CATALOG[0]!;

  const handleSimulatePhoto = (source: 'camera' | 'gallery') => {
    const samples = [
      'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1592982537447-6f2a6a0c5c1c?auto=format&fit=crop&w=600&q=80',
    ];
    const nextPhoto = samples[Math.floor(Math.random() * samples.length)]!;
    setImagePreview(nextPhoto);
    setScanResult(null);
  };

  const handleAnalyze = async () => {
    if (!imagePreview) return;
    setIsScanning(true);

    try {
      const guidance = await aiService.askKhetSathi({
        crop_name: activeCrop.names[language] || activeCrop.names.en,
        language,
        question: `Visual scanner diagnosis for ${activeCrop.names.en}: leaf spotting and discoloration detected in field photograph.`,
        photo_urls: [imagePreview],
      });

      setScanResult(guidance);

      // Auto-save case
      const userId = userProfile?.id || 'demo-user-1';
      const newCase = await caseService.createCase(
        userId,
        activeCrop.id,
        `${activeCrop.names.en} Disease Scan: ${guidance.possible_causes[0]?.cause || 'Crop Issue'}`,
        language,
        'Crop scanner visual inspection',
        [imagePreview]
      );
      setSavedCaseId(newCase.id);
    } catch (err) {
      console.error('Scan error:', err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="flex-1 p-4 pb-24 space-y-4 bg-[#F6F8F4]">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-[#1C2520] tracking-tight flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#1B5E3B]" />
            AI Crop Disease Scanner
          </h2>
          <p className="text-xs text-[#68736C] font-semibold">
            फसल रोग स्कैनर • Instant visual health diagnosis
          </p>
        </div>

        {/* Crop Selector Chip */}
        <button
          onClick={() => navigate('/crops')}
          className="px-2.5 py-1 rounded-full bg-[#EBF3EE] border border-[#1B5E3B]/20 text-[#1B5E3B] text-xs font-bold flex items-center gap-1 cursor-pointer"
        >
          <span>{activeCrop.names[language] || activeCrop.names.en}</span>
          <span className="text-[10px]">▾</span>
        </button>
      </div>

      {/* Main Viewport & Camera Stage */}
      <Card className="p-3 border-[#E5EAE4] bg-white shadow-sm space-y-3">
        <div className="relative rounded-2xl overflow-hidden aspect-4/3 bg-slate-900 border border-slate-200">
          {imagePreview ? (
            <img
              src={imagePreview}
              alt="Crop for scan"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-white/50 space-y-2">
              <Camera className="w-12 h-12 stroke-[1.5]" />
              <span className="text-xs font-medium">No photo selected</span>
            </div>
          )}

          {/* Laser scan animation when analyzing */}
          {isScanning && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="w-full h-1 bg-[#A3C76D] shadow-[0_0_12px_#A3C76D] animate-scan-laser absolute" />
              <div className="absolute inset-0 bg-[#1B5E3B]/20 backdrop-blur-2xs flex items-center justify-center">
                <div className="px-4 py-2 rounded-2xl bg-black/75 text-white text-xs font-black flex items-center gap-2 shadow-lg">
                  <Sparkles className="w-4 h-4 text-[#A3C76D] animate-spin" />
                  <span>Scanning Leaf & Identifying Pathogens...</span>
                </div>
              </div>
            </div>
          )}

          {/* Retake badge */}
          {imagePreview && !isScanning && (
            <div className="absolute top-2.5 right-2.5">
              <button
                onClick={() => setImagePreview(null)}
                className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold flex items-center gap-1 hover:bg-black/80 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Retake</span>
              </button>
            </div>
          )}

          <div className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-[10px] font-bold text-white flex items-center gap-1">
            <span>Crop:</span>
            <span className="text-[#A3C76D]">{activeCrop.names.en}</span>
          </div>
        </div>

        {/* Dual Camera / Gallery Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleSimulatePhoto('camera')}
            className="touch-target py-2.5 px-3 rounded-xl border border-[#1B5E3B]/30 bg-[#EBF3EE] hover:bg-[#D9EADF] text-[#1B5E3B] text-xs font-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            <span>Camera Capture</span>
          </button>

          <button
            type="button"
            onClick={() => handleSimulatePhoto('gallery')}
            className="touch-target py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#1C2520] text-xs font-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ImageIcon className="w-4 h-4 text-[#68736C]" />
            <span>Gallery Upload</span>
          </button>
        </div>

        {/* Analyze Action Button */}
        {!scanResult && (
          <Button
            variant="primary"
            size="lg"
            isLoading={isScanning}
            disabled={!imagePreview}
            onClick={handleAnalyze}
            leftIcon={<Sparkles className="w-5 h-5 text-[#A3C76D]" />}
            className="w-full font-black text-sm tracking-wide shadow-md mt-1"
          >
            ANALYZE CROP HEALTH NOW
          </Button>
        )}
      </Card>

      {/* Scan Results Card */}
      {scanResult && (
        <Card className="p-4 border-[#1B5E3B]/30 bg-white shadow-md space-y-3.5 animate-in fade-in slide-in-from-bottom-2">
          {/* Header */}
          <div className="flex items-start justify-between pb-3 border-b border-[#E5EAE4]">
            <div>
              <span className="text-[10px] font-bold text-[#68736C] uppercase tracking-wider block">
                Primary Diagnostic Finding
              </span>
              <h3 className="text-base font-black text-[#1C2520] mt-0.5">
                {scanResult.possible_causes[0]?.cause || 'Suspected Crop Disease'}
              </h3>
            </div>
            <Badge variant="success" size="md">
              High Confidence
            </Badge>
          </div>

          {/* Observations */}
          <div className="p-3 rounded-xl bg-[#EBF3EE] border border-[#1B5E3B]/20 space-y-1">
            <span className="text-[11px] font-black text-[#1B5E3B] uppercase tracking-wide block">
              Visible Symptoms Detected
            </span>
            <p className="text-xs text-[#14472C] leading-relaxed font-medium">
              {scanResult.summary}
            </p>
          </div>

          {/* Recommended Next Steps */}
          <div className="space-y-2">
            <span className="text-xs font-black text-[#1C2520] uppercase tracking-wide block">
              Recommended Next Steps
            </span>
            <ul className="space-y-1.5 text-xs text-[#1C2520] font-medium">
              {scanResult.next_steps.slice(0, 3).map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#258653] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Precautions */}
          {scanResult.precautions.length > 0 && (
            <div className="p-2.5 rounded-xl bg-[#FDF6EC] border border-[#E9A23B]/30 text-xs text-[#B87114] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#E9A23B]" />
              <span className="font-medium">{scanResult.precautions[0]}</span>
            </div>
          )}

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E5EAE4]">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(savedCaseId ? `/case/${savedCaseId}` : '/history')}
              leftIcon={<Save className="w-4 h-4" />}
            >
              View Full Report
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(savedCaseId ? `/expert/${savedCaseId}` : '/expert')}
              leftIcon={<Headset className="w-4 h-4" />}
            >
              Ask Agronomist
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
