import { z } from 'zod';
import { UserRole } from '../../models/User';

export const updateUserSchema = z.object({
  body: z.object({
    username: z.string().min(3, 'Username must be at least 3 characters long').optional(),
    email: z.string().email('Invalid email address').optional(),
    role: z.nativeEnum(UserRole).optional(),
  }),
});

export type TUpdateUserInput = z.infer<typeof updateUserSchema>['body'];
