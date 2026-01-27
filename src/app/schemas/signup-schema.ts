import { z } from 'zod';

export const signUpSchema = z
  .object({
    name: z
      .string()
      .min(1, 'Nome é obrigatório')
      .transform((val) => val.trim()),
    email: z
      .string()
      .email('Email inválido')
      .transform((val) => val.trim()),
    password: z
      .string()
      .min(6, 'Senha deve ter pelo menos 6 caracteres')
      .transform((val) => val.trim()),
    confirmPassword: z
      .string()
      .min(6, 'Confirme a senha')
      .transform((val) => val.trim()),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export type SignUpInput = z.infer<typeof signUpSchema>;
