import { users, roles } from '@/lib/data';
import { UsersTable } from '@/components/dashboard/users-table';

export default function UsersPage() {
  // In a real app, you would fetch this data from an API
  const allUsers = users;
  const allRoles = roles;

  return <UsersTable users={allUsers} roles={allRoles} />;
}
