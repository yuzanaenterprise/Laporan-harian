"use client";

import { useState } from "react";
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
import { services, expenseCategories, staff, branches } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, Edit } from "lucide-react";
import type { Staff } from "@/lib/types";

export default function SettingsPage() {
  const [isStaffDialogOpen, setIsStaffDialogOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);

  const handleEditStaff = (staffMember: Staff) => {
    setSelectedStaff(staffMember);
    setIsStaffDialogOpen(true);
  };

  const handleAddNewStaff = () => {
    setSelectedStaff(null);
    setIsStaffDialogOpen(true);
  };

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedStaff(null);
    }
    setIsStaffDialogOpen(open);
  };

  return (
    <>
      <PageHeader
        title="Pengaturan & Master Data"
        description="Lihat data master yang digunakan di seluruh aplikasi."
      />
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Daftar Layanan</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Layanan</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead className="text-right">Harga</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {services.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell className="font-medium">
                      {service.name}
                    </TableCell>
                    <TableCell>{service.category}</TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(service.defaultPrice)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Kategori Pengeluaran</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Kategori</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expenseCategories.map((cat) => (
                  <TableRow key={cat.id}>
                    <TableCell className="font-medium">{cat.name}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Daftar Staff/Terapis</CardTitle>
              <CardDescription>
                Kelola semua staff dan terapis Anda.
              </CardDescription>
            </div>
            <Button onClick={handleAddNewStaff}>
              <PlusCircle className="mr-2" />
              Tambah Staff
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama</TableHead>
                  <TableHead>Cabang</TableHead>
                  <TableHead>Skema</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staff.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={s.avatarUrl} alt={s.name} />
                        <AvatarFallback>{s.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {s.name}
                    </TableCell>
                    <TableCell>
                      {branches.find((b) => b.id === s.branchId)?.name}
                    </TableCell>
                    <TableCell>{s.scheme}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditStaff(s)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isStaffDialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {selectedStaff ? "Edit Staff" : "Tambah Staff Baru"}
            </DialogTitle>
            <DialogDescription>
              Isi detail di bawah ini untuk{" "}
              {selectedStaff ? "memperbarui" : "menambahkan"} staff.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Nama
              </Label>
              <Input
                id="name"
                defaultValue={selectedStaff?.name}
                className="col-span-3"
                placeholder="Nama staff"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="branch" className="text-right">
                Cabang
              </Label>
              <Select defaultValue={selectedStaff?.branchId}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Pilih cabang" />
                </SelectTrigger>
                <SelectContent>
                  {branches.map((branch) => (
                    <SelectItem key={branch.id} value={branch.id}>
                      {branch.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="scheme" className="text-right">
                Skema
              </Label>
              <Select defaultValue={selectedStaff?.scheme}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Pilih skema" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Gaji">Gaji</SelectItem>
                  <SelectItem value="Komisi">Komisi</SelectItem>
                  <SelectItem value="Campuran">Campuran</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="gaji" className="text-right">
                Gaji (BND)
              </Label>
              <Input
                id="gaji"
                type="number"
                defaultValue={selectedStaff?.gaji}
                className="col-span-3"
                placeholder="cth: 1500"
              />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="komisi" className="text-right">
                Komisi (%)
              </Label>
              <Input
                id="komisi"
                type="number"
                defaultValue={selectedStaff?.komisi}
                className="col-span-3"
                placeholder="cth: 50"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="avatarUrl" className="text-right">
                URL Avatar
              </Label>
              <Input
                id="avatarUrl"
                defaultValue={selectedStaff?.avatarUrl}
                className="col-span-3"
                placeholder="https://..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Simpan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
