import React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  leftIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', error = false, disabled, leftIcon, ...props }, ref) => {
    return (
      <div className="relative w-full">
        {leftIcon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
            {leftIcon}
          </div>
        )}
        <input
          type={type}
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full bg-white text-slate-800 rounded-xl border border-slate-200 outline-none transition-all duration-200',
            'placeholder:text-slate-300 text-body-sm',
            leftIcon ? 'pl-10 pr-4 py-3' : 'px-4 py-3',
            'focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:shadow-sm',
            'hover:border-slate-300',
            error && 'border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100',
            disabled && 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed opacity-70',
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = 'Input';
