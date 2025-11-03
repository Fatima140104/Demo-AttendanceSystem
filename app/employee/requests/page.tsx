// Employee requests page

"use client"

import { useAttendanceStore } from "@/store/attendance-store"
import { Navigation } from "@/components/navigation"
import { EmployeeSidebar } from "@/components/employee-sidebar"
import { EmployeeRequestForm } from "@/components/employee-request-form"
import { EmployeeRequestList } from "@/components/employee-request-list"
import { MobileRequestForm } from "@/components/mobile-request-form"
import { MobileRequestList } from "@/components/mobile-request-list"
import { MobileBottomNav } from "@/components/mobile-bottom-nav"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function RequestsPage() {
  const { currentUser, userRole } = useAttendanceStore()
  const router = useRouter()

  useEffect(() => {
    if (!currentUser || userRole !== "employee") {
      router.push("/")
    }
  }, [currentUser, userRole, router])

  if (!currentUser || userRole !== "employee") {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="flex">
        <div className="hidden md:block">
          <EmployeeSidebar />
        </div>
        <main className="flex-1 md:ml-0 pt-16 md:pt-0">
          <div className="hidden md:block max-w-2xl mx-auto px-4 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Yêu cầu</h1>
              <p className="text-muted-foreground mt-2">Gửi và theo dõi các yêu cầu của bạn</p>
            </div>

            <div className="space-y-6">
              <EmployeeRequestForm />
              <EmployeeRequestList />
            </div>
          </div>

          <div className="md:hidden px-4 py-6 pb-24">
            <div className="mb-6">
              <h1 className="text-2xl font-bold">Yêu cầu</h1>
              <p className="text-sm text-gray-600 mt-1">Gửi và theo dõi các yêu cầu của bạn</p>
            </div>

            <MobileRequestList />
          </div>
        </main>
      </div>

      <MobileRequestForm />
      <MobileBottomNav />
    </div>
  )
}
