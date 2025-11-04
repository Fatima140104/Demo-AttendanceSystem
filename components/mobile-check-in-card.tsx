'use client';

import { useState, useEffect } from 'react';
import { useAttendanceStore } from '@/store/attendance-store';
import { Clock, CheckCircle, AlertCircle, MapPin } from 'lucide-react';
import { useGeolocation } from '@/hooks/use-geolocation';

export function MobileCheckInCard() {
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

  const hasCheckedIn = !!todayRecord?.checkInTime;
  const hasCheckedOut = !!todayRecord?.checkOutTime;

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
    <div className='bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 mb-6'>
      {/* Current Time */}
      <div className='text-center mb-6'>
        <div className='text-4xl font-bold text-blue-900 font-mono'>
          {currentTime || '00:00:00'}
        </div>
        <div className='text-sm text-blue-700 mt-2'>
          {new Date().toLocaleDateString('vi-VN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>
        <div className='mt-2 flex items-center justify-center gap-2 text-xs text-blue-800'>
          <MapPin className='w-4 h-4 mt-0.5' />
          {geoError ? (
            <button onClick={refresh} className='underline'>
              Không thể lấy vị trí. Thử lại?
            </button>
          ) : geoLoading ? (
            <span>Đang xác định vị trí…</span>
          ) : address ? (
            <span
              className='text-center max-w-[22ch] overflow-y-auto'
              title={address}
            >
              {address}
            </span>
          ) : coords ? (
            <span>
              {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
            </span>
          ) : (
            <span>Vị trí chưa sẵn sàng</span>
          )}
        </div>
      </div>

      {/* Status */}
      <div className='bg-white rounded-xl p-4 mb-6'>
        <div className='flex items-center justify-between mb-3'>
          <span className='text-sm text-gray-600'>Trạng thái hôm nay</span>
          {hasCheckedIn && hasCheckedOut ? (
            <CheckCircle className='text-green-500' size={20} />
          ) : hasCheckedIn ? (
            <Clock className='text-blue-500' size={20} />
          ) : (
            <AlertCircle className='text-orange-500' size={20} />
          )}
        </div>
        <div className='space-y-2'>
          <div className='flex justify-between text-sm'>
            <span className='text-gray-600'>Giờ vào:</span>
            <span className='font-semibold text-gray-900'>
              {hasCheckedIn ? todayRecord?.checkInTime : '---'}
            </span>
          </div>
          <div className='flex justify-between text-sm'>
            <span className='text-gray-600'>Giờ ra:</span>
            <span className='font-semibold text-gray-900'>
              {hasCheckedOut ? todayRecord?.checkOutTime : '---'}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className='space-y-3'>
        <button
          onClick={handleCheckIn}
          disabled={hasCheckedIn}
          className={`w-full py-3 rounded-xl font-semibold transition-all ${
            hasCheckedIn
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'bg-green-500 text-white active:scale-95'
          }`}
        >
          {hasCheckedIn ? 'Đã chấm công vào' : 'Chấm công vào'}
        </button>
        <button
          onClick={handleCheckOut}
          disabled={!hasCheckedIn || hasCheckedOut}
          className={`w-full py-3 rounded-xl font-semibold transition-all ${
            !hasCheckedIn || hasCheckedOut
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'bg-red-500 text-white active:scale-95'
          }`}
        >
          {hasCheckedOut ? 'Đã chấm công ra' : 'Chấm công ra'}
        </button>
      </div>
    </div>
  );
}
