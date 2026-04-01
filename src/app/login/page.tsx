import { LoginForm } from '@/components/login-form';

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md space-y-4 rounded-xl border bg-white p-6 shadow-sm">
      <h1 className="text-xl font-semibold">Acceso ClaveID</h1>
      <p className="text-sm text-slate-600">Accede con tu rol de emisor, holder o verifier.</p>
      <LoginForm />
    </section>
  );
}
