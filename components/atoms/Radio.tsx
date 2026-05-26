import React from 'react';
import { cn } from '@/lib/utils';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  error?: boolean;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, checked, onChange, error = false, disabled, id, name, ...props }, ref) => {
    const radioId = id || `radio-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="flex items-center space-x-2">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            ref={ref}
            id={radioId}
            name={name}
            checked={checked}
            disabled={disabled}
            onChange={(e) => onChange?.(e.target.checked)}
            className={cn(
              'h-5 w-5 rounded-full border border-neutral-300 bg-white text-brand-500 transition-all duration-200 cursor-pointer appearance-none outline-none',
              'focus:ring-2 focus:ring-brand-100 focus:border-brand-500',
              checked && 'border-brand-500 bg-white',
              error && 'border-error focus:ring-error-light/50',
              disabled && 'bg-neutral-100 border-neutral-200 cursor-not-allowed checked:border-neutral-300',
              className
            )}
            {...props}
          />
          {checked && (
            <div
              className={cn(
                'absolute h-2.5 w-2.5 rounded-full bg-brand-500 pointer-events-none',
                disabled && 'bg-neutral-400'
              )}
            />
          )}
        </div>
        {label && (
          <label
            htmlFor={radioId}
            className={cn(
              'text-body-sm font-medium text-neutral-700 select-none cursor-pointer',
              disabled && 'text-neutral-400 cursor-not-allowed'
            )}
          >
            {label}
          </label>
        )}
      </div>
    );
  }
);

Radio.displayName = 'Radio';
