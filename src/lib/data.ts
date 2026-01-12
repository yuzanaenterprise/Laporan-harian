import type { Branch, PaymentMethod, Account, Service, ExpenseCategory, Staff, Sale, Expense, CashMovement, Attendance, PayrollAdjustment } from './types';
import placeholderData from './placeholder-images.json';

export const branches: Branch[] = [
  { id: 'C01', name: 'Kedai A' },
  { id: 'C02', name: 'Kedai B' },
  { id: 'C03', name: 'Kedai C' },
];

export const paymentMethods: PaymentMethod[] = [
  { id: 'cash', name: 'Cash' },
  { id: 'bank', name: 'Bank Transfer' },
  { id: 'card', name: 'Card' },
  { id: 'ewallet', name: 'E-Wallet' },
];

export const accounts: Account[] = [
  { id: 'cash-a', name: 'Cash Drawer Cabang A', branchId: 'C01' },
  { id: 'bank-a', name: 'Bank Cabang A', branchId: 'C01' },
  { id: 'cash-b', name: 'Cash Drawer Cabang B', branchId: 'C02' },
  { id: 'bank-b', name: 'Bank Cabang B', branchId: 'C02' },
  { id: 'cash-c', name: 'Cash Drawer Cabang C', branchId: 'C03' },
  { id: 'bank-c', name: 'Bank Cabang C', branchId: 'C03' },
  { id: 'external', name: 'Sumber Dana Eksternal', branchId: 'all' },
];

export const services: Service[] = [
  { id: 'S01', name: 'Urut Badan', defaultPrice: 45, category: 'Urut' },
  { id: 'S02', name: 'Bekam Darah', defaultPrice: 30, category: 'Bekam' },
  { id: 'S03', name: 'Paket Sihat', defaultPrice: 70, category: 'Paket' },
  { id: 'S04', name: 'Urut Kaki', defaultPrice: 25, category: 'Urut' },
  { id: 'S05', name: 'Jual Minyak Angin', defaultPrice: 10, category: 'Lainnya' },
];

export const expenseCategories: ExpenseCategory[] = [
  { id: 'E01', name: 'Gaji/Terapis' },
  { id: 'E02', name: 'Sewa' },
  { id: 'E03', name: 'Utiliti' },
  { id: 'E04', name: 'Bahan Habis Pakai' },
  { id: 'E05', name: 'Marketing' },
  { id: 'E06', name: 'Maintenance' },
  { id: 'E07', name: 'Komisi' },
  { id: 'E08', name: 'Transport' },
  { id: 'E09', name: 'Lain-lain' },
];

export const staff: Staff[] = [
  { id: 'ST01', name: 'Ahmad', branchId: 'C01', scheme: 'Gaji', avatarUrl: 'https://picsum.photos/seed/staff1/100/100', gaji: 1500, komisi: 0 },
  { id: 'ST02', name: 'Budi', branchId: 'C01', scheme: 'Komisi', avatarUrl: 'https://picsum.photos/seed/staff2/100/100', gaji: 0, komisi: 50 },
  { id: 'ST03', name: 'Citra', branchId: 'C02', scheme: 'Campuran', avatarUrl: 'https://picsum.photos/seed/staff3/100/100', gaji: 800, komisi: 20 },
  { id: 'ST04', name: 'Dewi', branchId: 'C02', scheme: 'Gaji', avatarUrl: 'https://picsum.photos/seed/staff4/100/100', gaji: 1400, komisi: 0 },
  { id: 'ST05', name: 'Eka', branchId: 'C03', scheme: 'Komisi', avatarUrl: 'https://picsum.photos/seed/staff5/100/100', gaji: 0, komisi: 55 },
];

export const sales: Sale[] = placeholderData.sales.map((s: any) => ({
    ...s,
    date: new Date(new Date().setDate(new Date().getDate() - s.daysAgo)).toISOString().split('T')[0],
}));

export const expenses: Expense[] = placeholderData.expenses.map((e: any) => ({
    ...e,
    date: new Date(new Date().setDate(new Date().getDate() - e.daysAgo)).toISOString().split('T')[0],
}));

export const cashMovements: CashMovement[] = placeholderData.cashMovements.map((m: any) => ({
    ...m,
    date: new Date(new Date().setDate(new Date().getDate() - m.daysAgo)).toISOString().split('T')[0],
}));

export const attendance: Attendance[] = placeholderData.attendance;

export const payrollAdjustments: PayrollAdjustment[] = placeholderData.payrollAdjustments;
