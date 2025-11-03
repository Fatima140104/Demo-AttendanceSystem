import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Employee, AttendanceRecord, Request } from '@/data/mock-data';
import { mockEmployees, mockAttendance, mockRequests } from '@/data/mock-data';

interface AttendanceStore {
  // State
  employees: Employee[];
  attendance: AttendanceRecord[];
  requests: Request[];
  currentUser: Employee | null;
  userRole: 'admin' | 'employee';

  // Employee actions
  setCurrentUser: (user: Employee | null, role: 'admin' | 'employee') => void;
  checkIn: (employeeId: string, time: string) => void;
  checkOut: (employeeId: string, time: string) => void;
  submitRequest: (request: Omit<Request, 'id' | 'createdAt'>) => void;

  // Admin actions
  getEmployeeAttendance: (
    employeeId: string,
    startDate?: string,
    endDate?: string
  ) => AttendanceRecord[];
  getPendingRequests: () => Request[];
  approveRequest: (requestId: string) => void;
  rejectRequest: (requestId: string) => void;
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, employee: Partial<Employee>) => void;

  syncData: () => void;
}

export const useAttendanceStore = create<AttendanceStore>()(
  persist(
    (set, get) => ({
      employees: mockEmployees,
      attendance: mockAttendance,
      requests: mockRequests,
      currentUser: null,
      userRole: 'employee',

      setCurrentUser: (user, role) =>
        set({ currentUser: user, userRole: role }),

      checkIn: (employeeId, time) =>
        set((state) => {
          const today = new Date().toISOString().split('T')[0];
          const existingRecord = state.attendance.find(
            (a) => a.employeeId === employeeId && a.date === today
          );

          if (existingRecord) {
            return {
              attendance: state.attendance.map((a) =>
                a.id === existingRecord.id ? { ...a, checkInTime: time } : a
              ),
            };
          }

          return {
            attendance: [
              ...state.attendance,
              {
                id: String(state.attendance.length + 1),
                employeeId,
                date: today,
                checkInTime: time,
                checkOutTime: null,
                status: 'present',
              },
            ],
          };
        }),

      checkOut: (employeeId, time) =>
        set((state) => {
          const today = new Date().toISOString().split('T')[0];
          return {
            attendance: state.attendance.map((a) =>
              a.employeeId === employeeId && a.date === today
                ? { ...a, checkOutTime: time }
                : a
            ),
          };
        }),

      submitRequest: (request) =>
        set((state) => ({
          requests: [
            ...state.requests,
            {
              ...request,
              id: String(state.requests.length + 1),
              createdAt: new Date().toISOString().split('T')[0],
            },
          ],
        })),

      getEmployeeAttendance: (employeeId, startDate, endDate) => {
        const state = get();
        return state.attendance.filter((a) => {
          if (a.employeeId !== employeeId) return false;
          if (startDate && a.date < startDate) return false;
          if (endDate && a.date > endDate) return false;
          return true;
        });
      },

      getPendingRequests: () => {
        const state = get();
        return state.requests.filter((r) => r.status === 'pending');
      },

      approveRequest: (requestId) =>
        set((state) => ({
          requests: state.requests.map((r) =>
            r.id === requestId
              ? {
                  ...r,
                  status: 'approved' as const,
                  approvedBy: 'admin',
                  approvedAt: new Date().toISOString().split('T')[0],
                }
              : r
          ),
        })),

      rejectRequest: (requestId) =>
        set((state) => ({
          requests: state.requests.map((r) =>
            r.id === requestId
              ? {
                  ...r,
                  status: 'rejected' as const,
                  approvedBy: 'admin',
                  approvedAt: new Date().toISOString().split('T')[0],
                }
              : r
          ),
        })),

      addEmployee: (employee) =>
        set((state) => ({
          employees: [
            ...state.employees,
            {
              ...employee,
              id: String(state.employees.length + 1),
            },
          ],
        })),

      updateEmployee: (id, updates) =>
        set((state) => ({
          employees: state.employees.map((e) =>
            e.id === id ? { ...e, ...updates } : e
          ),
        })),

      syncData: () => {
        const stored = localStorage.getItem('attendance-store-state');
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            set({
              employees: parsed.state?.employees || mockEmployees,
              attendance: parsed.state?.attendance || mockAttendance,
              requests: parsed.state?.requests || mockRequests,
            });
          } catch (error) {
            console.error('[v0] Failed to sync data from localStorage:', error);
          }
        }
      },
    }),
    {
      name: 'attendance-store-state',
      partialize: (state) => ({
        employees: state.employees,
        attendance: state.attendance,
        requests: state.requests,
        currentUser: state.currentUser,
        userRole: state.userRole,
      }),
    }
  )
);
