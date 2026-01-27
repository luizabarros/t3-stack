import { initTRPC } from '@trpc/server';
import { NextRequest } from 'next/server';
import { TRPCContext } from '@/types/auth';
import { auth } from '@/lib/auth';
import superjson from 'superjson';

export const trpc = initTRPC.context<TRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape }) {
    return shape;
  },
});

export const createTRPCContext = async ({ req }: { req: NextRequest }) => {
  const session = await auth.api.getSession({ headers: req.headers });
  return { session };
};

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;

export const router = trpc.router;
export const publicProcedure = trpc.procedure;
