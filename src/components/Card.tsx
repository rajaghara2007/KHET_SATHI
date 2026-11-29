import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  interactive = false,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`bg-card rounded-card border border-[#0F4D3A]/8 shadow-[0_8px_24px_-12px_rgba(15,77,58,0.12)] p-4 transition-all duration-200 ${
        interactive
          ? 'cursor-pointer hover:border-green/40 hover:shadow-md active:scale-[0.98]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
