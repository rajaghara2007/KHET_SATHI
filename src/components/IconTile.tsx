import React from 'react';

export type IconTileTone =
  | 'forest'
  | 'green'
  | 'leaf'
  | 'banana'
  | 'info'
  | 'danger'
  | 'warning'
  | 'success';

export interface IconTileProps {
  icon: React.ReactNode;
  tone?: IconTileTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const IconTile: React.FC<IconTileProps> = ({
  icon,
  tone = 'forest',
  size = 'md',
  className = '',
}) => {
  const sizeStyles = {
    sm: 'w-8 h-8 rounded-14',
    md: 'w-10 h-10 rounded-14',
    lg: 'w-12 h-12 rounded-14',
  }[size];

  const toneStyles = {
    forest: 'bg-forest/10 text-forest',
    green: 'bg-green/10 text-green',
    leaf: 'bg-leaf/20 text-[#2D731E]',
    banana: 'bg-banana/20 text-[#854D0E]',
    info: 'bg-tint-info text-[#1D4ED8]',
    danger: 'bg-tint-danger text-[#C53030]',
    warning: 'bg-tint-warning text-[#9A6B00]',
    success: 'bg-tint-success text-green',
  }[tone];

  return (
    <div
      className={`flex items-center justify-center shrink-0 shadow-2xs select-none ${sizeStyles} ${toneStyles} ${className}`}
    >
      {icon}
    </div>
  );
};
