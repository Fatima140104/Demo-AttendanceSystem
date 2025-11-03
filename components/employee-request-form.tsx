// Employee request submission form

"use client"

import { useState } from "react"
import { useAttendanceStore } from "@/store/attendance-store"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus } from "lucide-react"

export function EmployeeRequestForm() {
  const { currentUser, submitRequest } = useAttendanceStore()
  const [openDialog, setOpenDialog] = useState(false)
  const [formData, setFormData] = useState({
    type: "leave" as "leave" | "overtime" | "adjustment",
    startDate: "",
    endDate: "",
    reason: "",
  })

  const handleSubmit = () => {
    if (currentUser && formData.startDate && formData.endDate && formData.reason) {
      submitRequest({
        employeeId: currentUser.id,
        type: formData.type,
        startDate: formData.startDate,
        endDate: formData.endDate,
        reason: formData.reason,
        status: "pending",
      })
      setFormData({
        type: "leave",
        startDate: "",
        endDate: "",
        reason: "",
      })
      setOpenDialog(false)
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Gửi yêu cầu</CardTitle>
          <CardDescription>Gửi yêu cầu nghỉ phép, làm thêm giờ hoặc điều chỉnh</CardDescription>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Yêu cầu mới
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Gửi yêu cầu mới</DialogTitle>
              <DialogDescription>Điền thông tin yêu cầu của bạn</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Loại yêu cầu</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  className="w-full px-3 py-2 border rounded-md bg-background"
                >
                  <option value="leave">Nghỉ phép</option>
                  <option value="overtime">Làm thêm giờ</option>
                  <option value="adjustment">Điều chỉnh</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Từ ngày</label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Đến ngày</label>
                <Input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Lý do</label>
                <textarea
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  placeholder="Nhập lý do yêu cầu"
                  className="w-full px-3 py-2 border rounded-md bg-background"
                  rows={4}
                />
              </div>
              <Button onClick={handleSubmit} className="w-full">
                Gửi yêu cầu
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
    </Card>
  )
}
