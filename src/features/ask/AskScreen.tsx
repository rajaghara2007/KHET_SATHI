import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Camera, Image as ImageIcon, X, Sparkles, Sprout, ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useAppStore } from '../../lib/store';
import { CROPS_CATALOG } from '../../lib/cropCatalog';
import { compressImage } from '../../lib/imageCompressor';

export const AskScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { selectedCrop, language } = useAppStore();

  const currentCrop = selectedCrop || CROPS_CATALOG[0]!;
  const [problemText, setProblemText] = useState('');
  const [photos, setPhotos] = useState<{ file: File; preview: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selectedFiles = Array.from(e.target.files);
    for (const file of selectedFiles) {
      if (photos.length >= 3) break;
      try {
        const compressed = await compressImage(file);
        const preview = URL.createObjectURL(compressed);
        setPhotos((prev) => [...prev, { file: compressed, preview }].slice(0, 3));
      } catch (err) {
        console.error('Image compression failed:', err);
      }
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemText.trim() && photos.length === 0) return;

    setLoading(true);
    // Smooth transition into Follow-up loop or direct Guidance
    setTimeout(() => {
      setLoading(false);
      navigate('/case/demo-case-1/follow-up');
    }, 800);
  };

  return (
    <div className="flex-1 p-4 pb-20 bg-slate-50">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
          {t('ask.title')}
        </h2>
        <button
          onClick={() => navigate('/crops')}
          className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold flex items-center gap-1.5"
        >
          <Sprout className="w-3.5 h-3.5" />
          <span>{currentCrop.names[language] || currentCrop.names.en}</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Photo Upload Card */}
        <Card className="p-4 border-slate-200">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            {t('ask.photo_label')}
          </label>

          <div className="grid grid-cols-3 gap-2.5">
            {photos.map((item, idx) => (
              <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
                <img src={item.preview} alt="Crop symptom" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removePhoto(idx)}
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-slate-900/70 text-white flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {photos.length < 3 && (
              <>
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="touch-target aspect-square rounded-2xl border-2 border-dashed border-emerald-400 bg-emerald-50/50 hover:bg-emerald-100/60 flex flex-col items-center justify-center text-emerald-800 transition-colors"
                >
                  <Camera className="w-6 h-6 mb-1 text-emerald-700" />
                  <span className="text-[11px] font-bold">Camera</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="touch-target aspect-square rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 flex flex-col items-center justify-center text-slate-600 transition-colors"
                >
                  <ImageIcon className="w-6 h-6 mb-1 text-slate-500" />
                  <span className="text-[11px] font-bold">Gallery</span>
                </button>
              </>
            )}
          </div>

          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handlePhotoSelect}
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handlePhotoSelect}
          />
          <p className="text-[11px] text-slate-400 mt-2">
            Auto-compressed & GPS data removed for privacy
          </p>
        </Card>

        {/* Problem Description */}
        <Card className="p-4 border-slate-200">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            {t('ask.problem_label')}
          </label>
          <textarea
            required
            rows={4}
            value={problemText}
            onChange={(e) => setProblemText(e.target.value)}
            placeholder={t('ask.problem_placeholder')}
            className="w-full p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 transition-all resize-none"
          />

          {/* Quick Symptom Chips */}
          <div className="mt-2.5">
            <span className="text-[11px] font-bold text-slate-400 block mb-1.5">
              Quick suggestions / तुरंत जोड़ें:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                'Leaves turning yellow',
                'Black spots on stem',
                'White powder on leaves',
                'Boll rotting',
                'Wilting in afternoon',
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() =>
                    setProblemText((prev) => (prev ? `${prev}, ${chip}` : chip))
                  }
                  className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-600 text-xs font-medium border border-slate-200/80 transition-colors"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={loading}
          leftIcon={<Sparkles className="w-5 h-5 text-amber-300" />}
          rightIcon={<ArrowRight className="w-5 h-5" />}
          className="w-full shadow-md font-bold text-base"
        >
          {loading ? t('ask.analyzing') : t('ask.submit_btn')}
        </Button>
      </form>
    </div>
  );
};
