'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { authClient } from '@/lib/auth-client';

export function Sidebar() {
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      router.push("/signin");
    } catch (err) {
      console.error("Erro ao sair:", err);
    }
  };

  return (
    <aside className="flex flex-col w-64 h-screen border-r border-gray-200 bg-white">
      <ScrollArea className="flex-1 p-6">
        <nav className="space-y-2">
          <h2 className="text-lg font-semibold mb-4">Menu</h2>
          <ul className="space-y-1">
            <li>
              <Link href="/dashboard">
                <Button variant="ghost" className="w-full justify-start">
                  Dashboard
                </Button>
              </Link>
            </li>
            <li>
              <Link href="/dashboard/tasks">
                <Button variant="ghost" className="w-full justify-start">
                  Tarefas
                </Button>
              </Link>
            </li>
            <li>
              <Link href="/dashboard/users">
                <Button variant="ghost" className="w-full justify-start">
                  Usuário
                </Button>
              </Link>
            </li>
          </ul>
        </nav>
      </ScrollArea>

      <Separator />

      <div className="p-6">
        <Button variant="outline" className="w-full" onClick={handleSignOut}>
          Sair
        </Button>
      </div>
    </aside>
  );
}
