import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { HelpCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useAppStore } from '../../lib/store';
import { aiService } from '../../services/aiService';
import { caseService } from '../../services/caseService';
import type { AiGuidanceResponse } from '../../types';

export const FollowUpScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { language, selectedCrop } = useAppStore();

  const [questions, setQuestions] = useState<string[]>([
    'Which stage is your crop currently in? (e.g. Vegetative, Flowering, Boll/Pod formation)',
    'When did you first notice the symptoms? (Recent 1-2 days or spreading for a week?)',
    'Are the symptoms localized to individual plants or spreading across the plot?',
  ]);

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      const stored = sessionStorage.getItem(`khetsathi_active_guidance_${id}`);
      if (stored) {
        try {
          const parsed: AiGuidanceResponse = JSON.parse(stored);
          if (parsed.follow_up_questions?.length) {
            setQuestions(parsed.follow_up_questions);
          }
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, [id]);

  const handleOptionSelect = (qIdx: number, opt: string) => {
    setAnswers((prev) => ({ ...prev, [qIdx]: opt }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const formattedAnswers = questions.map((q, idx) => ({
        question: q,
        answer: answers[idx] || 'Not specified',
      }));

      // Call AI with follow-up answers to get final answered guidance
      const guidance = await aiService.askKhetSathi({
        crop_name: selectedCrop?.names[language] || selectedCrop?.names.en || 'Crop',
        language,
        question: 'Follow-up answers submitted for preliminary symptoms',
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
    <div className="flex-1 p-4 pb-20 bg-slate-50">
      <div className="mb-4">
        <div className="flex items-center gap-2 text-emerald-800 mb-1">
          <HelpCircle className="w-5 h-5 text-emerald-700" />
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            {t('follow_up.title')}
          </h2>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          {t('follow_up.subtitle')}
        </p>
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <Card key={idx} className="p-4 border-slate-200">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-5 h-5 rounded-full bg-emerald-700 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <h4 className="text-sm font-bold text-slate-900 leading-snug">
                {q}
              </h4>
            </div>

            {/* Answer Options & Quick Chips */}
            <div className="grid grid-cols-1 gap-2 mt-2">
              {[
                'Just noticed (1-2 days ago)',
                'Flowering / Fruit Formation stage',
                'Spreading to neighboring plants',
                'Localized to single plant',
              ].map((opt) => {
                const isSelected = answers[idx] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleOptionSelect(idx, opt)}
                    className={`touch-target text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-bold shadow-xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    )}
                  </button>
                );
              })}

              <input
                type="text"
                placeholder="Or type custom answer here..."
                value={answers[idx] || ''}
                onChange={(e) => handleOptionSelect(idx, e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-800 outline-none focus:border-emerald-600"
              />
            </div>
          </Card>
        ))}

        <div className="pt-2">
          <Button
            variant="primary"
            size="lg"
            isLoading={loading}
            onClick={handleSubmit}
            leftIcon={<Sparkles className="w-5 h-5 text-amber-300" />}
            className="w-full shadow-md font-bold text-base"
          >
            {t('follow_up.submit_answers')}
          </Button>
        </div>
      </div>
    </div>
  );
};
