import { z } from 'zod';

export const User_SignUp_Validation = z.object({
  name: z.string().min(1, 'Name is required'),
  age: z.number().int().positive(), // Better to use number for age
  email: z.email('Invalid email address'), // With custom error message
  password: z.string().min(5, 'Password must be at least 5 characters'),
});

export const User_Login_Validatio = z.object({
  email: z.email('Invalidemail address'), // With custom error message
  password: z.string().min(5, 'Password must be at least 5 characters'),
});

export const Url_Shortner_Schema = z.object({
  Url: z.string().url(),
  Code: z.string().optional(),
});
