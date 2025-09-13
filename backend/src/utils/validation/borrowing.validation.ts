import { z } from 'zod';

export const requestBookSchema = z.object({
  body: z.object({
    bookId: z.string().uuid('Invalid book ID'),
  }),
});

export type TRequestBookInput = z.infer<typeof requestBookSchema>['body'];
