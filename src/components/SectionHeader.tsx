import React from 'react';

export interface SectionHeaderProps {
  title: string;
  actionText?: string;
  onActionClick?: () => void;
  actionNode?: React.ReactNode;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  actionText,
  onActionClick,
  actionNode,
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-between mb-2.5 px-0.5 select-none ${className}`}>
      <h3 className="text-section font-semibold text-ink tracking-tight">
        {title}
      </h3>

      {actionNode ? (
        actionNode
      ) : actionText ? (
        <button
          type="button"
          onClick={onActionClick}
          className="text-caption font-semibold text-green hover:underline active:scale-95 transition-all cursor-pointer"
        >
          {actionText}
        </button>
      ) : null}
    </div>
  );
};
