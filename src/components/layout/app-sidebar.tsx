
"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  DollarSign,
  Receipt,
  TrendingUp,
  Settings,
  Banknote,
  Landmark,
  FileText,
  Clock,
  ChevronDown,
  BookCopy,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const pathname = usePathname();
  const isActive = (path: string, exact = true) => exact ? pathname === path : pathname.startsWith(path);
  const [appName, setAppName] = useState("Kedai Keuangan");
  const [appLogo, setAppLogo] = useState("");
  const [isReportsOpen, setIsReportsOpen] = useState(isActive("/reports", false));
  const [isNewReportsOpen, setIsNewReportsOpen] = useState(false);


  useEffect(() => {
    const storedName = localStorage.getItem("appName");
    const storedLogo = localStorage.getItem("appLogo");
    if (storedName) {
      setAppName(storedName);
    }
    if (storedLogo) {
      setAppLogo(storedLogo);
    }

    const handleStorageChange = () => {
      const updatedName = localStorage.getItem("appName");
      const updatedLogo = localStorage.getItem("appLogo");
      if (updatedName) setAppName(updatedName);
      if (updatedLogo) setAppLogo(updatedLogo);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    }
  }, []);

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          {appLogo ? (
            <Image src={appLogo} alt="App Logo" width={28} height={28} className="rounded-md" />
          ) : (
            <Landmark className="text-primary" size={28} />
          )}
          <h1 className="font-headline text-2xl font-bold text-primary">
            {appName}
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/")}
              tooltip="Dashboard"
            >
              <Link href="/">
                <LayoutDashboard />
                Dashboard
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarGroup>
            <SidebarGroupLabel>Transaksi</SidebarGroupLabel>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive("/initial-balance")}
                tooltip="Saldo Awal"
              >
                <Link href="/initial-balance">
                  <Wallet />
                  Saldo Awal
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive("/sales")}
                tooltip="Sales"
              >
                <Link href="/sales">
                  <DollarSign />
                  Penjualan
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive("/expenses")}
                tooltip="Expenses"
              >
                <Link href="/expenses">
                  <Receipt />
                  Pengeluaran
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive("/transfers")}
                tooltip="Transfers"
              >
                <Link href="/transfers">
                  <Banknote />
                  Kas & Bank
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarGroup>

           <SidebarGroup>
            <SidebarGroupLabel>Laporan & Gaji</SidebarGroupLabel>
             <Collapsible open={isReportsOpen} onOpenChange={setIsReportsOpen}>
                <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                         <SidebarMenuButton tooltip="Laporan Keuangan" isActive={isActive("/reports", false)}>
                            <TrendingUp />
                            Laporan Keuangan
                            <ChevronDown className={cn("ml-auto h-4 w-4 transition-transform", isReportsOpen && "rotate-180")} />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        <SidebarMenuSubItem>
                            <SidebarMenuSubButton asChild isActive={isActive("/reports", true)}>
                                <Link href="/reports">
                                    Laba Rugi
                                </Link>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                         <SidebarMenuSubItem>
                             <SidebarMenuSubButton asChild isActive={isActive("/reports/expenses")}>
                                <Link href="/reports/expenses">
                                    Rincian Pengeluaran
                                 </Link>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                             <SidebarMenuSubButton asChild isActive={isActive("/reports/petty-cash")}>
                                <Link href="/reports/petty-cash">
                                    Laporan Kas Kecil
                                 </Link>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                    </SidebarMenuSub>
                </CollapsibleContent>
            </Collapsible>
            
            <Collapsible open={isNewReportsOpen} onOpenChange={setIsNewReportsOpen}>
                <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                         <SidebarMenuButton tooltip="Laporan Lainnya">
                            <BookCopy />
                            Laporan Lainnya
                            <ChevronDown className={cn("ml-auto h-4 w-4 transition-transform", isNewReportsOpen && "rotate-180")} />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton href="#">Laporan Kas Harian</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton href="#">Laporan Omset Harian</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton href="#">Rekap Mingguan</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton href="#">Laporan Omset Bulanan</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton href="#">Laporan Arus Kas Bulanan</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton href="#">Neraca</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton href="#">Laporan Konsolidasi</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                         <SidebarMenuSubItem>
                           <SidebarMenuSubButton href="#">Dashboard Eksekutif</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton href="#">Laporan Audit Internal</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton href="#">Laporan Tahunan</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                    </SidebarMenuSub>
                </CollapsibleContent>
            </Collapsible>


             <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive("/attendance")}
                tooltip="Attendance"
              >
                <Link href="/attendance">
                  <Clock />
                  Absensi
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive("/payroll")}
                tooltip="Payroll"
              >
                <Link href="/payroll">
                  <FileText />
                  Rekap Gaji
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarGroup>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/settings")}
              tooltip="Settings"
            >
              <Link href="/settings">
                <Settings />
                Pengaturan
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
