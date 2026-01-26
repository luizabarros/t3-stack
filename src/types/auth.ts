export type User = {
  id: string;
  email: string;
  name?: string;
};

export type Session = {
  user: User;
} | null;

export type TRPCContext = {
  session: Session;
  user?: User;
};
