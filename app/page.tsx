// Home page with role selection and login

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAttendanceStore } from '@/store/attendance-store';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockEmployees } from '@/data/mock-data';
import { Navigation } from '@/components/navigation';
import { useRestoreLogin } from '@/hooks/use-restore-login';
import ColorBends from '@/components/ui/color-bends';
import SplitText from '@/components/ui/split-text';

export default function Home() {
  const router = useRouter();
  const { currentUser, userRole, setCurrentUser } = useAttendanceStore();
  useRestoreLogin();
  const [selectedRole, setSelectedRole] = useState<'admin' | 'employee' | null>(
    null
  );
  const [selectedEmployee, setSelectedEmployee] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      const redirectPath =
        userRole === 'admin' ? '/admin/dashboard' : '/employee/dashboard';
      const timer = setTimeout(() => {
        router.push(redirectPath);
      }, 1000); // 1 second delay for UX feedback
      return () => clearTimeout(timer);
    }
  }, [currentUser, userRole, router]);

  if (currentUser) {
    return (
      <div className='relative h-screen'>
        <ColorBends
          colors={['#ff5c7a', '#8a5cff', '#00ffd060']}
          rotation={10}
          speed={0.2}
          scale={1.2}
          frequency={1}
          warpStrength={1}
          mouseInfluence={0.8}
          parallax={0.9}
          noise={0.1}
          transparent
        />
        <div className='absolute inset-0 z-10'>
          <Navigation />
          <div className='max-w-7xl mx-auto px-4 py-8'>
            {currentUser && (
              <div className='text-center py-12'>
                <SplitText
                  text={`Chào mừng, ${currentUser.name}!`}
                  className='text-2xl font-semibold text-center'
                  delay={10}
                  duration={0.2}
                  ease='power3.out'
                  splitType='chars'
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin='-100px'
                  textAlign='center'
                  // onLetterAnimationComplete={handleAnimationComplete}
                />
                <p className='text-muted-foreground mb-8'>
                  Đang chuyển hướng đến bảng điều khiển...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='relative h-screen'>
      <ColorBends
        colors={['#ff5c7a', '#8a5cff', '#00ffd060']}
        rotation={10}
        speed={0.2}
        scale={1.2}
        frequency={1}
        warpStrength={1}
        mouseInfluence={0.8}
        parallax={0.9}
        noise={0.1}
        transparent
      />
      <div className='absolute inset-0 flex items-center justify-center p-4 z-10'>
        <div className='w-full max-w-md'>
          {!selectedRole ? (
            <Card>
              <CardHeader className='text-center'>
                <CardTitle>Hệ thống chấm công</CardTitle>
                <CardDescription>Chọn vai trò để tiếp tục</CardDescription>
              </CardHeader>
              <CardContent className='space-y-4'>
                <Button
                  onClick={() => setSelectedRole('admin')}
                  className='w-full h-12 text-base'
                >
                  Đăng nhập Quản trị viên
                </Button>
                <Button
                  onClick={() => setSelectedRole('employee')}
                  variant='outline'
                  className='w-full h-12 text-base'
                >
                  Đăng nhập Nhân viên
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader className='text-center'>
                <CardTitle>
                  {selectedRole === 'admin' ? 'Quản trị viên' : 'Nhân viên'}
                </CardTitle>
                <CardDescription>Chọn tài khoản để đăng nhập</CardDescription>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='space-y-2 max-h-110 overflow-y-auto'>
                  {mockEmployees.map((employee) => (
                    <button
                      key={employee.id}
                      onClick={() => {
                        setCurrentUser(employee, selectedRole);
                        setSelectedEmployee(employee.id);
                      }}
                      className='w-full p-3 text-left border rounded-lg hover:bg-blue-50 transition-colors'
                    >
                      <p className='font-semibold text-sm'>{employee.name}</p>
                      <p className='text-xs text-muted-foreground'>
                        {employee.email}
                      </p>
                    </button>
                  ))}
                </div>
                <Button
                  onClick={() => setSelectedRole(null)}
                  variant='outline'
                  className='w-full'
                >
                  Quay lại
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
