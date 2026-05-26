import React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error = false, disabled, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        disabled={disabled}
        className={cn(
          'w-full bg-white px-3 py-2 text-body rounded-lg border border-neutral-200 outline-none transition-all duration-200 min-h-[80px]',
          'placeholder:text-neutral-400',
          'focus:border-brand-500 focus:ring-2 focus:ring-brand-100',
          error && 'border-error focus:border-error focus:ring-error-light/50',
          disabled && 'bg-neutral-50 border-neutral-200 text-neutral-400 cursor-not-allowed',
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = 'Textarea';
