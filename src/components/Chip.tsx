import React from 'react';

export interface ChipProps {
  label: string;
  icon?: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  icon,
  selected = false,
  onClick,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-pill px-3.5 py-1.5 text-caption font-semibold inline-flex items-center gap-1.5 transition-all duration-200 select-none cursor-pointer active:scale-[0.98] ${
        selected
          ? 'bg-forest text-white shadow-soft'
          : 'bg-card border border-[#0F4D3A]/10 text-ink hover:bg-tint-success/40'
      } ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{label}</span>
    </button>
  );
};
