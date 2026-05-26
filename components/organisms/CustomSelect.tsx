'use client';

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Icon } from '../atoms/Icon';
import { Spinner } from '../atoms/Spinner';

export interface SelectOption {
  value: string;
  label: string;
  flag?: string;
}

interface CustomSelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  options = [],
  value,
  onChange,
  placeholder = 'Select option...',
  error = false,
  disabled = false,
  isLoading = false,
  leftIcon,
}) => {
  const [isOpen, setIsOpen]   = useState(false);
  const [search, setSearch]   = useState('');
  const containerRef          = useRef<HTMLDivElement>(null);
  const searchRef             = useRef<HTMLInputElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Auto-focus search when open
  useEffect(() => {
    if (isOpen) setTimeout(() => searchRef.current?.focus(), 50);
  }, [isOpen]);

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (optValue: string) => {
    onChange(optValue);
    setIsOpen(false);
    setSearch('');
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {/* ── Trigger button ── */}
      <button
        type="button"
        disabled={disabled || isLoading}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full bg-white text-slate-800 rounded-xl border border-slate-200 outline-none',
          'flex items-center justify-between transition-all duration-200 cursor-pointer',
          'hover:border-slate-300',
          'focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:shadow-sm',
          leftIcon ? 'pl-10 pr-4 py-3' : 'px-4 py-3',
          isOpen && 'border-brand-500 ring-2 ring-brand-100 shadow-sm',
          error && 'border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-100',
          (disabled || isLoading) && 'bg-slate-50 opacity-70 cursor-not-allowed'
        )}
      >
        {/* Left icon slot */}
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 text-slate-400 flex items-center">
            {leftIcon}
          </span>
        )}

        <span className={cn('truncate text-body-sm flex items-center gap-2', !selectedOption && 'text-slate-300')}>
          {selectedOption ? (
            <>
              {selectedOption.flag && <span>{selectedOption.flag}</span>}
              <span>{selectedOption.label}</span>
            </>
          ) : (
            placeholder
          )}
        </span>

        <span className="ml-2 flex shrink-0 items-center text-slate-400">
          {isLoading ? (
            <Spinner size="sm" />
          ) : (
            <Icon
              name={isOpen ? 'ChevronUp' : 'ChevronDown'}
              size={16}
              className={cn('transition-transform duration-200', isOpen && 'rotate-180 text-brand-500')}
            />
          )}
        </span>
      </button>

      {/* ── Dropdown panel ── */}
      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden animate-slideUp">
          {/* Search */}
          <div className="flex items-center gap-2 px-3.5 py-2.5 border-b border-slate-100 bg-slate-50">
            <Icon name="Search" size={14} className="text-slate-400 shrink-0" />
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full text-xs outline-none border-none bg-transparent placeholder:text-slate-400 text-slate-700"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="text-slate-400 hover:text-slate-600 transition-colors shrink-0"
              >
                <Icon name="X" size={12} />
              </button>
            )}
          </div>

          {/* Options list */}
          <ul className="max-h-56 overflow-y-auto py-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <li key={opt.value}>
                    <button
                      type="button"
                      onClick={() => handleSelect(opt.value)}
                      className={cn(
                        'w-full text-left px-4 py-2.5 text-xs flex items-center justify-between transition-all duration-100',
                        'hover:bg-brand-50',
                        isSelected
                          ? 'bg-brand-50 text-brand-700 font-semibold'
                          : 'text-slate-700'
                      )}
                    >
                      <span className="flex items-center gap-2 truncate">
                        {opt.flag && <span className="text-base leading-none">{opt.flag}</span>}
                        <span>{opt.label}</span>
                      </span>
                      {isSelected && (
                        <Icon name="Check" size={14} className="text-brand-500 shrink-0 stroke-[2.5]" />
                      )}
                    </button>
                  </li>
                );
              })
            ) : (
              <li className="px-4 py-5 text-center text-xs text-slate-400">
                No matching results found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
