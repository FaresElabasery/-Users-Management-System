import React from 'react';
import { cn } from '@/lib/utils';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  error?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, checked, onChange, error = false, disabled, id, ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="flex items-center space-x-2">
        <div className="relative flex items-center">
          <input
            type="checkbox"
            ref={ref}
            id={checkboxId}
            checked={checked}
            disabled={disabled}
            onChange={(e) => onChange?.(e.target.checked)}
            className={cn(
              'h-5 w-5 rounded border border-neutral-300 bg-white text-brand-500 transition-all duration-200 cursor-pointer appearance-none outline-none',
              'focus:ring-2 focus:ring-brand-100 focus:border-brand-500',
              checked && 'border-brand-500 bg-brand-500 text-white',
              error && 'border-error focus:ring-error-light/50',
              disabled && 'bg-neutral-100 border-neutral-200 cursor-not-allowed checked:bg-neutral-300 checked:border-neutral-300',
              className
            )}
            {...props}
          />
          {checked && (
            <svg
              className="absolute left-1 top-1 h-3 w-3 pointer-events-none text-white stroke-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
          )}
        </div>
        {label && (
          <label
            htmlFor={checkboxId}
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

Checkbox.displayName = 'Checkbox';
