'use client';

import { useEffect } from 'react';
import { useAttendanceStore } from '@/store/attendance-store';

export function useStoreSync() {
  const syncData = useAttendanceStore((state) => state.syncData);

  useEffect(() => {
    // Listen for storage changes from other tabs/pages
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'attendance-store-state') {
        console.log('[v0] Data synced from another tab/page');
        syncData();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Also listen for custom sync events within the same tab
    const handleCustomSync = () => {
      console.log('[v0] Data synced within same tab');
      syncData();
    };

    window.addEventListener('attendance-store-sync', handleCustomSync);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('attendance-store-sync', handleCustomSync);
    };
  }, [syncData]);
}

// Helper function to trigger sync across all listeners
export function triggerStoreSync() {
  window.dispatchEvent(new Event('attendance-store-sync'));
}
