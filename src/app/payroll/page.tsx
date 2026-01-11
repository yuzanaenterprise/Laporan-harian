
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { staff, attendance, sales, payrollAdjustments, branches } from "@/lib/data";
import type { Staff, Sale, Attendance, PayrollAdjustment } from "@/lib/types";
import { Printer, FileText, Landmark } from "lucide-react";
import { format, getMonth, getYear, parse } from "date-fns";
import id from "date-fns/locale/id";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


const OVERTIME_RATE = 2; // BND per hour

type PayrollData = {
  staff: Staff;
  baseSalary: number;
  commission: number;
  overtimePay: number;
  totalBonus: number;
  totalDeduction: number;
  netPay: number;
  period: string;
};

function Payslip({ payroll, period }: { payroll: PayrollData, period: string }) {
    const formatCurrency = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "BND" }).format(amount);
    const [appName, setAppName] = useState("Kedai Keuangan");
    const [appLogo, setAppLogo] = useState("");
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        const storedName = localStorage.getItem("appName");
        const storedLogo = localStorage.getItem("appLogo");
        if (storedName) setAppName(storedName);
        if (storedLogo) setAppLogo(storedLogo);
    }, []);

    
    return (
        <div className="payslip-card mb-4 p-6 border rounded-lg break-inside-avoid">
            {isClient && (
                 <div className="flex items-center justify-center gap-2 mb-4 text-center">
                    {appLogo ? (
                        <Image src={appLogo} alt="App Logo" width={32} height={32} className="rounded-md" />
                    ) : (
                        <Landmark className="text-primary" size={32} />
                    )}
                    <h2 className="font-headline text-2xl font-bold text-primary">
                        {appName}
                    </h2>
                </div>
            )}
            <div className="text-center">
                <h3 className="font-headline text-xl font-bold">Slip Gaji Karyawan</h3>
                <p className="text-muted-foreground text-sm">
                    Periode: {payroll.period || period}
                </p>
            </div>
            <div className="my-4">
                <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Nama Karyawan</span>
                    <span className="font-medium">{payroll.staff.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Cabang</span>
                    <span className="font-medium">{branches.find(b => b.id === payroll.staff.branchId)?.name}</span>
                </div>
            </div>
            <div className="my-4">
                <h4 className="font-semibold mb-2">Pendapatan</h4>
                <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">Gaji Pokok</span>
                    <span>{formatCurrency(payroll.baseSalary)}</span>
                </div>
                 <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">Uang Lembur</span>
                    <span>{formatCurrency(payroll.overtimePay)}</span>
                </div>
                <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">Komisi Penjualan</span>
                    <span>{formatCurrency(payroll.commission)}</span>
                </div>
                <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">Bonus/Reward</span>
                    <span>{formatCurrency(payroll.totalBonus)}</span>
                </div>
                <div className="flex justify-between py-2 border-t mt-2 font-bold">
                    <span>Total Pendapatan</span>
                    <span>{formatCurrency(payroll.baseSalary + payroll.overtimePay + payroll.commission + payroll.totalBonus)}</span>
                </div>
            </div>
             <div className="my-4">
                <h4 className="font-semibold mb-2">Potongan</h4>
                <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">Lain-lain</span>
                    <span>{formatCurrency(payroll.totalDeduction)}</span>
                </div>
                 <div className="flex justify-between py-2 border-t mt-2 font-bold">
                    <span>Total Potongan</span>
                    <span>{formatCurrency(payroll.totalDeduction)}</span>
                </div>
            </div>
            <div className="mt-4 pt-4 border-t-2 border-dashed">
                 <div className="flex justify-between text-lg font-bold">
                    <span>GAJI BERSIH (NET PAY)</span>
                    <span>{formatCurrency(payroll.netPay)}</span>
                </div>
            </div>
        </div>
    )
}

const years = Array.from(new Set(sales.map(s => getYear(new Date(s.date))))).sort((a,b) => b-a);
const months = Array.from({length: 12}, (_, i) => format(new Date(0, i), 'MMMM', {locale: id}));

