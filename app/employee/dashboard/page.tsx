// Employee check-in/check-out dashboard

'use client';

import { useAttendanceStore } from '@/store/attendance-store';
import { Navigation } from '@/components/navigation';
import { EmployeeSidebar } from '@/components/employee-sidebar';
import { CheckInCard } from '@/components/check-in-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MobileCheckInCard } from '@/components/mobile-check-in-card';
import { MobileBottomNav } from '@/components/mobile-bottom-nav';
import { useStoreSync } from '@/hooks/use-store-sync';

export default function EmployeeDashboard() {
  const { currentUser, userRole } = useAttendanceStore();
  const router = useRouter();

  useStoreSync();

  useEffect(() => {
    if (!currentUser || userRole !== 'employee') {
      router.push('/');
    }
  }, [currentUser, userRole, router]);

  if (!currentUser || userRole !== 'employee') {
    return null;
  }

  return (
    <div className='min-h-screen bg-background'>
      <Navigation />
      <div className='flex'>
        <div className='hidden md:block'>
          <EmployeeSidebar />
        </div>
        <main className='flex-1 md:ml-0 pt-16 md:pt-0'>
          <div className='hidden md:block max-w-2xl mx-auto px-4 py-8'>
            <div className='mb-8'>
              <h1 className='text-3xl font-bold'>Chấm công</h1>
              <p className='text-muted-foreground mt-2'>
                Chấm công vào và ra hôm nay
              </p>
            </div>

            <div className='space-y-6'>
              <CheckInCard />

              <Card>
                <CardHeader>
                  <CardTitle>Thông tin nhân viên</CardTitle>
                  <CardDescription>Thông tin cá nhân của bạn</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className='space-y-4'>
                    <div className='grid grid-cols-2 gap-4'>
                      <div>
                        <p className='text-sm text-muted-foreground'>Tên</p>
                        <p className='font-semibold'>{currentUser.name}</p>
                      </div>
                      <div>
                        <p className='text-sm text-muted-foreground'>Email</p>
                        <p className='font-semibold'>{currentUser.email}</p>
                      </div>
                      <div>
                        <p className='text-sm text-muted-foreground'>
                          Phòng ban
                        </p>
                        <p className='font-semibold'>
                          {currentUser.department}
                        </p>
                      </div>
                      <div>
                        <p className='text-sm text-muted-foreground'>Chức vụ</p>
                        <p className='font-semibold'>{currentUser.position}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className='md:hidden px-4 py-6 pb-24'>
            <div className='mb-6'>
              <h1 className='text-2xl font-bold'>Chấm công</h1>
              <p className='text-sm text-gray-600 mt-1'>
                Chấm công vào và ra hôm nay
              </p>
            </div>

            <MobileCheckInCard />

            <div className='bg-white rounded-lg p-4 border border-gray-200'>
              <h3 className='font-semibold text-gray-900 mb-4'>
                Thông tin nhân viên
              </h3>
              <div className='space-y-3'>
                <div>
                  <p className='text-xs text-gray-600'>Tên</p>
                  <p className='font-medium text-gray-900'>
                    {currentUser.name}
                  </p>
                </div>
                <div>
                  <p className='text-xs text-gray-600'>Email</p>
                  <p className='font-medium text-gray-900'>
                    {currentUser.email}
                  </p>
                </div>
                <div>
                  <p className='text-xs text-gray-600'>Phòng ban</p>
                  <p className='font-medium text-gray-900'>
                    {currentUser.department}
                  </p>
                </div>
                <div>
                  <p className='text-xs text-gray-600'>Chức vụ</p>
                  <p className='font-medium text-gray-900'>
                    {currentUser.position}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <MobileBottomNav />
    </div>
  );
}
