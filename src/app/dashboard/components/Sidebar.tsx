'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { authClient } from '@/lib/auth-client';
import { SidebarInset } from '@/components/ui/sidebar';
import { Menu } from 'lucide-react';

export function Sidebar() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      window.location.href = '/signin';
    } catch (err) {
      console.error('Erro ao sair:', err);
    }
  };

  return (
    <>
      {isMobile && (
        <Button
          variant="outline"
          className="fixed top-4 left-4 z-50"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <Menu size={24} />
        </Button>
      )}

      {(mobileOpen || !isMobile) && (
        <aside
          className={`
            h-screen w-64 border-r border-gray-200 bg-white z-40
            ${isMobile ? 'fixed top-0 left-0 shadow-lg' : 'relative'}
          `}
        >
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
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setShowConfirmModal(true)}
            >
              Sair
            </Button>
          </div>
        </aside>
      )}

      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80">
            <h3 className="text-lg font-semibold mb-4">Confirmação</h3>
            <p className="mb-6">Tem certeza que deseja sair da conta?</p>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setShowConfirmModal(false)}>
                Cancelar
              </Button>
              <Button
                variant="destructive"
                onClick={async () => {
                  await handleSignOut();
                  setShowConfirmModal(false);
                }}
              >
                Sair
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
