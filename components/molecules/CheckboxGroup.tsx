import React from 'react';
import { cn } from '@/lib/utils';
import { Checkbox } from '../atoms/Checkbox';

interface CheckboxOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface CheckboxGroupProps {
  label: string;
  options: CheckboxOption[];
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
  helperText?: string;
  className?: string;
  required?: boolean;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  options,
  value,
  onChange,
  error,
  helperText,
  className,
  required = false,
}) => {
  const handleCheckboxChange = (optionValue: string, checked: boolean) => {
    if (checked) {
      onChange([...value, optionValue]);
    } else {
      onChange(value.filter((val) => val !== optionValue));
    }
  };

  return (
    <div className={cn('flex flex-col space-y-2 w-full', className)}>
      <span className="text-body-sm font-semibold text-neutral-700">
        {label}
        {required && <span className="ml-1 text-error">*</span>}
      </span>
      
      <div className="flex flex-col space-y-2 pl-1">
        {options.map((opt) => (
          <Checkbox
            key={opt.value}
            label={opt.label}
            checked={value.includes(opt.value)}
            disabled={opt.disabled}
            onChange={(checked) => handleCheckboxChange(opt.value, checked)}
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
