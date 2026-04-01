import { RoleDashboard } from '@/components/role-dashboard';
import { requireRole } from '@/lib/session';

export default async function IssuerDashboardPage() {
  const session = await requireRole(['ISSUER']);

  return (
    <RoleDashboard
      title="Portal de Emisor"
      description="Dashboard base listo para avanzar a emisión y revocación en Fase 3 y 4."
      session={session}
    />
  );
}
