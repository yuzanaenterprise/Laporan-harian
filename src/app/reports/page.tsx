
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
  const printAreaRef = useRef(null);
  const [reportData, setReportData] = useState<ReportData[]>([]);
  const [monthName, setMonthName] = useState('');
  const [year, setYear] = useState(0);

  useEffect(() => {
    const data = generateReport();
    setReportData(data);
    setMonthName(new Date().toLocaleString("default", { month: "long" }));
    setYear(new Date().getFullYear());
  }, []);

  const handlePrint = (branchId: string | null = null) => {
    const printContent = (printAreaRef.current! as HTMLDivElement).cloneNode(true) as HTMLDivElement;
    
    // Hide all rows initially
    printContent.querySelectorAll('[data-branch-row]').forEach(row => {
      (row as HTMLElement).style.display = 'none';
    });

    if (branchId) {
        // Show only the selected branch row
        const rowToShow = printContent.querySelector(`[data-branch-row="${branchId}"]`);
        if(rowToShow) {
            (rowToShow as HTMLElement).style.display = 'table-row';
        }
        // Hide the total summary card
        const totalSummaryCard = printContent.querySelector('[data-total-summary]');
        if (totalSummaryCard) {
            (totalSummaryCard as HTMLElement).style.display = 'none';
        }
    } else {
        // Show all rows if printing the full report
        printContent.querySelectorAll('[data-branch-row]').forEach(row => {
          (row as HTMLElement).style.display = 'table-row';
        });
        // Show the total summary card
         const totalSummaryCard = printContent.querySelector('[data-total-summary]');
        if (totalSummaryCard) {
            (totalSummaryCard as HTMLElement).style.display = 'block';
        }
    }

    const printWindow = window.open('', '', 'height=800,width=1000');
    if (printWindow) {
        printWindow.document.write('<html><head><title>Cetak Laporan</title>');
        const styles = Array.from(document.styleSheets)
            .map(s => s.href ? `<link rel="stylesheet" href="${s.href}">` : '')
            .join('');
        printWindow.document.write(styles);
        printWindow.document.write(`<style>
            body { margin: 20px; }
            .no-print { display: none !important; }
            .print-area .card { border: 1px solid #e2e8f0; box-shadow: none; }
        </style>`);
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
        <Button onClick={() => handlePrint()} className="no-print">
          <Printer className="mr-2" />
          Cetak Laporan
        </Button>
      </PageHeader>
      <div ref={printAreaRef} className="print-area">
        <div className="print-header hidden text-center mb-8">
           <h1 className="font-headline text-3xl font-bold">Kedai Keuangan</h1>
           <p className="text-muted-foreground">Laporan Laba Rugi</p>
           <p className="text-sm text-muted-foreground">{monthName} {year}</p>
        </div>
        <Card className="mb-6" data-total-summary>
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
                  <TableHead className="text-right no-print">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reportData.map((data) => (
                  <TableRow key={data.branchId} data-branch-row={data.branchId}>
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
                    <TableCell className="text-right no-print">
                      <Button variant="outline" size="sm" onClick={() => handlePrint(data.branchId)}>
                        <Printer className="mr-2 h-4 w-4" />
                        Cetak
                      </Button>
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
