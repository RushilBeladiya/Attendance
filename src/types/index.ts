// src/types/index.ts

export type UserRole = 'admin' | 'staff';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AttendanceRecord {
  userId: string;
  date: string;
  status: 'present' | 'absent' | 'leave';
}

export interface Holiday {
  id: string;
  date: string;
  description: string;
}

export interface Settings {
  notificationsEnabled: boolean;
  theme: 'light' | 'dark';
}