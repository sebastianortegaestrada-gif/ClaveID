import { RoleDashboard } from '@/components/role-dashboard';
import { requireRole } from '@/lib/session';

export default async function VerifierPortalPage() {
  const session = await requireRole(['VERIFIER']);

  return (
    <RoleDashboard
      title="Portal del Verifier"
      description="Pantalla base para flujo de verificación."
      session={session}
    />
  );
}
