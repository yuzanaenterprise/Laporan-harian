"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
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
  DialogFooter as DialogFormFooter,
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
import type { Staff, Service, ExpenseCategory, Branch } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();

  const [isStaffDialogOpen, setIsStaffDialogOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);

  const [isServiceDialogOpen, setIsServiceDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory | null>(null);

  const [isBranchDialogOpen, setIsBranchDialogOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  const [appName, setAppName] = useState("Kedai Keuangan");
  const [appLogo, setAppLogo] = useState("");

  useEffect(() => {
    const storedName = localStorage.getItem("appName");
    const storedLogo = localStorage.getItem("appLogo");
    if (storedName) setAppName(storedName);
    if (storedLogo) setAppLogo(storedLogo);
  }, []);


  const handleGeneralSettingsSave = () => {
    localStorage.setItem("appName", appName);
    localStorage.setItem("appLogo", appLogo);
    toast({
      title: "Pengaturan Disimpan",
      description: "Judul dan logo aplikasi telah diperbarui.",
    });
    // Dispatch a storage event to notify other components like the sidebar
    window.dispatchEvent(new Event("storage"));
  };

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

  const handleStaffDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedStaff(null);
    }
    setIsStaffDialogOpen(open);
  };
  
  const handleEditService = (service: Service) => {
    setSelectedService(service);
    setIsServiceDialogOpen(true);
  };

  const handleAddNewService = () => {
    setSelectedService(null);
    setIsServiceDialogOpen(true);
  };

  const handleServiceDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedService(null);
    }
    setIsServiceDialogOpen(open);
  };

  const handleEditCategory = (category: ExpenseCategory) => {
    setSelectedCategory(category);
    setIsCategoryDialogOpen(true);
  };

  const handleAddNewCategory = () => {
    setSelectedCategory(null);
    setIsCategoryDialogOpen(true);
  };

  const handleCategoryDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedCategory(null);
    }
    setIsCategoryDialogOpen(open);
  };

  const handleEditBranch = (branch: Branch) => {
    setSelectedBranch(branch);
    setIsBranchDialogOpen(true);
  };

  const handleAddNewBranch = () => {
    setSelectedBranch(null);
    setIsBranchDialogOpen(true);
  };

  const handleBranchDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedBranch(null);
    }
    setIsBranchDialogOpen(open);
  };

  return (
    <>
      <PageHeader
        title="Pengaturan & Master Data"
        description="Kelola data master dan pengaturan umum aplikasi."
      />
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pengaturan Umum</CardTitle>
            <CardDescription>
              Ubah judul aplikasi dan logo yang ditampilkan di sidebar.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="app-name" className="text-right">
                  Judul Aplikasi
                </Label>
                <Input
                  id="app-name"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  className="col-span-3"
                  placeholder="Nama aplikasi"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="app-logo" className="text-right">
                  URL Logo
                </Label>
                <Input
                  id="app-logo"
                  value={appLogo}
                  onChange={(e) => setAppLogo(e.target.value)}
                  className="col-span-3"
                  placeholder="https://example.com/logo.png"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button onClick={handleGeneralSettingsSave}>Simpan Pengaturan</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Daftar Cabang</CardTitle>
            <Button onClick={handleAddNewBranch} size="sm">
              <PlusCircle className="mr-2 h-4 w-4" />
              Tambah Cabang
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Cabang</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {branches.map((branch) => (
                  <TableRow key={branch.id}>
                    <TableCell className="font-medium">
                      {branch.name}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditBranch(branch)}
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
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Daftar Layanan</CardTitle>
            <Button onClick={handleAddNewService} size="sm">
              <PlusCircle className="mr-2 h-4 w-4" />
              Tambah Layanan
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Layanan</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead className="text-right">Harga</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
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
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditService(service)}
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
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Kategori Pengeluaran</CardTitle>
             <Button onClick={handleAddNewCategory} size="sm">
              <PlusCircle className="mr-2 h-4 w-4" />
              Tambah Kategori
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Kategori</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expenseCategories.map((cat) => (
                  <TableRow key={cat.id}>
                    <TableCell className="font-medium">{cat.name}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditCategory(cat)}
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

      <Dialog open={isBranchDialogOpen} onOpenChange={handleBranchDialogClose}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {selectedBranch ? "Edit Cabang" : "Tambah Cabang Baru"}
            </DialogTitle>
            <DialogDescription>
              Isi detail di bawah ini untuk{" "}
              {selectedBranch ? "memperbarui" : "menambahkan"} cabang.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="branch-name" className="text-right">
                Nama Cabang
              </Label>
              <Input
                id="branch-name"
                defaultValue={selectedBranch?.name}
                className="col-span-3"
                placeholder="Nama cabang"
              />
            </div>
          </div>
          <DialogFormFooter>
            <Button type="submit">Simpan</Button>
          </DialogFormFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isStaffDialogOpen} onOpenChange={handleStaffDialogClose}>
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
          <DialogFormFooter>
            <Button type="submit">Simpan</Button>
          </DialogFormFooter>
        </DialogContent>
      </Dialog>
      
      <Dialog open={isServiceDialogOpen} onOpenChange={handleServiceDialogClose}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {selectedService ? "Edit Layanan" : "Tambah Layanan Baru"}
            </DialogTitle>
            <DialogDescription>
               Isi detail di bawah ini untuk{" "}
              {selectedService ? "memperbarui" : "menambahkan"} layanan.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="service-name" className="text-right">
                Nama Layanan
              </Label>
              <Input
                id="service-name"
                defaultValue={selectedService?.name}
                className="col-span-3"
                placeholder="Nama layanan"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="service-category" className="text-right">
                Kategori
              </Label>
              <Select defaultValue={selectedService?.category}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Pilih kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Urut">Urut</SelectItem>
                  <SelectItem value="Bekam">Bekam</SelectItem>
                  <SelectItem value="Paket">Paket</SelectItem>
                  <SelectItem value="Lainnya">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="service-price" className="text-right">
                Harga (BND)
              </Label>
              <Input
                id="service-price"
                type="number"
                defaultValue={selectedService?.defaultPrice}
                className="col-span-3"
                placeholder="0.00"
              />
            </div>
          </div>
          <DialogFormFooter>
            <Button type="submit">Simpan</Button>
          </DialogFormFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isCategoryDialogOpen} onOpenChange={handleCategoryDialogClose}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {selectedCategory ? "Edit Kategori" : "Tambah Kategori Baru"}
            </DialogTitle>
            <DialogDescription>
              Isi detail di bawah ini untuk{" "}
              {selectedCategory ? "memperbarui" : "menambahkan"} kategori pengeluaran.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category-name" className="text-right">
                Nama Kategori
              </Label>
              <Input
                id="category-name"
                defaultValue={selectedCategory?.name}
                className="col-span-3"
                placeholder="Nama kategori"
              />
            </div>
          </div>
          <DialogFormFooter>
            <Button type="submit">Simpan</Button>
          </DialogFormFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
