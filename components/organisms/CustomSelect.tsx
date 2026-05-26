'use client';

import React, { useState, useRef, useEffect, useId } from 'react';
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
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearch('');
        setActiveIndex(0);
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

  const openSelect = () => {
    if (!disabled && !isLoading) {
      setIsOpen(true);
      setActiveIndex(0);
    }
  };

  const closeSelect = () => {
    setIsOpen(false);
    setSearch('');
    setActiveIndex(0);
  };

  const handleSelectSingle = (optValue: string) => {
    onChange(optValue);
    closeSelect();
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

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || isLoading) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openSelect();
      setActiveIndex((idx) => Math.min(idx + 1, Math.max(filteredOptions.length - 1, 0)));
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      openSelect();
      setActiveIndex((idx) => Math.max(idx - 1, 0));
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!isOpen) {
        openSelect();
        return;
      }
      const activeOption = filteredOptions[activeIndex];
      if (activeOption) {
        if (mode === 'single') {
          handleSelectSingle(activeOption.value);
        } else {
          handleSelectMulti(activeOption.value);
        }
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      closeSelect();
    }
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
      return <span className="text-slate-400 text-body-sm">{placeholder}</span>;
    }
    return (
      <div className="flex flex-wrap gap-1.5 py-0.5 max-w-[90%]">
        {currentValues.map((val) => {
          const opt = options.find((o) => o.value === val);
          if (!opt) return null;
          return (
            <span
              key={val}
              className="inline-flex items-center gap-1 rounded-md bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-600 transition-all"
            >
              <span>{opt.label}</span>
              <button
                type="button"
                aria-label={`Remove ${opt.label}`}
                onClick={(e) => handleRemovePill(e, val)}
                className="shrink-0 cursor-pointer rounded-full p-0.5 transition-colors hover:bg-primary-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-200"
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
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={isOpen ? listboxId : undefined}
        data-invalid={error || undefined}
        disabled={disabled || isLoading}
        onClick={() => {
          setIsOpen((open) => !open);
          setActiveIndex(0);
        }}
        onKeyDown={handleKeyDown}
        className={cn(
          'w-full rounded-lg border border-slate-300 bg-white text-slate-800 outline-none',
          'flex min-h-12 cursor-pointer items-center justify-between transition-all duration-200',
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
          <span className={cn('truncate text-body-sm flex items-center gap-2', !value && 'text-slate-400')}>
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
              aria-label="Clear selection"
              onClick={handleClearAll}
              className="rounded p-0.5 transition-colors hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-200"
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
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl animate-slideUp">
          {/* Search box if enabled */}
          {searchable && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 border-b border-slate-100 bg-slate-50">
              <Icon name="Search" size={14} className="text-slate-400 shrink-0" />
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search..."
                className="w-full border-none bg-transparent text-caption text-slate-700 outline-none placeholder:text-slate-400"
              />
              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearch('');
                    setActiveIndex(0);
                  }}
                  className="shrink-0 text-slate-400 transition-colors hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-200"
                >
                  <Icon name="X" size={12} />
                </button>
              )}
            </div>
          )}

          {/* Options list */}
          <ul
            id={listboxId}
            role="listbox"
            aria-multiselectable={mode === 'multi' || undefined}
            className="max-h-56 overflow-y-auto py-1"
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt, index) => {
                const checked = isSelected(opt.value);
                return (
                  <li key={opt.value} role="option" aria-selected={checked}>
                    <button
                      type="button"
                      onClick={() => (mode === 'single' ? handleSelectSingle(opt.value) : handleSelectMulti(opt.value))}
                      className={cn(
                        'w-full text-left px-4 py-2.5 text-caption flex items-center justify-between transition-all duration-100 cursor-pointer',
                        'hover:bg-primary-50/50',
                        index === activeIndex && 'bg-slate-50',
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
