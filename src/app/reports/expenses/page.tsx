
"use client";

import { useState, useEffect, useMemo, useRef } from "react";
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
  TableFooter,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { expenses, expenseCategories, branches } from "@/lib/data";
import { Printer } from "lucide-react";
import { format, getMonth, getYear } from "date-fns";
import id from "date-fns/locale/id";
import type { Expense } from "@/lib/types";

const years = Array.from(new Set(expenses.map(s => getYear(new Date(s.date))))).sort((a,b) => b-a);
const months = Array.from({length: 12}, (_, i) => format(new Date(0, i), 'MMMM', {locale: id}));

export default function ExpenseReportPage() {
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [selectedYear, setSelectedYear] = useState(getYear(new Date()).toString());
  const [selectedMonth, setSelectedMonth] = useState((new Date().getMonth()).toString());

  const printAreaRef = useRef(null);

  const filteredExpenses = useMemo(() => {
    const year = parseInt(selectedYear);
    const month = parseInt(selectedMonth);

    return expenses.filter((expense) => {
      const expenseDate = new Date(expense.date);
      const isMatchingPeriod = expenseDate.getFullYear() === year && expenseDate.getMonth() === month;
      const isMatchingBranch = selectedBranch === "all" || expense.branchId === selectedBranch;
      return isMatchingPeriod && isMatchingBranch;
    });
  }, [selectedBranch, selectedYear, selectedMonth]);

  const totalExpenses = useMemo(() => {
    return filteredExpenses.reduce((sum, item) => sum + item.amount, 0);
  }, [filteredExpenses]);

  const handlePrint = () => {
    window.print();
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);

  const selectedBranchName = branches.find(b => b.id === selectedBranch)?.name || "Semua Cabang";
  const periodString = `${months[parseInt(selectedMonth)]} ${selectedYear}`;

  return (
    <>
      <PageHeader
        title="Laporan Rincian Pengeluaran"
        description={`Rincian pengeluaran bulanan untuk ${periodString}.`}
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
           <h1 className="font-headline text-3xl font-bold">Laporan Rincian Pengeluaran</h1>
           <p className="text-muted-foreground">{selectedBranchName}</p>
           <p className="text-sm text-muted-foreground">{periodString}</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Rincian Pengeluaran</CardTitle>
            <CardDescription>
                Cabang: {selectedBranchName} | Periode: {periodString}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Cabang</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead>Deskripsi</TableHead>
                  <TableHead>Penerima</TableHead>
                  <TableHead className="text-right">Jumlah</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredExpenses.length > 0 ? (
                  filteredExpenses.map((expense) => (
                    <TableRow key={expense.id}>
                      <TableCell>{format(new Date(expense.date), "dd/MM/yyyy")}</TableCell>
                      <TableCell>{branches.find(b => b.id === expense.branchId)?.name}</TableCell>
                      <TableCell>{expenseCategories.find(c => c.id === expense.categoryId)?.name}</TableCell>
                      <TableCell className="font-medium">{expense.description}</TableCell>
                      <TableCell>{expense.supplier}</TableCell>
                      <TableCell className="text-right text-red-600">{formatCurrency(expense.amount)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center">
                      Tidak ada data pengeluaran untuk periode ini.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
              <TableFooter>
                <TableRow className="font-bold text-lg">
                    <TableCell colSpan={5}>Total Pengeluaran</TableCell>
                    <TableCell className="text-right">{formatCurrency(totalExpenses)}</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
