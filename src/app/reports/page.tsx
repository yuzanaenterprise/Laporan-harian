"use client";

import { PageHeader } from "@/components/page-header";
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
import { sales, expenses, branches } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { DollarSign, Receipt, TrendingUp } from "lucide-react";

type ReportData = {
  branchId: string;
  branchName: string;
  totalSales: number;
  totalExpenses: number;
  netProfit: number;
};

const generateReport = (): ReportData[] => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  return branches.map((branch) => {
    const branchSales = sales.filter(
      (s) =>
        s.branchId === branch.id &&
        new Date(s.date).getMonth() === currentMonth &&
        new Date(s.date).getFullYear() === currentYear
    );
    const branchExpenses = expenses.filter(
      (e) =>
        e.branchId === branch.id &&
        new Date(e.date).getMonth() === currentMonth &&
        new Date(e.date).getFullYear() === currentYear
    );

    const totalSales = branchSales.reduce((sum, s) => sum + s.total, 0);
    const totalExpenses = branchExpenses.reduce((sum, e) => sum + e.amount, 0);
    const netProfit = totalSales - totalExpenses;

    return {
      branchId: branch.id,
      branchName: branch.name,
      totalSales,
      totalExpenses,
      netProfit,
    };
  });
};


export default function ReportsPage() {
  const componentRef = useRef(null);
  const [reportData, setReportData] = useState<ReportData[]>([]);
  const [monthName, setMonthName] = useState('');
  const [year, setYear] = useState(0);

  useEffect(() => {
    const data = generateReport();
    setReportData(data);
    setMonthName(new Date().toLocaleString("default", { month: "long" }));
    setYear(new Date().getFullYear());
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);

  const totalSales = reportData.reduce((sum, data) => sum + data.totalSales, 0);
  const totalExpenses = reportData.reduce((sum, data) => sum + data.totalExpenses, 0);
  const totalNetProfit = totalSales - totalExpenses;

  if (reportData.length === 0) {
    return null; // or a loading spinner
  }

  return (
    <>
      <PageHeader
        title="Laporan Keuangan"
        description="Ringkasan performa keuangan per cabang."
      >
        <Button onClick={handlePrint} className="no-print">
          <Printer className="mr-2" />
          Cetak Laporan
        </Button>
      </PageHeader>
      <div ref={componentRef} className="print-area">
        <div className="print-header hidden text-center mb-8">
           <h1 className="font-headline text-3xl font-bold">Kedai Keuangan</h1>
           <p className="text-muted-foreground">Laporan Laba Rugi</p>
           <p className="text-sm text-muted-foreground">{monthName} {year}</p>
        </div>
        <Card className="mb-6">
            <CardHeader>
                <CardTitle>Ringkasan Laba Rugi Total</CardTitle>
                <CardDescription>
                    Total keseluruhan dari semua cabang untuk bulan ini.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-6 md:grid-cols-3">
                    <KpiCard
                        title="Total Penjualan"
                        value={formatCurrency(totalSales)}
                        description="Total pendapatan dari semua cabang"
                        icon={DollarSign}
                        />
                    <KpiCard
                        title="Total Pengeluaran"
                        value={formatCurrency(totalExpenses)}
                        description="Total pengeluaran dari semua cabang"
                        icon={Receipt}
                        />
                    <KpiCard
                        title="Laba Bersih Total"
                        value={formatCurrency(totalNetProfit)}
                        description="Penjualan dikurangi pengeluaran"
                        icon={TrendingUp}
                        className={totalNetProfit > 0 ? "border-green-500/50" : "border-red-500/50"}
                        />
                </div>
            </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Laba Rugi per Cabang - {monthName} {year}</CardTitle>
            <CardDescription>
              Ringkasan pendapatan, pengeluaran, dan laba bersih per cabang untuk bulan ini.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cabang</TableHead>
                  <TableHead className="text-right">Total Penjualan</TableHead>
                  <TableHead className="text-right">Total Pengeluaran</TableHead>
                  <TableHead className="text-right">Laba Bersih</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reportData.map((data) => (
                  <TableRow key={data.branchId}>
                    <TableCell className="font-medium">{data.branchName}</TableCell>
                    <TableCell className="text-right text-green-600">
                      {formatCurrency(data.totalSales)}
                    </TableCell>
                    <TableCell className="text-right text-red-600">
                      {formatCurrency(data.totalExpenses)}
                    </TableCell>
                    <TableCell
                      className={`text-right font-bold ${
                        data.netProfit > 0 ? "text-green-700" : "text-red-700"
                      }`}
                    >
                      {formatCurrency(data.netProfit)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
