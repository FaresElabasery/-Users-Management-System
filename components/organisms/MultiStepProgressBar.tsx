'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { StepCircle } from '../atoms/StepCircle';

interface MultiStepProgressBarProps {
  steps: string[];
  currentStep: number; // 1-indexed
  className?: string;
}

export const MultiStepProgressBar: React.FC<MultiStepProgressBarProps> = ({
  steps,
  currentStep,
  className,
}) => {
  const totalSteps    = steps.length;
  const pctComplete   = Math.floor((currentStep / totalSteps) * 100);

  return (
    <div className={cn('flex flex-col items-center w-full select-none', className)}>
      {/* ── Stepper Row with circles and connecting lines ── */}
      <div className="flex items-center justify-between w-full pb-8 relative">
        {steps.map((label, idx) => {
          const stepNum     = idx + 1;
          const isCompleted = currentStep > stepNum;
          const isActive    = currentStep === stepNum;
          const stepState   = isCompleted ? 'completed' : isActive ? 'active' : 'default';

          return (
            <React.Fragment key={label}>
              {/* Step item */}
              <div className="flex flex-col items-center relative">
                {/* Circle */}
                <StepCircle state={stepState} step={stepNum} size="md" />

                {/* Label below the circle */}
                <span
                  className={cn(
                    'absolute top-10 whitespace-nowrap text-xs font-semibold transition-all duration-300 text-center',
                    isActive    && 'text-primary-600 font-bold',
                    isCompleted && 'text-slate-700',
                    !isActive && !isCompleted && 'text-slate-400'
                  )}
                >
                  {label}
                </span>
              </div>

              {/* Connecting Line (except for last step) */}
              {idx < totalSteps - 1 && (
                <div
                  className={cn(
                    'flex-1 h-[2px] mx-4 transition-all duration-500 rounded-full',
                    currentStep > stepNum ? 'bg-primary-600 h-[3px]' : 'bg-slate-200'
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* ── Centered Description and Percentage below ── */}
      <div className="text-xs font-semibold text-slate-500 mt-2 text-center">
        Step {currentStep} of {totalSteps} - {pctComplete}% complete
      </div>
    </div>
  );
};
