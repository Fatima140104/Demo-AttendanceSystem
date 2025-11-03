// Admin dashboard page

'use client';

import { useAttendanceStore } from '@/store/attendance-store';
import { StatCard } from '@/components/stat-card';
import { AttendanceChart } from '@/components/attendance-chart';
import { AdminSidebar } from '@/components/admin-sidebar';
import { Navigation } from '@/components/navigation';
import { Users, Clock, AlertCircle, FileText } from 'lucide-react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStoreSync } from '@/hooks/use-store-sync';
import Particles from '@/components/ui/particles';

export default function AdminDashboard() {
  const { currentUser, userRole, attendance, employees, requests } =
    useAttendanceStore();
  const router = useRouter();

  useStoreSync();

  useEffect(() => {
    if (!currentUser || userRole !== 'admin') {
      router.push('/');
    }
  }, [currentUser, userRole, router]);

  if (!currentUser || userRole !== 'admin') {
    return null;
  }

  const today = new Date().toISOString().split('T')[0];
  const todayRecords = attendance.filter((a) => a.date === today);
  const presentCount = todayRecords.filter(
    (a) => a.status === 'present'
  ).length;
  const absentCount = todayRecords.filter((a) => a.status === 'absent').length;
  const lateCount = todayRecords.filter((a) => a.status === 'late').length;
  const pendingRequests = requests.filter((r) => r.status === 'pending').length;

  return (
    <div className='h-screen bg-background overflow-hidden'>
      <Navigation />
      <div className='flex'>
        <AdminSidebar />
        <main className='flex-1 md:ml-0 pt-16 md:pt-0 relative overflow-hidden'>
          <Particles
            particleColors={['#000000', '#221515']}
            particleCount={200}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover={true}
            alphaParticles={false}
            disableRotation={false}
          />
          <div className='absolute inset-0 max-w-7xl mx-auto px-4 py-8 z-10'>
            <div className='mb-8'>
              <h1 className='text-3xl font-bold'>Bảng điều khiển</h1>
              <p className='text-muted-foreground mt-2'>
                Tổng quan hệ thống chấm công
              </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
              <StatCard
                title='Nhân viên có mặt hôm nay'
                value={presentCount}
                icon={<Users className='w-6 h-6' />}
                color='green'
              />
              <StatCard
                title='Nhân viên vắng mặt'
                value={absentCount}
                icon={<AlertCircle className='w-6 h-6' />}
                color='red'
              />
              <StatCard
                title='Nhân viên đi muộn'
                value={lateCount}
                icon={<Clock className='w-6 h-6' />}
                color='yellow'
              />
              <StatCard
                title='Yêu cầu chờ xử lý'
                value={pendingRequests}
                icon={<FileText className='w-6 h-6' />}
                color='blue'
              />
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
              <div className='lg:col-span-2'>
                <AttendanceChart />
              </div>
              <div className='space-y-4'>
                <div className='bg-card rounded-lg border p-4'>
                  <h3 className='font-semibold mb-4'>Thông tin tổng quát</h3>
                  <div className='space-y-3 text-sm'>
                    <div className='flex justify-between'>
                      <span className='text-muted-foreground'>
                        Tổng nhân viên:
                      </span>
                      <span className='font-semibold'>{employees.length}</span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-muted-foreground'>
                        Tổng bản ghi:
                      </span>
                      <span className='font-semibold'>{attendance.length}</span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-muted-foreground'>
                        Yêu cầu chờ:
                      </span>
                      <span className='font-semibold text-yellow-600'>
                        {pendingRequests}
                      </span>
                    </div>
                    <div className='flex justify-between'>
                      <span className='text-muted-foreground'>Hôm nay:</span>
                      <span className='font-semibold'>{today}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
