// Admin attendance management page

'use client';

import { useAttendanceStore } from '@/store/attendance-store';
import { AttendanceTable } from '@/components/attendance-table';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AttendancePage() {
  const { currentUser, userRole } = useAttendanceStore();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser || userRole !== 'admin') {
      router.push('/');
    }
  }, [currentUser, userRole, router]);

  if (!currentUser || userRole !== 'admin') {
    return null;
  }

  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold'>Quản lý chấm công</h1>
        <p className='text-muted-foreground mt-2'>
          Xem, tìm kiếm và xuất dữ liệu chấm công
        </p>
      </div>

      <AttendanceTable />
    </div>
  );
}
