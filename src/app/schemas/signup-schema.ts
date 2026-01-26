import { z } from 'zod';

export const signUpSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres'),
  name: z.string().nonempty('O nome é obrigatório'),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
