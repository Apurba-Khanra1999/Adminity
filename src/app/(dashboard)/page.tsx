import { StatCards } from '@/components/dashboard/stat-cards';
import { OverviewChart } from '@/components/dashboard/overview-chart';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { RoleDistributionChart } from '@/components/dashboard/role-distribution-chart';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome back! Here's a quick overview of your system.
        </p>
      </div>

      <StatCards />

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <OverviewChart />
        </div>
        <div className="lg:col-span-2">
          <RoleDistributionChart />
        </div>
      </div>
      <RecentActivity />
    </div>
  );
}
