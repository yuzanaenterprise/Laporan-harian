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

type ReportData = {
  branchId: string;
  branchName: string;
  totalSales: number;
  totalExpenses: number;
  netProfit: number;
};

// Simple aggregation for the current month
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

const reportData = generateReport();
const monthName = new Date().toLocaleString('default', { month: 'long' });
const year = new Date().getFullYear();

export default function ReportsPage() {
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);

  return (
    <>
      <PageHeader
        title="Laporan Keuangan"
        description="Ringkasan performa keuangan per cabang."
      />
      <Card>
        <CardHeader>
          <CardTitle>Laporan Laba Rugi - {monthName} {year}</CardTitle>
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
    </>
  );
}
