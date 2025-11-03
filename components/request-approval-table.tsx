// Request approval table for admin

'use client';

import { useAttendanceStore } from '@/store/attendance-store';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/utils/date-utils';
import { Check, X } from 'lucide-react';

export function RequestApprovalTable() {
  const {
    requests,
    employees,
    getPendingRequests,
    approveRequest,
    rejectRequest,
  } = useAttendanceStore();

  const pendingRequests = getPendingRequests();

  const getRequestTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
      leave: 'Nghỉ phép',
      overtime: 'Làm thêm giờ',
      adjustment: 'Điều chỉnh',
    };
    return labels[type] || type;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Phê duyệt yêu cầu</CardTitle>
        <CardDescription>
          Xem và phê duyệt các yêu cầu từ nhân viên
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className='overflow-auto max-h-80'>
          <table className='w-full text-sm'>
            <thead>
              <tr className='border-b'>
                <th className='text-left py-3 px-4 font-semibold'>Nhân viên</th>
                <th className='text-left py-3 px-4 font-semibold'>Loại</th>
                <th className='text-left py-3 px-4 font-semibold'>Từ ngày</th>
                <th className='text-left py-3 px-4 font-semibold'>Đến ngày</th>
                <th className='text-left py-3 px-4 font-semibold'>Lý do</th>
                <th className='text-left py-3 px-4 font-semibold'>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {pendingRequests.length > 0 ? (
                pendingRequests.map((request) => {
                  const employee = employees.find(
                    (e) => e.id === request.employeeId
                  );
                  return (
                    <tr key={request.id} className='border-b hover:bg-muted/50'>
                      <td className='py-3 px-4 font-medium'>
                        {employee?.name}
                      </td>
                      <td className='py-3 px-4'>
                        {getRequestTypeLabel(request.type)}
                      </td>
                      <td className='py-3 px-4'>
                        {formatDate(request.startDate)}
                      </td>
                      <td className='py-3 px-4'>
                        {formatDate(request.endDate)}
                      </td>
                      <td className='py-3 px-4 text-muted-foreground'>
                        {request.reason}
                      </td>
                      <td className='py-3 px-4'>
                        <div className='flex gap-2'>
                          <Button
                            size='sm'
                            variant='outline'
                            className='gap-1 text-green-600 hover:text-green-700 hover:bg-green-50 bg-transparent'
                            onClick={() => approveRequest(request.id)}
                          >
                            <Check className='w-4 h-4' />
                            Duyệt
                          </Button>
                          <Button
                            size='sm'
                            variant='outline'
                            className='gap-1 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent'
                            onClick={() => rejectRequest(request.id)}
                          >
                            <X className='w-4 h-4' />
                            Từ chối
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className='py-8 text-center text-muted-foreground'
                  >
                    Không có yêu cầu chờ xử lý
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
