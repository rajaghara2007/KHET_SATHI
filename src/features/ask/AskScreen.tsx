import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Camera,
  Image as ImageIcon,
  X,
  Sparkles,
  Sprout,
  ArrowRight,
  AlertCircle,
  Mic,
  MicOff,
  CheckCircle2,
  Bug,
  Droplets,
  Leaf,
  Layers,
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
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
  const [selectedCategory, setSelectedCategory] = useState('Pests & Disease');
  const [photos, setPhotos] = useState<{ file: File; preview: string }[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { id: 'Pests & Disease', label: 'Pests & Disease / कीट व रोग', icon: Bug },
    { id: 'Nutrient Deficiency', label: 'Nutrients / पोषण व खाद', icon: Leaf },
    { id: 'Water & Moisture', label: 'Water / सिंचाई व नमी', icon: Droplets },
    { id: 'Growth & General', label: 'Growth / विकास व वृद्धि', icon: Layers },
  ];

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

  // Web Speech Recognition
  const toggleSpeechRecognition = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Voice dictation is supported in Chrome, Edge, and Android WebView.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      const langMap: Record<string, string> = {
        en: 'en-IN',
        hi: 'hi-IN',
        gu: 'gu-IN',
        mr: 'mr-IN',
        pa: 'pa-IN',
        bn: 'bn-IN',
        ta: 'ta-IN',
        te: 'te-IN',
      };
      recognition.lang = langMap[language] || 'hi-IN';
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setProblemText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch (e) {
      console.error(e);
      setIsListening(false);
    }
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

      const fullQuestion = `[Category: ${selectedCategory}] ${problemText}`;

      // 2. Call AI guidance service (Edge Function or intelligent agricultural fallback)
      const guidance = await aiService.askKhetSathi({
        crop_name: currentCrop.names[language] || currentCrop.names.en,
        language,
        question: fullQuestion,
        photo_urls: uploadedUrls,
      });

      // 3. Create case record in Supabase
      const newCase = await caseService.createCase(
        userId,
        currentCrop.id,
        `${currentCrop.names.en}: ${problemText.substring(0, 45) || 'Crop Advisory Query'}`,
        language,
        fullQuestion,
        uploadedUrls
      );

      // 4. Save guidance and navigate based on status
      await caseService.saveAssistantResponse(newCase.id, guidance);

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
    <div className="flex-1 p-4 pb-24 bg-[#F6F8F4] space-y-4">
      {/* Title & Active Crop Pill */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-[#1C2520] tracking-tight">
            Ask KhetSathi AI
          </h2>
          <p className="text-xs text-[#68736C] font-semibold">
            फसल समस्या पूछें • AI Agricultural Diagnostic Assistant
          </p>
        </div>

        <button
          onClick={() => navigate('/crops')}
          className="px-3 py-1.5 rounded-full bg-[#EBF3EE] border border-[#1B5E3B]/20 text-[#1B5E3B] text-xs font-bold flex items-center gap-1.5 cursor-pointer hover:bg-[#D9EADF] transition-colors"
        >
          <Sprout className="w-3.5 h-3.5 text-[#1B5E3B]" />
          <span>{currentCrop.names[language] || currentCrop.names.en}</span>
          <span className="text-[10px] text-[#2E8B57]">▾</span>
        </button>
      </div>

      {errorMsg && (
        <div className="p-3 bg-[#FDF1F0] border border-[#D9534F]/30 rounded-xl text-xs text-[#D9534F] flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#D9534F] shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Category selector pills */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-black text-[#1C2520] uppercase tracking-wider block">
          Select Problem Category
        </label>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`touch-target px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#1B5E3B] text-white shadow-xs'
                    : 'bg-white text-[#68736C] border border-[#E5EAE4] hover:bg-slate-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Photo Upload Card */}
        <Card className="p-4 border-[#E5EAE4] bg-white shadow-2xs space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-[#1C2520] uppercase tracking-wider block">
              Attach Crop Photographs
            </label>
            <span className="text-[10px] text-[#68736C] font-semibold">Up to 3 images</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {photos.map((item, idx) => (
              <div
                key={idx}
                className="relative aspect-square rounded-2xl overflow-hidden border border-[#E5EAE4] bg-slate-100 shadow-xs"
              >
                <img src={item.preview} alt="Crop symptom" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removePhoto(idx)}
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer hover:bg-black"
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
                  className="touch-target aspect-square rounded-2xl border-2 border-dashed border-[#1B5E3B]/40 bg-[#EBF3EE]/60 hover:bg-[#EBF3EE] flex flex-col items-center justify-center text-[#1B5E3B] transition-colors cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-2xs mb-1 group-hover:scale-110 transition-transform">
                    <Camera className="w-4 h-4 text-[#1B5E3B]" />
                  </div>
                  <span className="text-[11px] font-extrabold">Camera</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="touch-target aspect-square rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 flex flex-col items-center justify-center text-[#68736C] transition-colors cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-2xs mb-1 group-hover:scale-110 transition-transform">
                    <ImageIcon className="w-4 h-4 text-[#68736C]" />
                  </div>
                  <span className="text-[11px] font-extrabold">Gallery</span>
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
          <p className="text-[10px] text-[#68736C] pt-1">
            Photos are compressed securely on-device before transmission.
          </p>
        </Card>

        {/* Problem Description & Voice Input */}
        <Card className="p-4 border-[#E5EAE4] bg-white shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-[#1C2520] uppercase tracking-wider block">
              Describe Crop Symptoms
            </label>
            <button
              type="button"
              onClick={toggleSpeechRecognition}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-[#F4F8EE] text-[#1B5E3B] border border-[#A3C76D]'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-3 h-3" />
                  <span>Listening... बोलें</span>
                </>
              ) : (
                <>
                  <Mic className="w-3 h-3" />
                  <span>Voice Input (बोलें)</span>
                </>
              )}
            </button>
          </div>

          <textarea
            required
            rows={4}
            value={problemText}
            onChange={(e) => setProblemText(e.target.value)}
            placeholder="e.g. Yellow spots appeared on lower leaves 3 days ago. Lower stem shows discoloration..."
            className="w-full p-3.5 bg-[#F6F8F4] rounded-2xl border border-[#E5EAE4] text-xs text-[#1C2520] placeholder:text-[#68736C] focus:outline-none focus:border-[#1B5E3B] focus:bg-white transition-all resize-none leading-relaxed font-medium"
          />

          {/* Quick Symptom Chips */}
          <div>
            <span className="text-[10px] font-bold text-[#68736C] block mb-1">
              Quick Suggestions / त्वरित लक्षण:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                'Leaves turning yellow',
                'Black spots on stem',
                'White powdery spots',
                'Premature boll dropping',
                'Wilting in afternoon',
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() =>
                    setProblemText((prev) => (prev ? `${prev}, ${chip}` : chip))
                  }
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#EBF3EE] hover:text-[#1B5E3B] text-[#68736C] text-[11px] font-semibold border border-slate-200 transition-colors cursor-pointer"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Submit Action */}
        <Button
          type="submit"
          variant="primary"
          size="xl"
          isLoading={loading}
          leftIcon={<Sparkles className="w-5 h-5 text-[#A3C76D]" />}
          rightIcon={<ArrowRight className="w-5 h-5 stroke-[2.5]" />}
          className="w-full shadow-lg font-black text-sm tracking-wide"
        >
          {loading ? 'ANALYZING WITH GEMINI...' : 'GET INSTANT AI ADVISORY'}
        </Button>
      </form>
    </div>
  );
};