export default function PayrollPage() {
    const [isPayslipOpen, setIsPayslipOpen] = useState(false);
    const [selectedPayroll, setSelectedPayroll] = useState<PayrollData | null>(null);
    
    const [selectedYear, setSelectedYear] = useState(getYear(new Date()).toString());
    const [selectedMonth, setSelectedMonth] = useState((new Date().getMonth()).toString()); // 0-11
    const [selectedStaff, setSelectedStaff] = useState('all');

    const calculatePayroll = (staffMember: Staff, month: number, year: number): PayrollData => {
        const staffSales = sales.filter(s => s.staffId === staffMember.id && getMonth(new Date(s.date)) === month && getYear(new Date(s.date)) === year);
        const staffAttendance = attendance.filter(a => a.staffId === staffMember.id && getMonth(new Date(a.checkIn)) === month && getYear(new Date(a.checkIn)) === year);
        const staffAdjustments = payrollAdjustments.filter(adj => adj.staffId === staffMember.id && adj.period === `${year}-${String(month + 1).padStart(2, '0')}`);

        const baseSalary = staffMember.gaji || 0;

        let commission = 0;
        if (staffMember.komisi && staffMember.komisi > 0) {
            const totalSales = staffSales.reduce((sum, s) => sum + s.total, 0);
            commission = totalSales * (staffMember.komisi / 100);
        }

        let totalOvertimeHours = 0;
        staffAttendance.forEach(att => {
            if (!att.checkIn || !att.checkOut) return;
            const normalWorkStart = 9;
            const normalWorkEnd = 21;
            const checkInHour = new Date(att.checkIn).getHours() + (new Date(att.checkIn).getMinutes() / 60);
            const checkOutHour = new Date(att.checkOut).getHours() + (new Date(att.checkOut).getMinutes() / 60);

            if (checkInHour < normalWorkStart) {
                totalOvertimeHours += normalWorkStart - checkInHour;
            }
            if (checkOutHour > normalWorkEnd) {
                totalOvertimeHours += checkOutHour - normalWorkEnd;
            }
        });
        const overtimePay = Math.round(totalOvertimeHours * OVERTIME_RATE);

        const totalBonus = staffAdjustments.filter(a => a.type === 'bonus').reduce((sum, a) => sum + a.amount, 0);
        const totalDeduction = staffAdjustments.filter(a => a.type === 'deduction').reduce((sum, a) => sum + a.amount, 0);

        const netPay = baseSalary + commission + overtimePay + totalBonus - totalDeduction;

        return {
            staff: staffMember,
            baseSalary,
            commission,
            overtimePay,
            totalBonus,
            totalDeduction,
            netPay,
            period: format(new Date(year, month), "MMMM yyyy", { locale: id })
        }
    }

    const getPayrollData = (): PayrollData[] => {
        const year = parseInt(selectedYear);
        const staffToProcess = selectedStaff === 'all' ? staff : staff.filter(s => s.id === selectedStaff);

        if (selectedMonth === 'all') { // Yearly calculation
            return staffToProcess.flatMap(staffMember => {
                let yearlyData: Omit<PayrollData, 'staff' | 'period'> = { baseSalary: 0, commission: 0, overtimePay: 0, totalBonus: 0, totalDeduction: 0, netPay: 0 };
                 for (let m = 0; m < 12; m++) {
                    const monthlyData = calculatePayroll(staffMember, m, year);
                    yearlyData.baseSalary += monthlyData.baseSalary;
                    yearlyData.commission += monthlyData.commission;
                    yearlyData.overtimePay += monthlyData.overtimePay;
                    yearlyData.totalBonus += monthlyData.totalBonus;
                    yearlyData.totalDeduction += monthlyData.totalDeduction;
                    yearlyData.netPay += monthlyData.netPay;
                }
                if (yearlyData.baseSalary === 0 && yearlyData.commission === 0 && yearlyData.overtimePay === 0 && yearlyData.totalBonus === 0 && yearlyData.totalDeduction === 0) {
                    return [];
                }
                return [{ ...yearlyData, staff: staffMember, period: `Tahun ${year}` }];
            });
        } else { // Monthly calculation
            const month = parseInt(selectedMonth);
            return staffToProcess.map(s => calculatePayroll(s, month, year));
        }
    }

    const payrollData = getPayrollData();
    const periodString = selectedMonth === 'all' 
        ? `Tahun ${selectedYear}`
        : `${months[parseInt(selectedMonth)]} ${selectedYear}`;

    const formatCurrency = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "BND" }).format(amount);
    
    const handleViewPayslip = (payroll: PayrollData) => {
        setSelectedPayroll(payroll);
        setIsPayslipOpen(true);
    };
    
    const handlePrint = () => {
        window.print();
    }
    
    const handlePrintSingle = () => {
        const printContent = document.getElementById('payslip-print-area-single');
        if (printContent) {
            const printWindow = window.open('', '', 'height=800,width=1000');
            if (printWindow) {
                printWindow.document.write('<html><head><title>Cetak Slip Gaji</title>');
                const styles = Array.from(document.styleSheets)
                    .map(s => s.href ? `<link rel="stylesheet" href="${s.href}">` : '')
                    .join('');
                printWindow.document.write(styles);
                 printWindow.document.write(`<style>@media print {@page { size: A5; margin: 1cm; } body { background-color: white !important; color: black !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; } .payslip-card { page-break-inside: avoid; border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1rem; font-size: 10px; width: 100%; box-sizing: border-box; } .payslip-card h3 { font-size: 14px; } .payslip-card .text-lg { font-size: 12px; }}</style>`);
                printWindow.document.write('</head><body>');
                printWindow.document.write(printContent.innerHTML);
                printWindow.document.write('</body></html>');
                printWindow.document.close();
                printWindow.focus();
                setTimeout(() => {
                    printWindow.print();
                    printWindow.close();
                }, 250);
            }
        }
    };


  return (
    <>
      <div className="no-print">
        <PageHeader
            title="Penggajian Karyawan"
            description={`Daftar Gaji untuk Periode ${periodString}`}
        >
          <div className="flex items-center gap-2">
             <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Pilih Tahun" />
                </SelectTrigger>
                <SelectContent>
                    {years.map(y => <SelectItem key={y} value={y.toString()}>{y}</SelectItem>)}
                </SelectContent>
            </Select>
             <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Pilih Bulan" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Semua Bulan</SelectItem>
                    {months.map((m, i) => <SelectItem key={i} value={i.toString()}>{m}</SelectItem>)}
                </SelectContent>
            </Select>
            <Select value={selectedStaff} onValueChange={setSelectedStaff}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Pilih Karyawan" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Semua Karyawan</SelectItem>
                    {staff.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                </SelectContent>
            </Select>
            <Button onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                Cetak
            </Button>
          </div>
        </PageHeader>
        <Card>
            <CardHeader>
            <CardTitle>Daftar Gaji</CardTitle>
            <CardDescription>
                Ringkasan gaji untuk karyawan pada periode yang dipilih.
            </CardDescription>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Nama Staff</TableHead>
                    <TableHead>Periode</TableHead>
                    <TableHead className="text-right">Gaji Pokok</TableHead>
                    <TableHead className="text-right">Komisi</TableHead>
                    <TableHead className="text-right">Lembur</TableHead>
                    <TableHead className="text-right">Bonus</TableHead>
                    <TableHead className="text-right">Potongan</TableHead>
                    <TableHead className="text-right">Gaji Bersih</TableHead>
                    <TableHead className="text-right no-print">Aksi</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {payrollData.map((p) => (
                    <TableRow key={`${p.staff.id}-${p.period}`}>
                        <TableCell className="font-medium">{p.staff.name}</TableCell>
                        <TableCell>{p.period}</TableCell>
                        <TableCell className="text-right">{formatCurrency(p.baseSalary)}</TableCell>
                        <TableCell className="text-right">{formatCurrency(p.commission)}</TableCell>
                        <TableCell className="text-right">{formatCurrency(p.overtimePay)}</TableCell>
                        <TableCell className="text-right text-green-600">{formatCurrency(p.totalBonus)}</TableCell>
                        <TableCell className="text-right text-red-600">{formatCurrency(p.totalDeduction)}</TableCell>
                        <TableCell className="text-right font-bold">{formatCurrency(p.netPay)}</TableCell>
                        <TableCell className="text-right no-print">
                            <Button variant="outline" size="sm" onClick={() => handleViewPayslip(p)}>
                                <FileText className="mr-2 h-4 w-4" />
                                Lihat Slip
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>
      </div>

      <Dialog open={isPayslipOpen} onOpenChange={setIsPayslipOpen}>
        <DialogContent className="sm:max-w-md">
           <DialogHeader>
                <DialogTitle>Slip Gaji</DialogTitle>
                <DialogDescription>
                    Rincian gaji untuk {selectedPayroll?.staff.name} periode {selectedPayroll?.period}.
                </DialogDescription>
            </DialogHeader>
            <div id="payslip-print-area-single">
              {selectedPayroll && <Payslip payroll={selectedPayroll} period={periodString} />}
            </div>
            <DialogFooter className="mt-6 no-print">
                <Button type="button" variant="outline" onClick={() => setIsPayslipOpen(false)}>Tutup</Button>
                <Button type="button" onClick={handlePrintSingle}><Printer className="mr-2 h-4 w-4" /> Cetak</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="hidden print-only print-grid">
        {payrollData.map((p, index) => (
            <Payslip key={`${p.staff.id}-${p.period}-${index}`} payroll={p} period={p.period} />
        ))}
      </div>
    </>
  );
}

    