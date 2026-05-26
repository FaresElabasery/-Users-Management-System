import { z } from 'zod';

export const userSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .min(2, 'Must be 2-50 characters')
    .max(50, 'Must be 2-50 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  gender: z.enum(['Male', 'Female', 'Other'], {
    message: 'Gender is required',
  }),
  country: z.string().optional(),
  age: z.number({ message: 'Age is required' })
    .min(18, 'Must be between 18-100')
    .max(100, 'Must be between 18-100'),
  role: z.enum(['Admin', 'Editor', 'Viewer', 'Manager'], {
    message: 'Please select a valid role',
  }),
  status: z.enum(['active', 'inactive', 'pending'], {
    message: 'Please select a valid status',
  }),
});

export type UserFormValues = z.infer<typeof userSchema>;
export type UserFormKeys = keyof UserFormValues;
export type UserFormStep1Keys = 'name' | 'email' | 'gender' | 'country' | 'age';
export type UserFormStep2Keys = 'role' | 'status';
export type UserFormStep3Keys = never; // Review step doesn't validate fields
export type GenderValue = 'Male' | 'Female' | 'Other';
