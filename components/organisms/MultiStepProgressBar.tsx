'use client';

import { cn } from '@/lib/utils';
import React from 'react';
import { StepCircle } from '../atoms/StepCircle';

export interface MultiStepProgressBarProps {
  steps: string[];
  currentStep: number;
  className?: string;
  showProgressText?: boolean;
}

export const MultiStepProgressBar: React.FC<MultiStepProgressBarProps> = ({
  steps,
  currentStep,
  className,
  showProgressText = true,
}) => {
  const totalSteps = steps.length;
  const pctComplete = Math.floor((currentStep / totalSteps) * 100);

  return (
    <div className={cn('flex w-full flex-col items-center select-none', className)}>
      <div className="relative flex w-full items-start justify-between pb-5">
        {steps.map((label, idx) => {
          const stepNum = idx + 1;
          const isCompleted = currentStep > stepNum;
          const isActive = currentStep === stepNum;
          const stepState = isCompleted ? 'completed' : isActive ? 'active' : 'default';

          return (
            <React.Fragment key={label}>
              <div className="relative z-10 flex min-w-12 flex-col items-center">
                <StepCircle state={stepState} step={stepNum} size="sm" />

                <span
                  className={cn(
                    'absolute top-7 whitespace-nowrap text-center text-caption font-medium text-sm transition-colors duration-300',
                    isActive && 'text-primary-600',
                    isCompleted && 'text-primary-700',
                    !isActive && !isCompleted && 'text-slate-500'
                  )}
                >
                  {label}
                </span>
              </div>

              {idx < totalSteps - 1 && (
                <div
                  className={cn(
                    'mt-3 h-px flex-1 rounded-full transition-colors duration-500',
                    currentStep > stepNum ? 'bg-primary-600' : 'bg-slate-300'
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {showProgressText && (
        <div className="mt-2 text-center text-caption font-semibold text-slate-500">
          Step {currentStep} of {totalSteps} - {pctComplete}% complete
        </div>
      )}
    </div>
  );
};
