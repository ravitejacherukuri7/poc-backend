import { z } from 'zod';

export const signupSchema = z.object({
username: z.string().min(3).regex(/^[a-zA-Z0-9]+$/),
email: z.string().email(),
password: z.string().min(8).refine((val) => /[A-Z]/.test(val) && /[0-9]/.test(val) && /[^A-Za-z0-9]/.test(val), {
message: 'Password must include uppercase, number, and symbol',
}),
});

export const loginSchema = z.object({
email: z.string().email(),
password: z.string().min(8),
});