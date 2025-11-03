// 7-day attendance chart component

"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getLast7Days } from "@/utils/date-utils"
import { useAttendanceStore } from "@/store/attendance-store"

export function AttendanceChart() {
  const { attendance } = useAttendanceStore()
  const last7Days = getLast7Days()

  const chartData = last7Days.map((date) => {
    const dayRecords = attendance.filter((a) => a.date === date)
    return {
      date: new Date(date + "T00:00:00").toLocaleDateString("vi-VN", {
        weekday: "short",
        month: "2-digit",
        day: "2-digit",
      }),
      present: dayRecords.filter((a) => a.status === "present").length,
      absent: dayRecords.filter((a) => a.status === "absent").length,
      late: dayRecords.filter((a) => a.status === "late").length,
    }
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Thống kê chấm công 7 ngày</CardTitle>
        <CardDescription>Tổng quan tình hình chấm công trong tuần</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="present" fill="#10b981" name="Có mặt" />
            <Bar dataKey="absent" fill="#ef4444" name="Vắng mặt" />
            <Bar dataKey="late" fill="#f59e0b" name="Đi muộn" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
