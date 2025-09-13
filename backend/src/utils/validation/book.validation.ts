import { z } from 'zod';

export const createBookSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
    author: z.string().min(1, 'Author is required'),
    genre: z.string().min(1, 'Genre is required'),
    isbn: z.string().min(10, 'ISBN must be at least 10 characters').max(13, 'ISBN must be at most 13 characters'),
    quantity: z.number().int().positive('Quantity must be a positive integer'),
  }),
});

export type TCreateBookInput = z.infer<typeof createBookSchema>['body'];

export const updateBookSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required').optional(),
    author: z.string().min(1, 'Author is required').optional(),
    genre: z.string().min(1, 'Genre is required').optional(),
    isbn: z.string().min(10, 'ISBN must be at least 10 characters').max(13, 'ISBN must be at most 13 characters').optional(),
    quantity: z.number().int().positive('Quantity must be a positive integer').optional(),
    available: z.number().int().positive('Available must be a positive integer').optional(),
  }),
});

export type TUpdateBookInput = z.infer<typeof updateBookSchema>['body'];
