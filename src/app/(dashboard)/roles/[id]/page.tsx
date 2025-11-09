import { notFound } from 'next/navigation';
import { getRoleById, permissions as allPermissions } from '@/lib/data';
import { PermissionManager } from '@/components/dashboard/permission-manager';
import { PageHeader } from '@/components/dashboard/page-header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

export default function RoleDetailsPage({ params }: { params: { id: string } }) {
  const role = getRoleById(params.id);

  if (!role) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link href="/roles" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeft className="h-4 w-4" />
        Back to Roles
      </Link>
      <PageHeader
        title={role.name}
        description={role.description}
      />
      <PermissionManager role={role} allPermissions={allPermissions} />
    </div>
  );
}
