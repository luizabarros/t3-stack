import { router } from '@/server/trpc/trpc-server';
import { tasksRouter } from './tasks';
import { authRouter } from './users';

export const appRouter = router({
  tasks: tasksRouter,
  auth: authRouter,
});

export type AppRouter = typeof appRouter;
