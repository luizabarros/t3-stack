import { Task } from '@/app/schemas/task-schema';
import { Badge } from '@/components/ui/badge';
import { taskStatusMap } from '@/utils/task';

interface TaskTimelineProps {
  tasks: Task[];
}

const statusToBadgeVariant = (
  status: Task['status'],
): 'default' | 'secondary' | 'destructive' | 'outline' => {
  switch (status) {
    case 'completed':
      return 'secondary';
    case 'pending':
      return 'default';
    case 'in_progress':
      return 'outline';
    default:
      return 'destructive';
  }
};

export function TaskTimeline({ tasks }: TaskTimelineProps) {
  return (
    <div className="space-y-2">
      <p className="text-lg font-semibold mb-2">Timeline de Tarefas</p>
      {tasks.length === 0 ? (
        <p className="text-sm text-gray-500">Nenhuma tarefa cadastrada.</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task.id}
            className="flex justify-between items-center border p-2 rounded shadow-sm"
          >
            <span>{task.title}</span>
            <Badge variant={statusToBadgeVariant(task.status)}>
              <p>Status: {taskStatusMap[task.status]}</p>
            </Badge>
          </div>
        ))
      )}
    </div>
  );
}
