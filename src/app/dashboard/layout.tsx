import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nextHeaders = await headers(); 

  const plainHeaders: Record<string, string> = {};
  for (const [key, value] of nextHeaders.entries()) {
    plainHeaders[key] = value;
  }

  const session = await auth.api.getSession({
    headers: plainHeaders,
  });

  if (!session) {
    redirect('/signin');
  }

  return <>{children}</>;
}
