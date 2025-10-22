"use client"

import { Area, AreaChart, XAxis, YAxis } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface AnalyticsAreaChartProps {
  data: Array<{
    date: string
  } & Record<string, unknown>>
  config: ChartConfig
  title?: string
  className?: string
}

export function AnalyticsAreaChart({
  data,
  config,
  title,
  className,
}: AnalyticsAreaChartProps) {
  return (
    <div className={className}>
      {title && (
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
      )}
      <ChartContainer config={config}>
        <AreaChart
          data={data}
          margin={{
            left: 12,
            right: 12,
          }}
        >
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => {
              const date = new Date(value)
              return date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })
            }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => `${value}`}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="line" />}
          />
          {Object.keys(config).map((key) => {
            if (key === "date") return null
            return (
              <Area
                key={key}
                dataKey={key}
                type="natural"
                fill={`var(--color-${key})`}
                fillOpacity={0.4}
                stroke={`var(--color-${key})`}
                stackId="a"
              />
            )
          })}
        </AreaChart>
      </ChartContainer>
    </div>
  )
}