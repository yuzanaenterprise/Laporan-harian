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
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

export function AppSidebar() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;
  const [appName, setAppName] = useState("Kedai Keuangan");
  const [appLogo, setAppLogo] = useState("");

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
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive("/reports")}
                tooltip="Reports"
              >
                <Link href="/reports">
                  <TrendingUp />
                  Laporan
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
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
                  Penggajian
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
