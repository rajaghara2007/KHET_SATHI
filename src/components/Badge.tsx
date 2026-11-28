import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?:
    | 'forest'
    | 'banana'
    | 'success'
    | 'warning'
    | 'danger'
    | 'info'
    | 'neutral'
    | 'primary'
    | 'accent'
    | 'outline'
    | 'error';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  icon,
  className = '',
}) => {
  const sizeStyles = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-caption';

  const variantStyles: Record<
    | 'forest'
    | 'banana'
    | 'success'
    | 'warning'
    | 'danger'
    | 'info'
    | 'neutral'
    | 'primary'
    | 'accent'
    | 'outline'
    | 'error',
    string
  > = {
    forest: 'bg-forest text-leaf border border-leaf/30',
    banana: 'bg-banana/20 text-[#854D0E] border border-banana/50',
    success: 'bg-tint-success text-green border border-[#C7E5D0]',
    warning: 'bg-tint-warning text-[#9A6B00] border border-[#FDE397]',
    danger: 'bg-tint-danger text-[#C53030] border border-[#F7BEB5]',
    info: 'bg-tint-info text-[#1D4ED8] border border-[#BFDBFE]',
    neutral: 'bg-card border border-[#E5EBE3] text-muted',
    primary: 'bg-forest text-card border border-forest/30',
    accent: 'bg-banana/25 text-[#854D0E] border border-banana/50',
    outline: 'bg-transparent border border-muted/40 text-muted',
    error: 'bg-tint-danger text-[#C53030] border border-[#F7BEB5]',
  };

  return (
    <span
      className={`rounded-pill font-semibold inline-flex items-center gap-1 select-none shrink-0 ${sizeStyles} ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
