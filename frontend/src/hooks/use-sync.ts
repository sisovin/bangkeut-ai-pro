'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/lib/auth-context';

// Type definitions based on API contract
interface Package {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  duration: number;
  credits?: number;
  features: Record<string, unknown>;
  isPopular: boolean;
  isActive: boolean;
  serviceId: string;
  createdAt: string;
  updatedAt: string;
}

interface Order {
  id: string;
  userId: string;
  packageId: string;
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'FAILED';
  amount: number;
  currency: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

interface Payment {
  id: string;
  orderId: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'SUCCEEDED' | 'FAILED' | 'REFUNDED';
  method: 'STRIPE' | 'PAYPAL' | 'CRYPTO';
  stripePaymentIntentId?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

interface UserService {
  id: string;
  userId: string;
  serviceId: string;
  packageId?: string;
  expiresAt: string;
  credits?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ApiKey {
  id: string;
  userId: string;
  name: string;
  key: string;
  prefix: string;
  lastUsed?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface SyncData {
  packages?: Package[];
  orders?: Order[];
  payments?: Payment[];
  userServices?: UserService[];
  apiKeys?: ApiKey[];
  lastSyncTimestamp?: string;
}

interface SyncConflict {
  type: string;
  id: string;
  local: Record<string, unknown>;
  server: Record<string, unknown>;
}

interface SyncResult {
  success: boolean;
  syncedRecords: number;
  conflicts: SyncConflict[];
  errors: string[];
  lastSyncTimestamp: string;
}

export function useSync() {
  const { user } = useAuth();
  const [isOnline, setIsOnline] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);

  // Check online status
  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    updateOnlineStatus();

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  // Load last sync time from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('lastSyncTime');
    if (stored) {
      setLastSyncTime(stored);
    }
  }, []);

  const syncNow = useCallback(async (): Promise<boolean> => {
    if (!user || !isOnline) return false;

    setIsSyncing(true);
    try {
      // Get local changes (this would be implemented based on your local storage strategy)
      const localData: SyncData = {
        lastSyncTimestamp: lastSyncTime || undefined,
      };

      // Call sync API
      const response = await fetch('/api/sync/bidirectional', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
        body: JSON.stringify(localData),
      });

      if (!response.ok) {
        throw new Error('Sync failed');
      }

      const result: SyncResult & { serverData: SyncData } = await response.json();

      // Update local data with server changes
      if (result.serverData) {
        // Here you would update your local state/cache with serverData
        // This depends on your specific caching strategy
      }

      // Update last sync time
      const newSyncTime = result.lastSyncTimestamp;
      setLastSyncTime(newSyncTime);
      localStorage.setItem('lastSyncTime', newSyncTime);

      return result.success;
    } catch (error) {
      console.error('Sync error:', error);
      return false;
    } finally {
      setIsSyncing(false);
    }
  }, [user, isOnline, lastSyncTime]);

  const getSyncData = useCallback(async (): Promise<SyncData | null> => {
    if (!user || !isOnline) return null;

    try {
      const response = await fetch(`/api/sync?lastSyncTimestamp=${lastSyncTime || ''}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to get sync data');
      }

      return await response.json();
    } catch (error) {
      console.error('Get sync data error:', error);
      return null;
    }
  }, [user, isOnline, lastSyncTime]);

  return {
    isOnline,
    isSyncing,
    lastSyncTime,
    syncNow,
    getSyncData,
  };
}