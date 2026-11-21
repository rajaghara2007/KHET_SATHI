import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Camera, Image as ImageIcon, X, Sparkles, Sprout, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useAppStore } from '../../lib/store';
import { CROPS_CATALOG } from '../../lib/cropCatalog';
import { compressImage } from '../../lib/imageCompressor';
import { storageService } from '../../services/storageService';
import { caseService } from '../../services/caseService';
import { aiService } from '../../services/aiService';

export const AskScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { selectedCrop, language, userProfile } = useAppStore();

  const currentCrop = selectedCrop || CROPS_CATALOG[0]!;
  const [problemText, setProblemText] = useState('');
  const [photos, setPhotos] = useState<{ file: File; preview: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemText.trim() && photos.length === 0) return;

    setLoading(true);
    setErrorMsg(null);

    try {
      const userId = userProfile?.id || 'demo-user-1';

      // 1. Upload photos to storage
      const uploadedUrls: string[] = [];
      for (const p of photos) {
        const url = await storageService.uploadPhoto(p.file, 'crop-photos', userId);
        uploadedUrls.push(url);
      }

      // 2. Call AI guidance service (Edge Function or intelligent agricultural fallback)
      const guidance = await aiService.askKhetSathi({
        crop_name: currentCrop.names[language] || currentCrop.names.en,
        language,
        question: problemText,
        photo_urls: uploadedUrls,
      });

      // 3. Create case record in Supabase
      const newCase = await caseService.createCase(
        userId,
        currentCrop.id,
        `${currentCrop.names.en}: ${problemText.substring(0, 40)}...`,
        language,
        problemText,
        uploadedUrls
      );

      // 4. Save guidance and navigate based on status
      await caseService.saveAssistantResponse(newCase.id, guidance);

      // Store current guidance in session storage for immediate viewing
      sessionStorage.setItem(`khetsathi_active_guidance_${newCase.id}`, JSON.stringify(guidance));

      if (guidance.status === 'needs_more_info' && guidance.follow_up_questions.length > 0) {
        navigate(`/case/${newCase.id}/follow-up`);
      } else {
        navigate(`/case/${newCase.id}`);
      }
    } catch (err: any) {
      console.error('Ask submit error:', err);
      setErrorMsg('Failed to process case. Please try again.');
    } finally {
      setLoading(false);
    }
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

      {errorMsg && (
        <div className="p-3 mb-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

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
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-slate-900/70 text-white flex items-center justify-center cursor-pointer"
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
                  className="touch-target aspect-square rounded-2xl border-2 border-dashed border-emerald-400 bg-emerald-50/50 hover:bg-emerald-100/60 flex flex-col items-center justify-center text-emerald-800 transition-colors cursor-pointer"
                >
                  <Camera className="w-6 h-6 mb-1 text-emerald-700" />
                  <span className="text-[11px] font-bold">Camera</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="touch-target aspect-square rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 flex flex-col items-center justify-center text-slate-600 transition-colors cursor-pointer"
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
                  className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-600 text-xs font-medium border border-slate-200/80 transition-colors cursor-pointer"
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
