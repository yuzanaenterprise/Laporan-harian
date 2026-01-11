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
import { PlusCircle } from "lucide-react";
import { format, differenceInHours } from "date-fns";

export default function AttendancePage() {
  const [attendance, setAttendance] = useState(initialAttendance);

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


  return (
    <>
      <PageHeader
        title="Absensi Karyawan"
        description="Lihat dan kelola data absensi karyawan."
      >
        <Button>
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
                        {format(new Date(att.checkIn), "HH:mm")}
                    </TableCell>
                     <TableCell>
                        {format(new Date(att.checkOut), "HH:mm")}
                    </TableCell>
                    <TableCell>{hours.normal}</TableCell>
                    <TableCell>{hours.overtime}</TableCell>
                    <TableCell>{hours.total}</TableCell>
                    </TableRow>
                )
            })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
