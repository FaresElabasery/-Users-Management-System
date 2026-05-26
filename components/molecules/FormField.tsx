import React from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  className?: string;
  children: React.ReactNode;
  id?: string;
  hint?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  required = false,
  error,
  helperText,
  className,
  children,
  id,
  hint,
}) => {
  return (
    <div className={cn('flex flex-col space-y-1.5 w-full', className)}>
      {/* Label row */}
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="text-xs font-semibold text-slate-600 uppercase tracking-wide select-none"
        >
          {label}
          {required && <span className="ml-1 text-red-400 font-bold">*</span>}
        </label>
        {hint && (
          <span className="text-xs text-slate-400 font-normal italic">{hint}</span>
        )}
      </div>

      {/* Input slot */}
      <div className="relative flex flex-col">{children}</div>

      {/* Feedback */}
      {error ? (
        <span className="flex items-center gap-1 text-xs text-red-500 font-medium animate-fadeIn">
          <svg className="w-3 h-3 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-slate-400 font-normal">{helperText}</span>
      ) : null}
    </div>
  );
};
