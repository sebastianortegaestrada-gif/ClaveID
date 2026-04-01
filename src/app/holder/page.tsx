import { RoleDashboard } from '@/components/role-dashboard';
import { requireRole } from '@/lib/session';

export default async function HolderWalletPage() {
  const session = await requireRole(['HOLDER']);

  return (
    <RoleDashboard
      title="Wallet del Holder"
      description="Vista base de wallet para credenciales verificables."
      session={session}
    />
  );
}
