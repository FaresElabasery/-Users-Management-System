'use client';

import React from 'react';
import { Controller, Control, UseFormRegister, FieldErrors } from 'react-hook-form';

import { UserFormValues } from '@/lib/validations/userSchema';
import { Country } from '@/lib/types';

import { Input } from '@/components/atoms/Input';
import { FormField } from '@/components/molecules/FormField';
import { CustomSelect } from '@/components/organisms/CustomSelect';

interface PersonalInfoStepProps {
  register:           UseFormRegister<UserFormValues>;
  control:            Control<UserFormValues>;
  errors:             FieldErrors<UserFormValues>;
  countries:          Country[];
  isCountriesLoading: boolean;
}

export const PersonalInfoStep: React.FC<PersonalInfoStepProps> = ({
  register,
  control,
  errors,
  countries,
  isCountriesLoading,
}) => (
  <div className="px-8 py-8 space-y-5 animate-fadeIn">
    <h3 className="text-lg font-bold text-slate-800">Personal Information</h3>

    <div className="flex flex-col space-y-5">
      {/* Full Name */}
      <FormField
        label="Full Name"
        required
        id="name"
        error={errors.name?.message}
        helperText="Must be 2–50 characters"
      >
        <Input
          id="name"
          placeholder="Maged Yaseen"
          error={!!errors.name}
          {...register('name')}
        />
      </FormField>

      {/* Email */}
      <FormField
        label="Email Address"
        required
        id="email"
        error={errors.email?.message}
      >
        <Input
          id="email"
          type="email"
          placeholder="maged.yaseen@mwjb.net"
          error={!!errors.email}
          {...register('email')}
        />
      </FormField>

      {/* Gender */}
      <FormField
        label="Gender"
        required
        id="gender"
        error={errors.gender?.message}
      >
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <CustomSelect
              options={[
                { value: 'Male',   label: 'Male'   },
                { value: 'Female', label: 'Female' },
              ]}
              value={field.value}
              onChange={field.onChange}
              placeholder="Select gender"
              error={!!errors.gender}
            />
          )}
        />
      </FormField>

      {/* Country — flag intentionally omitted from options */}
      <FormField
        label="Country"
        id="country"
        error={errors.country?.message}
        hint="Optional"
      >
        <Controller
          name="country"
          control={control}
          render={({ field }) => (
            <CustomSelect
              options={countries.map((c) => ({ value: c.code, label: c.name }))}
              value={field.value || ''}
              onChange={field.onChange}
              placeholder="Select country"
              error={!!errors.country}
              isLoading={isCountriesLoading}
              searchable
            />
          )}
        />
      </FormField>

      {/* Age */}
      <FormField
        label="Age"
        required
        id="age"
        error={errors.age?.message}
        helperText="Must be between 18–100"
      >
        <Input
          id="age"
          type="number"
          placeholder="30"
          min="18"
          max="100"
          error={!!errors.age}
          {...register('age', { valueAsNumber: true })}
        />
      </FormField>
    </div>
  </div>
);
