import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TopBarTab,
  Button,
  Chip,
  StatusPill,
  Badge,
  Card,
  Photo,
} from '../components';
import { mockDiagnosis, mockWeather, mockMandi } from '../data/mock';
import {
  Sparkles,
  Camera,
  Mic,
  Volume2,
  Bookmark,
  Send,
  Wind,
  Check,
  CheckCheck,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text?: string;
  hasLeafThumbnail?: boolean;
  time: string;
  diagnosisCard?: {
    disease: string;
    matchPercent: number;
    severity: string;
    actions: string[];
    sprayChip: string;
    footerBadge: string;
  };
}

export const AskPage: React.FC = () => {
  const navigate = useNavigate();
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const [inputText, setInputText] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [savedCards, setSavedCards] = useState<Record<string, boolean>>({});
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Initial chat history as requested by the specification
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'user',
      text: 'Leaves on Plot A have yellow-brown spots',
      hasLeafThumbnail: true,
      time: '9:41 AM',
    },
    {
      id: 'msg-2',
      sender: 'ai',
      time: '9:41 AM',
      diagnosisCard: {
        disease: mockDiagnosis.disease,
        matchPercent: mockDiagnosis.confidence,
        severity: mockDiagnosis.severity,
        actions: mockDiagnosis.actions,
        sprayChip: `Wind ${mockWeather.wind} · Spray window ${mockWeather.sprayWindow}`,
        footerBadge: 'ICAR-NRCB Grounded',
      },
    },
  ]);

  // Scroll to bottom on new message or typing state change
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isListening]);

  // Handle Speech toggle
  const toggleListening = () => {
    if (!isListening) {
      setIsListening(true);
      // Auto-simulate spoken query recognition after 2.5s
      setTimeout(() => {
        setIsListening(false);
        handleSendMessage('How to prevent Panama wilt in banana?');
      }, 2500);
    } else {
      setIsListening(false);
    }
  };

  // Handle Save toggle
  const toggleSave = (cardId: string) => {
    setSavedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

  // Handle Listen Audio Simulation
  const toggleAudio = (cardId: string) => {
    if (playingAudioId === cardId) {
      setPlayingAudioId(null);
    } else {
      setPlayingAudioId(cardId);
      setTimeout(() => setPlayingAudioId(null), 3000);
    }
  };

  // Send message helper
  const handleSendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsgId = `user-${Date.now()}`;
    const newMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: trimmed,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    // Mock AI reply after 800ms with typing indicator
    setTimeout(() => {
      setIsTyping(false);
      const aiMsgId = `ai-${Date.now()}`;
      let aiResponse: ChatMessage;

      const lower = trimmed.toLowerCase();
      if (lower.includes('yellowing')) {
        aiResponse = {
          id: aiMsgId,
          sender: 'ai',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          diagnosisCard: {
            disease: 'Nitrogen & Magnesium Deficiency',
            matchPercent: 88,
            severity: 'Watch',
            actions: [
              'Apply 19:19:19 NPK foliar spray @ 5g/L water early morning',
              'Check soil moisture before fertigation (Current Soil: 54%)',
              'Monitor leaf color change after 5 days',
            ],
            sprayChip: 'Apply foliar spray during morning hours (6-9 AM)',
            footerBadge: 'ICAR-NRCB Advisory',
          },
        };
      } else if (lower.includes('spray') || lower.includes('sigatoka')) {
        aiResponse = {
          id: aiMsgId,
          sender: 'ai',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          diagnosisCard: {
            disease: 'Sigatoka Protective Fungicide Schedule',
            matchPercent: 95,
            severity: 'Moderate',
            actions: [
              'Spray Propiconazole 25% EC (1 ml/L) or Mancozeb 75% WP (2 g/L)',
              'Use mineral oil @ 10 ml/L to enhance leaf adherence',
              'Ensure full coverage on lower leaf surfaces',
            ],
            sprayChip: `Wind ${mockWeather.wind} · Ideal spray window Tomorrow 6-9 AM`,
            footerBadge: 'ICAR-NRCB Grounded',
          },
        };
      } else if (lower.includes('mandi') || lower.includes('price')) {
        aiResponse = {
          id: aiMsgId,
          sender: 'ai',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          diagnosisCard: {
            disease: `Rajkot APMC Mandi Rates · ${mockMandi.crop}`,
            matchPercent: 99,
            severity: 'Healthy',
            actions: [
              `Current rate: ₹${mockMandi.price}/qtl (${mockMandi.change} increase this week)`,
              'High demand for Grand Naine premium quality clusters (A-grade)',
              'Recommended harvesting window: next 4-6 days for optimum sweetness',
            ],
            sprayChip: 'Market trend: Bullish (+3.2%)',
            footerBadge: 'Agmarknet APMC Grounded',
          },
        };
      } else {
        aiResponse = {
          id: aiMsgId,
          sender: 'ai',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          diagnosisCard: {
            disease: 'Banana Health Analysis',
            matchPercent: 91,
            severity: 'Healthy',
            actions: [
              'Maintain consistent drip irrigation of 15 L/plant/day',
              'De-sucker secondary shoots to maximize bunch development',
              'Inspect underside of leaves weekly for early leaf spot lesions',
            ],
            sprayChip: `Weather ${mockWeather.temp} Sunny · Soil condition optimal`,
            footerBadge: 'ICAR-NRCB Certified Guidance',
          },
        };
      }

      setMessages((prev) => [...prev, aiResponse]);
    }, 800);
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 bg-bg relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[350px] bg-forest text-white px-4 py-3 rounded-card shadow-2xl border border-leaf/40 flex items-center gap-2.5 animate-fadeIn">
          <div className="w-6 h-6 rounded-full bg-leaf text-forest flex items-center justify-center shrink-0">
            <Check size={14} strokeWidth={3} />
          </div>
          <span className="text-caption font-bold leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* 1. TopBarTab */}
      <TopBarTab
        title="Ask KhetSathi AI"
        onLanguageClick={() => showToast('Language selector: Hindi, Gujarati, Marathi, English')}
        onNotificationClick={() => navigate('/history')}
      />

      {/* 2. Chat Area: Scrolls smoothly while input stays fixed above nav */}
      <div className="flex-1 overflow-y-auto px-5 py-3 space-y-4 no-scrollbar">
        {/* Status chip: Gemini AI · ICAR-NRCB Grounded */}
        <div className="flex justify-center select-none">
          <Badge
            variant="banana"
            icon={<Sparkles size={12} className="text-[#854D0E]" />}
            className="px-3 py-1 shadow-2xs"
          >
            Gemini AI · ICAR-NRCB Grounded
          </Badge>
        </div>

        {/* 3. Action Buttons Side by Side */}
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            {/* The ONLY Primary button on screen */}
            <Button
              variant="primary"
              icon={<Camera size={18} />}
              onClick={() => navigate('/scan')}
              className="flex-1 text-caption font-bold shadow-soft"
            >
              Scan Leaf
            </Button>

            {/* Speak Now (Outline, Mic icon, toggles listening state) */}
            <Button
              variant="outline"
              icon={<Mic size={18} className={isListening ? 'text-green animate-pulse' : ''} />}
              onClick={toggleListening}
              className={`flex-1 text-caption font-bold transition-all ${
                isListening ? 'border-green bg-tint-success/60 text-forest' : ''
              }`}
            >
              {isListening ? 'Listening...' : 'Speak Now'}
            </Button>
          </div>

          {/* Animated Waveform indicator when listening */}
          {isListening && (
            <div className="flex items-center justify-between px-3.5 py-2 rounded-card bg-tint-success border border-[#C7E5D0] animate-fadeIn">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-3.5 bg-green rounded-pill animate-pulse" />
                <span className="w-1.5 h-6 bg-forest rounded-pill animate-bounce [animation-delay:-0.2s]" />
                <span className="w-1.5 h-4 bg-green rounded-pill animate-bounce [animation-delay:-0.4s]" />
                <span className="w-1.5 h-7 bg-forest rounded-pill animate-bounce [animation-delay:-0.1s]" />
                <span className="w-1.5 h-3 bg-green rounded-pill animate-pulse" />
              </div>
              <span className="text-caption font-semibold text-forest">
                Listening in Hindi, Gujarati, English...
              </span>
              <button
                type="button"
                onClick={() => setIsListening(false)}
                className="text-caption text-muted hover:text-ink font-bold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* 4. Horizontal Suggestion Chips */}
        <div className="space-y-1">
          <span className="text-[11px] font-bold text-muted uppercase tracking-wider block select-none">
            Suggested Questions:
          </span>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5">
            <Chip
              label="Yellowing leaves?"
              onClick={() => handleSendMessage('Why are leaves turning yellow on my banana plot?')}
            />
            <Chip
              label="Sigatoka spray?"
              onClick={() => handleSendMessage('What is the best spray schedule for Sigatoka?')}
            />
            <Chip
              label="Mandi prices?"
              onClick={() => handleSendMessage('What are today banana mandi prices in Rajkot?')}
            />
          </div>
        </div>

        {/* 5. Chat Thread */}
        <div className="space-y-4 pt-1">
          {messages.map((msg) => {
            if (msg.sender === 'user') {
              return (
                <div key={msg.id} className="flex flex-col items-end space-y-1">
                  <div className="flex items-end gap-2 max-w-[85%]">
                    {/* Leaf thumbnail if present */}
                    {msg.hasLeafThumbnail && (
                      <div className="w-9 h-9 rounded-14 overflow-hidden border border-leaf/40 shrink-0 shadow-2xs">
                        <Photo tone="leaf" rounded="14" className="w-full h-full" alt="Leaf sample" />
                      </div>
                    )}

                    {/* Soft beige user bubble */}
                    <div className="p-3.5 rounded-28 rounded-br-sm bg-tint-warning/70 border border-[#ECD9BA] text-ink shadow-2xs">
                      <p className="text-body font-medium leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-muted font-semibold pr-1">
                    {msg.time}
                  </span>
                </div>
              );
            }

            // AI Answer Card
            const card = msg.diagnosisCard;
            if (!card) return null;
            const isSaved = !!savedCards[msg.id];
            const isPlaying = playingAudioId === msg.id;

            return (
              <div key={msg.id} className="flex flex-col items-start space-y-1 max-w-full">
                <Card className="w-full p-4 space-y-3.5 border-forest/15 shadow-soft">
                  {/* Header Strip: Disease · Match % + Status Pill */}
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#E5EBE3] gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Sparkles size={16} className="text-green shrink-0" />
                      <h4 className="text-card-title font-bold text-forest truncate">
                        {card.disease} · {card.matchPercent}% match
                      </h4>
                    </div>
                    <StatusPill
                      status={card.severity.toLowerCase().includes('mod') ? 'moderate' : 'healthy'}
                      label={card.severity}
                    />
                  </div>

                  {/* Title & Actions List */}
                  <div className="space-y-2">
                    <h5 className="text-card-title font-bold text-ink">
                      Recommended Actions:
                    </h5>
                    <ol className="space-y-2">
                      {card.actions.map((act, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-body text-ink/90">
                          <span className="w-5 h-5 rounded-full bg-forest/10 text-forest text-caption font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-snug">{act}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Weather & Spray Chip */}
                  <div className="pt-1">
                    <Badge variant="info" icon={<Wind size={12} className="text-[#1D4ED8]" />}>
                      {card.sprayChip}
                    </Badge>
                  </div>

                  {/* Footer Grounding Badge & Secondary Action Buttons */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#E5EBE3] gap-2 flex-wrap">
                    <Badge variant="forest" size="sm">
                      {card.footerBadge}
                    </Badge>

                    <div className="flex items-center gap-2">
                      {/* Listen Button */}
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={<Volume2 size={15} className={isPlaying ? 'text-green animate-pulse' : ''} />}
                        onClick={() => toggleAudio(msg.id)}
                        className="h-8 px-3 text-caption"
                      >
                        {isPlaying ? 'Playing...' : 'Listen'}
                      </Button>

                      {/* Save Button (toggles filled) */}
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={
                          <Bookmark
                            size={15}
                            className={isSaved ? 'fill-forest text-forest' : 'text-forest'}
                          />
                        }
                        onClick={() => toggleSave(msg.id)}
                        className={`h-8 px-3 text-caption transition-all ${
                          isSaved ? 'bg-forest/15 font-bold text-forest' : ''
                        }`}
                      >
                        {isSaved ? 'Saved' : 'Save'}
                      </Button>
                    </div>
                  </div>
                </Card>

                <span className="text-[10px] text-muted font-semibold pl-1">
                  {msg.time} · ICAR Verified
                </span>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center gap-2 p-3 bg-card rounded-card border border-[#E5EBE3] shadow-soft w-fit select-none">
              <Sparkles size={16} className="text-green animate-pulse" />
              <span className="text-caption font-semibold text-muted">
                KhetSathi AI is thinking...
              </span>
              <span className="flex gap-1 ml-1">
                <span className="w-1.5 h-1.5 rounded-full bg-forest animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-forest animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-forest animate-bounce" />
              </span>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>
      </div>

      {/* 6. Sticky Input Bar above the nav */}
      <div className="shrink-0 bg-card/95 backdrop-blur-md border-t border-[#E5EBE3] px-3.5 py-2.5 mb-[96px] z-30 shadow-soft">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText);
          }}
          className="flex items-center gap-2"
        >
          {/* Camera Icon -> /scan */}
          <button
            type="button"
            onClick={() => navigate('/scan')}
            className="w-9 h-9 rounded-full hover:bg-tint-success/60 text-forest flex items-center justify-center transition-all cursor-pointer shrink-0"
            title="Scan Crop Photo"
          >
            <Camera size={20} strokeWidth={1.75} />
          </button>

          {/* Mic Icon -> toggle listening */}
          <button
            type="button"
            onClick={toggleListening}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 ${
              isListening
                ? 'bg-tint-success text-green'
                : 'hover:bg-tint-success/60 text-forest'
            }`}
            title="Voice Input"
          >
            <Mic size={20} strokeWidth={1.75} />
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type or speak in Hindi, Gujarati, English..."
            className="flex-1 h-10 px-3.5 bg-bg border border-[#E5EBE3] rounded-pill text-body text-ink placeholder:text-muted/70 focus:outline-none focus:border-green focus:ring-1 focus:ring-green transition-all"
          />

          {/* Round Send Button */}
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="w-10 h-10 rounded-full bg-forest text-leaf flex items-center justify-center hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-soft shrink-0 cursor-pointer"
            title="Send"
          >
            <Send size={18} strokeWidth={2} />
          </button>
        </form>
      </div>
    </div>
  );
};