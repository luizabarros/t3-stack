import { db, tasks } from '@/server/db';
import { protectedProcedure } from '@/server/middleware/isAuthenticated';
import { router } from '@/server/trpc/trpc-server';
import { eq, and } from 'drizzle-orm';
import { sql } from 'drizzle-orm';
import { z } from 'zod';
import { Errors } from '@/server/trpc/errors';

async function getTaskOrThrow(taskId: string, userId: string) {
  const taskArr = await db.select().from(tasks).where(eq(tasks.id, taskId)).limit(1);

  const task = taskArr[0];
  if (!task) throw Errors.TASK_NOT_FOUND();
  if (task.userId !== userId) throw Errors.TASK_FORBIDDEN();

  return task;
}

export const tasksRouter = router({
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        status: z.enum(['pending', 'in_progress', 'completed']).optional(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      return await db.insert(tasks).values({
        title: input.title,
        description: input.description,
        status: input.status ?? 'pending',
        userId: ctx.user.id,
      });
    }),

  list: protectedProcedure
    .input(
      z.object({
        status: z.enum(['pending', 'in_progress', 'completed']).optional(),
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(100).default(10),
      }),
    )
    .query(async ({ ctx, input }) => {
      const filters = [eq(tasks.userId, ctx.user.id)];
      if (input.status) filters.push(eq(tasks.status, input.status));

      const offset = (input.page - 1) * input.limit;

      const data = await db
        .select({
          id: tasks.id,
          title: tasks.title,
          description: tasks.description,
          status: tasks.status,
          total: sql<number>`count(*) OVER()`,
        })
        .from(tasks)
        .where(and(...filters))
        .limit(input.limit)
        .offset(offset);

      const total = data.length ? data[0].total : 0;

      return {
        data,
        pagination: {
          page: input.page,
          limit: input.limit,
          total,
          totalPages: Math.ceil(total / input.limit),
        },
      };
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string(),
        description: z.string().optional(),
        status: z.enum(['pending', 'in_progress', 'completed']).optional(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      await getTaskOrThrow(input.id, ctx.user.id);

      return await db
        .update(tasks)
        .set({
          title: input.title,
          description: input.description,
          ...(input.status && { status: input.status }),
        })
        .where(eq(tasks.id, input.id));
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await getTaskOrThrow(input.id, ctx.user.id);

      return await db.delete(tasks).where(eq(tasks.id, input.id));
    }),
});
