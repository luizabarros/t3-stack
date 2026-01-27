'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';
import {
  Task,
  updateTaskSchema,
  createTaskSchema,
  CreateTaskInput,
  UpdateTaskInput,
} from '@/app/schemas/task-schema';
import { z } from 'zod';
import { toast } from '@/hooks/use-toast';

interface Props {
  task?: Task | null;
  onSubmit: (data: CreateTaskInput | UpdateTaskInput) => Promise<void>;
  submitLabel: string;
  triggerButton?: React.ReactNode;
  setTaskBeingEdited?: (task: Task | null) => void;
}

export default function TaskFormDialog({
  task,
  onSubmit,
  submitLabel,
  triggerButton,
  setTaskBeingEdited,
}: Props) {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [status, setStatus] = useState<Task['status']>(task?.status || 'pending');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setStatus(task.status);
    }
  }, [task]);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const schema = task ? updateTaskSchema : createTaskSchema;
      const validated = schema.parse({
        id: task?.id,
        title,
        description,
        status,
      });

      await onSubmit(validated);

      if (!task) {
        setTitle('');
        setDescription('');
        setStatus('pending');
      }

      setTaskBeingEdited?.(task || null);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: 'Erro',
          description: error.errors[0]?.message,
          variant: 'destructive',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      {triggerButton ? (
        <DialogTrigger asChild>{triggerButton}</DialogTrigger>
      ) : (
        <DialogTrigger asChild>
          <div className="flex justify-end">
            <Button>{submitLabel}</Button>
          </div>
        </DialogTrigger>
      )}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{submitLabel} Tarefa</DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Título" />
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descrição"
          />
          <Button onClick={handleSubmit} disabled={loading}>
            {loading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
            {submitLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
