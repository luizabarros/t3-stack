'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { trpc } from '@/utils/trpc-client';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  const { data: user, isLoading, isError } =
    trpc.users.me.useQuery();

  useEffect(() => {
    if (isLoading) return;

    if (user) {
      router.push('/dashboard');
      return;
    }

    if (isError) {
      router.push('/signin');
    }
  }, [isLoading, user, isError, router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
    </div>
  );
}
