import React from 'react';

export type StatusPillType = 'healthy' | 'watch' | 'alert' | 'moderate';

export interface StatusPillProps {
  status: StatusPillType;
  label?: string;
  className?: string;
}

export const StatusPill: React.FC<StatusPillProps> = ({
  status,
  label,
  className = '',
}) => {
  const isHealthy = status === 'healthy';
  const isWatch = status === 'watch';
  const isAlert = status === 'alert' || status === 'moderate';

  const defaultLabel = isHealthy
    ? 'Healthy'
    : isWatch
    ? 'Watch'
    : status === 'moderate'
    ? 'Moderate'
    : 'Alert';

  const styles = isHealthy
    ? 'bg-tint-success text-green border border-[#C7E5D0]'
    : isWatch
    ? 'bg-tint-warning text-[#9A6B00] border border-[#FDE397]'
    : 'bg-tint-danger text-[#C53030] border border-[#F7BEB5]';

  return (
    <span
      className={`rounded-pill px-2.5 py-0.5 text-caption font-semibold inline-flex items-center gap-1 select-none shrink-0 ${styles} ${className}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isHealthy ? 'bg-green' : isWatch ? 'bg-[#D97706]' : 'bg-[#DC2626]'
        }`}
      />
      <span>{label || defaultLabel}</span>
    </span>
  );
};
