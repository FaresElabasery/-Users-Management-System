'use client';

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Icon } from '../atoms/Icon';
import { Spinner } from '../atoms/Spinner';

export interface SelectOption {
  value: string;
  label: string;
  flag?: string; // Optional emoji flag or icon prefix
}

interface CustomSelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  options = [],
  value,
  onChange,
  placeholder = 'Select option...',
  error = false,
  disabled = false,
  isLoading = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Filter options based on search query
  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    setSearch('');
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Target Trigger Box */}
      <button
        type="button"
        disabled={disabled || isLoading}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full bg-white px-3 py-2 text-left text-body rounded-lg border border-neutral-200 outline-none flex items-center justify-between transition-all duration-200 cursor-pointer',
          'focus:border-brand-500 focus:ring-2 focus:ring-brand-100',
          error && 'border-error focus:border-error focus:ring-error-light/50',
          (disabled || isLoading) && 'bg-neutral-50 border-neutral-200 text-neutral-400 cursor-not-allowed',
        )}
      >
        <span className={cn('truncate block', !selectedOption && 'text-neutral-400')}>
          {selectedOption ? (
            <span className="flex items-center gap-2">
              {selectedOption.flag && <span className="text-body">{selectedOption.flag}</span>}
              <span>{selectedOption.label}</span>
            </span>
          ) : (
            placeholder
          )}
        </span>
        
        <span className="ml-2 flex shrink-0 items-center text-neutral-500">
          {isLoading ? (
            <Spinner size="sm" />
          ) : (
            <Icon name={isOpen ? 'ChevronUp' : 'ChevronDown'} size={18} />
          )}
        </span>
      </button>

      {/* Popover Dropdown Overlay */}
      {isOpen && (
        <div className="absolute z-50 mt-1.5 w-full bg-white rounded-lg border border-neutral-200 shadow-lg outline-none overflow-hidden animate-fadeIn duration-200">
          {/* Search Box */}
          <div className="flex items-center px-3 py-2 border-b border-neutral-100">
            <Icon name="Search" size={16} className="text-neutral-400 mr-2 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full text-body-sm outline-none border-none bg-transparent placeholder:text-neutral-400 py-0.5"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="text-neutral-400 hover:text-neutral-600 transition-colors shrink-0"
              >
                <Icon name="X" size={14} />
              </button>
            )}
          </div>

          {/* List Options */}
          <ul className="max-h-60 overflow-y-auto py-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <li key={opt.value}>
                    <button
                      type="button"
                      onClick={() => handleSelect(opt.value)}
                      className={cn(
                        'w-full text-left px-3 py-2 text-body-sm flex items-center justify-between transition-colors duration-150',
                        'hover:bg-brand-50 hover:text-brand-600',
                        isSelected ? 'bg-brand-50/50 text-brand-600 font-semibold' : 'text-neutral-700'
                      )}
                    >
                      <span className="flex items-center gap-2 truncate">
                        {opt.flag && <span className="text-body">{opt.flag}</span>}
                        <span>{opt.label}</span>
                      </span>
                      {isSelected && (
                        <Icon name="Check" size={16} className="text-brand-500 shrink-0 stroke-[2.5]" />
                      )}
                    </button>
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-4 text-center text-body-sm text-neutral-400">
                No matching results found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
