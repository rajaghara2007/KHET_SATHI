import React from 'react';

export interface HeroCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
  className?: string;
}

export const HeroCard: React.FC<HeroCardProps> = ({
  children,
  interactive = false,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-card bg-gradient-to-br from-forest via-[#145C44] to-green text-white p-4 shadow-soft ${
        interactive
          ? 'cursor-pointer hover:shadow-lg active:scale-[0.99] transition-all duration-150'
          : ''
      } ${className}`}
      {...props}
    >
      {/* Subtle Leaf-Line SVG Pattern at 8% Opacity */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 400 300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M-20,150 Q100,50 200,180 T420,140" />
        <path d="M-20,200 Q120,100 240,220 T440,180" />
        <path d="M300,-20 Q350,100 280,220 T200,320" />
        <path d="M50,40 C120,40 180,100 180,180 C180,260 100,260 50,220 Z" />
        <path d="M220,80 C290,80 350,140 350,220 C350,300 270,300 220,260 Z" />
      </svg>

      {/* Card Content Layer */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
