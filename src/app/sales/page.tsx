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
import { sales as initialSales, branches, services, staff } from "@/lib/data";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Sale } from "@/lib/types";
import { format } from "date-fns";

export default function SalesPage() {
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [saleToDelete, setSaleToDelete] = useState<string | null>(null);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);

  const handleAddNew = () => {
    setSelectedSale(null);
    setIsDialogOpen(true);
  };
  
  const handleEdit = (sale: Sale) => {
    setSelectedSale(sale);
    setIsDialogOpen(true);
  };

  const handleDeleteConfirmation = (id: string) => {
    setSaleToDelete(id);
    setIsDeleteDialogOpen(true);
  };
  
  const handleDelete = () => {
    if (saleToDelete) {
      setSales(sales.filter(s => s.id !== saleToDelete));
      setSaleToDelete(null);
    }
    setIsDeleteDialogOpen(false);
  };

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedSale(null);
    }
    setIsDialogOpen(open);
  }

  return (
    <>
      <PageHeader
        title="Penjualan"
        description="Lihat semua transaksi penjualan yang tercatat."
      >
        <Button onClick={handleAddNew}>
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
                <TableHead className="text-right no-print">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales.map((sale) => (
                <TableRow key={sale.id}>
                  <TableCell>
                    {format(new Date(sale.date), "dd/MM/yyyy")}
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
                  <TableCell className="text-right no-print">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(sale)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDeleteConfirmation(sale.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{selectedSale ? "Edit Penjualan" : "Input Penjualan Baru"}</DialogTitle>
              <DialogDescription>
                {selectedSale ? "Perbarui detail penjualan." : "Isi detail di bawah ini untuk mencatat penjualan baru."}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="branch" className="text-right">
                  Cabang
                </Label>
                <Select defaultValue={selectedSale?.branchId}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Pilih cabang" />
                  </SelectTrigger>
                  <SelectContent>
                    {branches.map((branch) => (
                      <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="service" className="text-right">
                  Layanan
                </Label>
                <Select defaultValue={selectedSale?.serviceId}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Pilih layanan" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.id}>{service.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="therapist" className="text-right">
                  Terapis
                </Label>
                <Select defaultValue={selectedSale?.staffId}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Pilih terapis" />
                  </SelectTrigger>
                  <SelectContent>
                    {staff.map((s) => (
                      <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="amount" className="text-right">
                  Jumlah
                </Label>
                <Input id="amount" type="number" defaultValue={selectedSale?.total} placeholder="0.00" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Simpan</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Anda yakin ingin menghapus?</AlertDialogTitle>
              <AlertDialogDescription>
                Tindakan ini tidak dapat diurungkan. Ini akan menghapus data transaksi secara permanen.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Batal</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>Hapus</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
    </>
  );
}
