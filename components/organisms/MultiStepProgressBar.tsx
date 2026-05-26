'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { StepCircle } from '../atoms/StepCircle';

interface MultiStepProgressBarProps {
  steps: string[];
  currentStep: number; // 1-indexed (e.g. 1 or 2)
  className?: string;
}

export const MultiStepProgressBar: React.FC<MultiStepProgressBarProps> = ({
  steps,
  currentStep,
  className,
}) => {
  const totalSteps = steps.length;
  const progressPercent = Math.round(((currentStep - 1) / (totalSteps - 1)) * 100) || 0;

  return (
    <div className={cn('flex flex-col space-y-4 w-full select-none', className)}>
      {/* Connector line based progress steps */}
      <div className="relative flex items-center justify-between w-full">
        {/* Background Track Line */}
        <div className="absolute left-0 top-[15px] h-1 w-full bg-neutral-200 -z-10 rounded-full" />
        
        {/* Active Progress Track Line */}
        <div
          className="absolute left-0 top-[15px] h-1 bg-brand-500 -z-10 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercent}%` }}
        />

        {steps.map((label, index) => {
          const stepNum = index + 1;
          const isCompleted = currentStep > stepNum;
          const isActive = currentStep === stepNum;
          const stepState = isCompleted ? 'completed' : isActive ? 'active' : 'default';

          return (
            <div key={label} className="flex flex-col items-center flex-1 relative group">
              <StepCircle state={stepState} step={stepNum} size="md" />
              
              <span
                className={cn(
                  'mt-2 text-caption font-semibold transition-all duration-300 text-center block max-w-[120px] truncate',
                  isActive ? 'text-brand-500 font-bold scale-105' : isCompleted ? 'text-neutral-700' : 'text-neutral-400'
                )}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Percentage / Step Description Sub-bar */}
      <div className="text-center">
        <span className="text-caption text-neutral-400 font-medium">
          Step {currentStep} of {totalSteps} — {Math.round((currentStep / totalSteps) * 100)}% complete
        </span>
      </div>
    </div>
  );
};
