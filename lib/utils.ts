import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatDate(dateString: string): string {
  const [year, month, day] = dateString.split("-");
  return `${day}/${month}/${year}`;
}

export function getMonthName(month: number): string {
  return new Date(2000, month - 1, 1).toLocaleString("pt-BR", { month: "long" });
}

export function getCurrentMonthYear(): { month: number; year: number } {
  const now = new Date();
  return { month: now.getMonth() + 1, year: now.getFullYear() };
}

export function exportToCSV(
  transactions: Array<{
    description: string;
    amount: number;
    date: string;
    type: string;
    category: string;
  }>,
  filename: string
) {
  const headers = ["Descrição", "Valor", "Data", "Tipo", "Categoria"];
  const rows = transactions.map((t) => [
    `"${t.description}"`,
    t.amount.toFixed(2).replace(".", ","),
    formatDate(t.date),
    t.type === "receita" ? "Receita" : "Despesa",
    t.category,
  ]);

  const csvContent = [headers.join(";"), ...rows.map((r) => r.join(";"))].join("\n");
  const blob = new Blob(["﻿" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export const CHART_COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
];
