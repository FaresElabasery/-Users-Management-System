import React from 'react';
import { cn } from '@/lib/utils';
import { Radio } from '../atoms/Radio';

interface RadioOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  label: string;
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  helperText?: string;
  className?: string;
  required?: boolean;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  name,
  options,
  value,
  onChange,
  error,
  helperText,
  className,
  required = false,
}) => {
  return (
    <div className={cn('flex flex-col space-y-2 w-full', className)}>
      <span className="text-body-sm font-semibold text-neutral-700">
        {label}
        {required && <span className="ml-1 text-error">*</span>}
      </span>
      
      <div className="flex flex-col space-y-2 pl-1">
        {options.map((opt) => (
          <Radio
            key={opt.value}
            label={opt.label}
            name={name}
            checked={value === opt.value}
            disabled={opt.disabled}
            onChange={(checked) => checked && onChange(opt.value)}
            error={!!error}
          />
        ))}
      </div>

      {error ? (
        <span className="text-caption text-error font-medium">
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
