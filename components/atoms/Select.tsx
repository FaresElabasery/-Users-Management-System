import React from 'react';
import { cn } from '@/lib/utils';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error = false, disabled, children, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <select
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full bg-white text-slate-800 px-4 py-3 pr-10 text-body-sm rounded-xl border border-slate-200',
            'outline-none transition-all duration-200 appearance-none cursor-pointer',
            'hover:border-slate-300',
            'focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:shadow-sm',
            error && 'border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100',
            disabled && 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed opacity-70',
            className
          )}
          {...props}
        >
          {children}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    );
  }
);

Select.displayName = 'Select';
