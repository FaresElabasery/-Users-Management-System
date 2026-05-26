import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { openSuccessModal } from '../store/uiSlice';
import { User } from '../types';
import { UserFormValues } from '../validations/userSchema';

// Hook to fetch all users (for index list query cache, etc.)
export function useUsersList() {
  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await fetch('/api/users');
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      return response.json();
    },
  });
}

// Hook to fetch a single user by ID
export function useUser(id: string) {
  return useQuery<User>({
    queryKey: ['users', id],
    queryFn: async () => {
      if (!id) throw new Error('User ID is required');
      const response = await fetch(`/api/users/${id}`);
      if (!response.ok) {
        throw new Error('User not found');
      }
      return response.json();
    },
    enabled: !!id, // Only run if id is provided
  });
}

// Hook to create a new user
export function useCreateUser() {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  return useMutation<User, Error, UserFormValues>({
    mutationFn: async (userData) => {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create user');
      }

      return response.json();
    },
    onSuccess: (data) => {
      // Invalidate users list query to refetch updated list
      queryClient.invalidateQueries({ queryKey: ['users'] });
      
      // Dispatch Redux action to open Success Modal
      dispatch(openSuccessModal(data.name));
    },
  });
}

// Hook to update an existing user
export function useUpdateUser(id: string) {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  return useMutation<User, Error, UserFormValues>({
    mutationFn: async (userData) => {
      const response = await fetch(`/api/users/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update user');
      }

      return response.json();
    },
    onSuccess: (data) => {
      // Invalidate specific user query and general list query
      queryClient.invalidateQueries({ queryKey: ['users', id] });
      queryClient.invalidateQueries({ queryKey: ['users'] });
      
      // Dispatch Redux action to open Success Modal
      dispatch(openSuccessModal(data.name));
    },
  });
}
