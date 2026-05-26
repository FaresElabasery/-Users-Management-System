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
  const progressPct   = Math.round(((currentStep - 1) / (totalSteps - 1)) * 100) || 0;
  const pctComplete   = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className={cn('flex flex-col gap-4 w-full select-none', className)}>
      {/* ── Step circles + connector track ── */}
      <div className="relative flex items-center justify-between w-full">

        {/* Track background */}
        <div className="absolute left-0 top-[18px] h-[3px] w-full bg-slate-200 rounded-full -z-10" />

        {/* Active progress track */}
        <div
          className="absolute left-0 top-[18px] h-[3px] rounded-full -z-10 transition-all duration-700 ease-out"
          style={{
            width: `${progressPct}%`,
            background: 'linear-gradient(90deg, #4a9767 0%, #15803d 100%)',
          }}
        />

        {steps.map((label, idx) => {
          const stepNum     = idx + 1;
          const isCompleted = currentStep > stepNum;
          const isActive    = currentStep === stepNum;
          const stepState   = isCompleted ? 'completed' : isActive ? 'active' : 'default';

          return (
            <div key={label} className="flex flex-col items-center flex-1 relative">
              <StepCircle state={stepState} step={stepNum} size="md" />
              <span
                className={cn(
                  'mt-2 text-xs font-semibold transition-all duration-300 text-center',
                  isActive    && 'text-brand-600 font-bold',
                  isCompleted && 'text-brand-500',
                  !isActive && !isCompleted && 'text-slate-400'
                )}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* ── Progress subtitle ── */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400 font-medium">
          Step {currentStep} of {totalSteps}
        </span>
        <span
          className="font-bold tabular-nums"
          style={{ color: '#15803d' }}
        >
          {pctComplete}% complete
        </span>
      </div>

      {/* ── Thin progress bar ── */}
      <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${pctComplete}%`,
            background: 'linear-gradient(90deg, #89d697 0%, #15803d 100%)',
          }}
        />
      </div>
    </div>
  );
};
