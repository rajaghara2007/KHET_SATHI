import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HeroCard, Card, Button, Badge } from '../components';
import { useAuth } from '../hooks/useAuth';
import {
  Sprout,
  Check,
  ChevronLeft,
  ShieldCheck,
  Sparkles,
  Phone,
  AlertCircle,
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  // Step state: 1 = Phone Number, 2 = 6-digit OTP
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1 Form States
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('हिं');
  const [consentChecked, setConsentChecked] = useState<boolean>(true);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  // Step 2 Form States
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState<number>(30);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const otpInputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Resend OTP Countdown Timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (step === 2 && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, resendTimer]);

  // Auto-focus first OTP input when entering step 2
  useEffect(() => {
    if (step === 2) {
      setTimeout(() => {
        otpInputRefs.current[0]?.focus();
      }, 100);
    }
  }, [step]);

  // Format phone number to numbers only
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '');
    if (raw.length <= 10) {
      setPhoneNumber(raw);
      if (phoneError) setPhoneError(null);
    }
  };

  // Step 1: Send OTP
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length !== 10) {
      setPhoneError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!consentChecked) {
      setPhoneError('You must agree to data use and sharing with KVK experts.');
      return;
    }

    setStep(2);
    setResendTimer(30);
    setOtp(['', '', '', '', '', '']);
    setOtpError(null);
    showToast(`OTP sent to +91 ${phoneNumber}`);
  };

  // Step 2: Handle OTP input
  const handleOtpChange = (index: number, val: string) => {
    const char = val.replace(/\D/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = char;
    setOtp(newOtp);
    if (otpError) setOtpError(null);

    // Auto-focus next box
    if (char && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        otpInputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length > 0) {
      const newOtp = [...otp];
      for (let i = 0; i < 6; i++) {
        newOtp[i] = pasted[i] || '';
      }
      setOtp(newOtp);
      const nextFocus = Math.min(pasted.length, 5);
      otpInputRefs.current[nextFocus]?.focus();
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join('');

    if (enteredOtp !== '123456') {
      setOtpError('Invalid OTP code. Please enter demo code 123456.');
      return;
    }

    // Success: Mock login with useAuth
    login(`+91 ${phoneNumber || '98765 43210'}`);
    showToast('Verified! Welcome to KhetSathi.');

    const target = (location.state as { from?: { pathname: string } })?.from?.pathname || '/';
    setTimeout(() => {
      navigate(target, { replace: true });
    }, 400);
  };

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen bg-bg relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[350px] bg-forest text-white px-4 py-3 rounded-card shadow-2xl border border-leaf/40 flex items-center gap-2.5 animate-fadeIn">
          <div className="w-6 h-6 rounded-full bg-leaf text-forest flex items-center justify-center shrink-0">
            <Check size={14} strokeWidth={3} />
          </div>
          <span className="text-caption font-bold leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col px-5 pt-8 pb-8 space-y-5 max-w-[390px] mx-auto w-full">
        {/* ================= STEP 1: PHONE NUMBER ================= */}
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            {/* Top Forest HeroCard */}
            <HeroCard className="p-5 space-y-3.5 shadow-soft">
              {/* Logo Tile */}
              <div className="w-12 h-12 rounded-14 bg-white/15 border border-white/20 flex items-center justify-center text-leaf shadow-soft">
                <Sprout size={28} strokeWidth={2.2} />
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-1">
                <h1 className="text-title font-extrabold text-white leading-tight">
                  Welcome to KhetSathi
                </h1>
                <p className="text-caption text-white/85 leading-snug">
                  AI Banana Crop Advisor for Indian Farmers · ICAR-NRCB Grounded
                </p>
              </div>

              {/* Language Chips (हिं, ગુજ, मरा, EN) */}
              <div className="pt-1 flex items-center gap-1.5 select-none">
                {['हिं', 'ગુજ', 'मरा', 'EN'].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSelectedLanguage(lang)}
                    className={`px-3 py-1 rounded-pill text-[11px] font-bold border transition-all cursor-pointer ${
                      selectedLanguage === lang
                        ? 'bg-white text-forest border-white shadow-soft scale-105'
                        : 'bg-white/15 text-white/85 border-white/25 hover:bg-white/25'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </HeroCard>

            {/* Mobile Input Card */}
            <Card className="p-5 space-y-4 shadow-soft border-forest/15">
              <div className="space-y-0.5">
                <h2 className="text-section font-bold text-ink">
                  Sign in with Mobile
                </h2>
                <p className="text-caption text-muted">
                  Enter your 10-digit mobile number to receive a verification code.
                </p>
              </div>

              <form onSubmit={handleSendOtp} className="space-y-4">
                {/* Prefix + 10-Digit Phone Input */}
                <div className="space-y-1">
                  <div
                    className={`flex items-center h-12 bg-bg border rounded-card overflow-hidden transition-all ${
                      phoneError
                        ? 'border-[#DC2626] ring-1 ring-[#DC2626]'
                        : 'border-[#E5EBE3] focus-within:border-green focus-within:ring-1 focus-within:ring-green'
                    }`}
                  >
                    {/* +91 Prefix */}
                    <div className="px-3.5 h-full bg-[#E5EBE3]/50 flex items-center gap-1.5 border-r border-[#E5EBE3] select-none text-card-title font-bold text-ink">
                      <span>🇮🇳</span>
                      <span>+91</span>
                    </div>

                    {/* Number Input */}
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={handlePhoneChange}
                      placeholder="98765 43210"
                      className="flex-1 h-full px-3.5 text-card-title font-bold text-ink bg-transparent placeholder:text-muted/50 focus:outline-none"
                    />
                  </div>

                  {phoneError && (
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#DC2626] pt-1">
                      <AlertCircle size={13} />
                      <span>{phoneError}</span>
                    </div>
                  )}
                </div>

                {/* Consent Checkbox */}
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <div
                    onClick={() => setConsentChecked(!consentChecked)}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                      consentChecked
                        ? 'bg-forest border-forest text-leaf'
                        : 'bg-card border-muted/50'
                    }`}
                  >
                    {consentChecked && <Check size={14} strokeWidth={3} />}
                  </div>
                  <span className="text-caption text-ink font-medium leading-snug">
                    I agree to data use and sharing with KVK experts for crop advisory & disease diagnosis.
                  </span>
                </label>

                {/* The ONLY Primary Button on Screen: Send OTP */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    disabled={phoneNumber.length !== 10 || !consentChecked}
                    className="font-bold shadow-soft"
                  >
                    Send OTP
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* ================= STEP 2: 6 OTP BOXES ================= */}
        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            {/* Back Button & Header */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-10 h-10 rounded-full bg-card border border-[#E5EBE3] flex items-center justify-center text-ink shadow-soft hover:bg-tint-success/40 active:scale-95 transition-all cursor-pointer shrink-0"
              >
                <ChevronLeft size={20} strokeWidth={2.2} />
              </button>
              <h2 className="text-title font-bold text-ink">
                Verify OTP
              </h2>
            </div>

            <Card className="p-5 space-y-4 shadow-soft border-forest/15">
              <div className="space-y-1">
                <p className="text-body text-ink font-semibold">
                  Enter the 6-digit verification code sent to
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-card-title font-bold text-forest">
                    +91 {phoneNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-caption font-bold text-green hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>

              {/* Demo OTP Helper Pill */}
              <div className="p-2.5 rounded-card bg-tint-info/80 border border-[#BFDBFE] text-center">
                <span className="text-caption font-semibold text-[#1D4ED8]">
                  Demo verification OTP is <strong className="font-extrabold tracking-wider">123456</strong>
                </span>
              </div>

              <form onSubmit={handleVerifyOtp} className="space-y-4 pt-1">
                {/* 6 OTP Boxes with Auto-Focus */}
                <div className="flex items-center justify-between gap-1.5" onPaste={handleOtpPaste}>
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpInputRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className={`w-11 h-12 text-center text-[22px] font-bold rounded-14 border bg-bg focus:outline-none transition-all ${
                        otpError
                          ? 'border-[#DC2626] text-[#DC2626] ring-1 ring-[#DC2626]'
                          : digit
                          ? 'border-forest bg-tint-success/30 text-forest'
                          : 'border-[#E5EBE3] text-ink focus:border-green focus:ring-1 focus:ring-green'
                      }`}
                    />
                  ))}
                </div>

                {/* Inline Error Message */}
                {otpError && (
                  <div className="p-2.5 rounded-card bg-tint-danger border border-[#F7BEB5] text-center animate-shake">
                    <span className="text-caption font-bold text-[#C53030]">
                      {otpError}
                    </span>
                  </div>
                )}

                {/* Resend Timer (30s) */}
                <div className="text-center pt-1">
                  {resendTimer > 0 ? (
                    <span className="text-caption font-semibold text-muted">
                      Resend OTP in <strong className="text-forest font-bold">{resendTimer}s</strong>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setResendTimer(30);
                        setOtp(['', '', '', '', '', '']);
                        setOtpError(null);
                        showToast(`New OTP sent to +91 ${phoneNumber}`);
                        otpInputRefs.current[0]?.focus();
                      }}
                      className="text-caption font-bold text-green hover:underline cursor-pointer"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>

                {/* The ONLY Primary Button on Screen: Verify */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    disabled={otp.join('').length !== 6}
                    className="font-bold shadow-soft"
                  >
                    Verify & Continue
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Security Trust Footer */}
        <div className="flex items-center justify-center gap-1.5 text-caption font-semibold text-muted/80 text-center select-none pt-4">
          <ShieldCheck size={16} className="text-green shrink-0" />
          <span>Govt of India Agritech Standard Verified</span>
        </div>
      </div>
    </div>
  );
};