import React from 'react';
import { cn } from '@/lib/utils';
import { Spinner } from './Spinner';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'accent' | 'disabled';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600 focus-visible:ring-brand-500 active:scale-[0.98] shadow-sm',
  secondary: 'bg-transparent border border-brand-500 text-brand-500 hover:bg-brand-50/50 focus-visible:ring-brand-500 active:scale-[0.98]',
  ghost: 'bg-transparent text-neutral-600 hover:bg-neutral-100 focus-visible:ring-neutral-400 active:scale-[0.98]',
  accent: 'bg-error text-white hover:bg-opacity-90 focus-visible:ring-error active:scale-[0.98] shadow-sm',
  disabled: 'bg-neutral-200 text-neutral-400 cursor-not-allowed shadow-none',
};

const sizeClassMap: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-body-sm rounded-md',
  md: 'px-4 py-2 text-body rounded-lg',
  lg: 'px-6 py-3 text-body-lg rounded-xl',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  ...props
}) => {
  const isButtonDisabled = disabled || variant === 'disabled' || isLoading;
  const currentVariant = isButtonDisabled && variant !== 'disabled' && !isLoading ? 'disabled' : variant;

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        sizeClassMap[size],
        variantClassMap[currentVariant],
        className
      )}
      disabled={isButtonDisabled}
      {...props}
    >
      {isLoading ? (
        <Spinner size="sm" className="mr-2 text-current" />
      ) : leftIcon ? (
        <span className="mr-2 flex items-center">{leftIcon}</span>
      ) : null}
      
      {children}
      
      {!isLoading && rightIcon ? (
        <span className="ml-2 flex items-center">{rightIcon}</span>
      ) : null}
    </button>
  );
};
