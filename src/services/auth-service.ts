import { findUserByEmail } from '@/repositories/user-repository';
import { hashPassword } from '@/lib/hash';
import { loginSchema, type LoginInput } from '@/validators/auth-validator';

export async function authenticateUser(input: LoginInput) {
  const parsed = loginSchema.safeParse(input);

  if (!parsed.success) {
    return null;
  }

  const user = await findUserByEmail(parsed.data.email);

  if (!user || user.status !== 'ACTIVE') {
    return null;
  }

  const incomingPasswordHash = hashPassword(parsed.data.password);
  if (incomingPasswordHash !== user.passwordHash) {
    return null;
  }

  return user;
}
