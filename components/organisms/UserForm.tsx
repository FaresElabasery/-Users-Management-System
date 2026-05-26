'use client';

import React from 'react';

import { useUserForm } from '@/lib/hooks/useUserForm';

import { Button }          from '../atoms/Button';
import { Icon }            from '../atoms/Icon';
import { ButtonWithIcon }  from '../molecules/ButtonWithIcon';
import { MultiStepProgressBar } from './MultiStepProgressBar';
import { SuccessModal }    from './SuccessModal';

import { PersonalInfoStep } from './form-steps/PersonalInfoStep';
import { PreferencesStep }  from './form-steps/PreferencesStep';
import { ReviewStep }       from './form-steps/ReviewStep';

const STEPS = ['Personal Info', 'Preferences', 'Review'];

export const UserForm: React.FC = () => {
  const {
    step,
    register,
    handleSubmit,
    control,
    errors,
    getValues,
    countries,
    isCountriesLoading,
    isMutating,
    isError,
    error,
    successModalOpen,
    createdUserName,
    onSubmit,
    handleStep1Next,
    handleStep2Next,
    handleCloseModal,
    handleGoToUsersList,
    handleBack,
  } = useUserForm();

  return (
    <div className="w-full">
      {/* ── Progress bar ── */}
      <MultiStepProgressBar steps={STEPS} currentStep={step} className="mb-5 px-1" />

      {/* ── Card ── */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Steps */}
          {step === 1 && (
            <PersonalInfoStep
              register={register}
              control={control}
              errors={errors}
              countries={countries}
              isCountriesLoading={isCountriesLoading}
            />
          )}

          {step === 2 && (
            <PreferencesStep control={control} errors={errors} />
          )}

          {step === 3 && (
            <ReviewStep values={getValues()} countries={countries} />
          )}

          {/* Server error */}
          {isError && (
            <div className="mx-8 mb-4 flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 text-red-600 text-sm font-semibold rounded-xl animate-fadeIn">
              <Icon name="AlertCircle" size={16} className="shrink-0" />
              <span>{error?.message ?? 'An unexpected error occurred. Please try again.'}</span>
            </div>
          )}

          {/* Navigation footer */}
          <div className="px-8 py-5 border-t border-slate-100 flex items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              disabled={isMutating}
              leftIcon={step !== 1 ? <Icon name="ChevronLeft" size={16} /> : undefined}
              onClick={handleBack}
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </Button>

            {step === 1 && (
              <ButtonWithIcon
                type="button"
                variant="primary"
                iconName="ChevronRight"
                iconPosition="right"
                onClick={handleStep1Next}
              >
                Next Step
              </ButtonWithIcon>
            )}

            {step === 2 && (
              <ButtonWithIcon
                type="button"
                variant="primary"
                iconName="ChevronRight"
                iconPosition="right"
                onClick={handleStep2Next}
              >
                Next Step
              </ButtonWithIcon>
            )}

            {step === 3 && (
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

      {/* Success modal */}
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
