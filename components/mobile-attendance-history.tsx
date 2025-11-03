"use client"

import { useAttendanceStore } from "@/store/attendance-store"
import { formatTime, getStatusColor, getStatusLabel } from "@/utils/date-utils"

export function MobileAttendanceHistory() {
  const { currentUser, attendance } = useAttendanceStore()

  const userAttendance = attendance
    .filter((a) => a.employeeId === currentUser?.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div className="space-y-3">
      {userAttendance.map((record) => {
        const statusColor = getStatusColor(record.status)
        const statusLabel = getStatusLabel(record.status)

        return (
          <div key={`${record.employeeId}-${record.date}`} className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="text-sm font-semibold text-gray-900">
                  {new Date(record.date).toLocaleDateString("vi-VN", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {new Date(record.date).toLocaleDateString("vi-VN", {
                    year: "numeric",
                  })}
                </div>
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColor}`}>{statusLabel}</span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Vào:</span>
                <span className="font-medium text-gray-900">{formatTime(record.checkInTime)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ra:</span>
                <span className="font-medium text-gray-900">{formatTime(record.checkOutTime)}</span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
