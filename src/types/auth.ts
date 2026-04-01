export type UserRole = 'ISSUER' | 'HOLDER' | 'VERIFIER' | 'INTERNAL_ADMIN';

export type SessionContext = {
  userId: string;
  role: UserRole;
  fullName: string;
  email: string;
};
