'use server';

import { auth } from '@/lib/auth';

export async function signUpUser(name: string, email: string, password: string) {
  const result = await auth.api.signUpEmail({
    body: {
      name,
      email,
      password,
      callbackURL: '/dashboard',
    },
  });

  if (!result || !result.user) {
    throw new Error('Não foi possível criar a conta');
  }

  return result.user;
}
