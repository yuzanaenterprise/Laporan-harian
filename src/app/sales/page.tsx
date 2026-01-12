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
import { sales as initialSales, branches, services, staff, paymentMethods, accounts } from "@/lib/data";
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
  
  const handleDialogClose = () => {
    setSelectedSale(null);
    setIsDialogOpen(false);
  };

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const branchId = formData.get("branchId") as string;
    const paymentMethodId = formData.get("paymentMethodId") as string;
    const amount = Number(formData.get("total"));
    
    // Auto-determine account based on branch and payment method
    const targetAccount = accounts.find(acc => acc.branchId === branchId && acc.id.includes(paymentMethodId));

    const saleData = {
      date: formData.get("date") as string || format(new Date(), "yyyy-MM-dd"),
      invoiceNumber: formData.get("invoiceNumber") as string,
      branchId: branchId,
      serviceId: formData.get("serviceId") as string,
      staffId: formData.get("staffId") as string,
      total: amount,
      paymentMethodId: paymentMethodId,
      accountId: targetAccount ? targetAccount.id : '', // Set account ID
      // Dummy values for fields not in form
      quantity: 1, 
      price: amount,
      discount: 0,
    };

    if (selectedSale) {
      // Update existing sale
      setSales(
        sales.map((s) =>
          s.id === selectedSale.id ? { ...selectedSale, ...saleData } : s
        )
      );
    } else {
      // Add new sale
      const newSale = {
        ...saleData,
        id: `SALE-${Date.now()}`,
      };
      setSales([newSale, ...sales]);
    }
    
    handleDialogClose();
  };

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
                <TableHead>Metode Bayar</TableHead>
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
                  <TableCell>
                    {paymentMethods.find((p) => p.id === sale.paymentMethodId)?.name}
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
      
      <Dialog open={isDialogOpen} onOpenChange={(open) => !open && handleDialogClose()}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{selectedSale ? "Edit Penjualan" : "Input Penjualan Baru"}</DialogTitle>
              <DialogDescription>
                {selectedSale ? "Perbarui detail penjualan." : "Isi detail di bawah ini untuk mencatat penjualan baru."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSave}>
              <div className="grid gap-4 py-4">
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="date" className="text-right">
                    Tanggal
                  </Label>
                  <Input id="date" name="date" type="date" defaultValue={selectedSale?.date ? format(new Date(selectedSale.date), "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd")} className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="invoiceNumber" className="text-right">
                    No. Resit
                  </Label>
                  <Input id="invoiceNumber" name="invoiceNumber" defaultValue={selectedSale?.invoiceNumber || `INV-${Date.now()}`} className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="branchId" className="text-right">
                    Cabang
                  </Label>
                  <Select name="branchId" defaultValue={selectedSale?.branchId}>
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
                  <Label htmlFor="serviceId" className="text-right">
                    Layanan
                  </Label>
                  <Select name="serviceId" defaultValue={selectedSale?.serviceId}>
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
                  <Label htmlFor="staffId" className="text-right">
                    Terapis
                  </Label>
                  <Select name="staffId" defaultValue={selectedSale?.staffId}>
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
                  <Label htmlFor="paymentMethodId" className="text-right">
                    Metode Bayar
                  </Label>
                  <Select name="paymentMethodId" defaultValue={selectedSale?.paymentMethodId}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Pilih metode pembayaran" />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentMethods.map((method) => (
                        <SelectItem key={method.id} value={method.id}>{method.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="total" className="text-right">
                    Jumlah
                  </Label>
                  <Input id="total" name="total" type="number" defaultValue={selectedSale?.total} placeholder="0.00" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={handleDialogClose}>Batal</Button>
                <Button type="submit">Simpan</Button>
              </DialogFooter>
            </form>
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
