import Link from 'next/link';

import type { SessionContext } from '@/types/auth';

export function RoleDashboard({
  title,
  session,
  description,
}: {
  title: string;
  session: SessionContext;
  description: string;
}) {
  return (
    <section className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
      <div>
        <h1 className="text-xl font-semibold">{title}</h1>
        <p className="text-sm text-slate-600">{description}</p>
      </div>
      <div className="rounded-lg border bg-slate-50 p-4 text-sm">
        <p>
          <span className="font-medium">Usuario:</span> {session.fullName}
        </p>
        <p>
          <span className="font-medium">Correo:</span> {session.email}
        </p>
        <p>
          <span className="font-medium">Rol:</span> {session.role}
        </p>
      </div>
      <form action="/api/auth/logout" method="post">
        <button className="rounded-md border px-3 py-2 text-sm">Cerrar sesión</button>
      </form>
      <Link href="/" className="block text-sm text-slate-700 underline">
        Volver al inicio
      </Link>
    </section>
  );
}
