"use client";

import { useState } from "react";
import { AlertCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DeleteCampus, type CampusRow } from "@/services/dashboardService";

interface Props {
  campus: CampusRow | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: (id: string) => void;
}

export default function ExcluirInstituicaoDialog({
  campus,
  open,
  onOpenChange,
  onDeleted,
}: Props) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    if (!campus) return;
    setDeleting(true);
    setError("");
    try {
      await DeleteCampus(campus.id);
      onDeleted(campus.id);
      onOpenChange(false);
    } catch (deleteError) {
      console.error("Não foi possível excluir a instituição:", deleteError);
      const message = (
        deleteError as { response?: { data?: { message?: string } } }
      ).response?.data?.message;
      setError(
        message || "Não foi possível excluir a instituição. Tente novamente.",
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!deleting) onOpenChange(value);
      }}
    >
      <DialogContent className="gap-0 p-0 sm:max-w-md">
        <DialogHeader className="border-b px-6 py-5">
          <DialogTitle className="text-xl font-semibold">
            Excluir instituição
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3 px-6 py-5">
          <p className="text-sm text-muted-foreground">
            <strong className="font-semibold text-foreground">
              {campus?.name} - Campus {campus?.city}
            </strong>{" "}
            será removida. Esta ação não pode ser desfeita.
          </p>
          {error && (
            <p
              role="alert"
              className="flex items-center gap-2 text-sm text-destructive"
            >
              <AlertCircle className="size-4 shrink-0" />
              {error}
            </p>
          )}
        </div>
        <DialogFooter className="mx-0 mb-0 flex-row justify-end gap-2 rounded-b-xl border-t bg-background px-6 py-4">
          <Button
            type="button"
            variant="outline"
            disabled={deleting}
            onClick={() => onOpenChange(false)}
          >
            Voltar
          </Button>
          <Button
            type="button"
            disabled={deleting || !campus}
            onClick={handleDelete}
            className="gap-2 bg-red-700 text-white hover:bg-red-800"
          >
            <Trash2 className="size-4" />
            {deleting ? "Excluindo..." : "Excluir instituição"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
