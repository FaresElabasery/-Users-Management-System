import React from 'react';
import { cn } from '@/lib/utils';
import { Icon } from './Icon';

type StepState = 'default' | 'active' | 'completed';
type StepCircleSize = 'sm' | 'md' | 'lg';

interface StepCircleProps {
  state?: StepState;
  step: number;
  size?: StepCircleSize;
  className?: string;
}

const sizeClassMap: Record<StepCircleSize, string> = {
  sm: 'h-6 w-6 text-xs',
  md: 'h-9 w-9 text-sm font-bold',
  lg: 'h-11 w-11 text-base font-bold',
};

export const StepCircle: React.FC<StepCircleProps> = ({
  state = 'default',
  step,
  size = 'md',
  className,
}) => {
  const isActive    = state === 'active';
  const isCompleted = state === 'completed';
  const isDefault   = state === 'default';

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full transition-all duration-400',
        sizeClassMap[size],
        isDefault   && 'border-2 border-slate-200 bg-white text-slate-400',
        isActive    && 'border-2 border-brand-500 bg-brand-500 text-white animate-pulse-ring',
        isCompleted && 'border-2 border-brand-600 text-white',
        className
      )}
      style={
        isCompleted
          ? { background: 'linear-gradient(135deg, #4a9767 0%, #0e6a32 100%)' }
          : isActive
          ? { background: 'linear-gradient(135deg, #4a9767 0%, #15803d 100%)', borderColor: '#4a9767' }
          : undefined
      }
    >
      {isCompleted ? (
        <Icon
          name="Check"
          size={size === 'sm' ? 11 : size === 'md' ? 15 : 18}
          className="stroke-[3] animate-checkPop"
        />
      ) : (
        <span>{step}</span>
      )}
    </div>
  );
};
