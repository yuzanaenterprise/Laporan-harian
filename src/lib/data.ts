import type { Branch, PaymentMethod, Account, Service, ExpenseCategory, Staff, Sale, Expense, CashMovement } from './types';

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

// Generate dynamic sales data for the last 30 days
const generateSales = (): Sale[] => {
  const sales: Sale[] = [];
  const today = new Date();
  for (let i = 0; i < 90; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const branch = branches[i % branches.length];
    const service = services[i % services.length];
    const currentStaff = staff.filter(s => s.branchId === branch.id)[i % staff.filter(s => s.branchId === branch.id).length] || staff[0];
    const quantity = 1;
    const price = service.defaultPrice;
    const discount = Math.random() > 0.8 ? 5 : 0;
    const total = quantity * price - discount;
    
    sales.push({
      id: `SALE-${i + 1}`,
      date: date.toISOString().split('T')[0],
      branchId: branch.id,
      invoiceNumber: `INV-${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${(date.getDate()).toString().padStart(2, '0')}-${i + 1}`,
      customer: `Customer ${i + 1}`,
      serviceId: service.id,
      quantity,
      price,
      discount,
      total,
      paymentMethodId: paymentMethods[i % paymentMethods.length].id,
      accountId: accounts.filter(a => a.branchId === branch.id)[i % 2].id,
      staffId: currentStaff.id,
      notes: Math.random() > 0.9 ? 'Needs extra care' : undefined,
    });
  }
  return sales;
};
export const sales: Sale[] = generateSales();

// Generate dynamic expenses data for the last 30 days
const generateExpenses = (): Expense[] => {
    const expenses: Expense[] = [];
    const today = new Date();
    for (let i = 0; i < 50; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - (i*2));
        const branch = branches[i % branches.length];
        const category = expenseCategories[i % expenseCategories.length];
        
        expenses.push({
            id: `EXP-${i + 1}`,
            date: date.toISOString().split('T')[0],
            branchId: branch.id,
            refNumber: `REF-${i + 1}`,
            supplier: `Supplier ${i % 5 + 1}`,
            categoryId: category.id,
            description: `Pembelian ${category.name}`,
            amount: Math.floor(Math.random() * (200 - 10 + 1) + 10),
            paymentMethodId: paymentMethods[i % paymentMethods.length].id,
            accountId: accounts.filter(a => a.branchId === branch.id)[i % 2].id,
            approvedBy: 'Manager',
        });
    }
    return expenses;
};

export const expenses: Expense[] = generateExpenses();

export const cashMovements: CashMovement[] = [
    {
        id: 'CM01',
        date: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString().split('T')[0],
        fromAccountId: 'cash-a',
        toAccountId: 'bank-a',
        branchId: 'C01',
        amount: 500,
        description: 'Setoran harian',
        pic: 'Ahmad'
    },
    {
        id: 'CM02',
        date: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString().split('T')[0],
        fromAccountId: 'bank-b',
        toAccountId: 'cash-b',
        branchId: 'C02',
        amount: 200,
        description: 'Tarik tunai operasional',
        pic: 'Citra'
    }
];
