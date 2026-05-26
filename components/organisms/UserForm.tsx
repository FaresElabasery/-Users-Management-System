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
import { FormField } from '../molecules/FormField';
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
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      age: 18,
      role: 'Viewer',
      status: 'active',
      country: '',
    },
  });

  // Pre-fill form if editing and data is loaded
  useEffect(() => {
    if (mode === 'edit' && userToEdit) {
      reset({
        name: userToEdit.name,
        email: userToEdit.email,
        phone: userToEdit.phone,
        age: userToEdit.age,
        role: userToEdit.role,
        status: userToEdit.status,
        country: userToEdit.country,
      });
    }
  }, [mode, userToEdit, reset]);

  // Handle Step 1 next button click (validates Step 1 only)
  const handleNextStep = async () => {
    const isStep1Valid = await trigger(['name', 'email', 'phone', 'age']);
    if (isStep1Valid) {
      setStep(2);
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

  const stepsList = ['Personal Information', 'Account Details'];

  return (
    <div className="w-full bg-white rounded-2xl border border-neutral-100 shadow-sm p-6 sm:p-8 animate-fadeIn">
      {/* Header */}
      <div className="mb-8 border-b border-neutral-100 pb-4">
        <Typography variant="h2" className="mb-1">
          {mode === 'create' ? 'Create New User' : 'Edit User Profile'}
        </Typography>
        <Typography variant="body-sm" className="text-neutral-500">
          {mode === 'create'
            ? 'Add a new member to the system by filling out the details.'
            : `Update information for ${userToEdit?.name || 'user'}.`}
        </Typography>
      </div>

      {/* Progress Bar */}
      <MultiStepProgressBar
        steps={stepsList}
        currentStep={step}
        className="mb-8 max-w-lg mx-auto"
      />

      {/* Form Element */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slideIn">
            <FormField
              label="Full Name"
              required
              id="name"
              error={errors.name?.message}
            >
              <Input
                id="name"
                placeholder="John Doe"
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
                placeholder="john.doe@example.com"
                error={!!errors.email}
                {...register('email')}
              />
            </FormField>

            <FormField
              label="Phone Number"
              required
              id="phone"
              error={errors.phone?.message}
              helperText="Format: + followed by country code and numbers (e.g. +12025550143)"
            >
              <Input
                id="phone"
                type="tel"
                placeholder="+12025550143"
                error={!!errors.phone}
                {...register('phone')}
              />
            </FormField>

            <FormField
              label="Age"
              required
              id="age"
              error={errors.age?.message}
            >
              <Input
                id="age"
                type="number"
                placeholder="25"
                error={!!errors.age}
                {...register('age', { valueAsNumber: true })}
              />
            </FormField>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slideIn">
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

            <div className="md:col-span-2">
              <FormField
                label="Country of Residence"
                required
                id="country"
                error={errors.country?.message}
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
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Search and select country..."
                      error={!!errors.country}
                      isLoading={isCountriesLoading}
                    />
                  )}
                />
              </FormField>
            </div>
          </div>
        )}

        {/* Mutation / Server error message displays here */}
        {(createUserMutation.isError || updateUserMutation.isError) && (
          <div className="p-3 bg-red-50 border border-red-200 text-error text-body-sm font-semibold rounded-lg flex items-center gap-2">
            <svg
              className="h-5 w-5 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              ></path>
            </svg>
            <span>
              {createUserMutation.error?.message ||
                updateUserMutation.error?.message ||
                'An unexpected error occurred. Please try again.'}
            </span>
          </div>
        )}

        {/* Form Controls */}
        <div className="flex items-center justify-between border-t border-neutral-100 pt-6">
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              if (step === 2) {
                setStep(1);
              } else {
                router.push('/users');
              }
            }}
            disabled={isMutating}
          >
            {step === 2 ? 'Back' : 'Cancel'}
          </Button>

          {step === 1 ? (
            <Button type="button" variant="primary" onClick={handleNextStep}>
              Next Step
            </Button>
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
