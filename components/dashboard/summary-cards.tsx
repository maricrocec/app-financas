import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { DashboardSummary } from "@/lib/types";

interface SummaryCardsProps {
  summary: DashboardSummary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Receitas</CardTitle>
          <div className="bg-emerald-100 p-2 rounded-lg">
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-emerald-600">
            {formatCurrency(summary.totalReceitas)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Despesas</CardTitle>
          <div className="bg-red-100 p-2 rounded-lg">
            <TrendingDown className="h-4 w-4 text-red-600" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-red-600">
            {formatCurrency(summary.totalDespesas)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Saldo</CardTitle>
          <div className={`p-2 rounded-lg ${summary.saldo >= 0 ? "bg-blue-100" : "bg-orange-100"}`}>
            <Wallet className={`h-4 w-4 ${summary.saldo >= 0 ? "text-blue-600" : "text-orange-600"}`} />
          </div>
        </CardHeader>
        <CardContent>
          <p className={`text-2xl font-bold ${summary.saldo >= 0 ? "text-blue-600" : "text-orange-600"}`}>
            {formatCurrency(summary.saldo)}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
