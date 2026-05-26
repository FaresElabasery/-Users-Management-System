import React from 'react';
import { cn } from '@/lib/utils';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'body-lg' | 'body' | 'body-sm' | 'caption';

interface TypographyProps {
  variant?: TypographyVariant;
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

const defaultElementMap: Record<TypographyVariant, React.ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  'body-lg': 'p',
  body: 'p',
  'body-sm': 'p',
  caption: 'span',
};

const variantClassMap: Record<TypographyVariant, string> = {
  h1: 'text-h1 text-neutral-900',
  h2: 'text-h2 text-neutral-900',
  h3: 'text-h3 text-neutral-800',
  'body-lg': 'text-body-lg text-neutral-700',
  body: 'text-body text-neutral-600',
  'body-sm': 'text-body-sm text-neutral-500',
  caption: 'text-caption text-neutral-400',
};

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  children,
  className,
  as,
}) => {
  const Component = as || defaultElementMap[variant];
  return (
    <Component className={cn(variantClassMap[variant], className)}>
      {children}
    </Component>
  );
};
