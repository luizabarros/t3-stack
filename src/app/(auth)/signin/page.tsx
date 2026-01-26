'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { trpc } from '@/utils/trpc-client';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

import { signInSchema, SignInInput } from '@/app/schemas/signin-schema';
import { signInUser } from '@/app/actions/signIn';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function SignIn() {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { data: user, isLoading } = trpc.auth.me.useQuery();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace('/dashboard');
    }
  }, [user, isLoading, router]);

  const onSubmit = async (data: SignInInput) => {
    try {
      await signInUser(data.email, data.password);

      toast({
        title: 'Login realizado',
        description: 'Bem-vindo de volta!',
      });

      router.replace('/dashboard');
    } catch(error) {
      toast({
        variant: 'destructive',
        title: 'Erro ao entrar',
        description: 'Email ou senha inválidos.',
      });
    }
  };

  if (isLoading || user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="mx-auto mt-20 max-w-md rounded border p-6">
      <h1 className="mb-4 text-2xl font-semibold">Entrar</h1>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="Email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Senha</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Senha" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting
              ? 'Entrando...'
              : 'Entrar'}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            Não tem conta?{' '}
            <Link
              href="/signup"
              className="font-medium text-primary hover:underline"
            >
              Criar
            </Link>
          </div>
        </form>
      </Form>
    </div>
  );
}
