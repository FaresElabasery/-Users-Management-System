import React from 'react';
import * as Icons from 'lucide-react';

export type IconName = keyof typeof Icons;

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  color?: string;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 20,
  className,
  color,
}) => {
  const LucideIcon = Icons[name] as React.ComponentType<{
    size?: number;
    className?: string;
    color?: string;
  }>;

  if (!LucideIcon) {
    console.warn(`Icon "${name}" does not exist in lucide-react.`);
    return null;
  }

  return <LucideIcon size={size} className={className} color={color} />;
};
