import React from 'react';

export interface ProgressRingProps {
  percent: number;
  label?: string;
  sublabel?: string;
  size?: number;
  strokeWidth?: number;
  tone?: 'forest' | 'green' | 'leaf' | 'banana';
  className?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  percent,
  label,
  sublabel,
  size = 56,
  strokeWidth = 4,
  tone = 'forest',
  className = '',
}) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const strokeColor = {
    forest: '#0F4D3A',
    green: '#1E7A56',
    leaf: '#7ED957',
    banana: '#F5C83B',
  }[tone];

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5EBE3"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress Arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-700 ease-out"
        />
      </svg>

      {/* Center Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-[12px] font-bold text-forest leading-none">
          {label !== undefined ? label : `${clamped}%`}
        </span>
        {sublabel && (
          <span className="text-[9px] font-medium text-muted leading-none mt-0.5">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};
