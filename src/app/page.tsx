"use client";

import {
  DollarSign,
  Receipt,
  TrendingUp,
  Banknote,
  Users,
} from "lucide-react";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { PageHeader } from "@/components/page-header";
import { sales, expenses } from "@/lib/data";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { DailyAnalysis } from "@/components/dashboard/daily-analysis";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [totalSales, setTotalSales] = useState(0);
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [netProfit, setNetProfit] = useState(0);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const salesTotal = sales.reduce((sum, sale) => sum + sale.total, 0);
    const expensesTotal = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const net = salesTotal - expensesTotal;
    const transactions = sales.length + expenses.length;

    setTotalSales(salesTotal);
    setTotalExpenses(expensesTotal);
    setNetProfit(net);
    setTotalTransactions(transactions);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BND",
    }).format(amount);
  };
  
  if (!isClient) {
    return null;
  }

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Selamat datang kembali! Berikut ringkasan keuangan Anda."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Penjualan"
          value={formatCurrency(totalSales)}
          description="Total pendapatan dari semua cabang"
          icon={DollarSign}
        />
        <KpiCard
          title="Total Pengeluaran"
          value={formatCurrency(totalExpenses)}
          description="Total pengeluaran dari semua cabang"
          icon={Receipt}
        />
        <KpiCard
          title="Laba Bersih"
          value={formatCurrency(netProfit)}
          description="Penjualan dikurangi pengeluaran"
          icon={TrendingUp}
          className={netProfit > 0 ? "border-green-500/50" : "border-red-500/50"}
        />
        <KpiCard
          title="Total Transaksi"
          value={totalTransactions.toString()}
          description="Jumlah semua transaksi tercatat"
          icon={Banknote}
        />
      </div>
      <div className="grid gap-6 mt-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <SalesChart />
        </div>
        <div className="lg:col-span-1">
          <DailyAnalysis />
        </div>
      </div>
      <div className="mt-6">
        <RecentTransactions />
      </div>
    </>
  );
}
