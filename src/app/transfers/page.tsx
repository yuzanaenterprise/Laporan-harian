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
import { cashMovements, accounts, branches } from "@/lib/data";
import { PlusCircle, ArrowRight } from "lucide-react";

export default function TransfersPage() {
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);

  return (
    <>
      <PageHeader
        title="Mutasi Kas & Bank"
        description="Transaksi non-operasional seperti setoran, penarikan, dan transfer."
      >
        <Button>
          <PlusCircle className="mr-2" />
          Input Mutasi
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Daftar Mutasi</CardTitle>
          <CardDescription>
            Menampilkan {cashMovements.length} transaksi terakhir.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tanggal</TableHead>
                <TableHead>Cabang</TableHead>
                <TableHead>Deskripsi</TableHead>
                <TableHead>Alur Dana</TableHead>
                <TableHead>PIC</TableHead>
                <TableHead className="text-right">Jumlah</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cashMovements.map((movement) => (
                <TableRow key={movement.id}>
                  <TableCell>
                    {new Date(movement.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {branches.find((b) => b.id === movement.branchId)?.name}
                  </TableCell>
                  <TableCell className="font-medium">{movement.description}</TableCell>
                  <TableCell className="flex items-center gap-2">
                    {accounts.find((a) => a.id === movement.fromAccountId)?.name}
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    {accounts.find((a) => a.id === movement.toAccountId)?.name}
                  </TableCell>
                  <TableCell>{movement.pic}</TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(movement.amount)}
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
