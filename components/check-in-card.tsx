// Check-in/Check-out card component for employees

'use client';

import { useState, useEffect } from 'react';
import { useAttendanceStore } from '@/store/attendance-store';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, CheckCircle, LogOut, MapPin } from 'lucide-react';
import { useGeolocation } from '@/hooks/use-geolocation';

export function CheckInCard() {
  const { currentUser, attendance, checkIn, checkOut } = useAttendanceStore();
  const [currentTime, setCurrentTime] = useState<string>('');
  const [todayRecord, setTodayRecord] = useState<any>(null);
  const {
    address,
    coords,
    loading: geoLoading,
    error: geoError,
    refresh,
  } = useGeolocation();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentUser) {
      const today = new Date().toISOString().split('T')[0];
      const record = attendance.find(
        (a) => a.employeeId === currentUser.id && a.date === today
      );
      setTodayRecord(record);
    }
  }, [currentUser, attendance]);

  const handleCheckIn = () => {
    if (currentUser) {
      const now = new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      });
      checkIn(currentUser.id, now);
    }
  };

  const handleCheckOut = () => {
    if (currentUser) {
      const now = new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      });
      checkOut(currentUser.id, now);
    }
  };

  return (
    <Card className='bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200'>
      <CardHeader>
        <CardTitle className='flex items-center gap-2'>
          <Clock className='w-5 h-5 text-blue-600' />
          Chấm công
        </CardTitle>
        <CardDescription>Thời gian hiện tại: {currentTime}</CardDescription>
        <div className='mt-2 flex items-start gap-2 text-xs text-muted-foreground'>
          <MapPin className='w-4 h-4 mt-0.5 text-blue-600' />
          <div>
            {geoError ? (
              <button
                onClick={refresh}
                className='underline hover:text-foreground'
              >
                Không thể lấy vị trí. Nhấn để thử lại.
              </button>
            ) : geoLoading ? (
              <span>Đang xác định vị trí…</span>
            ) : address ? (
              <span>Vị trí hiện tại: {address}</span>
            ) : coords ? (
              <span>
                Vĩ độ {coords.lat.toFixed(5)}, Kinh độ {coords.lng.toFixed(5)}
              </span>
            ) : (
              <span>Vị trí chưa sẵn sàng</span>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className='space-y-6'>
          <div className='grid grid-cols-2 gap-4'>
            <div className='bg-white rounded-lg p-4 border border-blue-100'>
              <p className='text-sm text-muted-foreground mb-2'>Giờ vào</p>
              <p className='text-2xl font-bold text-blue-600'>
                {todayRecord?.checkInTime || '-'}
              </p>
            </div>
            <div className='bg-white rounded-lg p-4 border border-blue-100'>
              <p className='text-sm text-muted-foreground mb-2'>Giờ ra</p>
              <p className='text-2xl font-bold text-blue-600'>
                {todayRecord?.checkOutTime || '-'}
              </p>
            </div>
          </div>

          <div className='space-y-3'>
            {!todayRecord?.checkInTime ? (
              <Button
                onClick={handleCheckIn}
                className='w-full h-12 text-base gap-2 bg-green-600 hover:bg-green-700'
              >
                <CheckCircle className='w-5 h-5' />
                Chấm công vào
              </Button>
            ) : !todayRecord?.checkOutTime ? (
              <Button
                onClick={handleCheckOut}
                className='w-full h-12 text-base gap-2 bg-red-600 hover:bg-red-700'
              >
                <LogOut className='w-5 h-5' />
                Chấm công ra
              </Button>
            ) : (
              <div className='bg-green-50 border border-green-200 rounded-lg p-4 text-center'>
                <p className='text-green-700 font-semibold'>
                  Đã chấm công đầy đủ hôm nay
                </p>
              </div>
            )}
          </div>

          {todayRecord && (
            <div className='bg-white rounded-lg p-4 border'>
              <p className='text-sm text-muted-foreground mb-2'>
                Trạng thái hôm nay
              </p>
              <div className='flex items-center justify-between'>
                <span className='font-semibold'>
                  {todayRecord.status === 'present'
                    ? 'Có mặt'
                    : todayRecord.status === 'late'
                    ? 'Đi muộn'
                    : todayRecord.status === 'half-day'
                    ? 'Nửa ngày'
                    : 'Vắng mặt'}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    todayRecord.status === 'present'
                      ? 'bg-green-100 text-green-800'
                      : todayRecord.status === 'late'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {todayRecord.status === 'present'
                    ? '✓'
                    : todayRecord.status === 'late'
                    ? '⚠'
                    : '✗'}
                </span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
