'use client';

import { useEffect } from 'react';
import { useAttendanceStore } from '@/store/attendance-store';

export function useRestoreLogin() {
  const { currentUser, syncData } = useAttendanceStore();

  useEffect(() => {
    // Restore persisted state from localStorage on mount
    syncData();
  }, [syncData]);

  return currentUser;
}
