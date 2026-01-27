'use server';

import { auth } from '@/lib/auth';

export async function signInUser(email: string, password: string) {
  const result = await auth.api.signInEmail({
    body: {
      email,
      password,
      callbackURL: '/dashboard',
    },
  });

  if (!result || !result.user) {
    throw new Error('Email ou senha inválidos');
  }

  return result.user;
}
