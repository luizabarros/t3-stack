'use client';

import { Task, UpdateTaskInput } from '@/app/schemas/task-schema';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2 } from 'lucide-react';
import TaskFormDialog from './TaskFormDialog';
import { taskStatusMap } from '@/utils/task';

interface Props {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
  updateTask: (data: UpdateTaskInput) => Promise<void>;
  taskBeingEdited: Task | null;
  setTaskBeingEdited: (task: Task | null) => void;
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  updateTask,
  taskBeingEdited,
  setTaskBeingEdited,
}: Props) {
  return (
    <Card>
      <CardHeader className="flex justify-between items-start">
        <CardTitle>{task.title}</CardTitle>
        <div className="w-full flex space-x-2 justify-end">
          <TaskFormDialog
            task={taskBeingEdited?.id === task.id ? taskBeingEdited : null}
            onSubmit={(data) =>
              updateTask({ ...data, id: task.id } as UpdateTaskInput)
            }
            submitLabel="Atualizar"
            triggerButton={
              <Button variant="ghost" size="sm" onClick={onEdit}>
                <Edit2 className="w-4 h-4" />
              </Button>
            }
            setTaskBeingEdited={setTaskBeingEdited}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const confirmed = window.confirm('Tem certeza que deseja deletar esta tarefa?');
              if (confirmed) {
                onDelete();
              }
            }}
          >
            <Trash2 className="w-4 h-4 text-red-500" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p>{task.description}</p>
        <p>Status: {taskStatusMap[task.status]}</p>
      </CardContent>
    </Card>
  );
}
