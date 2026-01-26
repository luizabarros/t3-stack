import { protectedProcedure } from '@/server/middleware/isAuthenticated';
import { router } from '@/server/trpc/trpc-server';

export const usersRouter = router({
  me: protectedProcedure.query(({ ctx }) => {
    return ctx.user;
  }),
});
