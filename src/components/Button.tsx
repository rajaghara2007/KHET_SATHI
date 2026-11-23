import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'danger' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'touch-target inline-flex items-center justify-center font-bold tracking-tight rounded-2xl transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none';

  const variants = {
    primary:
      'bg-[#1B5E3B] hover:bg-[#14472C] active:bg-[#0F3521] text-white shadow-sm hover:shadow-md border border-[#1B5E3B]/20',
    secondary:
      'bg-[#2E8B57] hover:bg-[#257348] active:bg-[#1C5937] text-white shadow-sm border border-[#2E8B57]/20',
    accent:
      'bg-[#A3C76D] hover:bg-[#92B55E] active:bg-[#81A250] text-[#14472C] font-extrabold shadow-sm',
    outline:
      'border-2 border-[#1B5E3B] text-[#1B5E3B] bg-transparent hover:bg-[#EBF3EE] active:bg-[#D9EADF]',
    danger:
      'bg-[#D9534F] hover:bg-[#C53F3B] active:bg-[#A82D29] text-white shadow-sm',
    ghost:
      'bg-transparent hover:bg-slate-100 text-[#1C2520] active:bg-slate-200',
    glass:
      'bg-white/80 backdrop-blur-md border border-white/60 text-[#1B5E3B] hover:bg-white active:bg-white/95 shadow-sm',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs rounded-xl min-h-[40px]',
    md: 'px-4 py-2.5 text-sm rounded-xl min-h-[48px]',
    lg: 'px-5 py-3.5 text-base rounded-2xl min-h-[52px]',
    xl: 'px-6 py-4 text-base font-extrabold rounded-2xl min-h-[56px]',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-5 h-5 mr-2 animate-spin shrink-0" />
      ) : leftIcon ? (
        <span className="mr-2 flex items-center shrink-0">{leftIcon}</span>
      ) : null}
      <span className="truncate">{children}</span>
      {!isLoading && rightIcon && (
        <span className="ml-2 flex items-center shrink-0">{rightIcon}</span>
      )}
    </button>
  );
};
