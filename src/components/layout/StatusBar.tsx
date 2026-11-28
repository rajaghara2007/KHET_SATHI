import React from 'react';
import { Wifi } from 'lucide-react';

export const StatusBar: React.FC = () => {
  return (
    <div className="w-full h-11 px-6 pt-1 flex items-center justify-between text-ink select-none shrink-0 z-30">
      {/* 9:41 Time */}
      <span className="text-[14px] font-bold tracking-tight">9:41</span>

      {/* Center Camera Punch-hole */}
      <div className="w-3.5 h-3.5 rounded-full bg-black/80 flex items-center justify-center">
        <div className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A]" />
      </div>

      {/* Right System Icons (Signal, Wifi, Battery 78%) */}
      <div className="flex items-center gap-1.5 text-ink">
        {/* Signal Bars */}
        <span className="flex items-end gap-0.5 h-3">
          <span className="w-0.5 h-1 bg-ink rounded-xs" />
          <span className="w-0.5 h-1.5 bg-ink rounded-xs" />
          <span className="w-0.5 h-2 bg-ink rounded-xs" />
          <span className="w-0.5 h-2.5 bg-ink rounded-xs" />
        </span>

        {/* Wifi Icon */}
        <Wifi size={14} strokeWidth={2.2} className="text-ink" />

        {/* Battery 78% */}
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-semibold text-ink">78%</span>
          <div className="w-5 h-2.5 border border-ink/80 rounded-xs p-0.5 flex items-center">
            <div className="w-[78%] h-full bg-ink rounded-2xs" />
          </div>
        </div>
      </div>
    </div>
  );
};
