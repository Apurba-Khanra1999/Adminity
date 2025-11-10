'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import type { User, Role } from '@/lib/types';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { PageHeader } from './page-header';
import { format } from 'date-fns';

type Status = 'Active' | 'Inactive' | 'Pending';

const statusStyles: Record<Status, string> = {
  Active: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400 border-green-200/80 dark:border-green-800/60',
  Inactive: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400 border-red-200/80 dark:border-red-800/60',
  Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400 border-yellow-200/80 dark:border-yellow-800/60',
};

interface UsersTableProps {
  users: User[];
  roles: Role[];
}

export function UsersTable({ users: initialUsers, roles }: UsersTableProps) {
  const [users, setUsers] = React.useState(initialUsers);
  const [isSheetOpen, setSheetOpen] = React.useState(false);
  const [selectedUser, setSelectedUser] = React.useState<User | null>(null);

  const [searchTerm, setSearchTerm] = React.useState('');
  const [roleFilter, setRoleFilter] = React.useState('all');
  const [statusFilter, setStatusFilter] = React.useState<Status | 'all'>('all');

  const filteredUsers = React.useMemo(() => {
    return users.filter(user => {
      const searchMatch = searchTerm === '' || 
                          user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
      const roleMatch = roleFilter === 'all' || user.role === roleFilter;
      const statusMatch = statusFilter === 'all' || user.status === statusFilter;
      return searchMatch && roleMatch && statusMatch;
    });
  }, [users, searchTerm, roleFilter, statusFilter]);

  const handleAddUser = () => {
    setSelectedUser(null);
    setSheetOpen(true);
  };
  
  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setSheetOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newUser = {
      id: selectedUser ? selectedUser.id : `user-${Date.now()}`,
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      role: formData.get('role') as string,
      status: selectedUser ? selectedUser.status : 'Pending',
      avatar: selectedUser ? selectedUser.avatar : `https://picsum.photos/seed/${Date.now()}/40/40`,
      createdAt: selectedUser ? selectedUser.createdAt : new Date().toISOString(),
    } as User;

    if (selectedUser) {
        setUsers(users.map(u => u.id === newUser.id ? newUser : u));
    } else {
        setUsers([newUser, ...users]);
    }
    
    setSheetOpen(false);
    setSelectedUser(null);
  }

  const handleSetStatus = (userId: string, status: Status) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status } : u));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description={`Manage all ${users.length} user accounts in the system.`}
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Input 
                placeholder="Search users..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-auto"
            />
            <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    {roles.map(role => (
                        <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as Status | 'all')}>
                <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
            </Select>
            <Button onClick={handleAddUser} className="w-full sm:w-auto">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add User
            </Button>
        </div>
      </PageHeader>
      <div className="overflow-hidden rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length > 0 ? filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span>{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.id}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{user.role}</Badge>
                </TableCell>
                <TableCell>
                  <Badge className={statusStyles[user.status]}>{user.status}</Badge>
                </TableCell>
                <TableCell>
                    {format(new Date(user.createdAt), 'dd/MM/yyyy')}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem onSelect={() => handleEditUser(user)}>Edit</DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/users/${user.id}`}>View Details</Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger>Change Status</DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                            <DropdownMenuSubContent>
                                <DropdownMenuItem onSelect={() => handleSetStatus(user.id, 'Active')} disabled={user.status === 'Active'}>
                                    Set to Active
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => handleSetStatus(user.id, 'Inactive')} disabled={user.status === 'Inactive'}>
                                    Set to Inactive
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => handleSetStatus(user.id, 'Pending')} disabled={user.status === 'Pending'}>
                                    Set to Pending
                                </DropdownMenuItem>
                            </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                      </DropdownMenuSub>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

       <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="sm:max-w-lg">
          <form onSubmit={handleSaveUser}>
            <SheetHeader>
              <SheetTitle className="font-headline">{selectedUser ? 'Edit User' : 'Add New User'}</SheetTitle>
              <SheetDescription>
                {selectedUser ? 'Update the details for this user.' : 'Fill out the form to add a new user to the system.'}
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 py-8">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" defaultValue={selectedUser?.name} placeholder="e.g. John Doe" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" name="email" type="email" defaultValue={selectedUser?.email} placeholder="e.g. john.doe@example.com" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role">Role</Label>
                <Select name="role" defaultValue={selectedUser?.role}>
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => (
                      <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <SheetFooter>
                <SheetClose asChild>
                    <Button variant="outline">Cancel</Button>
                </SheetClose>
              <Button type="submit">Save User</Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  );
}
