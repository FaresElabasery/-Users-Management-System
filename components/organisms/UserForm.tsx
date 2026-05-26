'use client';

import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { RootState } from '@/lib/store';
import { closeSuccessModal } from '@/lib/store/uiSlice';
import { userSchema, UserFormValues } from '@/lib/validations/userSchema';
import { useCreateUser, useUpdateUser, useUser } from '@/lib/hooks/useUsers';
import { useCountries } from '@/lib/hooks/useCountries';

// UI components
import { Typography } from '../atoms/Typography';
import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';
import { Button } from '../atoms/Button';
import { Spinner } from '../atoms/Spinner';
import { Badge } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';
import { FormField } from '../molecules/FormField';
import { ButtonWithIcon } from '../molecules/ButtonWithIcon';
import { CustomSelect } from './CustomSelect';
import { MultiStepProgressBar } from './MultiStepProgressBar';
import { SuccessModal } from './SuccessModal';

interface UserFormProps {
  mode: 'create' | 'edit';
  userId?: string;
}

export const UserForm: React.FC<UserFormProps> = ({ mode, userId }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [step, setStep] = useState(1);

  // Redux success modal state
  const { successModalOpen, createdUserName } = useSelector(
    (state: RootState) => state.ui
  );

  // TanStack Query Hooks
  const { data: countries = [], isLoading: isCountriesLoading } = useCountries();
  const { data: userToEdit, isLoading: isUserLoading } = useUser(userId || '');
  const createUserMutation = useCreateUser();
  const updateUserMutation = useUpdateUser(userId || '');

  const isMutating = createUserMutation.isPending || updateUserMutation.isPending;

  // React Hook Form setup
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
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      gender: '' as any, // Initial empty to trigger validation
      country: '',
      age: undefined,
      role: 'Viewer',
      status: 'active',
    },
  });

  // Pre-fill form if editing and data is loaded
  useEffect(() => {
    if (mode === 'edit' && userToEdit) {
      reset({
        name: userToEdit.name,
        email: userToEdit.email,
        gender: userToEdit.gender as any,
        country: userToEdit.country || '',
        age: userToEdit.age,
        role: userToEdit.role,
        status: userToEdit.status,
      });
    }
  }, [mode, userToEdit, reset]);

  // Handle Step 1 next button click (validates Step 1 only)
  const handleStep1Next = async () => {
    const isStep1Valid = await trigger(['name', 'email', 'gender', 'country', 'age']);
    if (isStep1Valid) {
      setStep(2);
    }
  };

  // Handle Step 2 next button click (validates Step 2 only)
  const handleStep2Next = async () => {
    const isStep2Valid = await trigger(['role', 'status']);
    if (isStep2Valid) {
      setStep(3);
    }
  };

  // Submit Handler
  const onSubmit = (data: UserFormValues) => {
    if (mode === 'create') {
      createUserMutation.mutate(data);
    } else if (mode === 'edit' && userId) {
      updateUserMutation.mutate(data);
    }
  };

  const handleCloseModal = () => {
    dispatch(closeSuccessModal());
    if (mode === 'edit') {
      router.push('/users');
    } else {
      // Clear form so user can input another
      reset();
      setStep(1);
    }
  };

  const handleGoToUsersList = () => {
    dispatch(closeSuccessModal());
    router.push('/users');
  };

  if (mode === 'edit' && isUserLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <Spinner size="lg" className="text-brand-500" />
        <Typography variant="body" className="text-neutral-500">
          Loading user details...
        </Typography>
      </div>
    );
  }

  const stepsList = ['Personal', 'Preferences', 'Review'];
  const currentValues = getValues();
  const selectedCountry = countries.find(c => c.code === currentValues.country);

  return (
    <div className="w-full bg-white rounded-2xl border border-neutral-100 shadow-sm p-6 sm:p-8 animate-fadeIn">
      {/* Challenge Title Banner */}
      <div className="mb-8 border-b border-neutral-100 pb-4">
        <Typography variant="caption" className="text-accent-500 font-black uppercase tracking-wider block mb-1">
          Challenge
        </Typography>
        <Typography variant="h2" className="mb-1 text-slate-800 font-bold">
          Live Multi-Step Form
        </Typography>
      </div>

      {/* Progress Bar (3 steps) */}
      <MultiStepProgressBar
        steps={stepsList}
        currentStep={step}
        className="mb-8 max-w-lg mx-auto"
      />

      {/* Form Element */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Step 1: Personal Information */}
        {step === 1 && (
          <div className="space-y-6 animate-slideIn">
            <Typography variant="h3" className="text-slate-800 font-bold mb-4">
              Personal Information
            </Typography>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                label="Full Name"
                required
                id="name"
                error={errors.name?.message}
                helperText="Must be 2-50 characters"
              >
                <Input
                  id="name"
                  placeholder="Maged Yaseen"
                  error={!!errors.name}
                  {...register('name')}
                />
              </FormField>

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
                        { value: 'Male', label: 'Male' },
                        { value: 'Female', label: 'Female' },
                        { value: 'Other', label: 'Other' },
                      ]}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Select gender"
                      error={!!errors.gender}
                    />
                  )}
                />
              </FormField>

              <FormField
                label="Country"
                id="country"
                error={errors.country?.message}
                helperText="(Optional)"
              >
                <Controller
                  name="country"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      options={countries.map((c) => ({
                        value: c.code,
                        label: c.name,
                        flag: c.flag,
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

              <div className="md:col-span-2">
                <FormField
                  label="Age"
                  required
                  id="age"
                  error={errors.age?.message}
                  helperText="Must be between 18-100"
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

        {/* Step 2: Preferences */}
        {step === 2 && (
          <div className="space-y-6 animate-slideIn">
            <Typography variant="h3" className="text-slate-800 font-bold mb-4">
              Preferences
            </Typography>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                label="System Role"
                required
                id="role"
                error={errors.role?.message}
              >
                <Select id="role" error={!!errors.role} {...register('role')}>
                  <option value="Viewer">Viewer</option>
                  <option value="Editor">Editor</option>
                  <option value="Manager">Manager</option>
                  <option value="Admin">Admin</option>
                </Select>
              </FormField>

              <FormField
                label="Account Status"
                required
                id="status"
                error={errors.status?.message}
              >
                <Select
                  id="status"
                  error={!!errors.status}
                  {...register('status')}
                >
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="inactive">Inactive</option>
                </Select>
              </FormField>
            </div>
          </div>
        )}

        {/* Step 3: Review Details */}
        {step === 3 && (
          <div className="space-y-6 animate-slideIn">
            <Typography variant="h3" className="text-slate-800 font-bold mb-4">
              Review Information
            </Typography>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
              <Typography variant="body-sm" className="text-slate-500 border-b border-slate-200 pb-2 font-semibold">
                Please confirm all fields before submitting.
              </Typography>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-caption text-slate-400 font-bold uppercase">Full Name</span>
                  <Typography variant="body" className="font-bold text-slate-800">
                    {currentValues.name}
                  </Typography>
                </div>
                
                <div className="space-y-1">
                  <span className="text-caption text-slate-400 font-bold uppercase">Email Address</span>
                  <Typography variant="body" className="font-bold text-slate-800">
                    {currentValues.email}
                  </Typography>
                </div>

                <div className="space-y-1">
                  <span className="text-caption text-slate-400 font-bold uppercase">Gender</span>
                  <Typography variant="body" className="font-bold text-slate-800">
                    {currentValues.gender}
                  </Typography>
                </div>

                <div className="space-y-1">
                  <span className="text-caption text-slate-400 font-bold uppercase">Country</span>
                  <Typography variant="body" className="font-bold text-slate-800 flex items-center gap-2">
                    {selectedCountry ? (
                      <>
                        <span>{selectedCountry.flag}</span>
                        <span>{selectedCountry.name}</span>
                      </>
                    ) : (
                      <span className="text-slate-400 italic font-normal">Not specified</span>
                    )}
                  </Typography>
                </div>

                <div className="space-y-1">
                  <span className="text-caption text-slate-400 font-bold uppercase">Age</span>
                  <Typography variant="body" className="font-bold text-slate-800">
                    {currentValues.age} years old
                  </Typography>
                </div>

                <div className="space-y-1">
                  <span className="text-caption text-slate-400 font-bold uppercase">Role / Status</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-body font-bold text-slate-800">{currentValues.role}</span>
                    <span className="text-slate-300">&bull;</span>
                    <Badge variant={currentValues.status as any}>{currentValues.status}</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mutation / Server error message displays here */}
        {(createUserMutation.isError || updateUserMutation.isError) && (
          <div className="p-3 bg-red-50 border border-red-200 text-error text-body-sm font-semibold rounded-lg flex items-center gap-2">
            <Icon name="AlertCircle" className="shrink-0" />
            <span>
              {createUserMutation.error?.message ||
                updateUserMutation.error?.message ||
                'An unexpected error occurred. Please try again.'}
            </span>
          </div>
        )}

        {/* Form Controls */}
        <div className="flex items-center justify-between border-t border-slate-200 pt-6">
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              if (step === 2) {
                setStep(1);
              } else if (step === 3) {
                setStep(2);
              } else {
                router.push('/users');
              }
            }}
            disabled={isMutating}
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
            >
              {mode === 'create' ? 'Create User' : 'Save Changes'}
            </Button>
          )}
        </div>
      </form>

      {/* Success Modal Dialogue */}
      <SuccessModal
        isOpen={successModalOpen}
        onClose={handleCloseModal}
        onViewUsers={handleGoToUsersList}
        userName={createdUserName}
        isEditMode={mode === 'edit'}
      />
    </div>
  );
};
