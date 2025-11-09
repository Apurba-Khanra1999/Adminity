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

interface RecentActivityProps {
  logs?: AuditLog[];
  title?: string;
  description?: string;
}

export function RecentActivity({ 
  logs = allAuditLogs, 
  title = "Recent Activity", 
  description = "A log of the most recent changes." 
}: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {logs.length > 0 ? logs.map((log) => (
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
