import React from 'react';
import { Globe, Bell, Sprout } from 'lucide-react';

interface TopBarTabProps {
  title?: string;
  isHomeLogo?: boolean;
  subtitle?: string;
  onLanguageClick?: () => void;
  onNotificationClick?: () => void;
  hasUnreadNotification?: boolean;
  rightNode?: React.ReactNode;
}

export const TopBarTab: React.FC<TopBarTabProps> = ({
  title = 'KhetSathi',
  isHomeLogo = false,
  subtitle = 'Banana Advisory',
  onLanguageClick,
  onNotificationClick,
  hasUnreadNotification = true,
  rightNode,
}) => {
  return (
    <header className="w-full px-5 pt-3.5 pb-2.5 flex items-center justify-between z-20 shrink-0">
      {/* Left: Either Logo Variant for Home or Standard 24px Bold Title */}
      {isHomeLogo ? (
        <div className="flex items-center gap-2.5 select-none">
          <div className="w-9 h-9 rounded-14 bg-forest flex items-center justify-center text-white shadow-soft shrink-0">
            <Sprout size={20} strokeWidth={1.75} className="text-leaf" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[17px] font-bold text-forest leading-none tracking-tight">
                KhetSathi
              </span>
              <span className="px-1.5 py-0.5 rounded-sm text-[9px] font-bold bg-tint-warning text-[#854D0E] border border-banana/40 tracking-wider uppercase leading-none">
                PRO
              </span>
            </div>
            <p className="text-caption text-green font-semibold mt-0.5">
              {subtitle}
            </p>
          </div>
        </div>
      ) : (
        <div>
          <h1 className="text-title text-ink tracking-tight select-none">
            {title}
          </h1>
          {subtitle && (
            <p className="text-caption text-muted font-semibold mt-0.5 select-none">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Right Controls: Custom rightNode or default Language Button + Bell */}
      {rightNode ? (
        <div className="flex items-center shrink-0">{rightNode}</div>
      ) : (
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onLanguageClick}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-card border border-[#E5EBE3] text-forest text-caption font-semibold hover:bg-tint-success/40 active:scale-95 transition-all shadow-soft cursor-pointer"
          >
            <Globe size={16} strokeWidth={1.75} className="text-green shrink-0" />
            <span>हिन्दी</span>
          </button>

          <button
            type="button"
            onClick={onNotificationClick}
            aria-label="Notifications"
            className="relative p-2 rounded-full bg-card border border-[#E5EBE3] text-ink hover:bg-tint-success/30 active:scale-95 transition-all shadow-soft cursor-pointer"
          >
            <Bell size={18} strokeWidth={1.75} className="text-ink" />
            {hasUnreadNotification && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-banana ring-2 ring-card" />
            )}
          </button>
        </div>
      )}
    </header>
  );
};
