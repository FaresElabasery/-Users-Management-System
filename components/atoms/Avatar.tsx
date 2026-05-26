import React, { useState } from 'react';
import { cn, getInitials } from '@/lib/utils';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClassMap = {
  sm: 'h-8 w-8 text-caption',
  md: 'h-10 w-10 text-body font-medium',
  lg: 'h-16 w-16 text-h3 font-bold',
};

// Harmonic colored backgrounds for avatar initials fallback
const bgColors = [
  'bg-indigo-100 text-indigo-700',
  'bg-blue-100 text-blue-700',
  'bg-emerald-100 text-emerald-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
  'bg-purple-100 text-purple-700',
];

const getHashColorClass = (name: string) => {
  if (!name) return bgColors[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % bgColors.length;
  return bgColors[index];
};

export const Avatar: React.FC<AvatarProps> = ({ src, name, size = 'md', className }) => {
  const [imageError, setImageError] = useState(false);
  const initials = getInitials(name);
  const showFallback = !src || imageError;
  const colorClass = getHashColorClass(name);

  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center rounded-full overflow-hidden border border-neutral-100 shadow-inner select-none',
        sizeClassMap[size],
        showFallback ? colorClass : 'bg-neutral-50',
        className
      )}
    >
      {!showFallback ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={name}
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};
