import { z } from 'zod';

export const signInSchema = z.object({
  email: z
    .string()
    .email('Email inválido')
    .transform((val) => val.trim()),
  password: z
    .string()
    .min(6, 'Senha deve ter ao menos 6 caracteres')
    .transform((val) => val.trim()),
});

export type SignInInput = z.infer<typeof signInSchema>;
