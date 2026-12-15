"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UpdateCampus, type CampusRow } from "@/services/dashboardService";

interface Props {
  campus: CampusRow | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: (campus: CampusRow) => void;
}

export default function EditarInstituicaoDialog({
  campus,
  open,
  onOpenChange,
  onUpdated,
}: Props) {
  const [form, setForm] = useState(() => ({
    name: campus?.name ?? "",
    address: campus?.address ?? "",
    city: campus?.city ?? "",
    state: campus?.state ?? "",
    code: campus?.code ?? "",
    phone: campus?.phone[0] ?? "",
    email: campus?.email ?? "",
  }));
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!campus) return;
    setSaving(true);
    setFormError("");
    try {
      const updated = await UpdateCampus(campus.id, {
        name: form.name.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim().toUpperCase(),
        phone: [form.phone.trim()],
        email: form.email.trim(),
      });
      onUpdated(updated);
      onOpenChange(false);
    } catch (error) {
      console.error("Não foi possível editar a instituição:", error);
      const message = (error as { response?: { data?: { message?: string } } })
        .response?.data?.message;
      setFormError(
        message ||
          "Não foi possível salvar. Confira os dados e tente novamente.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!saving) onOpenChange(value);
      }}
    >
      <DialogContent className="gap-0 p-0 sm:max-w-xl">
        <DialogHeader className="border-b px-6 py-5">
          <DialogTitle className="text-xl font-semibold">
            Editar instituição
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 px-6 py-5 sm:grid-cols-2">
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="edit-institution-name">Nome</Label>
              <Input
                id="edit-institution-name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-institution-address">
                Campus / endereço
              </Label>
              <Input
                id="edit-institution-address"
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-institution-city">Cidade</Label>
              <Input
                id="edit-institution-city"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-institution-state">Estado (UF)</Label>
              <Input
                id="edit-institution-state"
                required
                maxLength={2}
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-institution-code">CNPJ / código</Label>
              <Input id="edit-institution-code" value={form.code} disabled />
              <p className="text-xs text-muted-foreground">
                Este campo não pode ser alterado
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-institution-phone">Telefone</Label>
              <Input
                id="edit-institution-phone"
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="(00) 00000-0000"
              />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="edit-institution-email">
                E-mail institucional
              </Label>
              <Input
                id="edit-institution-email"
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="contato@instituicao.edu.br"
              />
            </div>
            {formError && (
              <p
                role="alert"
                className="flex items-center gap-2 text-sm text-destructive sm:col-span-2"
              >
                <AlertCircle className="size-4 shrink-0" />
                {formError}
              </p>
            )}
          </div>
          <DialogFooter className="mx-0 mb-0 flex-row justify-end gap-2 rounded-b-xl border-t bg-background px-6 py-4">
            <Button
              type="button"
              variant="outline"
              disabled={saving}
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={saving || !campus}
              className="gap-2 bg-orange-700 text-white hover:bg-orange-800"
            >
              <Check />
              {saving ? "Salvando..." : "Salvar alterações"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
