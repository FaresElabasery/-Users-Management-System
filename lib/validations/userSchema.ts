import { z } from 'zod';

export const userSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^\+?[0-9\s\-()]{7,15}$/, 'Invalid phone number (must be 7-15 digits, e.g. +12345678)'),
  age: z.coerce
    .number({ invalid_type_error: 'Age must be a number' })
    .min(18, 'Must be at least 18 years old')
    .max(100, 'Must be 100 years old or younger'),
  role: z.enum(['Admin', 'Editor', 'Viewer', 'Manager'], {
    errorMap: () => ({ message: 'Please select a valid role' }),
  }),
  status: z.enum(['active', 'inactive', 'pending'], {
    errorMap: () => ({ message: 'Please select a valid status' }),
  }),
  country: z.string().min(1, 'Please select a country'),
});

export type UserFormValues = z.infer<typeof userSchema>;
export type UserFormKeys = keyof UserFormValues;
export type UserFormStep1Keys = 'name' | 'email' | 'phone' | 'age';
export type UserFormStep2Keys = 'role' | 'status' | 'country';
