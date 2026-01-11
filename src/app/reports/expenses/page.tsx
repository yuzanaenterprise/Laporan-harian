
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
  CardFooter,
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
import { format } from "date-fns";

type ExpenseReportData = {
  categoryId: string;
  categoryName: string;
  totalAmount: number;
  transactionCount: number;
};

export default function ExpenseReportPage() {
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [reportData, setReportData] = useState<ExpenseReportData[]>([]);
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [period, setPeriod] = useState("");
  const printAreaRef = useRef(null);

  useEffect(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    setPeriod(format(new Date(), "MMMM yyyy"));

    const filteredExpenses = expenses.filter((expense) => {
      const expenseDate = new Date(expense.date);
      const isCurrentMonth = expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
      const isMatchingBranch = selectedBranch === "all" || expense.branchId === selectedBranch;
      return isCurrentMonth && isMatchingBranch;
    });

    const groupedExpenses = filteredExpenses.reduce((acc, expense) => {
      if (!acc[expense.categoryId]) {
        acc[expense.categoryId] = {
          totalAmount: 0,
          transactionCount: 0,
        };
      }
      acc[expense.categoryId].totalAmount += expense.amount;
      acc[expense.categoryId].transactionCount++;
      return acc;
    }, {} as Record<string, { totalAmount: number; transactionCount: number }>);

    const data: ExpenseReportData[] = Object.entries(groupedExpenses)
      .map(([categoryId, values]) => ({
        categoryId,
        categoryName: expenseCategories.find((c) => c.id === categoryId)?.name || "Lain-lain",
        totalAmount: values.totalAmount,
        transactionCount: values.transactionCount,
      }))
      .sort((a, b) => b.totalAmount - a.totalAmount);

    setReportData(data);
    setTotalExpenses(data.reduce((sum, item) => sum + item.totalAmount, 0));
  }, [selectedBranch]);

  const handlePrint = () => {
    window.print();
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);

  const selectedBranchName = branches.find(b => b.id === selectedBranch)?.name || "Semua Cabang";

  return (
    <>
      <PageHeader
        title="Laporan Pengeluaran"
        description={`Laporan pengeluaran bulanan berdasarkan kategori untuk ${period}.`}
      >
        <div className="flex items-center gap-2 no-print">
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
           <h1 className="font-headline text-3xl font-bold">Laporan Pengeluaran</h1>
           <p className="text-muted-foreground">{selectedBranchName}</p>
           <p className="text-sm text-muted-foreground">{period}</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Ringkasan Pengeluaran</CardTitle>
            <CardDescription>
                Cabang: {selectedBranchName} | Periode: {period}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kategori Pengeluaran</TableHead>
                  <TableHead className="text-right">Jumlah Transaksi</TableHead>
                  <TableHead className="text-right">Total Jumlah</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reportData.map((item) => (
                  <TableRow key={item.categoryId}>
                    <TableCell className="font-medium">{item.categoryName}</TableCell>
                    <TableCell className="text-right">{item.transactionCount}</TableCell>
                    <TableCell className="text-right text-red-600">
                      {formatCurrency(item.totalAmount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow className="font-bold text-lg">
                    <TableCell>Total Pengeluaran</TableCell>
                    <TableCell></TableCell>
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
