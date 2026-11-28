import React from 'react';
import { Sprout } from 'lucide-react';
import { Button } from './Button';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  message: string;
  actionText?: string;
  onActionClick?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  message,
  actionText,
  onActionClick,
  className = '',
}) => {
  return (
    <div
      className={`p-8 text-center bg-card rounded-card border border-[#E5EBE3] shadow-soft flex flex-col items-center justify-center space-y-3 ${className}`}
    >
      {/* Icon Container */}
      <div className="w-14 h-14 rounded-full bg-tint-success text-forest flex items-center justify-center shadow-2xs">
        {icon || <Sprout size={28} strokeWidth={1.75} />}
      </div>

      {/* Text Hierarchy */}
      <div className="space-y-1 max-w-xs">
        <h4 className="text-section font-bold text-ink leading-snug">
          {title}
        </h4>
        <p className="text-caption text-muted font-normal leading-relaxed">
          {message}
        </p>
      </div>

      {/* Optional Action Button */}
      {actionText && onActionClick && (
        <div className="pt-2">
          <Button variant="primary" size="sm" onClick={onActionClick}>
            {actionText}
          </Button>
        </div>
      )}
    </div>
  );
};
