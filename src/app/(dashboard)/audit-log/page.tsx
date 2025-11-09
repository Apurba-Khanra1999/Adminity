import { auditLogs } from '@/lib/data';
import { AuditLogTable } from '@/components/dashboard/audit-log-table';

export default function AuditLogPage() {
  const logs = auditLogs;
  return <AuditLogTable logs={logs} />;
}
