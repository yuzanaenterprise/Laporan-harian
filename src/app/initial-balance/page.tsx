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
import { cashMovements as initialCashMovements, accounts } from "@/lib/data";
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

export default function InitialBalancePage() {
  const [movements, setMovements] = useState<CashMovement[]>(
    initialCashMovements.filter((m) => m.fromAccountId === "external")
  );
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
      setMovements(movements.filter((m) => m.id !== movementToDelete));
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
      date: formData.get("date") as string || format(new Date(), "yyyy-MM-dd"),
      toAccountId: formData.get("toAccount") as string,
      description: formData.get("description") as string,
      amount: Number(formData.get("amount")),
      fromAccountId: "external",
      branchId: accounts.find(acc => acc.id === formData.get("toAccount"))?.branchId || 'all',
      pic: "Admin", // Default PIC
    };

    if (selectedMovement) {
      // Update existing movement
      setMovements(
        movements.map((m) =>
          m.id === selectedMovement.id ? { ...selectedMovement, ...newMovementData } : m
        )
      );
    } else {
      // Add new movement
      const newMovement = {
        ...newMovementData,
        id: `CM-${Date.now()}`,
      };
      setMovements([newMovement, ...movements]);
    }

    handleDialogClose();
  };

  return (
    <>
      <PageHeader
        title="Saldo Awal Petty Cash"
        description="Kelola saldo awal untuk setiap akun kas kecil Anda."
      >
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2" />
          Input Saldo Awal
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Daftar Saldo Awal</CardTitle>
          <CardDescription>
            Menampilkan {movements.length} catatan saldo awal yang telah diatur.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tanggal</TableHead>
                <TableHead>Akun Tujuan</TableHead>
                <TableHead>Deskripsi</TableHead>
                <TableHead className="text-right">Jumlah</TableHead>
                <TableHead className="text-right no-print">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {movements.map((movement) => (
                <TableRow key={movement.id}>
                  <TableCell>
                    {format(new Date(movement.date), "dd/MM/yyyy")}
                  </TableCell>
                  <TableCell className="font-medium">
                    {accounts.find((a) => a.id === movement.toAccountId)?.name}
                  </TableCell>
                  <TableCell>{movement.description}</TableCell>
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
              <DialogTitle>{selectedMovement ? "Edit Saldo Awal" : "Input Saldo Awal Baru"}</DialogTitle>
              <DialogDescription>
                 {selectedMovement ? "Perbarui detail saldo." : "Isi detail di bawah ini untuk mencatat saldo awal baru."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSave}>
              <div className="grid gap-4 py-4">
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="date" className="text-right">
                    Tanggal
                  </Label>
                  <Input id="date" name="date" type="date" defaultValue={selectedMovement?.date ? format(new Date(selectedMovement.date), "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd")} className="col-span-3" />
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
                      {accounts.filter(a => a.id !== 'external').map((account) => (
                        <SelectItem key={account.id} value={account.id}>{account.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Deskripsi
                  </Label>
                  <Textarea id="description" name="description" defaultValue={selectedMovement?.description} placeholder="Contoh: Saldo awal kas kecil" className="col-span-3" />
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
                Tindakan ini tidak dapat diurungkan. Ini akan menghapus data saldo awal secara permanen.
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
