"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { CATEGORIES, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "@/lib/types";
import type { Transaction, TransactionFormData, Category } from "@/lib/types";

interface TransactionFormProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  transaction?: Transaction | null;
}

const today = new Date().toISOString().split("T")[0];

export function TransactionForm({ open, onClose, onSuccess, transaction }: TransactionFormProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<TransactionFormData>({
    description: "",
    amount: 0,
    date: today,
    type: "despesa",
    category: "Outros",
  });

  useEffect(() => {
    if (transaction) {
      setForm({
        description: transaction.description,
        amount: transaction.amount,
        date: transaction.date,
        type: transaction.type,
        category: transaction.category,
      });
    } else {
      setForm({ description: "", amount: 0, date: today, type: "despesa", category: "Outros" });
    }
  }, [transaction, open]);

  const availableCategories = form.type === "receita" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  function handleTypeChange(type: "receita" | "despesa") {
    const defaultCat = type === "receita" ? "Salário" : "Outros";
    setForm((f) => ({ ...f, type, category: defaultCat }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.description.trim()) {
      toast({ title: "Informe uma descrição", variant: "destructive" });
      return;
    }
    if (form.amount <= 0) {
      toast({ title: "O valor deve ser maior que zero", variant: "destructive" });
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const payload = { ...form, user_id: user!.id };

    const { error } = transaction
      ? await supabase.from("transactions").update(form).eq("id", transaction.id)
      : await supabase.from("transactions").insert(payload);

    if (error) {
      toast({ title: "Erro ao salvar", description: error.message, variant: "destructive" });
      setLoading(false);
      return;
    }

    toast({ title: transaction ? "Transação atualizada!" : "Transação criada!" });
    onSuccess();
    onClose();
    setLoading(false);
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{transaction ? "Editar Transação" : "Nova Transação"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleTypeChange("receita")}
              className={`py-2 rounded-lg text-sm font-medium border transition-colors ${
                form.type === "receita"
                  ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                  : "border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              Receita
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange("despesa")}
              className={`py-2 rounded-lg text-sm font-medium border transition-colors ${
                form.type === "despesa"
                  ? "bg-red-50 border-red-300 text-red-700"
                  : "border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              Despesa
            </button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Input
              id="description"
              placeholder="Ex: Supermercado, Salário..."
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="amount">Valor (R$)</Label>
              <Input
                id="amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0,00"
                value={form.amount || ""}
                onChange={(e) => setForm((f) => ({ ...f, amount: parseFloat(e.target.value) || 0 }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Data</Label>
              <Input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Categoria</Label>
            <Select
              value={form.category}
              onValueChange={(v) => setForm((f) => ({ ...f, category: v as Category }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {availableCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {transaction ? "Salvar" : "Adicionar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
