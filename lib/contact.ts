import { z } from 'zod';

export const limits = { name: 100, email: 200, message: 5000 };

// Line breaks are refused in the name because it is used in an email header.
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2)
    .max(limits.name)
    .regex(/^[^\r\n]+$/),
  email: z.string().trim().max(limits.email).pipe(z.email()),
  message: z.string().trim().min(10).max(limits.message),
});

export type ContactMessage = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactMessage;
