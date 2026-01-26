import { trpc } from '@/server/trpc/trpc-server';
import { Errors } from '../trpc/errors';

export const isAuthenticated = trpc.middleware(({ ctx, next }) => {
  if (!ctx.session || !ctx.session.user) {
    throw Errors.USER_NOT_FOUND();
  }
  return next({
    ctx: {
      user: ctx.session.user,
    },
  });
});

export const protectedProcedure = trpc.procedure.use(isAuthenticated);
