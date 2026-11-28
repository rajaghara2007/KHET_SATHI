import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

interface TopBarInnerProps {
  title: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  onRightActionClick?: () => void;
}

export const TopBarInner: React.FC<TopBarInnerProps> = ({
  title,
  onBack,
  rightAction,
  onRightActionClick,
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <header className="w-full px-5 pt-3.5 pb-2.5 flex items-center justify-between z-20 shrink-0">
      {/* Left: Circular White Back Button */}
      <button
        type="button"
        onClick={handleBack}
        aria-label="Back"
        className="w-10 h-10 rounded-full bg-card border border-[#E5EBE3] flex items-center justify-center text-ink shadow-soft hover:bg-tint-success/40 active:scale-95 transition-all cursor-pointer shrink-0"
      >
        <ChevronLeft size={20} strokeWidth={2.2} />
      </button>

      {/* Center: One-line Centered Title */}
      <h2 className="text-[15px] sm:text-section font-bold text-ink text-center flex-1 px-2 whitespace-nowrap truncate select-none">
        {title}
      </h2>

      {/* Right: Optional Single Right Action Icon (or Spacer for Perfect Centering) */}
      <div className="w-10 h-10 flex items-center justify-end shrink-0">
        {rightAction ? (
          <button
            type="button"
            onClick={onRightActionClick}
            className="w-10 h-10 rounded-full bg-card border border-[#E5EBE3] flex items-center justify-center text-ink shadow-soft hover:bg-tint-success/40 active:scale-95 transition-all cursor-pointer"
          >
            {rightAction}
          </button>
        ) : (
          <div className="w-10 h-10" />
        )}
      </div>
    </header>
  );
};
