"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { MonthSelector } from "@/components/dashboard/month-selector";
import { getCurrentMonthYear, CHART_COLORS } from "@/lib/utils";
import type { Transaction, DashboardSummary, CategoryData } from "@/lib/types";

export default function DashboardPage() {
  const { month: currentMonth, year: currentYear } = getCurrentMonthYear();
  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(currentYear);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const start = `${year}-${String(month).padStart(2, "0")}-01`;
    const end = new Date(year, month, 0).toISOString().split("T")[0];

    const { data } = await supabase
      .from("transactions")
      .select("*")
      .gte("date", start)
      .lte("date", end)
      .order("date", { ascending: false });

    setTransactions(data || []);
    setLoading(false);
  }, [month, year]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const summary: DashboardSummary = {
    totalReceitas: transactions.filter((t) => t.type === "receita").reduce((s, t) => s + t.amount, 0),
    totalDespesas: transactions.filter((t) => t.type === "despesa").reduce((s, t) => s + t.amount, 0),
    saldo: 0,
  };
  summary.saldo = summary.totalReceitas - summary.totalDespesas;

  const expensesByCategory = transactions
    .filter((t) => t.type === "despesa")
    .reduce<Record<string, number>>((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const expenseChartData: CategoryData[] = Object.entries(expensesByCategory).map(
    ([name, value], i) => ({ name, value, fill: CHART_COLORS[i % CHART_COLORS.length] })
  );

  const incomesByCategory = transactions
    .filter((t) => t.type === "receita")
    .reduce<Record<string, number>>((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const incomeChartData: CategoryData[] = Object.entries(incomesByCategory).map(
    ([name, value], i) => ({ name, value, fill: CHART_COLORS[i % CHART_COLORS.length] })
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Visão geral das suas finanças</p>
        </div>
        <MonthSelector month={month} year={year} onChange={(m, y) => { setMonth(m); setYear(y); }} />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 bg-gray-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : (
        <SummaryCards summary={summary} />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {loading ? (
          <>
            <div className="h-80 bg-gray-100 rounded-lg animate-pulse" />
            <div className="h-80 bg-gray-100 rounded-lg animate-pulse" />
          </>
        ) : (
          <>
            <CategoryChart data={expenseChartData} title="Despesas por Categoria" />
            <CategoryChart data={incomeChartData} title="Receitas por Categoria" />
          </>
        )}
      </div>

      {!loading && transactions.length > 0 && (
        <div className="bg-white rounded-lg border p-4">
          <h2 className="font-semibold text-gray-900 mb-3">Últimas transações</h2>
          <div className="space-y-2">
            {transactions.slice(0, 5).map((t) => (
              <div key={t.id} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{t.description}</p>
                  <p className="text-xs text-muted-foreground">{t.category} • {new Date(t.date + "T00:00:00").toLocaleDateString("pt-BR")}</p>
                </div>
                <span className={`text-sm font-semibold ${t.type === "receita" ? "text-emerald-600" : "text-red-600"}`}>
                  {t.type === "receita" ? "+" : "-"}
                  {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(t.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
