'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { AuditLog } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { PageHeader } from './page-header';
import { format } from 'date-fns';

interface AuditLogTableProps {
  logs: AuditLog[];
}

export function AuditLogTable({ logs: initialLogs }: AuditLogTableProps) {
  const [filter, setFilter] = React.useState('');

  const filteredLogs = initialLogs.filter(log =>
    log.userName.toLowerCase().includes(filter.toLowerCase()) ||
    log.action.toLowerCase().includes(filter.toLowerCase()) ||
    log.details.toLowerCase().includes(filter.toLowerCase())
  ).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Log"
        description="Review all administrative actions and system changes."
      >
        <div className="w-full sm:w-auto">
          <Input 
            placeholder="Filter logs..." 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full sm:w-64"
          />
        </div>
      </PageHeader>
      <div className="overflow-hidden rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Details</TableHead>
              <TableHead>Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLogs.length > 0 ? filteredLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={log.userAvatar} alt={log.userName} />
                      <AvatarFallback>{log.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{log.userName}</span>
                  </div>
                </TableCell>
                <TableCell className="font-semibold">{log.action}</TableCell>
                <TableCell className="text-muted-foreground">{log.details}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span>{format(new Date(log.timestamp), 'MMM d, yyyy')}</span>
                    <span className="text-xs text-muted-foreground">{format(new Date(log.timestamp), 'h:mm:ss a')}</span>
                  </div>
                </TableCell>
              </TableRow>
            )) : (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        No logs found.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
