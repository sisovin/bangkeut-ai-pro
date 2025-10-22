"use client"

import { useAnalytics } from "@/hooks/use-analytics"
import { MetricCard } from "@/components/analytics/metric-card"
import { AnalyticsAreaChart } from "@/components/charts/analytics-area-chart"
import { AnalyticsBarChart } from "@/components/charts/analytics-bar-chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Users,
  Activity,
  CreditCard,
  TrendingUp,
  DollarSign,
  Key,
  RefreshCw,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"

// Mock data for charts - in real app this would come from the API
const userActivityData = [
  { date: "2025-10-01", users: 120, sessions: 180 },
  { date: "2025-10-02", users: 135, sessions: 200 },
  { date: "2025-10-03", users: 142, sessions: 220 },
  { date: "2025-10-04", users: 158, sessions: 240 },
  { date: "2025-10-05", users: 165, sessions: 250 },
  { date: "2025-10-06", users: 172, sessions: 270 },
  { date: "2025-10-07", users: 180, sessions: 290 },
]

const apiUsageData = [
  { name: "Authentication", value: 1250 },
  { name: "Services", value: 890 },
  { name: "Orders", value: 456 },
  { name: "Payments", value: 234 },
  { name: "Analytics", value: 123 },
]

const chartConfig = {
  users: {
    label: "Users",
    color: "hsl(var(--chart-1))",
  },
  sessions: {
    label: "Sessions",
    color: "hsl(var(--chart-2))",
  },
}

const apiUsageConfig = {
  value: {
    label: "Requests",
    color: "hsl(var(--chart-3))",
  },
}

export default function AnalyticsPage() {
  const { data, loading, error, lastUpdated, refetch } = useAnalytics()

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              <CardTitle className="text-destructive">Error Loading Analytics</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">{error}</p>
            <Button onClick={refetch} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with last updated */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time insights into your platform&apos;s performance
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {lastUpdated && (
            <Badge variant="outline" className="text-xs">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </Badge>
          )}
          <Button onClick={refetch} variant="outline" size="sm" disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-3 w-20" />
              </CardContent>
            </Card>
          ))
        ) : (
          <>
            <MetricCard
              title="Total Users"
              value={data?.totalUsers || 0}
              description="Registered users"
              icon={Users}
              trend={{ value: 12.5, label: "from last month" }}
            />
            <MetricCard
              title="Active Users"
              value={data?.activeUsers || 0}
              description="Active this month"
              icon={Activity}
              trend={{ value: 8.2, label: "from last month" }}
            />
            <MetricCard
              title="Total Revenue"
              value={`$${(data?.totalRevenue || 0).toLocaleString()}`}
              description="All time revenue"
              icon={DollarSign}
              trend={{ value: 15.3, label: "from last month" }}
            />
            <MetricCard
              title="API Keys"
              value={data?.totalApiKeys || 0}
              description={`${data?.activeApiKeys || 0} active`}
              icon={Key}
              trend={{ value: 5.1, label: "from last month" }}
            />
          </>
        )}
      </div>

      {/* Charts Section */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="api">API Usage</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>User Activity</CardTitle>
                <CardDescription>
                  Daily active users and sessions over the past week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AnalyticsAreaChart
                  data={userActivityData}
                  config={chartConfig}
                  className="h-[300px]"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Usage by Endpoint</CardTitle>
                <CardDescription>
                  Most requested API endpoints this month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AnalyticsBarChart
                  data={apiUsageData}
                  config={apiUsageConfig}
                  className="h-[300px]"
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Growth</CardTitle>
              <CardDescription>
                User registration and activity trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AnalyticsAreaChart
                data={userActivityData}
                config={chartConfig}
                className="h-[400px]"
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>API Usage Statistics</CardTitle>
              <CardDescription>
                Detailed breakdown of API endpoint usage
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AnalyticsBarChart
                data={apiUsageData}
                config={apiUsageConfig}
                className="h-[400px]"
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
              <CardDescription>
                Revenue trends and payment statistics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <MetricCard
                    title="Total Payments"
                    value={data?.totalPayments || 0}
                    description="All time payments"
                    icon={CreditCard}
                  />
                  <MetricCard
                    title="Successful Payments"
                    value={data?.successfulPayments || 0}
                    description="Completed transactions"
                    icon={TrendingUp}
                  />
                  <MetricCard
                    title="Payment Success Rate"
                    value={`${data?.totalPayments ?
                      Math.round((data.successfulPayments / data.totalPayments) * 100) : 0}%`}
                    description="Success rate"
                    icon={Activity}
                  />
                </div>
                {/* Revenue chart would go here */}
                <div className="h-[300px] flex items-center justify-center border-2 border-dashed border-muted-foreground/25 rounded-lg">
                  <p className="text-muted-foreground">Revenue chart coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}