'use client';

import * as React from 'react';
import { Pie, PieChart, ResponsiveContainer, Cell, Legend } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartTooltipContent,
  ChartContainer,
  ChartTooltip,
} from '@/components/ui/chart';
import { users, roles } from '@/lib/data';

const roleColors: Record<string, string> = {
  Administrator: 'hsl(var(--chart-1))',
  'Support Specialist': 'hsl(var(--chart-2))',
  'Billing Manager': 'hsl(var(--chart-3))',
  'Content Editor': 'hsl(var(--chart-4))',
  Other: 'hsl(var(--chart-5))',
};

const chartConfig = roles.reduce(
  (acc, role) => {
    acc[role.name] = {
      label: role.name,
      color: roleColors[role.name],
    };
    return acc;
  },
  {} as any
);

export function RoleDistributionChart() {
    const roleCounts = users.reduce((acc, user) => {
        acc[user.role] = (acc[user.role] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const chartData = Object.entries(roleCounts).map(([name, value]) => ({
        name,
        value,
        fill: roleColors[name] || roleColors['Other'],
    }));


  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Role Distribution</CardTitle>
        <CardDescription>User count by assigned role.</CardDescription>
      </CardHeader>
      <CardContent className="h-[350px]">
        <ChartContainer config={chartConfig} className="w-full h-full">
            <ResponsiveContainer>
                <PieChart>
                <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    labelLine={false}
                    label={({
                        cx,
                        cy,
                        midAngle,
                        innerRadius,
                        outerRadius,
                        value,
                        index,
                    }) => {
                        const RADIAN = Math.PI / 180
                        const radius = 12 + innerRadius + (outerRadius - innerRadius)
                        const x = cx + radius * Math.cos(-midAngle * RADIAN)
                        const y = cy + radius * Math.sin(-midAngle * RADIAN)

                        return (
                        <text
                            x={x}
                            y={y}
                            className="fill-muted-foreground text-xs"
                            textAnchor={x > cx ? 'start' : 'end'}
                            dominantBaseline="central"
                        >
                            {chartData[index].name} ({value})
                        </text>
                        )
                    }}
                >
                    {chartData.map((entry) => (
                        <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                    ))}
                </Pie>
                </PieChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
