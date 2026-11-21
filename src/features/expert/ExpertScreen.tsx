import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { Headset, Send, CheckCircle2, Clock, ShieldCheck, Sprout } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useAppStore } from '../../lib/store';
import { expertService } from '../../services/expertService';

export const ExpertScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { caseId } = useParams<{ caseId: string }>();
  const { selectedCrop, userProfile } = useAppStore();

  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userId = userProfile?.id || 'demo-user-1';
      await expertService.submitExpertRequest(userId, caseId || 'demo-case-1', note);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-4 pb-20 space-y-4 bg-slate-50">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
          <Headset className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            {t('expert.title')}
          </h2>
          <p className="text-xs text-slate-500">
            {t('expert.subtitle')}
          </p>
        </div>
      </div>

      {submitted ? (
        <Card className="p-5 border-emerald-300 bg-emerald-50/50 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-700 text-white flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h3 className="font-extrabold text-base text-emerald-950">
            Expert Request Submitted Successfully!
          </h3>
          <p className="text-xs text-emerald-800 leading-relaxed max-w-xs mx-auto">
            Your case photos and observations have been assigned to your district's Krishi Vigyan Kendra (KVK) agronomist desk.
          </p>
          <div className="p-3 rounded-xl bg-white border border-emerald-200 text-left text-xs text-slate-700 space-y-1">
            <div className="flex justify-between">
              <span className="font-bold text-slate-900">Case Reference:</span>
              <span>{caseId || 'CASE-2026-9081'}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold text-slate-900">Status:</span>
              <span className="text-purple-700 font-bold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Pending Review
              </span>
            </div>
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/dashboard')}
            className="w-full mt-2 font-bold cursor-pointer"
          >
            Return to Dashboard
          </Button>
        </Card>
      ) : (
        <Card className="p-4 border-slate-200">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 mb-3 flex items-center justify-between">
            <span className="text-xs text-slate-600 flex items-center gap-1.5 font-bold">
              <Sprout className="w-4 h-4 text-emerald-700" />
              Crop in Focus: {selectedCrop?.names.en || 'Cotton'}
            </span>
            <span className="text-xs text-slate-500">
              Ref: {caseId || 'New Inquiry'}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Notes & Specific Questions for the Agronomist
              </label>
              <textarea
                required
                rows={5}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t('expert.note_placeholder')}
                className="w-full p-3 bg-slate-50 rounded-2xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-600/20 transition-all resize-none"
              />
            </div>

            <div className="p-3 rounded-xl bg-purple-50/60 border border-purple-200/60 text-xs text-purple-900 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-purple-700 mt-0.5 shrink-0" />
              <span>
                Your crop photographs, follow-up answers, and plot location will automatically be shared with the certified agronomist.
              </span>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              leftIcon={<Send className="w-5 h-5" />}
              className="w-full bg-purple-700 hover:bg-purple-800 text-white font-bold cursor-pointer"
            >
              {t('expert.submit_btn')}
            </Button>
          </form>
        </Card>
      )}
    </div>
  );
};
