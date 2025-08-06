'use client';

import * as React from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartConfig = {
  complaints: {
    label: 'Complaints',
    color: 'hsl(var(--primary))',
  },
};

type ChartData = {
    name: string;
    count: number;
}

export function ComplaintResolutionChart({data}: {data: ChartData[]}) {
  return (
    <div className="h-[300px] w-full">
      <ChartContainer
        config={chartConfig}
        className="w-full h-full"
      >
        <BarChart
          accessibilityLayer
          data={data}
          margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="name"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <YAxis allowDecimals={false} />
          <Tooltip content={<ChartTooltipContent />} />
          <Bar dataKey="count" fill="var(--color-complaints)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
