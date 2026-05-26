import React from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  label: string;
  subLabel?: string;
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
  subLabel,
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
          className={cn(
            'text-xs font-semibold select-none transition-colors duration-200',
            error ? 'text-red-500' : 'text-slate-600'
          )}
        >
          {label}
          {required && <span className="ml-1 text-red-400 font-bold">*</span>}
          {subLabel && <span className="ml-1.5 text-slate-400 font-normal text-[11px] normal-case">{subLabel}</span>}
        </label>
        {hint && (
          <span className="text-xs text-slate-400 font-normal italic">{hint}</span>
        )}
      </div>

      {/* Input slot */}
      <div className="relative flex flex-col">{children}</div>

      {/* Feedback */}
      {error ? (
        <span className="text-xs text-red-500 font-medium animate-fadeIn">
          {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-slate-400 font-normal">{helperText}</span>
      ) : null}
    </div>
  );
};
