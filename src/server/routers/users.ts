import { publicProcedure, router } from '@/server/trpc/trpc-server';

export const authRouter = router({
  me: publicProcedure.query(({ ctx }) => {
    return ctx.session?.user ?? null;
  }),
});
