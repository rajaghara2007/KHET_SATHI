import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
  variant?: 'default' | 'elevated' | 'glass' | 'subtle' | 'gradient';
}

export const Card: React.FC<CardProps> = ({
  children,
  interactive = false,
  variant = 'default',
  className = '',
  ...props
}) => {
  const variantStyles = {
    default: 'bg-white border border-[#E5EAE4] shadow-xs',
    elevated: 'bg-white border border-[#E5EAE4] shadow-sm hover:shadow-md',
    glass: 'bg-white/90 backdrop-blur-md border border-[#E5EAE4]/80 shadow-xs',
    subtle: 'bg-[#F6F8F4] border border-[#E5EAE4]',
    gradient: 'bg-gradient-to-br from-white to-[#F4F8EE] border border-[#E5EAE4] shadow-xs',
  };

  return (
    <div
      className={`rounded-2xl p-4 transition-all duration-200 ${variantStyles[variant]} ${
        interactive
          ? 'cursor-pointer hover:border-[#1B5E3B]/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] select-none'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
