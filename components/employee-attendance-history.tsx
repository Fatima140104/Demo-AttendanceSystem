// Employee attendance history component

"use client"

import { useAttendanceStore } from "@/store/attendance-store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate, formatTime, getStatusColor, getStatusLabel } from "@/utils/date-utils"

export function EmployeeAttendanceHistory() {
  const { currentUser, attendance, getEmployeeAttendance } = useAttendanceStore()

  if (!currentUser) return null

  const employeeRecords = getEmployeeAttendance(currentUser.id)
  const sortedRecords = [...employeeRecords].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <Card>
      <CardHeader>
        <CardTitle>Lịch sử chấm công</CardTitle>
        <CardDescription>Xem lịch sử chấm công của bạn</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedRecords.length > 0 ? (
            sortedRecords.map((record) => (
              <div
                key={record.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
              >
                <div className="flex-1">
                  <p className="font-semibold">{formatDate(record.date)}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatTime(record.checkInTime)} - {formatTime(record.checkOutTime)}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(record.status)}`}>
                  {getStatusLabel(record.status)}
                </span>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">Chưa có bản ghi chấm công</div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
