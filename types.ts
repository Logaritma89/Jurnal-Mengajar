
export interface Student {
  id: string;
  name: string;
}

export interface WeeklySchedule {
  id: string;
  studentId: string;
  day: string; // 'Senin', 'Selasa', etc.
  time: string; // '08:00'
}

export interface TeachingLog {
  id: string;
  studentId: string;
  date: string; // ISO format 'YYYY-MM-DD'
  notes?: string;
}

export type TabType = 'harian' | 'rekap' | 'jadwal' | 'pengaturan';

export const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
export const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];
