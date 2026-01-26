import { TRPCError } from '@trpc/server';

export const Errors = {
    USER_NOT_FOUND: () =>
        new TRPCError({
        code: 'NOT_FOUND',
        message: 'Usuário não encontrado',
    }),

    TASK_NOT_FOUND: () =>
    new TRPCError({
        code: 'NOT_FOUND',
        message: 'Tarefa não encontrada',
    }),

    TASK_FORBIDDEN: () =>
    new TRPCError({
        code: 'FORBIDDEN',
        message: 'Você não tem permissão para acessar esta tarefa',
    }),
    
    UNAUTHORIZED: () =>
    new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'Usuário não autenticado',
    }),

    INVALID_INPUT: (details?: string) =>
    new TRPCError({
        code: 'BAD_REQUEST',
        message: `Entrada inválida${details ? `: ${details}` : ''}`,
    }),

    INTERNAL_ERROR: () =>
    new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Ocorreu um erro interno. Tente novamente mais tarde.',
    }),
};
