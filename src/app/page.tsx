'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { trpc } from '@/utils/trpc-client';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  const { data, isLoading } = trpc.auth.me.useQuery();

  useEffect(() => {
    if (isLoading) return;

    if (data === null) {
      router.replace('/signin');
      return;
    }

    router.replace('/dashboard');
  }, [data, isLoading, router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
    </div>
  );
}
