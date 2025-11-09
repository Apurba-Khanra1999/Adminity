import type { User, Role, Permission, AuditLog } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const avatars = PlaceHolderImages.reduce((acc, img) => {
    acc[img.id] = img.imageUrl;
    return acc;
}, {} as Record<string, string>);

export const permissions: Permission[] = [
  // User Management
  { id: 'perm-user-read', name: 'Read Users', description: 'View user accounts and profiles.', category: 'User Management' },
  { id: 'perm-user-create', name: 'Create Users', description: 'Add new user accounts.', category: 'User Management' },
  { id: 'perm-user-update', name: 'Update Users', description: 'Edit user account information.', category: 'User Management' },
  { id: 'perm-user-delete', name: 'Delete Users', description: 'Remove user accounts from the system.', category: 'User Management' },
  
  // Role Management
  { id: 'perm-role-read', name: 'Read Roles', description: 'View roles and their assigned permissions.', category: 'Role Management' },
  { id: 'perm-role-create', name: 'Create Roles', description: 'Define new roles.', category: 'Role Management' },
  { id: 'perm-role-update', name: 'Update Roles', description: 'Modify existing roles and their permissions.', category: 'Role Management' },
  { id: 'perm-role-delete', name: 'Delete Roles', description: 'Remove roles from the system.', category: 'Role Management' },
  
  // Billing Management
  { id: 'perm-billing-read', name: 'Read Billing', description: 'View billing information and invoices.', category: 'Billing' },
  { id: 'perm-billing-update', name: 'Update Billing', description: 'Modify billing details and payment methods.', category: 'Billing' },
  
  // System Settings
  { id: 'perm-settings-read', name: 'Read Settings', description: 'View system-wide settings.', category: 'System Settings' },
  { id: 'perm-settings-update', name: 'Update Settings', description: 'Change system-wide settings.', category: 'System Settings' },
  
  // Audit Log
  { id: 'perm-audit-read', name: 'Read Audit Log', description: 'View the audit log of all system activities.', category: 'Audit Log' },
];

export const roles: Role[] = [
  {
    id: 'role-admin',
    name: 'Administrator',
    description: 'Has full access to all system features and settings. Can manage users, roles, and system configurations.',
    permissions: permissions.map(p => p.id),
  },
  {
    id: 'role-support',
    name: 'Support Specialist',
    description: 'Can view user accounts and assist with basic issues. Cannot make changes to roles or system settings.',
    permissions: ['perm-user-read', 'perm-audit-read'],
  },
  {
    id: 'role-billing',
    name: 'Billing Manager',
    description: 'Manages financial aspects, including invoices and payment methods. Can view users but cannot modify their profiles.',
    permissions: ['perm-user-read', 'perm-billing-read', 'perm-billing-update'],
  },
  {
    id: 'role-editor',
    name: 'Content Editor',
    description: 'A new role for managing content. Needs permissions to be defined.',
    permissions: [],
  },
];

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', email: 'alice.j@example.com', avatar: avatars['avatar-1'], role: 'Administrator', status: 'Active', createdAt: '2023-01-15T09:30:00Z' },
  { id: 'user-2', name: 'Bob Williams', email: 'bob.w@example.com', avatar: avatars['avatar-2'], role: 'Support Specialist', status: 'Active', createdAt: '2023-02-20T14:00:00Z' },
  { id: 'user-3', name: 'Charlie Brown', email: 'charlie.b@example.com', avatar: avatars['avatar-3'], role: 'Billing Manager', status: 'Active', createdAt: '2023-03-10T11:45:00Z' },
  { id: 'user-4', name: 'Diana Prince', email: 'diana.p@example.com', avatar: avatars['avatar-4'], role: 'Support Specialist', status: 'Inactive', createdAt: '2023-04-05T16:20:00Z' },
  { id: 'user-5', name: 'Ethan Hunt', email: 'ethan.h@example.com', avatar: avatars['avatar-5'], role: 'Billing Manager', status: 'Pending', createdAt: '2023-05-21T08:00:00Z' },
  { id: 'user-6', name: 'Fiona Glenanne', email: 'fiona.g@example.com', avatar: avatars['avatar-6'], role: 'Administrator', status: 'Active', createdAt: '2023-06-18T18:10:00Z' },
  { id: 'user-7', name: 'George Costanza', email: 'george.c@example.com', avatar: avatars['avatar-7'], role: 'Support Specialist', status: 'Active', createdAt: '2023-07-22T10:00:00Z' },
];

export const auditLogs: AuditLog[] = [
  { id: 'log-1', userName: 'Alice Johnson', userAvatar: avatars['avatar-1'], action: 'Updated Role', details: 'Changed permissions for "Support Specialist"', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: 'log-2', userName: 'Alice Johnson', userAvatar: avatars['avatar-1'], action: 'Added User', details: 'Invited george.c@example.com as "Support Specialist"', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
  { id: 'log-3', userName: 'Charlie Brown', userAvatar: avatars['avatar-3'], action: 'Updated Billing', details: 'Changed payment method to "**** 1234"', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() },
  { id: 'log-4', userName: 'Fiona Glenanne', userAvatar: avatars['avatar-6'], action: 'Deactivated User', details: 'Deactivated user diana.p@example.com', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'log-5', userName: 'Alice Johnson', userAvatar: avatars['avatar-1'], action: 'Created Role', details: 'Defined new role "Content Editor"', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
];

// Helper functions to get data
export const getUserById = (id: string) => users.find(u => u.id === id);
export const getRoleById = (id: string) => roles.find(r => r.id === id);
export const getPermissionsByIds = (ids: string[]) => permissions.filter(p => ids.includes(p.id));
export const getUsersCount = () => users.length;
export const getRolesCount = () => roles.length;
