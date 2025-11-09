import { StatCards } from '@/components/dashboard/stat-cards';
import { OverviewChart } from '@/components/dashboard/overview-chart';
import { RecentActivity } from '@/components/dashboard/recent-activity';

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

      <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <OverviewChart />
        </div>
        <div>
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
