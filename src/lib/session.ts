import { randomUUID } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { prisma } from '@/lib/prisma';
import type { SessionContext, UserRole } from '@/types/auth';

const SESSION_COOKIE_NAME = 'claveid_session';
const SESSION_DURATION_HOURS = 12;

export async function createSession(userId: string): Promise<void> {
  const token = randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_DURATION_HOURS * 60 * 60 * 1000);

  await prisma.session.create({
    data: {
      token,
      userId,
      expiresAt,
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
    path: '/',
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (token) {
    await prisma.session.deleteMany({ where: { token } });
  }

  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getSessionContext(): Promise<SessionContext | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date() || session.user.status !== 'ACTIVE') {
    return null;
  }

  return {
    userId: session.userId,
    role: session.user.role,
    fullName: session.user.fullName,
    email: session.user.email,
  };
}

export async function requireRole(allowedRoles: UserRole[]): Promise<SessionContext> {
  const session = await getSessionContext();

  if (!session || !allowedRoles.includes(session.role)) {
    redirect('/login');
  }

  return session;
}
