"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { LoadingState } from "@/components/shared/loading-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useRecrutadores } from "@/features/jobs/hooks";
import { useUpdateWorkflowConfig, useWorkflowConfig, useWorkflowEmpresas } from "@/features/workflow/hooks";
import type { WorkflowConfig } from "@/features/workflow/api";

export default function ConfiguracoesWorkflowPage() {
  const empresas = useWorkflowEmpresas();
  const [empresaId, setEmpresaId] = useState<string>("");
  const config = useWorkflowConfig(empresaId || undefined);
  const recrutadores = useRecrutadores();
  const updateConfig = useUpdateWorkflowConfig();

  const [draft, setDraft] = useState<WorkflowConfig | null>(null);

  useEffect(() => {
    if (empresas.data && !empresaId) setEmpresaId(empresas.data[0]?.id ?? "");
  }, [empresas.data, empresaId]);

  useEffect(() => {
    if (config.data) setDraft(config.data);
  }, [config.data]);

  function handleSave() {
    if (!draft) return;
    updateConfig.mutate(draft, {
      onSuccess: () => toast.success("Configuração de workflow salva."),
    });
  }

  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader title="Configurações de Workflow" subtitle="Etapas, SLA, responsáveis e notificações por empresa" />

      <div className="space-y-1.5">
        <Label>Empresa</Label>
        <Select value={empresaId} onValueChange={setEmpresaId}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione a empresa" />
          </SelectTrigger>
          <SelectContent>
            {empresas.data?.map((e) => (
              <SelectItem key={e.id} value={e.id}>
                {e.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {!draft ? (
        <LoadingState />
      ) : (
        <>
          <section className="space-y-4 rounded-2xl border border-border/50 bg-card p-6">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
              Etapas do workflow
            </h3>
            <div className="space-y-1.5">
              <div className="grid grid-cols-[1fr_100px_1fr_90px] gap-3 px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                <span>Etapa</span>
                <span>SLA (dias)</span>
                <span>Responsável</span>
                <span>Automática</span>
              </div>
              {draft.etapas.map((etapa, idx) => (
                <div
                  key={etapa.key}
                  className="hub-row grid grid-cols-[1fr_100px_1fr_90px] items-center gap-3 rounded-[5px] px-3 py-2.5"
                >
                  <span className="text-sm">{etapa.label}</span>
                  <Input
                    type="number"
                    min={1}
                    className="h-9"
                    value={etapa.slaDias}
                    onChange={(e) => {
                      const next = { ...draft, etapas: [...draft.etapas] };
                      next.etapas[idx] = { ...etapa, slaDias: Number(e.target.value) };
                      setDraft(next);
                    }}
                  />
                  <Select
                    value={etapa.responsavelId ?? ""}
                    onValueChange={(value) => {
                      const next = { ...draft, etapas: [...draft.etapas] };
                      next.etapas[idx] = { ...etapa, responsavelId: value };
                      setDraft(next);
                    }}
                  >
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {recrutadores.data?.map((r) => (
                        <SelectItem key={r.id} value={r.id}>
                          {r.nome}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="flex justify-center">
                    <Switch
                      checked={etapa.automatico}
                      onCheckedChange={(checked) => {
                        const next = { ...draft, etapas: [...draft.etapas] };
                        next.etapas[idx] = { ...etapa, automatico: checked };
                        setDraft(next);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border border-border/50 bg-card p-6">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
              Notificações
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <Label className="block">Notificações por e-mail</Label>
                <p className="text-[12px] text-muted-foreground">Envia atualizações de etapa por e-mail.</p>
              </div>
              <Switch
                checked={draft.notificacoesEmail}
                onCheckedChange={(checked) => setDraft({ ...draft, notificacoesEmail: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="block">Notificações por WhatsApp</Label>
                <p className="text-[12px] text-muted-foreground">Envia atualizações de etapa via PominChat/WhatsApp.</p>
              </div>
              <Switch
                checked={draft.notificacoesWhatsapp}
                onCheckedChange={(checked) => setDraft({ ...draft, notificacoesWhatsapp: checked })}
              />
            </div>
          </section>

          <div className="flex justify-end">
            <Button onClick={handleSave} disabled={updateConfig.isPending}>
              Salvar alterações
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
