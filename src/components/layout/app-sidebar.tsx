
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
                            <SidebarMenuSubButton href="/reports" asChild isActive={isActive("/reports", true)}>
                                <Link href="/reports">
                                    Laba Rugi
                                </Link>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                         <SidebarMenuSubItem>
                             <SidebarMenuSubButton href="/reports/expenses" asChild isActive={isActive("/reports/expenses")}>
                                <Link href="/reports/expenses">
                                    Pengeluaran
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
                           <SidebarMenuSubButton asChild href="#"><Link href="#">Laporan Kas Harian</Link></SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton asChild href="#"><Link href="#">Laporan Omset Harian</Link></SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton asChild href="#"><Link href="#">Rekap Mingguan</Link></SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton asChild href="#"><Link href="#">Laporan Omset Bulanan</Link></SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton asChild href="#"><Link href="#">Laporan Arus Kas Bulanan</Link></SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton asChild href="#"><Link href="#">Neraca</Link></SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton asChild href="#"><Link href="#">Laporan Konsolidasi</Link></SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                         <SidebarMenuSubItem>
                           <SidebarMenuSubButton asChild href="#"><Link href="#">Dashboard Eksekutif</Link></SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton asChild href="#"><Link href="#">Laporan Audit Internal</Link></SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                           <SidebarMenuSubButton asChild href="#"><Link href="#">Laporan Tahunan</Link></SidebarMenuSubButton>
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
