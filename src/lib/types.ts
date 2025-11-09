export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role['name'];
  status: 'Active' | 'Inactive' | 'Pending';
  createdAt: string;
};

export type Role = {
  id: string;
  name: string;
  description: string;
  permissions: Permission['id'][];
};

export type Permission = {
  id: string;
  name: string;
  description: string;
  category: string;
};

export type AuditLog = {
  id: string;
  userName: User['name'];
  userAvatar: User['avatar'];
  action: string;
  timestamp: string;
  details: string;
};
