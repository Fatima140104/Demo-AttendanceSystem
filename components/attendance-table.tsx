// Attendance records table with filtering and export

'use client';

import { useState } from 'react';
import { useAttendanceStore } from '@/store/attendance-store';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  formatDate,
  formatTime,
  getStatusColor,
  getStatusLabel,
} from '@/utils/date-utils';
import { Download, Search } from 'lucide-react';

export function AttendanceTable() {
  const { attendance, employees } = useAttendanceStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('');

  const filteredRecords = attendance.filter((record) => {
    const employee = employees.find((e) => e.id === record.employeeId);
    const matchesSearch =
      employee?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      searchTerm === '';
    const matchesStatus =
      filterStatus === 'all' || record.status === filterStatus;
    const matchesDate = filterDate === '' || record.date === filterDate;

    return matchesSearch && matchesStatus && matchesDate;
  });

  const handleExport = () => {
    const headers = ['Nhân viên', 'Ngày', 'Giờ vào', 'Giờ ra', 'Trạng thái'];
    const rows = filteredRecords.map((record) => {
      const employee = employees.find((e) => e.id === record.employeeId);
      return [
        employee?.name || '',
        formatDate(record.date),
        formatTime(record.checkInTime),
        formatTime(record.checkOutTime),
        getStatusLabel(record.status),
      ];
    });

    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quản lý chấm công</CardTitle>
        <CardDescription>
          Xem và quản lý bản ghi chấm công của nhân viên
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          <div className='flex flex-col md:flex-row gap-4'>
            <div className='flex-1 relative'>
              <Search className='absolute left-3 top-3 w-4 h-4 text-muted-foreground' />
              <Input
                placeholder='Tìm kiếm nhân viên...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='pl-10'
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className='px-3 py-2 border rounded-md bg-background'
            >
              <option value='all'>Tất cả trạng thái</option>
              <option value='present'>Có mặt</option>
              <option value='absent'>Vắng mặt</option>
              <option value='late'>Đi muộn</option>
              <option value='half-day'>Nửa ngày</option>
            </select>
            <input
              type='date'
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className='px-3 py-2 border rounded-md bg-background'
            />
            <Button
              onClick={handleExport}
              variant='outline'
              className='gap-2 bg-transparent'
            >
              <Download className='w-4 h-4' />
              Xuất Excel
            </Button>
          </div>

          <div className='overflow-auto max-h-80'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b'>
                  <th className='text-left py-3 px-4 font-semibold'>
                    Nhân viên
                  </th>
                  <th className='text-left py-3 px-4 font-semibold'>Ngày</th>
                  <th className='text-left py-3 px-4 font-semibold'>Giờ vào</th>
                  <th className='text-left py-3 px-4 font-semibold'>Giờ ra</th>
                  <th className='text-left py-3 px-4 font-semibold'>
                    Trạng thái
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((record) => {
                    const employee = employees.find(
                      (e) => e.id === record.employeeId
                    );
                    return (
                      <tr
                        key={record.id}
                        className='border-b hover:bg-muted/50'
                      >
                        <td className='py-3 px-4'>{employee?.name}</td>
                        <td className='py-3 px-4'>{formatDate(record.date)}</td>
                        <td className='py-3 px-4'>
                          {formatTime(record.checkInTime)}
                        </td>
                        <td className='py-3 px-4'>
                          {formatTime(record.checkOutTime)}
                        </td>
                        <td className='py-3 px-4'>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                              record.status
                            )}`}
                          >
                            {getStatusLabel(record.status)}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className='py-8 text-center text-muted-foreground'
                    >
                      Không có bản ghi nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className='text-sm text-muted-foreground'>
            Hiển thị {filteredRecords.length} bản ghi
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
