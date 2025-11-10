'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Upload } from 'lucide-react';

export default function SettingsPage() {
  const { toast } = useToast();
  const [user, setUser] = useState({
    name: 'Admin User',
    email: 'admin@adminity.app',
    avatar: PlaceHolderImages.find(img => img.id === 'avatar-1')?.imageUrl || '',
  });

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Settings Saved',
      description: 'Your profile information has been updated.',
    });
  };
  
  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Password Updated',
      description: 'Your password has been successfully changed.',
    });
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        description="Manage your account settings and preferences."
      />
      
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <h2 className="text-lg font-semibold">Profile</h2>
          <p className="text-sm text-muted-foreground">Update your personal details here.</p>
        </div>
        <div className="md:col-span-2">
          <Card>
            <form onSubmit={handleSaveChanges}>
              <CardContent className="space-y-6 pt-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <Button type="button" variant="outline">
                    <Upload className="mr-2 h-4 w-4" />
                    Change Avatar
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={user.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue={user.email} />
                </div>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button>Save Changes</Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
      
      <Separator />

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <h2 className="text-lg font-semibold">Password</h2>
          <p className="text-sm text-muted-foreground">Change your password here.</p>
        </div>
        <div className="md:col-span-2">
          <Card>
            <form onSubmit={handlePasswordChange}>
              <CardContent className="space-y-4 pt-6">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" />
                </div>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button>Update Password</Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
      
      <Separator />

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <h2 className="text-lg font-semibold">Notifications</h2>
          <p className="text-sm text-muted-foreground">Manage your notification preferences.</p>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardContent className="divide-y pt-6">
                <div className="flex items-center justify-between py-4">
                    <div>
                        <Label htmlFor="system-updates" className="font-medium">System Updates</Label>
                        <p className="text-sm text-muted-foreground">Receive notifications about new features and updates.</p>
                    </div>
                    <Switch id="system-updates" defaultChecked />
                </div>
                <div className="flex items-center justify-between py-4">
                    <div>
                        <Label htmlFor="security-alerts" className="font-medium">Security Alerts</Label>
                        <p className="text-sm text-muted-foreground">Get notified about security-related events.</p>
                    </div>
                    <Switch id="security-alerts" defaultChecked />
                </div>
                 <div className="flex items-center justify-between py-4">
                    <div>
                        <Label htmlFor="weekly-summary" className="font-medium">Weekly Summary</Label>
                        <p className="text-sm text-muted-foreground">Receive a weekly summary of your account activity.</p>
                    </div>
                    <Switch id="weekly-summary" />
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
