import React from 'react';

export interface SkeletonProps {
  className?: string;
  rounded?: 'card' | '14' | 'pill' | 'full' | 'md' | 'sm';
  width?: string | number;
  height?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  rounded = 'md',
  width,
  height,
}) => {
  const roundedStyles = {
    card: 'rounded-card',
    '14': 'rounded-14',
    pill: 'rounded-pill',
    full: 'rounded-full',
    md: 'rounded-xl',
    sm: 'rounded-lg',
  }[rounded];

  return (
    <div
      className={`bg-[#E5EBE3]/70 animate-pulse ${roundedStyles} ${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
      }}
    />
  );
};
