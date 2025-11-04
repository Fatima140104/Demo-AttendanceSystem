// Admin request approval page

'use client';

import { useAttendanceStore } from '@/store/attendance-store';
import { RequestApprovalTable } from '@/components/request-approval-table';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RequestsPage() {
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
        <h1 className='text-3xl font-bold'>Phê duyệt yêu cầu</h1>
        <p className='text-muted-foreground mt-2'>
          Xem và phê duyệt các yêu cầu từ nhân viên
        </p>
      </div>

      <RequestApprovalTable />
    </div>
  );
}
