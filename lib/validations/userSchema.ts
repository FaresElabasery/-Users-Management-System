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
  gender: z.enum(['Male', 'Female'], {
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
  category: z.string().min(1, 'Category is required'),
  interests: z.array(z.string()).min(1, 'Please select at least 1 interest').max(5, 'Select up to 5 interests'),
  avatar: z.string().optional(),
});

export type UserFormValues = z.infer<typeof userSchema>;
export type UserFormKeys = keyof UserFormValues;
export type UserFormStep1Keys = 'name' | 'email' | 'gender' | 'country' | 'age';
export type UserFormStep2Keys = 'category' | 'interests' | 'avatar';
export type UserFormStep3Keys = never; // Review step doesn't validate fields
export type GenderValue = 'Male' | 'Female';
