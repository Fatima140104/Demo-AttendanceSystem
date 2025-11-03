"use client"

import { useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { Clock, History, FileText, LogOut, Menu, X } from "lucide-react"
import { useAttendanceStore } from "@/store/attendance-store"

export function MobileBottomNav() {
  const pathname = usePathname()
  const router = useRouter()
  const { logout, currentUser } = useAttendanceStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { icon: Clock, label: "Chấm công", href: "/employee/dashboard" },
    { icon: History, label: "Lịch sử", href: "/employee/history" },
    { icon: FileText, label: "Yêu cầu", href: "/employee/requests" },
  ]

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleNavClick = (href: string) => {
    router.push(href)
    setMobileMenuOpen(false)
  }

  return (
    <>
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-md z-40 md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Menu Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Menu</h2>
          <button onClick={() => setMobileMenuOpen(false)} className="p-1">
            <X size={24} />
          </button>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-200">
          <p className="font-medium text-gray-900">{currentUser?.name}</p>
          <p className="text-sm text-gray-500">{currentUser?.email}</p>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? "bg-blue-100 text-blue-600 font-medium" : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors font-medium"
          >
            <LogOut size={20} />
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden">
        <div className="flex justify-around items-center h-16">
          {/* Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-col items-center justify-center w-full h-full gap-1 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <Menu size={24} />
            <span className="text-xs font-medium">Menu</span>
          </button>

          {/* Navigation Items */}
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
                  isActive ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <Icon size={24} />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
