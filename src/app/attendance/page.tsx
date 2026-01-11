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
import { attendance as initialAttendance, staff } from "@/lib/data";
import type { Attendance } from "@/lib/types";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { format, differenceInHours } from "date-fns";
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

export default function AttendancePage() {
  const [attendance, setAttendance] = useState(initialAttendance);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedAttendance, setSelectedAttendance] = useState<Attendance | null>(null);
  const [attendanceToDelete, setAttendanceToDelete] = useState<string | null>(null);


  const calculateWorkHours = (checkIn: string, checkOut: string) => {
     if (!checkIn || !checkOut) return { total: 'N/A', normal: 'N/A', overtime: 'N/A' };
    const totalHours = differenceInHours(new Date(checkOut), new Date(checkIn));
    
    // Normal hours are between 9 AM and 9 PM (21:00)
    const normalWorkStart = 9;
    const normalWorkEnd = 21;
    let overtimeHours = 0;
    
    const checkInHour = new Date(checkIn).getHours();
    const checkOutHour = new Date(checkOut).getHours();
    
    if(checkInHour < normalWorkStart) {
        overtimeHours += normalWorkStart - checkInHour;
    }
    if(checkOutHour > normalWorkEnd) {
        overtimeHours += checkOutHour - normalWorkEnd;
    }
    
    const normalHours = totalHours - overtimeHours;

    return {
      total: `${totalHours} jam`,
      normal: `${normalHours} jam`,
      overtime: `${overtimeHours} jam`
    };
  };
  
  const handleAddNew = () => {
    setSelectedAttendance(null);
    setIsDialogOpen(true);
  };
  
  const handleEdit = (att: Attendance) => {
    setSelectedAttendance(att);
    setIsDialogOpen(true);
  };

  const handleDeleteConfirmation = (id: string) => {
    setAttendanceToDelete(id);
    setIsDeleteDialogOpen(true);
  };
  
  const handleDelete = () => {
    if (attendanceToDelete) {
      setAttendance(attendance.filter(a => a.id !== attendanceToDelete));
      setAttendanceToDelete(null);
    }
    setIsDeleteDialogOpen(false);
  };
  
  const handleDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedAttendance(null);
    }
    setIsDialogOpen(open);
  };


  return (
    <>
      <PageHeader
        title="Absensi Karyawan"
        description="Lihat dan kelola data absensi karyawan."
      >
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2" />
          Input Absensi
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Data Absensi</CardTitle>
          <CardDescription>
            Menampilkan {attendance.length} catatan absensi terakhir.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tanggal</TableHead>
                <TableHead>Nama Staff</TableHead>
                <TableHead>Check In</TableHead>
                <TableHead>Check Out</TableHead>
                <TableHead>Jam Normal</TableHead>
                <TableHead>Jam Lembur</TableHead>
                <TableHead>Total Jam</TableHead>
                <TableHead className="text-right no-print">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendance.map((att) => {
                const hours = calculateWorkHours(att.checkIn, att.checkOut);
                return (
                    <TableRow key={att.id}>
                    <TableCell>
                        {format(new Date(att.checkIn), "dd/MM/yyyy")}
                    </TableCell>
                    <TableCell className="font-medium">
                        {staff.find((s) => s.id === att.staffId)?.name}
                    </TableCell>
                    <TableCell>
                        {att.checkIn ? format(new Date(att.checkIn), "HH:mm") : '-'}
                    </TableCell>
                     <TableCell>
                        {att.checkOut ? format(new Date(att.checkOut), "HH:mm") : '-'}
                    </TableCell>
                    <TableCell>{hours.normal}</TableCell>
                    <TableCell>{hours.overtime}</TableCell>
                    <TableCell>{hours.total}</TableCell>
                     <TableCell className="text-right no-print">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(att)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteConfirmation(att.id)}>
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

      <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{selectedAttendance ? "Edit Absensi" : "Input Absensi Baru"}</DialogTitle>
              <DialogDescription>
                {selectedAttendance ? "Perbarui detail absensi." : "Isi detail di bawah ini untuk mencatat absensi baru."}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="staff" className="text-right">
                  Staff
                </Label>
                <Select defaultValue={selectedAttendance?.staffId}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Pilih staff" />
                  </SelectTrigger>
                  <SelectContent>
                    {staff.map((s) => (
                      <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="checkIn" className="text-right">
                  Check In
                </Label>
                <Input id="checkIn" type="datetime-local" defaultValue={selectedAttendance?.checkIn ? format(new Date(selectedAttendance.checkIn), "yyyy-MM-dd'T'HH:mm") : ""} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="checkOut" className="text-right">
                  Check Out
                </Label>
                <Input id="checkOut" type="datetime-local" defaultValue={selectedAttendance?.checkOut ? format(new Date(selectedAttendance.checkOut), "yyyy-MM-dd'T'HH:mm") : ""} className="col-span-3" />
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
                Tindakan ini tidak dapat diurungkan. Ini akan menghapus data absensi secara permanen.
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
