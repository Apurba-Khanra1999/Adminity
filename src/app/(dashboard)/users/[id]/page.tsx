import { notFound } from 'next/navigation';
import { getUserById, auditLogs } from '@/lib/data';
import { PageHeader } from '@/components/dashboard/page-header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { format } from 'date-fns';

const statusStyles: Record<string, string> = {
  Active: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400 border-green-200/80 dark:border-green-800/60',
  Inactive: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400 border-red-200/80 dark:border-red-800/60',
  Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400 border-yellow-200/80 dark:border-yellow-800/60',
};

export default function UserDetailsPage({ params }: { params: { id: string } }) {
  const user = getUserById(params.id);

  if (!user) {
    notFound();
  }

  const userLogs = auditLogs.filter(log => log.userName === user.name);

  return (
    <div className="space-y-6">
      <Link href="/users" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeft className="h-4 w-4" />
        Back to Users
      </Link>
      <PageHeader
        title={user.name}
        description={`Details for user ${user.id}`}
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className='font-headline'>User Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h2 className="text-xl font-semibold">{user.name}</h2>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                    </div>
                    <Separator />
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="font-medium">Role</p>
                            <p><Badge variant="secondary">{user.role}</Badge></p>
                        </div>
                         <div>
                            <p className="font-medium">Status</p>
                            <p><Badge className={statusStyles[user.status]}>{user.status}</Badge></p>
                        </div>
                        <div>
                            <p className="font-medium">Member Since</p>
                            <p className="text-muted-foreground">{format(new Date(user.createdAt), 'dd MMMM, yyyy')}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2">
           <RecentActivity logs={userLogs} title="User Activity" description={`Recent actions performed by ${user.name}.`} showViewAll={false}/>
        </div>
      </div>
    </div>
  );
}
