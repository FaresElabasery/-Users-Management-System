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
  sm: 'h-6 w-6 text-caption border-2',
  md: 'h-8 w-8 text-body-sm font-semibold border-2',
  lg: 'h-10 w-10 text-body font-bold border-2',
};

const stateStyles: Record<StepState, string> = {
  default: 'border-neutral-300 bg-white text-neutral-500',
  active: 'border-brand-500 bg-brand-500 text-white ring-4 ring-brand-100',
  completed: 'border-brand-500 bg-brand-500 text-white',
};

export const StepCircle: React.FC<StepCircleProps> = ({
  state = 'default',
  step,
  size = 'md',
  className,
}) => {
  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full transition-all duration-300',
        sizeClassMap[size],
        stateStyles[state],
        className
      )}
    >
      {state === 'completed' ? (
        <Icon name="Check" size={size === 'sm' ? 12 : size === 'md' ? 16 : 20} className="stroke-[3]" />
      ) : (
        <span>{step}</span>
      )}
    </div>
  );
};
