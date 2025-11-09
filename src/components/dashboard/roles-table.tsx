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
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Copy, Trash2 } from 'lucide-react';
import type { Role, User } from '@/lib/types';
import { PageHeader } from './page-header';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface RolesTableProps {
  roles: Role[];
  users: User[];
}

export function RolesTable({ roles: initialRoles, users }: RolesTableProps) {
  const [roles, setRoles] = React.useState(initialRoles);
  const [isSheetOpen, setSheetOpen] = React.useState(false);
  const [selectedRole, setSelectedRole] = React.useState<Role | null>(null);
  const { toast } = useToast();

  const getUserCountForRole = (roleName: string) => {
    return users.filter(user => user.role === roleName).length;
  };

  const handleAddRole = () => {
    setSelectedRole(null);
    setSheetOpen(true);
  };

  const handleEditRole = (role: Role) => {
    setSelectedRole(role);
    setSheetOpen(true);
  };
  
  const handleDuplicateRole = (roleToDuplicate: Role) => {
    const newRole = {
      ...roleToDuplicate,
      id: `role-${Date.now()}`,
      name: `${roleToDuplicate.name} (Copy)`,
    };
    setRoles(prev => [newRole, ...prev]);
    toast({
      title: 'Role Duplicated',
      description: `"${roleToDuplicate.name}" was successfully duplicated as "${newRole.name}".`,
    });
  };

  const handleDeleteRole = (roleId: string) => {
    setRoles(prev => prev.filter(r => r.id !== roleId));
    toast({
        title: 'Role Deleted',
        description: 'The role has been successfully deleted.',
    });
  };

  const handleSaveRole = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const roleData = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
    };

    if (selectedRole) {
      // Editing existing role
      const updatedRole = { ...selectedRole, ...roleData };
      setRoles(roles.map(r => r.id === selectedRole.id ? updatedRole : r));
      toast({ title: 'Role Updated', description: `"${updatedRole.name}" has been updated.` });
    } else {
      // Creating new role
      const newRole: Role = {
        id: `role-${Date.now()}`,
        ...roleData,
        permissions: [],
      };
      setRoles([newRole, ...roles]);
      toast({ title: 'Role Created', description: `New role "${newRole.name}" has been added.` });
    }
    
    setSheetOpen(false);
    setSelectedRole(null);
  };

  return (
    <div className="space-y-6">
       <PageHeader
        title="Roles"
        description="Define and manage user roles and their permissions."
      >
        <Button onClick={handleAddRole}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Define Role
        </Button>
      </PageHeader>
      <div className="overflow-hidden rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Role Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Users</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {roles.map((role) => (
              <TableRow key={role.id}>
                <TableCell className="font-medium">{role.name}</TableCell>
                <TableCell className="max-w-sm truncate text-muted-foreground">{role.description}</TableCell>
                <TableCell>{getUserCountForRole(role.name)}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onSelect={() => handleEditRole(role)}>Edit Role</DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/roles/${role.id}`}>Edit Permissions</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => handleDuplicateRole(role)}>
                        <Copy className="mr-2 h-4 w-4" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <AlertDialog>
                          <AlertDialogTrigger asChild>
                              <DropdownMenuItem
                                  className="text-destructive focus:text-destructive focus:bg-destructive/10"
                                  onSelect={(e) => e.preventDefault()}
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                              <AlertDialogHeader>
                                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                      This action cannot be undone. This will permanently delete the
                                      <span className="font-semibold"> {role.name} </span> role.
                                  </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction
                                      onClick={() => handleDeleteRole(role.id)}
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  >
                                      Yes, delete role
                                  </AlertDialogAction>
                              </AlertDialogFooter>
                          </AlertDialogContent>
                      </AlertDialog>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

       <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="sm:max-w-lg">
          <form onSubmit={handleSaveRole}>
            <SheetHeader>
              <SheetTitle className="font-headline">{selectedRole ? 'Edit Role' : 'Define New Role'}</SheetTitle>
              <SheetDescription>
                {selectedRole ? 'Update the details for this role.' : 'Fill out the form to create a new user role.'}
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 py-8">
              <div className="grid gap-2">
                <Label htmlFor="name">Role Name</Label>
                <Input id="name" name="name" defaultValue={selectedRole?.name} placeholder="e.g. Content Manager" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" defaultValue={selectedRole?.description} placeholder="Describe the responsibilities of this role." required className="min-h-[100px]" />
              </div>
            </div>
            <SheetFooter>
                <SheetClose asChild>
                    <Button variant="outline">Cancel</Button>
                </SheetClose>
              <Button type="submit">Save Role</Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  );
}
