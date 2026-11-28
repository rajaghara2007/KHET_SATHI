import React from 'react';
import { Check } from 'lucide-react';

export interface StepperProps {
  stages: string[];
  currentStageIndex: number; // 0-based index
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({
  stages,
  currentStageIndex,
  className = '',
}) => {
  return (
    <div className={`w-full py-1 ${className}`}>
      <div className="flex items-center justify-between">
        {stages.map((stage, idx) => {
          const isCompleted = idx < currentStageIndex;
          const isCurrent = idx === currentStageIndex;
          const isFuture = idx > currentStageIndex;

          return (
            <React.Fragment key={stage}>
              {/* Stage Node */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold transition-all duration-200 ${
                    isCompleted
                      ? 'bg-forest text-white'
                      : isCurrent
                      ? 'bg-forest text-white shadow-soft ring-4 ring-tint-success'
                      : 'bg-card border border-[#CBD5E1] text-muted'
                  }`}
                >
                  {isCompleted ? (
                    <Check size={14} strokeWidth={2.5} />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </div>
                <span
                  className={`text-[11px] mt-1 text-center font-medium ${
                    isCurrent
                      ? 'text-forest font-bold'
                      : isCompleted
                      ? 'text-ink font-semibold'
                      : 'text-muted'
                  }`}
                >
                  {stage}
                </span>
              </div>

              {/* Connecting Line (between nodes) */}
              {idx < stages.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-2 -mt-4 transition-all duration-300 ${
                    idx < currentStageIndex ? 'bg-forest' : 'bg-[#CBD5E1]'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
