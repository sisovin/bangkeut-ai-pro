"use client"

import { useEffect, useState, useCallback } from 'react'

interface AnalyticsData {
  totalUsers: number
  activeUsers: number
  totalOrders: number
  totalRevenue: number
  totalPayments: number
  successfulPayments: number
  totalApiKeys: number
  activeApiKeys: number
  recentActivity: {
    orders: number
    payments: number
    apiKeyUsages: number
  }
}

interface UseAnalyticsOptions {
  refreshInterval?: number
  enableWebSocket?: boolean
}

export function useAnalytics(options: UseAnalyticsOptions = {}) {
  const { refreshInterval = 30000, enableWebSocket = true } = options

  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/analytics/summary')
      if (!response.ok) {
        throw new Error('Failed to fetch analytics data')
      }
      const analyticsData = await response.json()
      setData(analyticsData)
      setLastUpdated(new Date())
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [])

  // WebSocket connection for real-time updates
  useEffect(() => {
    if (!enableWebSocket) return

    let ws: WebSocket | null = null

    const connectWebSocket = () => {
      try {
        // Use the backend WebSocket URL
        const wsUrl = process.env.NODE_ENV === 'production'
          ? `wss://${window.location.host}`
          : `ws://localhost:3333`

        ws = new WebSocket(`${wsUrl}/analytics`)

        ws.onopen = () => {
          console.log('Analytics WebSocket connected')
        }

        ws.onmessage = (event) => {
          try {
            const update = JSON.parse(event.data)
            if (update.type === 'analytics_update') {
              setData(update.data)
              setLastUpdated(new Date())
            }
          } catch (err) {
            console.error('Failed to parse WebSocket message:', err)
          }
        }

        ws.onclose = () => {
          console.log('Analytics WebSocket disconnected')
          // Attempt to reconnect after 5 seconds
          setTimeout(connectWebSocket, 5000)
        }

        ws.onerror = (error) => {
          console.error('Analytics WebSocket error:', error)
        }
      } catch (err) {
        console.error('Failed to connect to WebSocket:', err)
      }
    }

    connectWebSocket()

    return () => {
      if (ws) {
        ws.close()
      }
    }
  }, [enableWebSocket])

  // Periodic refresh
  useEffect(() => {
    fetchAnalytics()

    if (refreshInterval > 0) {
      const interval = setInterval(fetchAnalytics, refreshInterval)
      return () => clearInterval(interval)
    }
  }, [fetchAnalytics, refreshInterval])

  return {
    data,
    loading,
    error,
    lastUpdated,
    refetch: fetchAnalytics,
  }
}