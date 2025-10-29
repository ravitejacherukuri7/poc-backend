import { z } from 'zod';

export const allowedGenres = ['Programming', 'Fiction', 'Science', 'History'] as const;

export const createBookSchema = z.object({
title: z.string().min(3),
author: z.string().min(1),
genre: z.enum(allowedGenres),
year: z.number().int().gte(1800).lte(new Date().getFullYear()),
summary: z.string().max(500).optional(),
});