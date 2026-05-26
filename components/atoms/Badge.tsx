import React from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'active' | 'inactive' | 'pending' | 'verified';

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  active:   'bg-green-50 text-green-700 border-green-200/60 ring-1 ring-green-200/40',
  inactive: 'bg-red-50 text-red-600 border-red-200/60 ring-1 ring-red-200/40',
  pending:  'bg-amber-50 text-amber-700 border-amber-200/60 ring-1 ring-amber-200/40',
  verified: 'bg-violet-50 text-violet-700 border-violet-200/60 ring-1 ring-violet-200/40',
};

const dotStyles: Record<BadgeVariant, string> = {
  active:   'bg-green-500',
  inactive: 'bg-red-500',
  pending:  'bg-amber-400',
  verified: 'bg-violet-500',
};

export const Badge: React.FC<BadgeProps> = ({ variant, children, className }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-all duration-200',
        variantStyles[variant],
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full flex-shrink-0', dotStyles[variant])} />
      {children}
    </span>
  );
};
