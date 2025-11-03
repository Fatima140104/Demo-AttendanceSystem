// Utility functions for date formatting and calculations

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString + "T00:00:00")
  return date.toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
}

export const formatTime = (timeString: string): string => {
  if (!timeString) return "-"
  return timeString
}

export const getStatusColor = (status: string): string => {
  switch (status) {
    case "present":
      return "bg-green-100 text-green-800"
    case "absent":
      return "bg-red-100 text-red-800"
    case "late":
      return "bg-yellow-100 text-yellow-800"
    case "half-day":
      return "bg-blue-100 text-blue-800"
    case "approved":
      return "bg-green-100 text-green-800"
    case "rejected":
      return "bg-red-100 text-red-800"
    case "pending":
      return "bg-gray-100 text-gray-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export const getStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    present: "Có mặt",
    absent: "Vắng mặt",
    late: "Đi muộn",
    "half-day": "Nửa ngày",
    approved: "Phê duyệt",
    rejected: "Từ chối",
    pending: "Chờ xử lý",
  }
  return labels[status] || status
}

export const getLast7Days = (): string[] => {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    days.push(date.toISOString().split("T")[0])
  }
  return days
}

export const getAttendanceStats = (records: any[]) => {
  const stats = {
    present: 0,
    absent: 0,
    late: 0,
    halfDay: 0,
  }

  records.forEach((record) => {
    if (record.status === "present") stats.present++
    else if (record.status === "absent") stats.absent++
    else if (record.status === "late") stats.late++
    else if (record.status === "half-day") stats.halfDay++
  })

  return stats
}
