'use client';

import { useState } from 'react';
import { trpc } from '@/utils/trpc-client';
import { Task } from '@/app/schemas/task-schema';
import { toast } from '@/hooks/use-toast';

import TaskCard from '@/components/tasks/TaskCard';
import TaskFormDialog from '@/components/tasks/TaskFormDialog';
import PaginationControls from '@/components/tasks/PaginationControls';

export default function TasksPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [taskBeingEdited, setTaskBeingEdited] = useState<Task | null>(null);
  const TASKS_PER_PAGE = 10;

  const {
    data: tasksData,
    isLoading,
    refetch,
  } = trpc.tasks.list.useQuery({ page: currentPage, limit: TASKS_PER_PAGE });

  const createTaskMutation = trpc.tasks.create.useMutation({
    onSuccess: () => {
      toast({ title: 'Tarefa criada' });
      refetch();
    },
  });

  const updateTaskMutation = trpc.tasks.update.useMutation({
    onSuccess: () => {
      toast({ title: 'Tarefa atualizada' });
      setTaskBeingEdited(null);
      refetch();
    },
  });

  const deleteTaskMutation = trpc.tasks.delete.useMutation({
    onSuccess: () => {
      toast({ title: 'Tarefa deletada' });
      refetch();
    },
  });

  if (isLoading) return <p>Carregando tarefas...</p>;

  return (
    <div className="space-y-4">
      <TaskFormDialog onSubmit={createTaskMutation.mutateAsync} submitLabel="Criar" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasksData?.data.map((task: Task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={() => setTaskBeingEdited(task)}
            onDelete={() => deleteTaskMutation.mutate({ id: task.id })}
            updateTask={updateTaskMutation.mutateAsync}
            taskBeingEdited={taskBeingEdited}
            setTaskBeingEdited={setTaskBeingEdited}
          />
        ))}
      </div>

      <PaginationControls
        currentPage={currentPage}
        totalPages={tasksData?.pagination.totalPages || 1}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
