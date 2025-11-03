// Employee management table for admin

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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Search } from 'lucide-react';

export function EmployeeManagementTable() {
  const { employees, addEmployee } = useAttendanceStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    position: '',
    joinDate: '',
  });

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddEmployee = () => {
    if (
      formData.name &&
      formData.email &&
      formData.department &&
      formData.position &&
      formData.joinDate
    ) {
      addEmployee({
        ...formData,
        status: 'active',
      });
      setFormData({
        name: '',
        email: '',
        department: '',
        position: '',
        joinDate: '',
      });
      setOpenDialog(false);
    }
  };

  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between'>
        <div>
          <CardTitle>Quản lý nhân viên</CardTitle>
          <CardDescription>
            Xem danh sách nhân viên và thêm nhân viên mới
          </CardDescription>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button className='gap-2'>
              <Plus className='w-4 h-4' />
              Thêm nhân viên
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Thêm nhân viên mới</DialogTitle>
              <DialogDescription>
                Nhập thông tin nhân viên mới
              </DialogDescription>
            </DialogHeader>
            <div className='space-y-4'>
              <div>
                <label className='text-sm font-medium'>Tên nhân viên</label>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder='Nhập tên'
                />
              </div>
              <div>
                <label className='text-sm font-medium'>Email</label>
                <Input
                  type='email'
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder='Nhập email'
                />
              </div>
              <div>
                <label className='text-sm font-medium'>Phòng ban</label>
                <Input
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                  placeholder='Nhập phòng ban'
                />
              </div>
              <div>
                <label className='text-sm font-medium'>Chức vụ</label>
                <Input
                  value={formData.position}
                  onChange={(e) =>
                    setFormData({ ...formData, position: e.target.value })
                  }
                  placeholder='Nhập chức vụ'
                />
              </div>
              <div>
                <label className='text-sm font-medium'>Ngày vào làm</label>
                <Input
                  type='date'
                  value={formData.joinDate}
                  onChange={(e) =>
                    setFormData({ ...formData, joinDate: e.target.value })
                  }
                />
              </div>
              <Button onClick={handleAddEmployee} className='w-full'>
                Thêm nhân viên
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          <div className='relative'>
            <Search className='absolute left-3 top-3 w-4 h-4 text-muted-foreground' />
            <Input
              placeholder='Tìm kiếm nhân viên...'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='pl-10'
            />
          </div>

          <div className='overflow-auto max-h-80'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b'>
                  <th className='text-left py-3 px-4 font-semibold'>Tên</th>
                  <th className='text-left py-3 px-4 font-semibold'>Email</th>
                  <th className='text-left py-3 px-4 font-semibold'>
                    Phòng ban
                  </th>
                  <th className='text-left py-3 px-4 font-semibold'>Chức vụ</th>
                  <th className='text-left py-3 px-4 font-semibold'>
                    Ngày vào
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((employee) => (
                    <tr
                      key={employee.id}
                      className='border-b hover:bg-muted/50'
                    >
                      <td className='py-3 px-4 font-medium'>{employee.name}</td>
                      <td className='py-3 px-4 text-muted-foreground'>
                        {employee.email}
                      </td>
                      <td className='py-3 px-4'>{employee.department}</td>
                      <td className='py-3 px-4'>{employee.position}</td>
                      <td className='py-3 px-4'>{employee.joinDate}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className='py-8 text-center text-muted-foreground'
                    >
                      Không tìm thấy nhân viên
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className='text-sm text-muted-foreground'>
            Hiển thị {filteredEmployees.length} nhân viên
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
