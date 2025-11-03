// Employee request tracking list

"use client"

import { useAttendanceStore } from "@/store/attendance-store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate, getStatusColor, getStatusLabel } from "@/utils/date-utils"

export function EmployeeRequestList() {
  const { currentUser, requests } = useAttendanceStore()

  if (!currentUser) return null

  const employeeRequests = requests.filter((r) => r.employeeId === currentUser.id)
  const sortedRequests = [...employeeRequests].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )

  const getRequestTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
      leave: "Nghỉ phép",
      overtime: "Làm thêm giờ",
      adjustment: "Điều chỉnh",
    }
    return labels[type] || type
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Yêu cầu của tôi</CardTitle>
        <CardDescription>Xem trạng thái các yêu cầu của bạn</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedRequests.length > 0 ? (
            sortedRequests.map((request) => (
              <div key={request.id} className="p-4 border rounded-lg hover:bg-muted/50">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold">{getRequestTypeLabel(request.type)}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(request.startDate)} - {formatDate(request.endDate)}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(request.status)}`}>
                    {getStatusLabel(request.status)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{request.reason}</p>
                {request.approvedAt && (
                  <p className="text-xs text-muted-foreground mt-2">Xử lý lúc: {formatDate(request.approvedAt)}</p>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">Chưa có yêu cầu nào</div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
