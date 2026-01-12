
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
import { PlusCircle } from "lucide-react";

export default function InitialBalancePage() {
  return (
    <>
      <PageHeader
        title="Saldo Awal Petty Cash"
        description="Kelola saldo awal untuk setiap akun kas kecil Anda."
      >
        <Button>
          <PlusCircle className="mr-2" />
          Input Saldo Awal
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Daftar Saldo Awal</CardTitle>
          <CardDescription>
            Menampilkan daftar saldo awal yang telah diatur.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Fitur untuk menambah, mengedit, dan menghapus saldo awal akan tersedia di sini.</p>
        </CardContent>
      </Card>
    </>
  );
}
