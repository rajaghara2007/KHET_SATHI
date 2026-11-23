import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { HelpCircle, Sparkles, CheckCircle2, Sprout, ArrowRight, Layers, Clock, AlertTriangle } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { useAppStore } from '../../lib/store';
import { aiService } from '../../services/aiService';
import { caseService } from '../../services/caseService';
import type { AiGuidanceResponse } from '../../types';

export const FollowUpScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { language, selectedCrop } = useAppStore();

  const [stage, setStage] = useState('Vegetative (वानस्पतिक)');
  const [affectedPart, setAffectedPart] = useState('Leaves (पत्तियां)');
  const [duration, setDuration] = useState('4-7 Days (४-७ दिन)');
  const [symptom, setSymptom] = useState('Yellowing (पीलापन)');
  const [customNotes, setCustomNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const formattedAnswers = [
        { question: 'Crop Growth Stage', answer: stage },
        { question: 'Affected Plant Parts', answer: affectedPart },
        { question: 'Duration of Problem', answer: duration },
        { question: 'Visible Symptoms', answer: symptom },
        { question: 'Additional Notes', answer: customNotes || 'None' },
      ];

      // Call AI with follow-up answers to get final answered guidance
      const guidance = await aiService.askKhetSathi({
        crop_name: selectedCrop?.names[language] || selectedCrop?.names.en || 'Crop',
        language,
        question: `Follow-up details: Stage: ${stage}, Part: ${affectedPart}, Duration: ${duration}, Symptoms: ${symptom}. Notes: ${customNotes}`,
        follow_up_answers: formattedAnswers,
      });

      if (id) {
        await caseService.saveAssistantResponse(id, guidance);
        sessionStorage.setItem(`khetsathi_active_guidance_${id}`, JSON.stringify(guidance));
      }

      navigate(`/case/${id || 'demo-case-1'}`);
    } catch (err) {
      console.error(err);
      navigate(`/case/${id || 'demo-case-1'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-4 pb-24 bg-[#F6F8F4] space-y-4">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-[#1C2520] tracking-tight flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#1B5E3B]" />
            Tell Us More About Your Crop
          </h2>
          <p className="text-xs text-[#68736C] font-semibold">
            अधिक जानकारी • Answer 4 quick questions for precise guidance
          </p>
        </div>

        <Badge variant="primary" size="md">
          Step 2 of 2
        </Badge>
      </div>

      <div className="space-y-3.5">
        {/* Question 1: Crop Growth Stage */}
        <Card className="p-4 border-[#E5EAE4] bg-white shadow-2xs space-y-2">
          <label className="text-xs font-black text-[#1C2520] uppercase tracking-wider block">
            1. Crop Growth Stage / फसल की अवस्था
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              'Seedling (अंकुरण)',
              'Vegetative (वानस्पतिक)',
              'Flowering (फूल आना)',
              'Maturity / Harvesting (परिपक्वता)',
            ].map((opt) => {
              const isSelected = stage === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStage(opt)}
                  className={`touch-target p-2.5 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#1B5E3B] bg-[#EBF3EE] text-[#1B5E3B] ring-1 ring-[#1B5E3B]'
                      : 'border-[#E5EAE4] bg-white text-[#68736C] hover:bg-slate-50'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Question 2: Affected Parts */}
        <Card className="p-4 border-[#E5EAE4] bg-white shadow-2xs space-y-2">
          <label className="text-xs font-black text-[#1C2520] uppercase tracking-wider block">
            2. Affected Parts / प्रभावित भाग
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              'Leaves (पत्तियां)',
              'Stem / Stalk (तना)',
              'Fruit / Bolls / Pods (फल/फूल)',
              'Whole Plant (पूरा पौधा)',
            ].map((opt) => {
              const isSelected = affectedPart === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAffectedPart(opt)}
                  className={`touch-target p-2.5 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#1B5E3B] bg-[#EBF3EE] text-[#1B5E3B] ring-1 ring-[#1B5E3B]'
                      : 'border-[#E5EAE4] bg-white text-[#68736C] hover:bg-slate-50'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Question 3: Duration */}
        <Card className="p-4 border-[#E5EAE4] bg-white shadow-2xs space-y-2">
          <label className="text-xs font-black text-[#1C2520] uppercase tracking-wider block">
            3. Duration of Problem / समस्या की अवधि
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              '1-3 Days (१-३ दिन)',
              '4-7 Days (४-७ दिन)',
              'More than a week (१ सप्ताह+)',
            ].map((opt) => {
              const isSelected = duration === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDuration(opt)}
                  className={`touch-target p-2 rounded-xl border text-[11px] font-bold text-center transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#1B5E3B] bg-[#EBF3EE] text-[#1B5E3B] ring-1 ring-[#1B5E3B]'
                      : 'border-[#E5EAE4] bg-white text-[#68736C] hover:bg-slate-50'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Question 4: Visible Symptoms */}
        <Card className="p-4 border-[#E5EAE4] bg-white shadow-2xs space-y-2">
          <label className="text-xs font-black text-[#1C2520] uppercase tracking-wider block">
            4. Visible Symptoms / स्पष्ट लक्षण
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              'Yellowing (पीलापन)',
              'Dark Spots / Blight (धब्बे)',
              'Curling / Wrinkling (मुड़ना)',
              'Insects / Pests Visible (कीट)',
            ].map((opt) => {
              const isSelected = symptom === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSymptom(opt)}
                  className={`touch-target p-2.5 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#1B5E3B] bg-[#EBF3EE] text-[#1B5E3B] ring-1 ring-[#1B5E3B]'
                      : 'border-[#E5EAE4] bg-white text-[#68736C] hover:bg-slate-50'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Additional Observations */}
        <Card className="p-4 border-[#E5EAE4] bg-white shadow-2xs space-y-2">
          <label className="text-xs font-black text-[#1C2520] uppercase tracking-wider block">
            Additional Observations / अन्य कोई लक्षण
          </label>
          <textarea
            rows={2}
            value={customNotes}
            onChange={(e) => setCustomNotes(e.target.value)}
            placeholder="Add anything else you noticed (e.g. recent rainfall, fertilizer applied)..."
            className="w-full p-3 bg-[#F6F8F4] rounded-xl border border-[#E5EAE4] text-xs text-[#1C2520] placeholder:text-[#68736C] focus:outline-none focus:border-[#1B5E3B] resize-none font-medium"
          />
        </Card>

        {/* Submit */}
        <Button
          variant="primary"
          size="xl"
          isLoading={loading}
          onClick={handleSubmit}
          leftIcon={<Sparkles className="w-5 h-5 text-[#A3C76D]" />}
          rightIcon={<ArrowRight className="w-5 h-5 stroke-[2.5]" />}
          className="w-full shadow-lg font-black text-sm tracking-wide"
        >
          GENERATE FULL AI GUIDANCE / मार्गदर्शन देखें
        </Button>
      </div>
    </div>
  );
};
