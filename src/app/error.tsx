'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    toast({
      variant: 'destructive',
      title: 'Ocorreu um erro',
      description: error.message || 'Algo deu errado no aplicativo',
    });
  }, [error, toast]);

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold">Oops! Algo deu errado.</h1>
      <p className="text-muted-foreground">
        {error.message || 'Estamos trabalhando para resolver isso.'}
      </p>
      <div className="flex gap-2 mt-4">
        <Button onClick={() => reset()}>Tentar novamente</Button>
        <Button variant="outline" onClick={() => router.push('/')}>
          Voltar para Home
        </Button>
      </div>
    </div>
  );
}
