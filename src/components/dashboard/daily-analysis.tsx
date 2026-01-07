"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { analyzeDailyCashflow } from "@/ai/flows/daily-cashflow-analysis";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";

const formSchema = z.object({
  question: z
    .string()
    .min(10, "Pertanyaan harus setidaknya 10 karakter."),
});

export function DailyAnalysis() {
  const [analysis, setAnalysis] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { question: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysis("");
    try {
      const result = await analyzeDailyCashflow({ question: values.question });
      setAnalysis(result.answer);
    } catch (error) {
      console.error(error);
      setAnalysis(
        "Maaf, terjadi kesalahan saat membuat analisis. Coba lagi nanti."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline text-xl flex items-center gap-2">
          <Sparkles className="text-accent" />
          Analisis Harian AI
        </CardTitle>
        <CardDescription>
          Ajukan pertanyaan tentang arus kas harian dan dapatkan ringkasan cerdas.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pertanyaan Anda</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Contoh: Bagaimana performa penjualan tunai minggu ini?"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Menganalisis...
                </>
              ) : (
                "Hasilkan Analisis"
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {analysis && (
        <CardContent>
          <div className="mt-4 rounded-lg border bg-muted/50 p-4">
            <p className="text-sm text-foreground">{analysis}</p>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
