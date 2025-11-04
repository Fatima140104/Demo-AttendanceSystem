// Navigation component for switching between admin and employee views

'use client';

import { useAttendanceStore } from '@/store/attendance-store';
import { Button } from '@/components/ui/button';
import { LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const { currentUser, userRole, setCurrentUser } = useAttendanceStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setCurrentUser(null, 'employee');
  };

  if (!currentUser) return null;

  return (
    <nav className='bg-primary text-primary-foreground shadow-md sticky top-0 z-50'>
      <div className='max-w-8xl mx-auto px-5 py-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <h1 className='text-xl font-bold'>Hệ thống chấm công</h1>
          </div>

          <div className='hidden md:flex items-center gap-4'>
            <div className='text-sm'>
              <p className='font-semibold'>{currentUser.name}</p>
              <p className='text-xs opacity-90'>
                {userRole === 'admin' ? 'Quản trị viên' : 'Nhân viên'}
              </p>
            </div>
            <Button
              variant='ghost'
              size='sm'
              onClick={handleLogout}
              className='text-primary-foreground hover:bg-primary/90'
            >
              <LogOut className='w-4 h-4' />
            </Button>
          </div>

          <div className='md:hidden'>
            <Button
              variant='ghost'
              size='sm'
              onClick={handleLogout}
              className='w-full text-primary-foreground hover:bg-primary/90'
            >
              <LogOut className='w-4 h-4 mr-2' />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
