"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface DeleteDialogProps {
  open: boolean;
  transactionId: string | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function DeleteDialog({ open, transactionId, onClose, onSuccess }: DeleteDialogProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!transactionId) return;
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.from("transactions").delete().eq("id", transactionId);
    if (error) {
      toast({ title: "Erro ao excluir", description: error.message, variant: "destructive" });
      setLoading(false);
      return;
    }
    toast({ title: "Transação excluída!" });
    onSuccess();
    onClose();
    setLoading(false);
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Excluir transação</DialogTitle>
          <DialogDescription>
            Tem certeza que deseja excluir esta transação? Esta ação não pode ser desfeita.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Excluir
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
