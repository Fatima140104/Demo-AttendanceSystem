"use client"

import { useAttendanceStore } from "@/store/attendance-store"
import { getStatusColor, getStatusLabel } from "@/utils/date-utils"

export function MobileRequestList() {
  const { currentUser, requests } = useAttendanceStore()

  const userRequests = requests
    .filter((r) => r.employeeId === currentUser?.id)
    .sort((a, b) => new Date(b.submittedDate).getTime() - new Date(a.submittedDate).getTime())

  const getRequestTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      leave: "Nghỉ phép",
      overtime: "Làm thêm giờ",
      adjustment: "Điều chỉnh",
    }
    return labels[type] || type
  }

  return (
    <div className="space-y-3">
      {userRequests.map((request) => {
        const statusColor = getStatusColor(request.status)
        const statusLabel = getStatusLabel(request.status)

        return (
          <div
            key={`${request.employeeId}-${request.submittedDate}`}
            className="bg-white rounded-lg p-4 border border-gray-200"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="text-sm font-semibold text-gray-900">{getRequestTypeLabel(request.type)}</div>
                <div className="text-xs text-gray-500 mt-1">
                  Gửi: {new Date(request.submittedDate).toLocaleDateString("vi-VN")}
                </div>
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColor}`}>{statusLabel}</span>
            </div>

            <div className="space-y-2 text-sm mb-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Từ:</span>
                <span className="font-medium text-gray-900">
                  {new Date(request.startDate).toLocaleDateString("vi-VN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Đến:</span>
                <span className="font-medium text-gray-900">
                  {new Date(request.endDate).toLocaleDateString("vi-VN")}
                </span>
              </div>
            </div>

            <div className="bg-gray-50 rounded p-2">
              <p className="text-xs text-gray-700">{request.reason}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
