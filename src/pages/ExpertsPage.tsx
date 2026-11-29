import React, { useState } from 'react';
import {
  TopBarInner,
  HeroCard,
  Card,
  SectionHeader,
  Photo,
  Chip,
  Button,
  Badge,
} from '../components';
import {
  Headphones,
  MessageSquare,
  Phone,
  Star,
  ShieldCheck,
  Check,
  X,
  Send,
  Clock,
  Sparkles,
} from 'lucide-react';

interface ExpertProfile {
  id: string;
  name: string;
  role: string;
  station: string;
  languages: string[];
  rating: number;
  reviewsCount: number;
  availability: string;
  isOnline: boolean;
  tone: 'farmer' | 'soil' | 'field';
}

export const ExpertsPage: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState<string>('Morning (9am-12pm)');
  const [problemDescription, setProblemDescription] = useState<string>('');
  const [shareConsent, setShareConsent] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Chat sheet states
  const [activeChatExpert, setActiveChatExpert] = useState<ExpertProfile | null>(null);
  const [chatInput, setChatInput] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<
    Array<{ id: string; sender: 'user' | 'expert'; text: string; time: string }>
  >([]);

  const expertsList: ExpertProfile[] = [
    {
      id: 'exp-1',
      name: 'Dr. Meena Joshi',
      role: 'Senior Crop Pathologist',
      station: 'KVK Rajkot',
      languages: ['हिं', 'ગુજ', 'EN'],
      rating: 4.9,
      reviewsCount: 124,
      availability: 'Available now',
      isOnline: true,
      tone: 'farmer',
    },
    {
      id: 'exp-2',
      name: 'Dr. Rakesh Patel',
      role: 'Soil & Fertigation Specialist',
      station: 'KVK Rajkot',
      languages: ['हिं', 'ગુજ', 'EN'],
      rating: 4.8,
      reviewsCount: 98,
      availability: 'Available now',
      isOnline: true,
      tone: 'soil',
    },
    {
      id: 'exp-3',
      name: 'Dr. Pooja Sharma',
      role: 'Entomology & Pest Specialist',
      station: 'KVK Rajkot',
      languages: ['हिं', 'ગુજ', 'EN'],
      rating: 4.9,
      reviewsCount: 86,
      availability: 'Busy until 4 PM',
      isOnline: false,
      tone: 'field',
    },
  ];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const handleCallbackRequest = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(
      `Callback scheduled for ${selectedSlot}! A KVK agronomist will contact you.`
    );
    setProblemDescription('');
  };

  const handleOpenChat = (expert: ExpertProfile) => {
    setActiveChatExpert(expert);
    setChatMessages([
      {
        id: 'initial',
        sender: 'expert',
        text: `Namaste Ramesh ji! I am ${expert.name} from ${expert.station}. I reviewed your Plot A Sigatoka diagnosis. How can I assist you today?`,
        time: 'Just now',
      },
    ]);
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user' as const,
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput('');

    // Simulate expert answer
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: 'expert' as const,
          text: `Thank you for sharing the symptoms. Please ensure the spray application is done early morning with 1 ml/L Propiconazole, and mix mineral oil for maximum leaf coverage.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1000);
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

      {/* TopBarInner: Centered Title "Expert Assistance" */}
      <TopBarInner title="Expert Assistance" />

      <div className="px-5 space-y-4 pt-1">
        {/* 1. HeroCard */}
        <HeroCard className="p-4 space-y-3 shadow-soft">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-leaf opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-leaf" />
                </span>
                <span className="text-[11px] font-bold text-leaf tracking-wider uppercase">
                  Online Now
                </span>
              </div>

              <h2 className="text-title font-bold text-white leading-tight">
                Talk to a KVK Agronomist
              </h2>
              <p className="text-caption text-white/85 leading-snug">
                Free advice from Krishi Vigyan Kendra experts grounded in ICAR research.
              </p>
            </div>

            {/* Headset SVG Illustration */}
            <div className="w-14 h-14 rounded-28 bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-leaf shadow-soft">
              <svg
                viewBox="0 0 48 48"
                className="w-8 h-8 text-leaf"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8,26 C8,16 15,8 24,8 C33,8 40,16 40,26" />
                <rect x="6" y="24" width="6" height="12" rx="3" fill="currentColor" fillOpacity="0.3" />
                <rect x="36" y="24" width="6" height="12" rx="3" fill="currentColor" fillOpacity="0.3" />
                <path d="M38,36 C38,40 32,42 26,42 L22,42" />
                <circle cx="20" cy="42" r="2.5" fill="currentColor" />
              </svg>
            </div>
          </div>

          <div className="pt-1 flex items-center gap-2">
            <Badge variant="banana" icon={<Clock size={11} className="text-[#854D0E]" />}>
              Free · Avg reply 5 min
            </Badge>
          </div>
        </HeroCard>

        {/* 2. SectionHeader "Our Experts" and 3 Expert Cards */}
        <section className="space-y-2.5 pt-1">
          <SectionHeader title="Our Experts" />

          <div className="space-y-3">
            {expertsList.map((expert) => (
              <Card key={expert.id} className="p-4 space-y-3 shadow-soft border-forest/15">
                {/* Expert Top: Avatar + Name + Station + Rating */}
                <div className="flex items-start gap-3">
                  {/* Round Avatar with Online Dot */}
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-forest/20 shadow-2xs">
                    <Photo tone={expert.tone} rounded="full" className="w-full h-full" alt={expert.name} />
                    <span
                      className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-card ${
                        expert.isOnline ? 'bg-green' : 'bg-muted/70'
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-card-title font-bold text-ink truncate">
                        {expert.name}
                      </h4>

                      {/* Star Rating with Count */}
                      <div className="flex items-center gap-1 text-caption font-bold text-ink shrink-0">
                        <Star size={13} className="text-banana fill-banana" />
                        <span>{expert.rating}</span>
                        <span className="text-muted font-normal text-[11px]">
                          ({expert.reviewsCount})
                        </span>
                      </div>
                    </div>

                    <p className="text-caption text-muted font-medium truncate">
                      {expert.role} · <span className="font-semibold text-forest">{expert.station}</span>
                    </p>

                    {/* Language Chips + Availability */}
                    <div className="flex items-center justify-between pt-0.5 flex-wrap gap-1">
                      {/* Language Chips */}
                      <div className="flex items-center gap-1">
                        {expert.languages.map((lang) => (
                          <span
                            key={lang}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-pill bg-bg border border-[#E5EBE3] text-ink"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>

                      {/* Availability text */}
                      <span
                        className={`text-[11px] font-bold ${
                          expert.isOnline ? 'text-green' : 'text-[#854D0E]'
                        }`}
                      >
                        {expert.availability}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Buttons: Chat (outline) and Call (deep-green outline, NOT yellow) */}
                <div className="flex items-center gap-2 pt-1 border-t border-[#E5EBE3]">
                  {/* Chat (Outline) */}
                  <Button
                    variant="outline"
                    className="flex-1 text-caption h-10 px-3 font-semibold"
                    icon={<MessageSquare size={15} />}
                    onClick={() => handleOpenChat(expert)}
                  >
                    Chat
                  </Button>

                  {/* Call: Deep-Green Outline (NOT yellow) */}
                  <Button
                    variant="outline"
                    className="flex-1 text-caption h-10 px-3 font-semibold border-2 border-forest text-forest bg-transparent hover:bg-tint-success/40"
                    icon={<Phone size={15} className="text-forest" />}
                    onClick={() =>
                      showToast(`Calling ${expert.name} (${expert.station}). Connecting...`)
                    }
                  >
                    Call
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 3. "Request a callback" Card */}
        <Card className="p-4 space-y-3.5 shadow-soft border-forest/15">
          <div>
            <h3 className="text-card-title font-bold text-ink">
              Request a Callback
            </h3>
            <p className="text-caption text-muted mt-0.5">
              Choose your preferred time slot and an agronomist will call you.
            </p>
          </div>

          <form onSubmit={handleCallbackRequest} className="space-y-3">
            {/* Time Slots Chips: Morning, Afternoon, Evening (Single select) */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-muted uppercase tracking-wider block">
                Select Time Window
              </span>
              <div className="flex flex-wrap gap-2">
                {['Morning (9am-12pm)', 'Afternoon (12pm-4pm)', 'Evening (4pm-7pm)'].map(
                  (slot) => (
                    <Chip
                      key={slot}
                      label={slot}
                      selected={selectedSlot === slot}
                      onClick={() => setSelectedSlot(slot)}
                    />
                  )
                )}
              </div>
            </div>

            {/* Optional Problem Description */}
            <div className="space-y-1">
              <label className="text-caption font-bold text-ink block">
                Describe your problem (optional)
              </label>
              <textarea
                value={problemDescription}
                onChange={(e) => setProblemDescription(e.target.value)}
                placeholder="Describe leaf yellowing, pest damage, soil issues, or plot history..."
                rows={2}
                className="w-full p-3 bg-bg border border-[#E5EBE3] rounded-card text-body text-ink placeholder:text-muted/60 focus:outline-none focus:border-green focus:ring-1 focus:ring-green resize-none transition-all"
              />
            </div>

            {/* The ONLY Primary Button on Screen: "Request Callback" */}
            <div className="pt-1">
              <Button variant="primary" fullWidth type="submit" className="font-bold shadow-soft">
                Request Callback
              </Button>
            </div>
          </form>
        </Card>

        {/* 4. Consent Footer */}
        <div className="p-3.5 rounded-card bg-card border border-[#E5EBE3] shadow-soft flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck size={20} className="text-green shrink-0" />
            <p className="text-caption text-ink/90 font-medium leading-snug">
              Your scan history is shared only with your consent.
            </p>
          </div>

          {/* Toggle Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={shareConsent}
            onClick={() => setShareConsent(!shareConsent)}
            className={`w-11 h-6 rounded-pill p-0.5 transition-colors duration-200 ease-in-out cursor-pointer shrink-0 ${
              shareConsent ? 'bg-forest' : 'bg-muted/40'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ease-in-out ${
                shareConsent ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Bottom clearance spacer */}
        <div className="h-8 shrink-0" />
      </div>

      {/* Chat Bottom Sheet */}
      {activeChatExpert && (
        <div className="fixed inset-0 w-full max-w-[390px] mx-auto z-50 bg-black/70 backdrop-blur-xs flex flex-col justify-end animate-fadeIn">
          {/* Dismiss Backdrop */}
          <div className="flex-1" onClick={() => setActiveChatExpert(null)} />

          <div className="bg-card rounded-t-28 p-5 text-ink space-y-4 shadow-2xl border-t border-[#E5EBE3] max-h-[85%] flex flex-col">
            {/* Sheet Handle */}
            <div className="w-10 h-1 bg-muted/30 rounded-pill mx-auto mb-1 shrink-0" />

            {/* Expert Header */}
            <div className="flex items-center justify-between pb-2 border-b border-[#E5EBE3] shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-forest/20 shrink-0">
                  <Photo tone={activeChatExpert.tone} rounded="full" className="w-full h-full" />
                </div>
                <div>
                  <h3 className="text-card-title font-bold text-ink">
                    {activeChatExpert.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-green flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green inline-block" />
                    <span>{activeChatExpert.station} · Online</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveChatExpert(null)}
                className="w-8 h-8 rounded-full bg-bg flex items-center justify-center text-muted hover:text-ink cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto space-y-3 py-2 min-h-[160px] max-h-[280px] no-scrollbar">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`p-3 rounded-28 max-w-[85%] text-body font-medium shadow-2xs ${
                      msg.sender === 'user'
                        ? 'bg-tint-warning/70 border border-[#ECD9BA] text-ink rounded-br-sm'
                        : 'bg-card border border-[#E5EBE3] text-ink rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-muted font-semibold px-1 mt-0.5">
                    {msg.time}
                  </span>
                </div>
              ))}
            </div>

            {/* Message Input Form */}
            <form onSubmit={handleSendChatMessage} className="flex items-center gap-2 pt-2 shrink-0">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={`Type message to ${activeChatExpert.name}...`}
                className="flex-1 h-11 px-4 bg-bg border border-[#E5EBE3] rounded-pill text-body text-ink placeholder:text-muted/60 focus:outline-none focus:border-green focus:ring-1 focus:ring-green"
              />
              <button
                type="submit"
                disabled={!chatInput.trim()}
                className="w-11 h-11 rounded-full bg-forest text-leaf flex items-center justify-center hover:brightness-110 active:scale-95 disabled:opacity-40 transition-all shadow-soft cursor-pointer shrink-0"
              >
                <Send size={18} strokeWidth={2} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};