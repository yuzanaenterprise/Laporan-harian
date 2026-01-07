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
import { sales, branches, services, staff, paymentMethods } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default function SalesPage() {
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);

  return (
    <>
      <PageHeader
        title="Penjualan"
        description="Lihat semua transaksi penjualan yang tercatat."
      >
        <Button>
          <PlusCircle className="mr-2" />
          Input Penjualan
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Daftar Penjualan</CardTitle>
          <CardDescription>
            Menampilkan {sales.length} transaksi terakhir.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tanggal</TableHead>
                <TableHead>No. Resit</TableHead>
                <TableHead>Cabang</TableHead>
                <TableHead>Layanan</TableHead>
                <TableHead>Terapis</TableHead>
                <TableHead className="text-right">Jumlah</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales.map((sale) => (
                <TableRow key={sale.id}>
                  <TableCell>
                    {new Date(sale.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="font-medium">
                    {sale.invoiceNumber}
                  </TableCell>
                  <TableCell>
                    {branches.find((b) => b.id === sale.branchId)?.name}
                  </TableCell>
                  <TableCell>
                    {services.find((s) => s.id === sale.serviceId)?.name}
                  </TableCell>
                  <TableCell>
                    {staff.find((s) => s.id === sale.staffId)?.name}
                  </TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(sale.total)}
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
