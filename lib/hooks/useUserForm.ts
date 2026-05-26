import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { useCountries } from '@/lib/hooks/useCountries';
import { useCreateUser } from '@/lib/hooks/useUsers';
import { RootState } from '@/lib/store';
import { closeSuccessModal } from '@/lib/store/uiSlice';
import { GenderValue, UserFormValues, userSchema } from '@/lib/validations/userSchema';

export const useUserForm = () => {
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
      name:      '',
      email:     '',
      gender:    '' as GenderValue ,
      country:   '',
      age:       '' as unknown as number,
      role:      'Viewer',
      status:    'active',
      category:  '',
      interests: [],
      avatar:    '',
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
    router.push('/');
  };

  const handleBack = () => {
    if      (step === 2) setStep(1);
    else if (step === 3) setStep(2);
    else                 router.push('/');
  };

  return {
    step,
    register,
    handleSubmit,
    control,
    errors,
    getValues,
    countries,
    isCountriesLoading,
    isMutating,
    isError:  createUserMutation.isError,
    error:    createUserMutation.error,
    successModalOpen,
    createdUserName,
    onSubmit,
    handleStep1Next,
    handleStep2Next,
    handleCloseModal,
    handleGoToUsersList,
    handleBack,
  };
};
