'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { RootState } from '@/lib/store';
import { closeSuccessModal } from '@/lib/store/uiSlice';
import { userSchema, UserFormValues } from '@/lib/validations/userSchema';
import { useCreateUser } from '@/lib/hooks/useUsers';
import { useCountries } from '@/lib/hooks/useCountries';
import { cn } from '@/lib/utils';

// Atoms
import { Input } from '../atoms/Input';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';

// Molecules
import { FormField } from '../molecules/FormField';
import { ButtonWithIcon } from '../molecules/ButtonWithIcon';

// Organisms
import { CustomSelect } from './CustomSelect';
import { MultiStepProgressBar } from './MultiStepProgressBar';
import { SuccessModal } from './SuccessModal';

export const UserForm: React.FC = () => {
  const router   = useRouter();
  const dispatch = useDispatch();
  const [step, setStep] = useState(1);

  const { successModalOpen, createdUserName } = useSelector(
    (state: RootState) => state.ui
  );

  const { data: countries = [], isLoading: isCountriesLoading } = useCountries();
  const createUserMutation = useCreateUser();
  const isMutating = createUserMutation.isPending;

  const {
    register,
    handleSubmit,
    control,
    trigger,
    reset,
    getValues,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    mode: 'onChange',
    defaultValues: {
      name:    '',
      email:   '',
      gender:  '' as unknown as 'Male' | 'Female',
      country: '',
      age:     '' as unknown as number,
      role:    'Viewer',
      status:  'active',
      category: '',
      interests: [],
      avatar: '',
    },
  });

  const handleStep1Next = async () => {
    const valid = await trigger(['name', 'email', 'gender', 'country', 'age']);
    if (valid) setStep(2);
  };

  const handleStep2Next = async () => {
    const valid = await trigger(['category', 'interests', 'avatar']);
    if (valid) setStep(3);
  };

  const onSubmit = (data: UserFormValues) => {
    createUserMutation.mutate(data);
  };

  const handleCloseModal = () => {
    dispatch(closeSuccessModal());
    reset();
    setStep(1);
  };

  const handleGoToUsersList = () => {
    dispatch(closeSuccessModal());
    router.push('/users');
  };

  const stepsList   = ['Personal Info', 'Preferences', 'Review'];
  const currentVals = getValues();
  const selectedCountry = countries.find((c) => c.code === currentVals.country);

  return (
    <div className="w-full">
      {/* ─── Outer card ──────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        {/* ─── Card header ─────────────────────────────────────────── */}
        <div className="px-8 pt-8 pb-6 border-b border-slate-100">
          <p
            className="text-xs font-black uppercase tracking-widest mb-1"
            style={{ color: '#e67e22' }}
          >
            Challenge
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Live Multi-Step Form
          </h2>

          {/* Stepper */}
          <MultiStepProgressBar steps={stepsList} currentStep={step} />
        </div>

        {/* ─── Form body ───────────────────────────────────────────── */}
        <form onSubmit={handleSubmit(onSubmit)}>

          {/* ════════ STEP 1 — Personal ════════ */}
          {step === 1 && (
            <div className="px-8 py-8 space-y-5 animate-fadeIn">
              <h3 className="text-lg font-bold text-slate-800">Personal Information</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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

                {/* Country */}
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
                        options={countries.map((c) => ({
                          value: c.code,
                          label: c.name,
                          flag:  c.flag,
                        }))}
                        value={field.value || ''}
                        onChange={field.onChange}
                        placeholder="Select country"
                        error={!!errors.country}
                        isLoading={isCountriesLoading}
                      />
                    )}
                  />
                </FormField>

                {/* Age — spans full width on tablet+ */}
                <div className="md:col-span-2">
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
            </div>
          )}

          {/* ════════ STEP 2 — Preferences ════════ */}
          {step === 2 && (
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
                        options={[
                          { value: 'Technology', label: 'Technology' },
                          { value: 'Design',     label: 'Design' },
                          { value: 'Business',   label: 'Business' },
                          { value: 'Marketing',  label: 'Marketing' },
                          { value: 'Other',      label: 'Other' },
                        ]}
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Select category"
                        error={!!errors.category}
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
                          options={[
                            { value: 'Technology',  label: 'Technology' },
                            { value: 'Design',      label: 'Design' },
                            { value: 'Business',    label: 'Business' },
                            { value: 'Marketing',   label: 'Marketing' },
                            { value: 'Art',         label: 'Art' },
                            { value: 'Music',       label: 'Music' },
                            { value: 'Writing',     label: 'Writing' },
                            { value: 'Finance',     label: 'Finance' },
                            { value: 'Development', label: 'Development' },
                            { value: 'Science',     label: 'Science' },
                          ]}
                          value={field.value || []}
                          onChange={field.onChange}
                          placeholder="Select interests"
                          error={!!errors.interests}
                          maxSelections={5}
                        />
                        <p className="text-xs text-slate-400 mt-1.5 font-medium">
                          Selected: {Array.isArray(field.value) ? field.value.length : 0} of 10(Max: 5)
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
                          reader.onloadend = () => {
                            field.onChange(reader.result as string);
                          };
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
                            <div
                              className="w-full border-2 border-dashed border-slate-200 hover:border-primary-500 rounded-xl p-8 transition-colors flex flex-col items-center justify-center text-center cursor-pointer relative"
                              onClick={() => document.getElementById('avatar-input')?.click()}
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={(e) => {
                                e.preventDefault();
                                const file = e.dataTransfer.files?.[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    field.onChange(reader.result as string);
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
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
                              <p className="text-xs text-slate-400 mt-3">
                                PNG, JPG up to 5MB
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    }}
                  />
                </FormField>
              </div>
            </div>
          )}

          {/* ════════ STEP 3 — Review ════════ */}
          {step === 3 && (
            <div className="px-8 py-8 space-y-5 animate-fadeIn">
              <h3 className="text-lg font-bold text-slate-800">Review &amp; Submit</h3>

              {/* Summary table */}
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                    User Summary
                  </span>
                </div>
                <div className="divide-y divide-slate-100">
                  {(
                    [
                      { label: 'Name',      value: currentVals.name  },
                      { label: 'Email',     value: currentVals.email },
                      { label: 'Gender',    value: currentVals.gender },
                      {
                        label: 'Country',
                        value: selectedCountry
                          ? `${selectedCountry.flag ?? ''} ${selectedCountry.name}`
                          : 'Not provided',
                        muted: !selectedCountry,
                      },
                      { label: 'Age',       value: currentVals.age ? `${currentVals.age}` : '—' },
                      { label: 'Category',  value: currentVals.category || '—' },
                      {
                        label: 'Interests',
                        value: Array.isArray(currentVals.interests) && currentVals.interests.length > 0
                          ? currentVals.interests.join(', ')
                          : 'None selected',
                      },
                    ] as { label: string; value: string; muted?: boolean }[]
                  ).map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between px-4 py-3"
                    >
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                        {row.label}
                      </span>
                      <span
                        className={cn(
                          'text-sm font-medium',
                          row.muted ? 'text-slate-400 italic' : 'text-slate-700'
                        )}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}

                  {/* Avatar row preview */}
                  {currentVals.avatar && (
                    <div className="flex items-center justify-between px-4 py-3">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                        Avatar Preview
                      </span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={currentVals.avatar}
                        alt="Avatar Preview"
                        className="h-10 w-10 rounded-full object-cover border border-slate-200"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Ready banner */}
              <div
                className="flex items-start gap-3 px-4 py-3.5 rounded-xl border"
                style={{ background: '#f0fdf4', borderColor: '#b5e8bd' }}
              >
                <Icon
                  name="CheckCircle"
                  size={18}
                  className="shrink-0 mt-0.5"
                  color="#15803d"
                />
                <div>
                  <p className="text-sm font-semibold" style={{ color: '#0e6a32' }}>
                    Ready to submit
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: '#15803d' }}>
                    Review all information carefully before submitting. You can go back to make changes.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ─── Server error ─────────────────────────────────────── */}
          {createUserMutation.isError && (
            <div className="mx-8 mb-4 flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 text-red-600 text-sm font-semibold rounded-xl animate-fadeIn">
              <Icon name="AlertCircle" size={16} className="shrink-0" />
              <span>
                {createUserMutation.error?.message ||
                  'An unexpected error occurred. Please try again.'}
              </span>
            </div>
          )}

          {/* ─── Navigation footer ────────────────────────────────── */}
          <div className="px-8 py-5 border-t border-slate-100 flex items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              disabled={isMutating}
              leftIcon={step !== 1 ? <Icon name="ChevronLeft" size={16} /> : undefined}
              onClick={() => {
                if      (step === 2) setStep(1);
                else if (step === 3) setStep(2);
                else                router.push('/users');
              }}
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </Button>

            {step === 1 ? (
              <ButtonWithIcon
                type="button"
                variant="primary"
                iconName="ChevronRight"
                iconPosition="right"
                onClick={handleStep1Next}
              >
                Next Step
              </ButtonWithIcon>
            ) : step === 2 ? (
              <ButtonWithIcon
                type="button"
                variant="primary"
                iconName="ChevronRight"
                iconPosition="right"
                onClick={handleStep2Next}
              >
                Next Step
              </ButtonWithIcon>
            ) : (
              <Button
                type="submit"
                variant="primary"
                isLoading={isMutating}
                disabled={isCountriesLoading}
                leftIcon={!isMutating ? <Icon name="Check" size={16} /> : undefined}
              >
                Submit User
              </Button>
            )}
          </div>
        </form>
      </div>

      {/* ─── Success Modal ────────────────────────────────────────────── */}
      <SuccessModal
        isOpen={successModalOpen}
        onClose={handleCloseModal}
        onViewUsers={handleGoToUsersList}
        userName={createdUserName}
        isEditMode={false}
      />
    </div>
  );
};
