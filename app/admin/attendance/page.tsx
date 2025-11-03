// Admin attendance management page

'use client';

import { useAttendanceStore } from '@/store/attendance-store';
import { AdminSidebar } from '@/components/admin-sidebar';
import { Navigation } from '@/components/navigation';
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
    <div className='h-screen bg-background overflow-hidden'>
      <Navigation />
      <div className='flex'>
        <AdminSidebar />
        <main className='flex-1 md:ml-0 pt-16 md:pt-0'>
          <div className='max-w-7xl mx-auto px-4 py-8'>
            <div className='mb-8'>
              <h1 className='text-3xl font-bold'>Quản lý chấm công</h1>
              <p className='text-muted-foreground mt-2'>
                Xem, tìm kiếm và xuất dữ liệu chấm công
              </p>
            </div>

            <AttendanceTable />
          </div>
        </main>
      </div>
    </div>
  );
}
