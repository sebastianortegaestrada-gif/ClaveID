import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">ClaveID</h1>
      <p className="text-sm text-slate-600">
        MVP de credencial verificable para validación laboral. Este sistema no sustituye
        identificaciones oficiales gubernamentales.
      </p>
      <Link href="/login" className="inline-flex rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white">
        Iniciar sesión
      </Link>
    </section>
  );
}
