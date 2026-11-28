import React from 'react';

export interface ProgressBarProps {
  value: number; // 0 to 100
  tone?: 'forest' | 'green' | 'leaf' | 'banana' | 'danger';
  height?: number;
  showLabel?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  tone = 'forest',
  height = 6,
  showLabel = false,
  className = '',
}) => {
  const clamped = Math.max(0, Math.min(100, value));

  const toneStyles = {
    forest: 'bg-forest',
    green: 'bg-green',
    leaf: 'bg-leaf',
    banana: 'bg-banana',
    danger: 'bg-[#DC2626]',
  }[tone];

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between text-caption font-semibold text-muted mb-1">
          <span>Progress</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div
        className="w-full bg-[#E5EBE3] rounded-pill overflow-hidden"
        style={{ height: `${height}px` }}
      >
        <div
          className={`h-full rounded-pill transition-all duration-500 ease-out ${toneStyles}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
};
