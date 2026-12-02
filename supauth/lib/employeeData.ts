// Sample employee data for the protected screens (My Shifts and Payroll).
// Kept in one place so it can later be swapped for Supabase queries
// without changing the screens themselves.

export type ShiftStatus = 'upcoming' | 'completed';

export type Shift = {
  id: string;
  date: string; // ISO date, e.g. '2026-12-04'
  startTime: string; // 24h format, e.g. '09:00'
  endTime: string;
  role: string;
  location: string;
  status: ShiftStatus;
};

export type PayStub = {
  id: string;
  periodStart: string;
  periodEnd: string;
  payDate: string;
  hours: number;
  grossPay: number;
  deductions: number;
};

export const HOURLY_RATE = 18.5;

export const shifts: Shift[] = [
  { id: 's1', date: '2026-11-30', startTime: '09:00', endTime: '17:00', role: 'Front Desk', location: 'Downtown Branch', status: 'completed' },
  { id: 's2', date: '2026-12-01', startTime: '12:00', endTime: '20:00', role: 'Front Desk', location: 'Downtown Branch', status: 'completed' },
  { id: 's3', date: '2026-12-03', startTime: '08:00', endTime: '14:00', role: 'Inventory', location: 'Warehouse', status: 'completed' },
  { id: 's4', date: '2026-12-05', startTime: '10:00', endTime: '18:00', role: 'Front Desk', location: 'Downtown Branch', status: 'upcoming' },
  { id: 's5', date: '2026-12-06', startTime: '09:00', endTime: '13:00', role: 'Customer Support', location: 'Remote', status: 'upcoming' },
  { id: 's6', date: '2026-12-08', startTime: '14:00', endTime: '22:00', role: 'Inventory', location: 'Warehouse', status: 'upcoming' },
];

export const payStubs: PayStub[] = [
  { id: 'p1', periodStart: '2026-11-16', periodEnd: '2026-11-29', payDate: '2026-12-04', hours: 62, grossPay: 1147, deductions: 218.5 },
  { id: 'p2', periodStart: '2026-11-02', periodEnd: '2026-11-15', payDate: '2026-11-20', hours: 58, grossPay: 1073, deductions: 204.4 },
  { id: 'p3', periodStart: '2026-10-19', periodEnd: '2026-11-01', payDate: '2026-11-06', hours: 64, grossPay: 1184, deductions: 225.6 },
];

// ---------- helpers ----------

// Hours between two 'HH:MM' times on the same day.
export function shiftHours(startTime: string, endTime: string): number {
  const [startH, startM] = startTime.split(':').map(Number);
  const [endH, endM] = endTime.split(':').map(Number);
  return (endH * 60 + endM - (startH * 60 + startM)) / 60;
}

// '2026-12-04' -> 'Fri, Dec 4'. Uses noon so time zones never shift the day.
export function formatDate(isoDate: string): string {
  return new Date(isoDate + 'T12:00:00').toLocaleDateString('en-CA', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

// '14:00' -> '2:00 PM'
export function formatTime(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${m.toString().padStart(2, '0')} ${suffix}`;
}

export function formatMoney(amount: number): string {
  return '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
