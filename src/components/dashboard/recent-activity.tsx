import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { auditLogs as allAuditLogs } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';
import { AuditLog } from '@/lib/types';
import { Button } from '../ui/button';
import Link from 'next/link';

interface RecentActivityProps {
  logs?: AuditLog[];
  title?: string;
  description?: string;
  showViewAll?: boolean;
}

export function RecentActivity({ 
  logs = allAuditLogs, 
  title = "Recent Activity", 
  description = "A log of the most recent changes.",
  showViewAll = true,
}: RecentActivityProps) {
  
  const recentLogs = logs.sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className='grid gap-2'>
            <CardTitle className="font-headline">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
        </div>
         {showViewAll && <Button asChild size="sm" className="ml-auto gap-1">
            <Link href="/audit-log">View All</Link>
        </Button>}
      </CardHeader>
      <CardContent className="space-y-4">
        {recentLogs.length > 0 ? recentLogs.map((log) => (
          <div key={log.id} className="flex items-center gap-4">
            <Avatar className="h-9 w-9">
              <AvatarImage src={log.userAvatar} alt={log.userName} data-ai-hint="person face" />
              <AvatarFallback>
                {log.userName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <p className="text-sm font-medium leading-none">
                <span className="font-semibold">{log.userName}</span> {log.action.toLowerCase()}
              </p>
              <p className="text-sm text-muted-foreground">{log.details}</p>
            </div>
            <div className="ml-auto text-sm text-muted-foreground">
              {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
            </div>
          </div>
        )) : (
          <p className="text-sm text-muted-foreground">No recent activity to display.</p>
        )}
      </CardContent>
    </Card>
  );
}
