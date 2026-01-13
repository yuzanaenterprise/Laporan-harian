"use client";

import { useState, useEffect } from "react";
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
import { PlusCircle, Edit, Trash2, X } from "lucide-react";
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
import type { Sale, SaleItem } from "@/lib/types";
import { format } from "date-fns";

export default function SalesPage() {
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [saleToDelete, setSaleToDelete] = useState<string | null>(null);

  // State for multi-service items in dialog
  const [saleItems, setSaleItems] = useState<Partial<SaleItem>[]>([]);
  const [totalAmount, setTotalAmount] = useState(0);


  useEffect(() => {
    const total = saleItems.reduce((sum, item) => {
        const service = services.find(s => s.id === item.serviceId);
        const price = item.price ?? service?.defaultPrice ?? 0;
        const quantity = item.quantity ?? 1;
        return sum + (price * quantity);
    }, 0);
    setTotalAmount(total);
  }, [saleItems]);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);

  const handleAddNew = () => {
    setSelectedSale(null);
    setSaleItems([{ serviceId: '', staffId: '', quantity: 1, price: 0 }]);
    setIsDialogOpen(true);
  };
  
  const handleEdit = (sale: Sale) => {
    setSelectedSale(sale);
    setSaleItems(sale.items);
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
    setSaleItems([]);
    setIsDialogOpen(false);
  };

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const branchId = formData.get("branchId") as string;
    const paymentMethodId = formData.get("paymentMethodId") as string;
    
    const finalSaleItems = saleItems.map(item => {
        const service = services.find(s => s.id === item.serviceId);
        return {
            serviceId: item.serviceId!,
            staffId: item.staffId!,
            quantity: item.quantity || 1,
            price: item.price ?? service?.defaultPrice ?? 0,
        };
    }).filter(item => item.serviceId && item.staffId); // Ensure item is complete

    if (finalSaleItems.length === 0) {
        // You might want to show a toast or an error message here
        console.error("No valid sale items to save.");
        return;
    }
    
    const total = finalSaleItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const targetAccount = accounts.find(acc => acc.branchId === branchId && acc.id.includes(paymentMethodId));

    const saleData: Omit<Sale, 'id'> = {
      date: formData.get("date") as string || format(new Date(), "yyyy-MM-dd"),
      invoiceNumber: formData.get("invoiceNumber") as string,
      branchId: branchId,
      items: finalSaleItems,
      total: total,
      paymentMethodId: paymentMethodId,
      accountId: targetAccount ? targetAccount.id : '',
    };

    if (selectedSale) {
      setSales(
        sales.map((s) =>
          s.id === selectedSale.id ? { ...selectedSale, ...saleData } : s
        )
      );
    } else {
      const newSale = {
        ...saleData,
        id: `SALE-${Date.now()}`,
      };
      setSales([newSale, ...sales]);
    }
    
    handleDialogClose();
  };

  const handleItemChange = (index: number, field: keyof SaleItem, value: string | number) => {
    const newItems = [...saleItems];
    const item = { ...newItems[index] };
    (item as any)[field] = value;

    if (field === 'serviceId') {
        const service = services.find(s => s.id === value);
        item.price = service?.defaultPrice ?? 0;
    }

    newItems[index] = item;
    setSaleItems(newItems);
  };

  const addNewItem = () => {
    setSaleItems([...saleItems, { serviceId: '', staffId: '', quantity: 1, price: 0 }]);
  };

  const removeItem = (index: number) => {
    setSaleItems(saleItems.filter((_, i) => i !== index));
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
              {sales.map((sale) => {
                const firstItem = sale.items[0];
                return (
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
                        {services.find((s) => s.id === firstItem.serviceId)?.name}
                        {sale.items.length > 1 && ` (+${sale.items.length - 1} lainnya)`}
                    </TableCell>
                    <TableCell>
                        {staff.find((s) => s.id === firstItem.staffId)?.name}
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
                )
            })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Dialog open={isDialogOpen} onOpenChange={(open) => !open && handleDialogClose()}>
          <DialogContent className="sm:max-w-4xl">
            <DialogHeader>
              <DialogTitle>{selectedSale ? "Edit Penjualan" : "Input Penjualan Baru"}</DialogTitle>
              <DialogDescription>
                {selectedSale ? "Perbarui detail penjualan." : "Isi detail di bawah ini untuk mencatat penjualan baru."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSave}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                 {/* Left Column for general info */}
                 <div className="space-y-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="date" className="text-right">Tanggal</Label>
                        <Input id="date" name="date" type="date" defaultValue={selectedSale?.date ? format(new Date(selectedSale.date), "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd")} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="invoiceNumber" className="text-right">No. Resit</Label>
                        <Input id="invoiceNumber" name="invoiceNumber" defaultValue={selectedSale?.invoiceNumber || `INV-${Date.now()}`} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="branchId" className="text-right">Cabang</Label>
                        <Select name="branchId" defaultValue={selectedSale?.branchId}>
                            <SelectTrigger className="col-span-3"><SelectValue placeholder="Pilih cabang" /></SelectTrigger>
                            <SelectContent>
                            {branches.map((branch) => (<SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="paymentMethodId" className="text-right">Metode Bayar</Label>
                        <Select name="paymentMethodId" defaultValue={selectedSale?.paymentMethodId}>
                            <SelectTrigger className="col-span-3"><SelectValue placeholder="Pilih metode pembayaran" /></SelectTrigger>
                            <SelectContent>
                            {paymentMethods.map((method) => (<SelectItem key={method.id} value={method.id}>{method.name}</SelectItem>))}
                            </SelectContent>
                        </Select>
                    </div>
                 </div>

                 {/* Right Column for sale items */}
                 <div className="space-y-4">
                    <Label>Rincian Layanan</Label>
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                        {saleItems.map((item, index) => (
                             <Card key={index} className="p-2 relative">
                                 <Button type="button" variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6" onClick={() => removeItem(index)}><X className="h-4 w-4" /></Button>
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <Label htmlFor={`serviceId-${index}`} className="text-xs">Layanan</Label>
                                         <Select value={item.serviceId} onValueChange={(value) => handleItemChange(index, 'serviceId', value)}>
                                            <SelectTrigger><SelectValue placeholder="Pilih layanan" /></SelectTrigger>
                                            <SelectContent>
                                                {services.map((service) => (<SelectItem key={service.id} value={service.id}>{service.name}</SelectItem>))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label htmlFor={`staffId-${index}`} className="text-xs">Terapis</Label>
                                        <Select value={item.staffId} onValueChange={(value) => handleItemChange(index, 'staffId', value)}>
                                            <SelectTrigger><SelectValue placeholder="Pilih terapis" /></SelectTrigger>
                                            <SelectContent>
                                                {staff.map((s) => (<SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label htmlFor={`quantity-${index}`} className="text-xs">Jumlah</Label>
                                        <Input id={`quantity-${index}`} type="number" value={item.quantity} onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value))} placeholder="1" />
                                    </div>
                                     <div>
                                        <Label htmlFor={`price-${index}`} className="text-xs">Harga</Label>
                                        <Input id={`price-${index}`} type="number" value={item.price} onChange={(e) => handleItemChange(index, 'price', parseFloat(e.target.value))} placeholder="0.00" />
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                    <Button type="button" variant="outline" size="sm" onClick={addNewItem} className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" /> Tambah Layanan
                    </Button>
                    <div className="flex justify-end items-center gap-4 pt-4 border-t">
                        <Label className="text-lg">Total</Label>
                        <Input id="total" name="total" type="number" value={totalAmount} readOnly className="col-span-3 text-right font-bold text-lg h-12 w-48" />
                    </div>
                 </div>
              </div>
              <DialogFooter className="pt-6 border-t">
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
