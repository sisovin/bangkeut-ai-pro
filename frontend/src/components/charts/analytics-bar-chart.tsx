"use client"

import { Bar, BarChart, XAxis, YAxis } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface AnalyticsBarChartProps {
  data: Array<{
    name: string
  } & Record<string, unknown>>
  config: ChartConfig
  title?: string
  className?: string
}

export function AnalyticsBarChart({
  data,
  config,
  title,
  className,
}: AnalyticsBarChartProps) {
  return (
    <div className={className}>
      {title && (
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
      )}
      <ChartContainer config={config}>
        <BarChart
          data={data}
          margin={{
            left: 12,
            right: 12,
          }}
        >
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => `${value}`}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dashed" />}
          />
          {Object.keys(config).map((key) => {
            if (key === "name") return null
            return (
              <Bar
                key={key}
                dataKey={key}
                fill={`var(--color-${key})`}
                radius={4}
              />
            )
          })}
        </BarChart>
      </ChartContainer>
    </div>
  )
}