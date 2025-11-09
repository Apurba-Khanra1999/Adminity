import { roles, users } from '@/lib/data';
import { RolesTable } from '@/components/dashboard/roles-table';

export default function RolesPage() {
  const allRoles = roles;
  const allUsers = users;

  return <RolesTable roles={allRoles} users={allUsers} />;
}
