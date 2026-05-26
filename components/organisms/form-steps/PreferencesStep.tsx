'use client';

import React from 'react';
import { Controller, Control, FieldErrors } from 'react-hook-form';

import { UserFormValues } from '@/lib/validations/userSchema';

import { Icon } from '@/components/atoms/Icon';
import { FormField } from '@/components/molecules/FormField';
import { CustomSelect } from '@/components/organisms/CustomSelect';

const CATEGORY_OPTIONS = [
  { value: 'Technology', label: 'Technology' },
  { value: 'Design',     label: 'Design'     },
  { value: 'Business',   label: 'Business'   },
  { value: 'Marketing',  label: 'Marketing'  },
  { value: 'Other',      label: 'Other'      },
];

const INTEREST_OPTIONS = [
  { value: 'Technology',  label: 'Technology'  },
  { value: 'Design',      label: 'Design'      },
  { value: 'Business',    label: 'Business'    },
  { value: 'Marketing',   label: 'Marketing'   },
  { value: 'Art',         label: 'Art'         },
  { value: 'Music',       label: 'Music'       },
  { value: 'Writing',     label: 'Writing'     },
  { value: 'Finance',     label: 'Finance'     },
  { value: 'Development', label: 'Development' },
  { value: 'Science',     label: 'Science'     },
];

interface PreferencesStepProps {
  control: Control<UserFormValues>;
  errors:  FieldErrors<UserFormValues>;
}

export const PreferencesStep: React.FC<PreferencesStepProps> = ({ control, errors }) => (
  <div className="px-8 py-8 space-y-6 animate-fadeIn">
    <h3 className="text-lg font-bold text-slate-800">Preferences</h3>

    <div className="flex flex-col space-y-5">
      {/* Category */}
      <FormField
        label="Category"
        required
        id="category"
        error={errors.category?.message}
      >
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <CustomSelect
              options={CATEGORY_OPTIONS}
              value={field.value}
              onChange={field.onChange}
              placeholder="Select category"
              error={!!errors.category}
              searchable
            />
          )}
        />
      </FormField>

      {/* Interests */}
      <FormField
        label="Interests"
        subLabel="(Select up to 5 interests)"
        required
        id="interests"
        error={errors.interests?.message}
      >
        <Controller
          name="interests"
          control={control}
          render={({ field }) => (
            <div>
              <CustomSelect
                mode="multi"
                options={INTEREST_OPTIONS}
                value={field.value || []}
                onChange={field.onChange}
                placeholder="Select interests"
                error={!!errors.interests}
                maxSelections={5}
                searchable
              />
              <p className="text-xs text-slate-400 mt-1.5 font-medium">
                Selected: {Array.isArray(field.value) ? field.value.length : 0} of 10 (Max: 5)
              </p>
            </div>
          )}
        />
      </FormField>

      {/* Avatar Upload */}
      <FormField
        label="Avatar Upload"
        id="avatar"
        error={errors.avatar?.message}
        hint="Optional"
      >
        <Controller
          name="avatar"
          control={control}
          render={({ field }) => {
            const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => field.onChange(reader.result as string);
                reader.readAsDataURL(file);
              }
            };

            const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
              e.preventDefault();
              const file = e.dataTransfer.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => field.onChange(reader.result as string);
                reader.readAsDataURL(file);
              }
            };

            const handleRemove = (e: React.MouseEvent) => {
              e.stopPropagation();
              field.onChange('');
            };

            return (
              <div className="w-full">
                {field.value ? (
                  /* ── Preview ── */
                  <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl bg-slate-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={field.value}
                      alt="Avatar Preview"
                      className="h-16 w-16 rounded-full object-cover border border-slate-300 shadow-sm"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-700">Avatar uploaded successfully</p>
                      <p className="text-xs text-slate-400">Ready to save</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemove}
                      className="p-2 hover:bg-slate-200/50 rounded-lg text-slate-400 hover:text-red-500 transition-colors cursor-pointer shrink-0"
                    >
                      <Icon name="Trash2" size={16} />
                    </button>
                  </div>
                ) : (
                  /* ── Drop zone ── */
                  <div
                    className="w-full border-2 border-dashed border-slate-200 hover:border-primary-500 rounded-xl p-8 transition-colors flex flex-col items-center justify-center text-center cursor-pointer relative"
                    onClick={() => document.getElementById('avatar-input')?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                  >
                    <input
                      type="file"
                      id="avatar-input"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    <Icon name="Upload" size={32} className="text-slate-400 mb-3" />
                    <p className="text-sm font-medium text-slate-600 mb-2">
                      Drag &amp; drop your avatar here or
                    </p>
                    <button
                      type="button"
                      className="px-4 py-2 text-xs font-bold text-white rounded-lg transition-colors cursor-pointer"
                      style={{ backgroundColor: '#15803d' }}
                    >
                      Browse Files
                    </button>
                    <p className="text-xs text-slate-400 mt-3">PNG, JPG up to 5MB</p>
                  </div>
                )}
              </div>
            );
          }}
        />
      </FormField>
    </div>
  </div>
);
