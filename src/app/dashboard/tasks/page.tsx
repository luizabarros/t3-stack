'use client';

import { useEffect, useState } from 'react';
import { trpc } from '@/utils/trpc-client';
import { CreateTaskInput, Task } from '@/app/schemas/task-schema';
import { toast } from '@/hooks/use-toast';

import TaskCard from '@/app/dashboard/tasks/components/TaskCard';
import TaskFormDialog from '@/app/dashboard/tasks/components/TaskFormDialog';
import PaginationControls from '@/app/dashboard/components/PaginationControls';
import { Loader2 } from 'lucide-react';

export default function TasksPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [taskBeingEdited, setTaskBeingEdited] = useState<Task | null>(null);
  const [tasksPerPage, setTasksPerPage] = useState(10);

  useEffect(() => {
    const updateTasksPerPage = () => {
      const width = window.innerWidth;

      if (width < 640) {
        // celular
        setTasksPerPage(5);
      } else if (width < 1024) {
        // tablet
        setTasksPerPage(8);
      } else {
        // desktop
        setTasksPerPage(10);
      }
    };

    updateTasksPerPage();

    window.addEventListener('resize', updateTasksPerPage);
    return () => window.removeEventListener('resize', updateTasksPerPage);
  }, []);

  const {
    data: tasksData,
    isLoading,
    refetch,
  } = trpc.tasks.list.useQuery({ page: currentPage, limit: tasksPerPage });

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

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <TaskFormDialog
        onSubmit={async (data) => {
          await createTaskMutation.mutateAsync(data as CreateTaskInput);
        }}
        submitLabel="Criar"
      />

      {tasksData?.data.length === 0 ? (
        <p className="text-center text-gray-500 mt-4">Nenhuma tarefa encontrada.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasksData?.data.map((task: Task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={() => setTaskBeingEdited(task)}
                onDelete={() => deleteTaskMutation.mutate({ id: task.id })}
                updateTask={async (data) => {
                  await updateTaskMutation.mutateAsync(data);
                }}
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
        </>
      )}
    </div>
  );
}
