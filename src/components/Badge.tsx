import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'outline' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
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
  const variantStyles = {
    primary: 'bg-[#EBF3EE] text-[#1B5E3B] border border-[#1B5E3B]/20 font-bold',
    secondary: 'bg-[#E8F5EE] text-[#2E8B57] border border-[#2E8B57]/20 font-bold',
    accent: 'bg-[#F4F8EE] text-[#1B5E3B] border border-[#A3C76D] font-bold',
    success: 'bg-[#EAF5EF] text-[#258653] border border-[#258653]/30 font-bold',
    warning: 'bg-[#FDF6EC] text-[#B87114] border border-[#E9A23B]/30 font-bold',
    error: 'bg-[#FDF1F0] text-[#D9534F] border border-[#D9534F]/30 font-bold',
    outline: 'bg-transparent text-[#68736C] border border-[#E5EAE4] font-semibold',
    neutral: 'bg-white text-[#1C2520] border border-[#E5EAE4] font-medium shadow-2xs',
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px] rounded-md gap-1',
    md: 'px-2.5 py-1 text-xs rounded-lg gap-1.5',
    lg: 'px-3 py-1.5 text-sm rounded-xl gap-2',
  };

  return (
    <span
      className={`inline-flex items-center tracking-tight transition-colors ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {icon && <span className="shrink-0 flex items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
