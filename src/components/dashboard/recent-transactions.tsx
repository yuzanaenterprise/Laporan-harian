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
import { Badge } from "@/components/ui/badge";
import { sales, expenses, branches, services } from "@/lib/data";
import { format } from "date-fns";

type Transaction = {
  id: string;
  date: string;
  type: 'Sale' | 'Expense';
  description: string;
  amount: number;
  branch: string;
};

const combined = [
  ...sales.map(s => ({
    id: s.id,
    date: s.date,
    type: 'Sale' as const,
    description: services.find(srv => srv.id === s.serviceId)?.name || 'Unknown Service',
    amount: s.total,
    branch: branches.find(b => b.id === s.branchId)?.name || 'Unknown Branch'
  })),
  ...expenses.map(e => ({
    id: e.id,
    date: e.date,
    type: 'Expense' as const,
    description: e.description,
    amount: -e.amount,
    branch: branches.find(b => b.id === e.branchId)?.name || 'Unknown Branch'
  }))
];

const recentTransactions = combined
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 10);

export function RecentTransactions() {
  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Transaksi Terkini</CardTitle>
        <CardDescription>
          10 transaksi penjualan dan pengeluaran terakhir.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cabang</TableHead>
              <TableHead>Deskripsi</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Tipe</TableHead>
              <TableHead className="text-right">Jumlah</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentTransactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell>{transaction.branch}</TableCell>
                <TableCell className="font-medium">{transaction.description}</TableCell>
                <TableCell>{format(new Date(transaction.date), "dd/MM/yyyy")}</TableCell>
                <TableCell>
                  <Badge variant={transaction.type === 'Sale' ? 'default' : 'destructive'} className={transaction.type === 'Sale' ? 'bg-green-500/20 text-green-700 border-green-500/30' : 'bg-red-500/20 text-red-700 border-red-500/30'}>
                    {transaction.type}
                  </Badge>
                </TableCell>
                <TableCell className={`text-right ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {new Intl.NumberFormat("en-US", { style: "currency", currency: "BND" }).format(transaction.amount)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
