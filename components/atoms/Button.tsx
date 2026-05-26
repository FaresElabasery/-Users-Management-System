import React from 'react';
import { cn } from '@/lib/utils';
import { Spinner } from './Spinner';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'accent' | 'disabled' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary:
    'text-white shadow-md hover:shadow-lg active:scale-[0.97] focus-visible:ring-brand-500 hover:-translate-y-0.5',
  secondary:
    'bg-transparent border-2 border-brand-500 text-brand-600 hover:bg-brand-50 focus-visible:ring-brand-500 active:scale-[0.97]',
  ghost:
    'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-800 focus-visible:ring-slate-400 active:scale-[0.97]',
  accent:
    'text-white shadow-md hover:shadow-lg active:scale-[0.97] focus-visible:ring-accent-500 hover:-translate-y-0.5',
  danger:
    'bg-red-500 text-white shadow-md hover:bg-red-600 focus-visible:ring-red-500 active:scale-[0.97]',
  disabled: 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none',
};

const sizeClassMap: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-7 py-3 text-base rounded-xl gap-2',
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
  style,
  ...props
}) => {
  const isButtonDisabled = disabled || variant === 'disabled' || isLoading;
  const resolvedVariant = isButtonDisabled && variant !== 'disabled' && !isLoading ? 'disabled' : variant;

  // Gradient styles applied inline to avoid Tailwind purging dynamic gradient classes
  const gradientStyle: React.CSSProperties =
    resolvedVariant === 'primary'
      ? { background: 'linear-gradient(135deg, #4a9767 0%, #15803d 100%)', ...style }
      : resolvedVariant === 'accent'
      ? { background: 'linear-gradient(135deg, #e67e22 0%, #cc6a1e 100%)', ...style }
      : style ?? {};

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all duration-200',
        'outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        sizeClassMap[size],
        variantClassMap[resolvedVariant],
        className
      )}
      style={gradientStyle}
      disabled={isButtonDisabled}
      {...props}
    >
      {isLoading ? (
        <Spinner size="sm" className="text-current" />
      ) : leftIcon ? (
        <span className="flex items-center">{leftIcon}</span>
      ) : null}

      <span>{children}</span>

      {!isLoading && rightIcon ? (
        <span className="flex items-center">{rightIcon}</span>
      ) : null}
    </button>
  );
};
