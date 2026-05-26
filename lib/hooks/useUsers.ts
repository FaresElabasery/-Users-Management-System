import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { openSuccessModal } from '../store/uiSlice';
import { User } from '../types';
import { UserFormValues } from '../validations/userSchema';
import { mockDb } from '../mockDb';

// Hook to fetch all users from in-memory client database
export function useUsersList() {
  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      // Simulate slight network delay
      await new Promise((resolve) => setTimeout(resolve, 300));
      return mockDb.getUsers();
    },
  });
}

// Hook to create a new user inside in-memory client database
export function useCreateUser() {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  return useMutation<User, Error, UserFormValues>({
    mutationFn: async (userData) => {
      // Simulate slight network delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      const newUser = mockDb.createUser(userData);
      return newUser;
    },
    onSuccess: (data) => {
      // Invalidate users list query to refetch updated list
      queryClient.invalidateQueries({ queryKey: ['users'] });
      
      // Dispatch Redux action to open Success Modal
      dispatch(openSuccessModal(data.name));
    },
  });
}
