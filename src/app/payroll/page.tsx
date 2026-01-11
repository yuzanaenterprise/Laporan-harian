"use client";

import { useState } from "react";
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
import { Printer, FileText } from "lucide-react";
import { format, getMonth, getYear } from "date-fns";

const OVERTIME_RATE = 2; // BND per hour

type PayrollData = {
  staff: Staff;
  baseSalary: number;
  commission: number;
  overtimePay: number;
  totalBonus: number;
  totalDeduction: number;
  netPay: number;
};

function Payslip({ payroll, period }: { payroll: PayrollData, period: string }) {
    const formatCurrency = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "BND" }).format(amount);
    
    return (
        <div className="payslip-card mb-8 p-6 border rounded-lg break-inside-avoid">
            <div className="text-center print-header">
                <h3 className="font-headline text-2xl font-bold">Slip Gaji Karyawan</h3>
                <p className="text-muted-foreground">
                    Periode: {period}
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

export default function PayrollPage() {
    const [isPayslipOpen, setIsPayslipOpen] = useState(false);
    const [selectedPayroll, setSelectedPayroll] = useState<PayrollData | null>(null);
    const [currentPeriod, setCurrentPeriod] = useState(format(new Date(), "MMMM yyyy"));

    const calculatePayroll = (staffMember: Staff, month: number, year: number): PayrollData => {
        const staffSales = sales.filter(s => s.staffId === staffMember.id && getMonth(new Date(s.date)) === month && getYear(new Date(s.date)) === year);
        const staffAttendance = attendance.filter(a => a.staffId === staffMember.id && getMonth(new Date(a.checkIn)) === month && getYear(new Date(a.checkIn)) === year);
        const staffAdjustments = payrollAdjustments.filter(adj => adj.staffId === staffMember.id && adj.period === `${year}-${String(month + 1).padStart(2, '0')}`);

        // Base Salary
        const baseSalary = staffMember.gaji || 0;

        // Commission
        let commission = 0;
        if (staffMember.komisi && staffMember.komisi > 0) {
            const totalSales = staffSales.reduce((sum, s) => sum + s.total, 0);
            commission = totalSales * (staffMember.komisi / 100);
        }

        // Overtime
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

        // Bonus and Deductions
        const totalBonus = staffAdjustments.filter(a => a.type === 'bonus').reduce((sum, a) => sum + a.amount, 0);
        const totalDeduction = staffAdjustments.filter(a => a.type === 'deduction').reduce((sum, a) => sum + a.amount, 0);

        // Net Pay
        const netPay = baseSalary + commission + overtimePay + totalBonus - totalDeduction;

        return {
            staff: staffMember,
            baseSalary,
            commission,
            overtimePay,
            totalBonus,
            totalDeduction,
            netPay
        }
    }

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const payrollData = staff.map(s => calculatePayroll(s, currentMonth, currentYear));

    const formatCurrency = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "BND" }).format(amount);
    
    const handleViewPayslip = (payroll: PayrollData) => {
        setSelectedPayroll(payroll);
        setIsPayslipOpen(true);
    };
    
    const handlePrint = () => {
        window.print();
    }

  return (
    <>
      <div className="print:hidden">
        <PageHeader
            title="Penggajian Karyawan"
            description={`Daftar Gaji untuk Periode ${currentPeriod}`}
        >
            <Button onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                Cetak Semua Slip
            </Button>
        </PageHeader>
        <Card>
            <CardHeader>
            <CardTitle>Daftar Gaji</CardTitle>
            <CardDescription>
                Ringkasan gaji untuk semua karyawan pada periode ini.
            </CardDescription>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Nama Staff</TableHead>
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
                    <TableRow key={p.staff.id}>
                        <TableCell className="font-medium">{p.staff.name}</TableCell>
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
        <DialogContent className="sm:max-w-md print-area">
            {selectedPayroll && (
                <>
                <DialogHeader className="print-header hidden">
                    <DialogTitle className="text-center font-headline text-2xl font-bold">Slip Gaji Karyawan</DialogTitle>
                    <DialogDescription className="text-center">Periode: {currentPeriod}</DialogDescription>
                </DialogHeader>
                <Payslip payroll={selectedPayroll} period={currentPeriod} />
                <DialogFooter className="mt-6 no-print">
                    <Button type="button" variant="outline" onClick={() => setIsPayslipOpen(false)}>Tutup</Button>
                    <Button type="button" onClick={handlePrint}><Printer className="mr-2 h-4 w-4" /> Cetak</Button>
                </DialogFooter>
                </>
            )}
        </DialogContent>
      </Dialog>

      <div className="hidden print:block">
        {payrollData.map(p => (
            <Payslip key={p.staff.id} payroll={p} period={currentPeriod} />
        ))}
      </div>
    </>
  );
}
