import { NextResponse } from 'next/server';

import { authenticateUser } from '@/services/auth-service';
import { createSession } from '@/lib/session';

const redirectByRole: Record<string, string> = {
  ISSUER: '/issuer',
  HOLDER: '/holder',
  VERIFIER: '/verifier',
  INTERNAL_ADMIN: '/issuer',
};

export async function POST(request: Request) {
  const body = (await request.json()) as { email?: string; password?: string };

  const user = await authenticateUser({
    email: body.email ?? '',
    password: body.password ?? '',
  });

  if (!user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  await createSession(user.userId);

  return NextResponse.json({
    redirectTo: redirectByRole[user.role] ?? '/login',
  });
}
