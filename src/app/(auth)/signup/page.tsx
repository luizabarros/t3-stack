'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { signUpSchema, SignUpInput } from '@/app/schemas/signup-schema';
import { trpc } from '@/utils/trpc-client';
import { useEffect } from 'react';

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
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { signUpUser } from '@/app/actions/signUp';

export default function SignUp() {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      name: '',
    },
  });

  const { data: user, isLoading } = trpc.auth.me.useQuery();

  useEffect(() => {
    if (isLoading) return;

    if (user) {
      router.replace('/dashboard');
    }
  }, [user, isLoading, router]);

  const onSubmit = async (data: SignUpInput) => {
    try {
      await signUpUser(data.name, data.email, data.password);

      toast({
        title: 'Conta criada com sucesso',
        description: 'Você já pode acessar o dashboard.',
      });

      router.push('/dashboard');
    } catch (err) {
      console.log(err);

      toast({
        variant: 'destructive',
        title: 'Erro ao cadastrar',
        description: 'Verifique os dados e tente novamente.',
      });
    }
  };

  return (
    <div className="mx-auto mt-20 max-w-md rounded border p-6">
      <h1 className="mb-4 text-2xl font-semibold">Criar conta</h1>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input type="text" placeholder="Nome" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
            )}
          />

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

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirmar senha</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Confirme a senha" {...field} />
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
              ? 'Criando conta...'
              : 'Criar conta'}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            Já possui uma conta?{' '}
            <Link
              href="/signin"
              className="font-medium text-primary hover:underline"
            >
              Faça login
            </Link>
          </div>
        </form>
      </Form>
    </div>
  );
}
