import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { Sidebar } from './components/Sidebar';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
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

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 bg-gray-50 p-6 overflow-auto">{children}</main>
    </div>
  );
}
