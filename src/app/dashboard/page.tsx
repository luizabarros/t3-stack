'use client';

import { DashboardCard } from '@/app/dashboard/components/DashboardCard';
import { ProgressBar } from '@/app/dashboard/components/ProgressCircle';
import { TaskTimeline } from '@/app/dashboard/components/TaskTimeline';
import { trpc } from '@/utils/trpc-client';

export default function DashboardPage() {
  const { data: user } = trpc.auth.me.useQuery();
  const { data: tasks } = trpc.tasks.list.useQuery({ page: 1, limit: 10 });

  const totalTasks = tasks?.pagination.total || 0;
  const completedTasks = tasks?.data.filter((task) => task.status === 'completed').length || 0;
  const pendingTasks = tasks?.data.filter((task) => task.status === 'pending').length || 0;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="flex h-screen">
      <main className="flex-1 p-6 space-y-6 overflow-auto">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Olá, {user?.name}</h1>
          <span>Total de tarefas: {totalTasks}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardCard title="Tarefas Pendentes" value={pendingTasks} />
          <DashboardCard title="Tarefas Concluídas" value={completedTasks} />
          <DashboardCard title="Total de Tasks" value={totalTasks} />
          <DashboardCard title="Última Task" value={tasks?.data[0]?.title || '—'} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProgressBar progress={progress} />
          <TaskTimeline tasks={tasks?.data || []} />
        </div>
      </main>
    </div>
  );
}
