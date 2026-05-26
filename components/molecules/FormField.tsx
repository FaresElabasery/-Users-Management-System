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
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  required = false,
  error,
  helperText,
  className,
  children,
  id,
}) => {
  return (
    <div className={cn('flex flex-col space-y-1.5 w-full', className)}>
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="text-body-sm font-semibold text-neutral-700 select-none"
        >
          {label}
          {required && <span className="ml-1 text-error">*</span>}
        </label>
      </div>

      <div className="relative flex flex-col">{children}</div>

      {error ? (
        <span className="text-caption text-error font-medium animate-fadeIn">
          {error}
        </span>
      ) : helperText ? (
        <span className="text-caption text-neutral-400">
          {helperText}
        </span>
      ) : null}
    </div>
  );
};
