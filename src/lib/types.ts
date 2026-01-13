export type Branch = {
  id: string;
  name: string;
};

export type PaymentMethod = {
  id: string;
  name: string;
};

export type Account = {
  id: string;
  name: string;
  branchId: string | 'all';
};

export type Service = {
  id: string;
  name: string;
  defaultPrice: number;
  category: 'Urut' | 'Bekam' | 'Paket' | 'Lainnya';
};

export type ExpenseCategory = {
  id: string;
  name: string;
};

export type Staff = {
  id: string;
  name: string;
  branchId: string;
  scheme: 'Gaji' | 'Komisi' | 'Campuran';
  avatarUrl: string;
  gaji?: number;
  komisi?: number;
};

export type SaleItem = {
  serviceId: string;
  staffId: string;
  quantity: number;
  price: number;
};

export type Sale = {
  id: string;
  date: string; // Using string to simplify data handling
  branchId: string;
  invoiceNumber: string;
  customer?: string;
  items: SaleItem[];
  total: number;
  paymentMethodId: string;
  accountId: string;
  notes?: string;
};

export type Expense = {
  id: string;
  date: string; // Using string to simplify data handling
  branchId: string;
  refNumber?: string;
  supplier?: string;
  categoryId: string;
  description: string;
  amount: number;
  paymentMethodId: string;
  accountId: string;
  receiptUrl?: string;
  notes?: string;
  approvedBy?: string;
};

export type CashMovement = {
  id: string;
  date: string; // Using string to simplify data handling
  fromAccountId: string;
  toAccountId: string;
  branchId: string;
  amount: number;
  description: string;
  pic: string;
};

export type Attendance = {
  id: string;
  staffId: string;
  checkIn: string; // ISO 8601 format
  checkOut: string; // ISO 8601 format
};

export type PayrollAdjustment = {
  id: string;
  staffId: string;
  period: string; // YYYY-MM
  type: 'bonus' | 'deduction';
  description: string;
  amount: number;
}
