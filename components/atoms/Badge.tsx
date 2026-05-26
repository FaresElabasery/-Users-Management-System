import React from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'active' | 'inactive' | 'pending' | 'verified';

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  active: 'bg-green-50 text-active border-green-200/50',
  inactive: 'bg-red-50 text-inactive border-red-200/50',
  pending: 'bg-amber-50 text-pending border-amber-200/50',
  verified: 'bg-brand-50 text-brand-500 border-brand-200/50',
};

export const Badge: React.FC<BadgeProps> = ({ variant, children, className }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-caption font-semibold border transition-all duration-200',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
