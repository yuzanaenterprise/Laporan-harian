
"use client";

import { useState, useMemo, useRef } from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { sales, expenses, branches } from "@/lib/data";
import { Printer, ArrowDown, ArrowUp, Coins } from "lucide-react";
import { format, getMonth, getYear } from "date-fns";
import id from "date-fns/locale/id";

const years = Array.from(new Set([...sales.map(s => getYear(new Date(s.date))), ...expenses.map(e => getYear(new Date(e.date)))])).sort((a,b) => b-a);
const months = Array.from({length: 12}, (_, i) => format(new Date(0, i), 'MMMM', {locale: id}));

export default function PettyCashReportPage() {
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [selectedYear, setSelectedYear] = useState(getYear(new Date()).toString());
  const [selectedMonth, setSelectedMonth] = useState((new Date().getMonth()).toString());

  const printAreaRef = useRef(null);

  const reportData = useMemo(() => {
    const year = parseInt(selectedYear);
    const month = parseInt(selectedMonth);

    const filterByBranchAndDate = (item: { branchId: string; date: string }) => {
        const itemDate = new Date(item.date);
        const isMatchingPeriod = itemDate.getFullYear() === year && itemDate.getMonth() === month;
        const isMatchingBranch = selectedBranch === "all" || item.branchId === selectedBranch;
        return isMatchingPeriod && isMatchingBranch;
    }

    const cashSales = sales.filter(s => s.paymentMethodId === 'cash' && filterByBranchAndDate(s));
    const cashExpenses = expenses.filter(e => e.paymentMethodId === 'cash' && filterByBranchAndDate(e));

    const totalCashIn = cashSales.reduce((sum, item) => sum + item.total, 0);
    const totalCashOut = cashExpenses.reduce((sum, item) => sum + item.amount, 0);
    
    // NOTE: Saldo awal di-hardcode ke 0 untuk kesederhanaan
    const openingBalance = 0; 
    const closingBalance = openingBalance + totalCashIn - totalCashOut;

    const allTransactions = [
      ...cashSales.map(s => ({ ...s, type: 'in' as const, description: `Penjualan: ${s.invoiceNumber}` })),
      ...cashExpenses.map(e => ({ ...e, type: 'out' as const, amount: -e.amount }))
    ].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());


    return {
      openingBalance,
      totalCashIn,
      totalCashOut,
      closingBalance,
      transactions: allTransactions,
    };
  }, [selectedBranch, selectedYear, selectedMonth]);

  const handlePrint = () => {
    window.print();
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "BND",
      minimumFractionDigits: 2,
    }).format(amount);

  const selectedBranchName = branches.find(b => b.id === selectedBranch)?.name || "Semua Cabang";
  const periodString = `${months[parseInt(selectedMonth)]} ${selectedYear}`;

  return (
    <>
      <PageHeader
        title="Laporan Kas Kecil (Petty Cash)"
        description={`Laporan arus kas tunai untuk ${periodString}.`}
      >
        <div className="flex items-center gap-2 no-print">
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
                    {months.map((m, i) => <SelectItem key={i} value={i.toString()}>{m}</SelectItem>)}
                </SelectContent>
            </Select>
           <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Pilih Cabang" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Semua Cabang</SelectItem>
                    {branches.map(branch => (
                        <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Button onClick={handlePrint}>
                <Printer className="mr-2" />
                Cetak Laporan
            </Button>
        </div>
      </PageHeader>
      <div ref={printAreaRef} className="print-area">
        <div className="print-header hidden text-center mb-8">
           <h1 className="font-headline text-3xl font-bold">Laporan Kas Kecil</h1>
           <p className="text-muted-foreground">{selectedBranchName}</p>
           <p className="text-sm text-muted-foreground">{periodString}</p>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Saldo Awal</CardTitle>
                    <Coins className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{formatCurrency(reportData.openingBalance)}</div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Uang Masuk (Penjualan)</CardTitle>
                    <ArrowDown className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-green-600">{formatCurrency(reportData.totalCashIn)}</div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Uang Keluar (Pengeluaran)</CardTitle>
                    <ArrowUp className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-red-600">{formatCurrency(reportData.totalCashOut)}</div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Saldo Akhir</CardTitle>
                    <Coins className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{formatCurrency(reportData.closingBalance)}</div>
                </CardContent>
            </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Rincian Transaksi Kas</CardTitle>
            <CardDescription>
                Cabang: {selectedBranchName} | Periode: {periodString}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Deskripsi</TableHead>
                  <TableHead className="text-right">Masuk</TableHead>
                  <TableHead className="text-right">Keluar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reportData.transactions.length > 0 ? (
                  reportData.transactions.map((tx, index) => (
                    <TableRow key={index}>
                      <TableCell>{format(new Date(tx.date), "dd/MM/yyyy")}</TableCell>
                      <TableCell className="font-medium">{tx.description}</TableCell>
                      <TableCell className="text-right text-green-600">
                        {tx.type === 'in' ? formatCurrency((tx as any).total) : '-'}
                      </TableCell>
                       <TableCell className="text-right text-red-600">
                        {tx.type === 'out' ? formatCurrency(Math.abs(tx.amount)) : '-'}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">
                      Tidak ada transaksi kas tunai untuk periode ini.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

