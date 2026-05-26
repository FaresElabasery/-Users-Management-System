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
  mode?: 'single' | 'multi';
  options: SelectOption[];
  value: string | string[]; // string for single, string[] for multi
  onChange: (value: string | string[]) => void;
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  searchable?: boolean;
  maxSelections?: number;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  mode = 'single',
  options = [],
  value,
  onChange,
  placeholder = 'Select option...',
  error = false,
  disabled = false,
  isLoading = false,
  leftIcon,
  searchable = false,
  maxSelections = 5,
}) => {
  const [isOpen, setIsOpen]   = useState(false);
  const [search, setSearch]   = useState('');
  const containerRef          = useRef<HTMLDivElement>(null);
  const searchRef             = useRef<HTMLInputElement>(null);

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
    if (isOpen && searchable) {
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [isOpen, searchable]);

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectSingle = (optValue: string) => {
    onChange(optValue);
    setIsOpen(false);
    setSearch('');
  };

  const handleSelectMulti = (optValue: string) => {
    const currentValues = Array.isArray(value) ? value : [];
    if (currentValues.includes(optValue)) {
      onChange(currentValues.filter((v) => v !== optValue));
    } else {
      if (currentValues.length < maxSelections) {
        onChange([...currentValues, optValue]);
      }
    }
  };

  const handleRemovePill = (e: React.MouseEvent, optValue: string) => {
    e.stopPropagation();
    const currentValues = Array.isArray(value) ? value : [];
    onChange(currentValues.filter((v) => v !== optValue));
  };

  const handleClearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(mode === 'single' ? '' : []);
  };

  const isSelected = (optValue: string) => {
    if (mode === 'multi') {
      return Array.isArray(value) && value.includes(optValue);
    }
    return value === optValue;
  };

  const renderPills = () => {
    const currentValues = Array.isArray(value) ? value : [];
    if (currentValues.length === 0) {
      return <span className="text-slate-300 text-body-sm">{placeholder}</span>;
    }
    return (
      <div className="flex flex-wrap gap-1.5 py-0.5 max-w-[90%]">
        {currentValues.map((val) => {
          const opt = options.find((o) => o.value === val);
          if (!opt) return null;
          return (
            <span
              key={val}
              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg transition-all"
              style={{ background: '#e3f8e7', color: '#15803d' }}
            >
              <span>{opt.label}</span>
              <button
                type="button"
                onClick={(e) => handleRemovePill(e, val)}
                className="hover:bg-primary-100/50 rounded-full p-0.5 transition-colors cursor-pointer shrink-0"
              >
                <Icon name="X" size={10} />
              </button>
            </span>
          );
        })}
      </div>
    );
  };

  const hasSelection = mode === 'single' ? !!value : Array.isArray(value) && value.length > 0;

  return (
    <div ref={containerRef} className="relative w-full">
      {/* ── Trigger button ── */}
      <button
        type="button"
        disabled={disabled || isLoading}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full bg-white text-slate-800 rounded-xl border border-slate-200 outline-none',
          'flex items-center justify-between transition-all duration-200 cursor-pointer min-h-[48px]',
          'hover:border-slate-300',
          'focus:border-primary-600 focus:ring-2 focus:ring-primary-100 focus:shadow-sm',
          leftIcon ? 'pl-10 pr-4 py-2' : 'px-4 py-2',
          isOpen && 'border-primary-600 ring-2 ring-primary-100 shadow-sm',
          error && 'border-red-400 focus:border-red-400 focus:ring-red-100',
          (disabled || isLoading) && 'bg-slate-50 opacity-70 cursor-not-allowed'
        )}
      >
        {/* Left icon slot */}
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 text-slate-400 flex items-center">
            {leftIcon}
          </span>
        )}

        {mode === 'multi' ? (
          renderPills()
        ) : (
          <span className={cn('truncate text-body-sm flex items-center gap-2', !value && 'text-slate-300')}>
            {value ? (
              <>
                {options.find((o) => o.value === value)?.flag && (
                  <span>{options.find((o) => o.value === value)?.flag}</span>
                )}
                <span>{options.find((o) => o.value === value)?.label || placeholder}</span>
              </>
            ) : (
              placeholder
            )}
          </span>
        )}

        <span className="ml-2 flex shrink-0 items-center gap-1.5 text-slate-400">
          {hasSelection && !disabled && (
            <button
              type="button"
              onClick={handleClearAll}
              className="hover:text-slate-600 p-0.5 rounded transition-colors"
            >
              <Icon name="X" size={14} />
            </button>
          )}
          {isLoading ? (
            <Spinner size="sm" />
          ) : (
            <Icon
              name="ChevronDown"
              size={16}
              className={cn('transition-transform duration-200', isOpen && 'rotate-180 text-primary-600')}
            />
          )}
        </span>
      </button>

      {/* ── Dropdown panel ── */}
      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden animate-slideUp">
          {/* Search box if enabled */}
          {searchable && (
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
          )}

          {/* Options list */}
          <ul className="max-h-56 overflow-y-auto py-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const checked = isSelected(opt.value);
                return (
                  <li key={opt.value}>
                    <button
                      type="button"
                      onClick={() => (mode === 'single' ? handleSelectSingle(opt.value) : handleSelectMulti(opt.value))}
                      className={cn(
                        'w-full text-left px-4 py-2.5 text-xs flex items-center justify-between transition-all duration-100 cursor-pointer',
                        'hover:bg-primary-50/50',
                        checked
                          ? 'bg-primary-50 text-primary-700 font-semibold'
                          : 'text-slate-700'
                      )}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        {mode === 'multi' ? (
                          <span
                            className={cn(
                              'h-4 w-4 rounded flex items-center justify-center transition-all border',
                              checked
                                ? 'bg-primary-600 border-primary-600 text-white'
                                : 'border-slate-300 bg-white'
                            )}
                          >
                            {checked && <Icon name="Check" size={10} className="stroke-[3]" />}
                          </span>
                        ) : opt.flag ? (
                          <span className="text-base leading-none">{opt.flag}</span>
                        ) : null}
                        <span>{opt.label}</span>
                      </span>
                      {mode === 'single' && checked && (
                        <Icon name="Check" size={14} className="text-primary-600 shrink-0 stroke-[2.5]" />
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
