'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartTooltipContent,
  ChartTooltip,
  ChartContainer,
} from '@/components/ui/chart';

const data = [
  { name: 'Jan', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'Feb', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'Mar', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'Apr', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'May', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'Jun', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'Jul', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'Aug', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'Sep', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'Oct', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'Nov', total: Math.floor(Math.random() * 50) + 10 },
  { name: 'Dec', total: Math.floor(Math.random() * 50) + 10 },
];

const chartConfig = {
  total: {
    label: 'Users',
    color: 'hsl(var(--primary))',
  },
};

export function OverviewChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Overview</CardTitle>
        <CardDescription>New user sign-ups this year.</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
          <ResponsiveContainer>
            <BarChart data={data} accessibilityLayer>
              <XAxis
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar
                dataKey="total"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
