'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { useSync } from '@/hooks/use-sync';

interface SyncStatusProps {
  className?: string;
}

export function SyncStatus({ className }: SyncStatusProps) {
  const { isOnline, isSyncing, lastSyncTime } = useSync();

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Badge variant={isOnline ? 'default' : 'destructive'} className="flex items-center gap-1">
        {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
        {isOnline ? 'Online' : 'Offline'}
      </Badge>

      {isSyncing && (
        <Badge variant="secondary" className="flex items-center gap-1">
          <RefreshCw className="w-3 h-3 animate-spin" />
          Syncing...
        </Badge>
      )}

      {lastSyncTime && (
        <span className="text-sm text-muted-foreground">
          Last sync: {new Date(lastSyncTime).toLocaleTimeString()}
        </span>
      )}
    </div>
  );
}

interface SyncButtonProps {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
}

export function SyncButton({ variant = 'outline', size = 'sm', className }: SyncButtonProps) {
  const { isOnline, isSyncing, syncNow } = useSync();

  const handleSync = async () => {
    if (isOnline && !isSyncing) {
      await syncNow();
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleSync}
      disabled={!isOnline || isSyncing}
      className={`flex items-center gap-2 ${className}`}
    >
      <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
      {isSyncing ? 'Syncing...' : 'Sync Now'}
    </Button>
  );
}