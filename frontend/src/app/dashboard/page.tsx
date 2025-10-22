"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  Users,
  Activity,
  CreditCard,
  TrendingUp,
  Settings,
  User,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle
} from "lucide-react"

// Mock data - in real app this would come from API
const stats = [
  {
    title: "Total Users",
    value: "2,543",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Active Sessions",
    value: "1,234",
    change: "+8.2%",
    changeType: "positive" as const,
    icon: Activity,
  },
  {
    title: "API Calls",
    value: "45.2K",
    change: "+23.1%",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
  {
    title: "Revenue",
    value: "$12,543",
    change: "+15.3%",
    changeType: "positive" as const,
    icon: CreditCard,
  },
]

const recentActivities = [
  {
    id: 1,
    type: "user_signup",
    message: "New user registered: john.doe@example.com",
    time: "2 minutes ago",
    status: "success",
  },
  {
    id: 2,
    type: "api_call",
    message: "High API usage detected on authentication service",
    time: "15 minutes ago",
    status: "warning",
  },
  {
    id: 3,
    type: "payment",
    message: "Payment processed: $49.99 for Premium Plan",
    time: "1 hour ago",
    status: "success",
  },
  {
    id: 4,
    type: "system",
    message: "Database backup completed successfully",
    time: "3 hours ago",
    status: "success",
  },
]

const quickActions = [
  {
    title: "View Analytics",
    description: "Detailed insights and reports",
    href: "/analytics",
    icon: BarChart3,
    color: "bg-blue-500",
  },
  {
    title: "Manage Users",
    description: "User accounts and permissions",
    href: "/users",
    icon: Users,
    color: "bg-green-500",
  },
  {
    title: "API Settings",
    description: "Configure API keys and limits",
    href: "/settings",
    icon: Settings,
    color: "bg-purple-500",
  },
  {
    title: "Profile",
    description: "Update your account settings",
    href: "/profile",
    icon: User,
    color: "bg-orange-500",
  },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Welcome back! Here&apos;s what&apos;s happening with your AI Pro platform.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="secondary" className="px-3 py-1">
                <CheckCircle className="w-4 h-4 mr-1" />
                All Systems Operational
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-gray-600 dark:text-gray-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center mt-1">
                  <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium ${stat.changeType === 'positive'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                    {stat.change}
                  </span>
                  <span className="ml-1">from last month</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tasks and frequently accessed features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickActions.map((action) => (
                    <Link key={action.title} href={action.href}>
                      <Card className="hover:shadow-md transition-all duration-200 cursor-pointer border-2 hover:border-gray-300 dark:hover:border-gray-600 group">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${action.color} group-hover:scale-110 transition-transform`}>
                              <action.icon className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                {action.title}
                              </h3>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {action.description}
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest events and system updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <div className={`mt-0.5 ${activity.status === 'success' ? 'text-green-500' :
                        activity.status === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                        }`}>
                        {activity.status === 'success' ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : activity.status === 'warning' ? (
                          <AlertCircle className="h-4 w-4" />
                        ) : (
                          <Clock className="h-4 w-4" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900 dark:text-white font-medium">{activity.message}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Link href="/analytics">
                    <Button variant="outline" className="w-full hover:bg-blue-50 hover:border-blue-200 dark:hover:bg-blue-900/20">
                      View All Activity
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* System Status */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
              <CardDescription>
                Current status of all Bangkeut AI Pro services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-4 border border-green-200 dark:border-green-800 rounded-lg bg-green-50 dark:bg-green-900/20 hover:shadow-md transition-shadow">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="font-medium text-green-900 dark:text-green-100">API Services</p>
                    <p className="text-sm text-green-700 dark:text-green-300">All endpoints responding</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 border border-green-200 dark:border-green-800 rounded-lg bg-green-50 dark:bg-green-900/20 hover:shadow-md transition-shadow">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="font-medium text-green-900 dark:text-green-100">Database</p>
                    <p className="text-sm text-green-700 dark:text-green-300">Connected and healthy</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 border border-green-200 dark:border-green-800 rounded-lg bg-green-50 dark:bg-green-900/20 hover:shadow-md transition-shadow">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="font-medium text-green-900 dark:text-green-100">CDN</p>
                    <p className="text-sm text-green-700 dark:text-green-300">Content delivery active</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
