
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
import { cashMovements as initialCashMovements, accounts, branches } from "@/lib/data";
import { PlusCircle, ArrowRight, Edit, Trash2 } from "lucide-react";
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
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { format } from "date-fns";
import type { CashMovement } from "@/lib/types";

export default function TransfersPage() {
  const [cashMovements, setCashMovements] = useState(initialCashMovements);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedMovement, setSelectedMovement] = useState<CashMovement | null>(null);
  const [movementToDelete, setMovementToDelete] = useState<string | null>(null);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);

  const handleAddNew = () => {
    setSelectedMovement(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (movement: CashMovement) => {
    setSelectedMovement(movement);
    setIsDialogOpen(true);
  };

  const handleDeleteConfirmation = (id: string) => {
    setMovementToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleDelete = () => {
    if (movementToDelete) {
      setCashMovements(cashMovements.filter(m => m.id !== movementToDelete));
      setMovementToDelete(null);
    }
    setIsDeleteDialogOpen(false);
  };

  const handleDialogClose = () => {
    setSelectedMovement(null);
    setIsDialogOpen(false);
  };

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newMovementData = {
      date: format(new Date(), "yyyy-MM-dd"), // Or get from a date picker
      branchId: formData.get("branch") as string,
      fromAccountId: formData.get("fromAccount") as string,
      toAccountId: formData.get("toAccount") as string,
      description: formData.get("description") as string,
      amount: Number(formData.get("amount")),
      pic: "Current User", // Replace with actual user
    };

    if (selectedMovement) {
      // Update existing movement
      setCashMovements(
        cashMovements.map((m) =>
          m.id === selectedMovement.id ? { ...selectedMovement, ...newMovementData } : m
        )
      );
    } else {
      // Add new movement
      const newMovement = {
        ...newMovementData,
        id: `CM-${Date.now()}`,
      };
      setCashMovements([newMovement, ...cashMovements]);
    }

    handleDialogClose();
  };


  return (
    <>
      <PageHeader
        title="Mutasi Kas & Bank"
        description="Transaksi non-operasional seperti setoran, penarikan, dan transfer."
      >
        <Button onClick={handleAddNew}>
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
                <TableHead className="text-right no-print">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cashMovements.map((movement) => (
                <TableRow key={movement.id}>
                  <TableCell>
                    {format(new Date(movement.date), "dd/MM/yyyy")}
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
                  <TableCell className="text-right no-print">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(movement)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDeleteConfirmation(movement.id)}>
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
              <DialogTitle>{selectedMovement ? "Edit Mutasi" : "Input Mutasi Baru"}</DialogTitle>
              <DialogDescription>
                 {selectedMovement ? "Perbarui detail mutasi." : "Isi detail di bawah ini untuk mencatat mutasi kas/bank."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSave}>
              <div className="grid gap-4 py-4">
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="branch" className="text-right">
                    Cabang
                  </Label>
                  <Select name="branch" defaultValue={selectedMovement?.branchId}>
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
                  <Label htmlFor="fromAccount" className="text-right">
                    Dari Akun
                  </Label>
                  <Select name="fromAccount" defaultValue={selectedMovement?.fromAccountId}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Pilih akun sumber" />
                    </SelectTrigger>
                    <SelectContent>
                      {accounts.map((account) => (
                        <SelectItem key={account.id} value={account.id}>{account.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="toAccount" className="text-right">
                    Ke Akun
                  </Label>
                  <Select name="toAccount" defaultValue={selectedMovement?.toAccountId}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Pilih akun tujuan" />
                    </SelectTrigger>
                    <SelectContent>
                      {accounts.map((account) => (
                        <SelectItem key={account.id} value={account.id}>{account.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Deskripsi
                  </Label>
                  <Textarea id="description" name="description" defaultValue={selectedMovement?.description} placeholder="Contoh: Setoran harian" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="amount" className="text-right">
                    Jumlah
                  </Label>
                  <Input id="amount" name="amount" type="number" defaultValue={selectedMovement?.amount} placeholder="0.00" className="col-span-3" />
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
                Tindakan ini tidak dapat diurungkan. Ini akan menghapus data mutasi secara permanen.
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

    