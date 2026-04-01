import { createHash } from 'node:crypto';

export function hashPassword(rawPassword: string): string {
  return createHash('sha256').update(rawPassword).digest('hex');
}
