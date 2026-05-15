export type AuthenticatedUser = {
  id: string;
  name: string;
  email: string;
};

export type SessionPayload = {
  sub: string;
  email: string;
  exp: number;
};
