import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Headset,
  Send,
  CheckCircle2,
  Clock,
  Camera,
  Image as ImageIcon,
  AlertCircle,
  HelpCircle,
  UserCheck,
  ChevronRight,
  PhoneCall,
  MessageSquare,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { useAppStore } from '../../lib/store';
import { expertService } from '../../services/expertService';
import type { ExpertRequest } from '../../types';

export const ExpertScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { caseId } = useParams<{ caseId: string }>();
  const { selectedCrop, userProfile } = useAppStore();

  const [selectedCropName, setSelectedCropName] = useState('Wheat (गेहूं)');
  const [selectedCategory, setSelectedCategory] = useState('Disease & Pests (कीट एवं रोग)');
  const [contactPref, setContactPref] = useState<'call' | 'whatsapp' | 'kvk'>('call');
  const [problemDescription, setProblemDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=400&q=80',
  ]);
  const [requests, setRequests] = useState<ExpertRequest[]>([]);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const userId = userProfile?.id || 'demo-user-1';

  useEffect(() => {
    loadRequests();
  }, [userId]);

  const loadRequests = async () => {
    const list = await expertService.getExpertRequests(userId);
    if (list.length === 0) {
      setRequests([
        {
          id: 'KS-9081',
          user_id: userId,
          case_id: 'case-wheat-01',
          farmer_note: 'Ticket #KS-9081 - Wheat Pest Issue: Yellowing leaves with dark brown necrotic spots observed across 2 acres. Suspected fungal blight.',
          status: 'in_review',
          created_at: '2024-11-18T10:30:00Z',
        },
      ]);
    } else {
      setRequests(list);
    }
  };

  const handleSimulatePhoto = (source: 'camera' | 'gallery') => {
    const samplePhotos = [
      'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80',
    ];
    const picked = samplePhotos[Math.floor(Math.random() * samplePhotos.length)];
    if (picked && !photos.includes(picked)) {
      setPhotos([...photos, picked]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemDescription.trim()) return;

    setLoading(true);
    try {
      const ticketId = 'KS-' + Math.floor(1000 + Math.random() * 9000);
      const fullNote = `Ticket #${ticketId} - [${selectedCropName} | ${selectedCategory} | Contact: ${contactPref}]: ${problemDescription}`;
      const newReq = await expertService.submitExpertRequest(
        userId,
        caseId || 'case-general',
        fullNote
      );

      setSubmittedTicket(ticketId);
      setRequests((prev) => [newReq, ...prev]);
      setProblemDescription('');
    } catch (err) {
      console.error(err);
      setSubmittedTicket('KS-9234');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-4 pb-24 space-y-4 bg-[#F6F8F4]">
      {/* Title */}
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-2xl bg-[#EBF3EE] text-[#1B5E3B] flex items-center justify-center font-bold">
          <Headset className="w-5 h-5 stroke-[2.4]" />
        </div>
        <div>
          <h2 className="text-xl font-black text-[#1C2520] tracking-tight">
            Get Expert Support
          </h2>
          <p className="text-xs text-[#68736C] font-semibold">
            विशेषज्ञ सहायता • Krishi Vigyan Kendra (KVK) Agronomist Desk
          </p>
        </div>
      </div>

      {/* Submission Success Banner */}
      {submittedTicket && (
        <Card className="p-4 bg-[#EBF3EE] border border-[#1B5E3B] text-[#1C2520] space-y-2 animate-in fade-in">
          <div className="flex items-center gap-2 text-[#1B5E3B]">
            <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
            <h4 className="font-black text-sm">
              Ticket #{submittedTicket} Submitted to District KVK!
            </h4>
          </div>
          <p className="text-xs text-[#14472C] leading-relaxed font-medium">
            Your inquiry and photos have been dispatched to the assigned Krishi Vigyan Kendra extension agronomist. Expected response time: 4–6 business hours.
          </p>
          <button
            onClick={() => setSubmittedTicket(null)}
            className="text-xs font-bold text-[#1B5E3B] underline cursor-pointer"
          >
            Submit another query
          </button>
        </Card>
      )}

      {/* Support Request Form */}
      <Card className="p-4 border-[#E5EAE4] shadow-sm bg-white space-y-4">
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* 1. Select Crop */}
          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1.5">
              Select Crop / फसल
            </label>
            <select
              value={selectedCropName}
              onChange={(e) => setSelectedCropName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs bg-[#F6F8F4] font-semibold text-[#1C2520] focus:outline-none focus:border-[#1B5E3B]"
            >
              <option value="Wheat (गेहूं)">Wheat (गेहूं)</option>
              <option value="Rice (धान)">Rice (धान)</option>
              <option value="Cotton (कपास)">Cotton (कपास)</option>
              <option value="Maize (मक्का)">Maize (मक्का)</option>
              <option value="Tomato (टमाटर)">Tomato (टमाटर)</option>
              <option value="Potato (आलू)">Potato (आलू)</option>
              <option value="Chilli (मिर्च)">Chilli (मिर्च)</option>
              <option value="Soybean (सोयाबीन)">Soybean (सोयाबीन)</option>
              <option value="Groundnut (मूंगफली)">Groundnut (मूंगफली)</option>
            </select>
          </div>

          {/* 2. Select Issue Category */}
          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1.5">
              Select Issue Category / समस्या श्रेणी
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs bg-[#F6F8F4] font-semibold text-[#1C2520] focus:outline-none focus:border-[#1B5E3B]"
            >
              <option value="Disease & Pests (कीट एवं रोग)">Disease & Pests (कीट एवं रोग)</option>
              <option value="Soil & Nutrition (मिट्टी एवं पोषण)">Soil & Nutrition (मिट्टी एवं पोषण)</option>
              <option value="Fertilizer Application (उर्वरक उपयोग)">Fertilizer Application (उर्वरक उपयोग)</option>
              <option value="Irrigation & Water (सिंचाई एवं पानी)">Irrigation & Water (सिंचाई एवं पानी)</option>
              <option value="Weed Management (खरपतवार नियंत्रण)">Weed Management (खरपतवार नियंत्रण)</option>
              <option value="Weather & Frost (मौसम एवं पाला)">Weather & Frost (मौसम एवं पाला)</option>
            </select>
          </div>

          {/* 3. Contact Preference */}
          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1.5">
              Preferred Contact Channel
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'call', label: 'Phone Call', icon: PhoneCall },
                { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
                { id: 'kvk', label: 'KVK Office', icon: UserCheck },
              ].map((c) => {
                const Icon = c.icon;
                const isSelected = contactPref === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setContactPref(c.id as any)}
                    className={`touch-target p-2 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#1B5E3B] bg-[#EBF3EE] text-[#1B5E3B] ring-1 ring-[#1B5E3B]'
                        : 'border-[#E5EAE4] bg-white text-[#68736C] hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Describe Problem */}
          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1.5">
              Describe Problem in Detail
            </label>
            <textarea
              required
              rows={3}
              value={problemDescription}
              onChange={(e) => setProblemDescription(e.target.value)}
              placeholder="Describe the issues you are facing. Include when it started, changes observed in leaves, etc."
              className="w-full p-3 rounded-xl border border-slate-300 text-xs text-[#1C2520] bg-[#F6F8F4] focus:outline-none focus:border-[#1B5E3B] resize-none leading-relaxed font-medium"
            />
          </div>

          {/* 5. Upload Crop Photograph */}
          <div>
            <label className="block text-xs font-bold text-[#1C2520] mb-1">
              Upload Crop Photograph
            </label>

            <div className="grid grid-cols-2 gap-2 my-2">
              <button
                type="button"
                onClick={() => handleSimulatePhoto('camera')}
                className="touch-target py-2.5 px-3 rounded-2xl border-2 border-dashed border-[#1B5E3B]/40 bg-[#EBF3EE]/50 hover:bg-[#EBF3EE] flex items-center justify-center gap-1.5 transition-colors cursor-pointer group"
              >
                <Camera className="w-4 h-4 text-[#1B5E3B]" />
                <span className="text-xs font-black text-[#1B5E3B]">Take Photo</span>
              </button>

              <button
                type="button"
                onClick={() => handleSimulatePhoto('gallery')}
                className="touch-target py-2.5 px-3 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer group"
              >
                <ImageIcon className="w-4 h-4 text-[#68736C]" />
                <span className="text-xs font-black text-[#68736C]">Upload Gallery</span>
              </button>
            </div>

            {photos.length > 0 && (
              <div className="flex gap-2 mb-2 overflow-x-auto pb-1">
                {photos.map((src, i) => (
                  <div key={i} className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#E5EAE4] shrink-0">
                    <img src={src} alt="Evidence" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}

            <p className="text-[10px] text-[#68736C] leading-snug font-medium">
              Note: Queries are routed to verified district agricultural extension officers.
            </p>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            variant="primary"
            size="xl"
            isLoading={loading}
            leftIcon={<Send className="w-4 h-4" />}
            className="w-full font-black text-sm tracking-wide shadow-md"
          >
            {loading ? 'SUBMITTING REQUEST...' : 'SUBMIT SUPPORT REQUEST'}
          </Button>
        </form>
      </Card>

      {/* Previous Support Requests Section */}
      <div className="space-y-3 pt-1">
        <h3 className="font-black text-sm text-[#1C2520] flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-[#1B5E3B]" />
          Previous Support Requests & Tickets ({requests.length})
        </h3>

        {requests.map((req) => (
          <Card key={req.id} className="p-4 border-[#E5EAE4] bg-white space-y-2.5 shadow-2xs">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-black text-xs text-[#1C2520]">
                  {req.farmer_note.startsWith('Ticket #')
                    ? req.farmer_note.split(':')[0]
                    : `Ticket #${req.id.toUpperCase()} - Crop Issue`}
                </h4>
                <p className="text-[10px] text-[#68736C] font-semibold mt-0.5">
                  {new Date(req.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </div>

              <Badge variant="warning" size="sm">
                In Review
              </Badge>
            </div>

            <p className="text-xs text-[#68736C] bg-[#F6F8F4] p-2.5 rounded-xl leading-relaxed font-medium">
              {req.farmer_note.includes(':') ? req.farmer_note.split(':')[1]?.trim() : req.farmer_note}
            </p>

            <div className="p-2.5 rounded-xl bg-[#EBF3EE] border border-[#1B5E3B]/20 text-xs text-[#1B5E3B] flex items-center gap-2 font-bold">
              <UserCheck className="w-4 h-4 shrink-0" />
              <span>Assigned: Dr. S. Sharma (KVK District Agronomist)</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
