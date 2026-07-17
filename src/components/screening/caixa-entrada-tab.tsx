"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Check, Inbox, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FilterPills } from "@/components/shared/filter-pills";
import { StatusBadge } from "@/components/shared/status-badge";
import { FitBadge } from "@/components/shared/fit-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingState } from "@/components/shared/loading-state";
import { useCaixaEntrada, useDescartarCurriculo, useTriarCurriculo } from "@/features/screening/hooks";
import { useJobs } from "@/features/jobs/hooks";
import { formatDateTime } from "@/lib/format";

const STATUS_PILLS = [
  { key: "novo", label: "Novos" },
  { key: "triado", label: "Triados" },
  { key: "descartado", label: "Descartados" },
  { key: "todos", label: "Todos" },
];

function CurriculoRow({
  curriculo,
  vagasDisponiveis,
}: {
  curriculo: {
    id: string;
    nome: string;
    cargoPretendido: string;
    origem: string;
    recebidoEm: string;
    status: string;
    vagaSugeridaId?: string;
    fitSugerido: number;
  };
  vagasDisponiveis: { id: string; cargo: string }[];
}) {
  const [vagaId, setVagaId] = useState(curriculo.vagaSugeridaId ?? "");
  const triar = useTriarCurriculo();
  const descartar = useDescartarCurriculo();

  return (
    <div className="hub-row flex flex-wrap items-center gap-3 rounded-[5px] px-3 py-2.5">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-medium">{curriculo.nome}</p>
          <FitBadge score={curriculo.fitSugerido} showIcon={false} />
        </div>
        <p className="truncate text-[12px] text-muted-foreground">
          {curriculo.cargoPretendido} · recebido em {formatDateTime(curriculo.recebidoEm)}
        </p>
      </div>

      {curriculo.status === "novo" ? (
        <>
          <Select value={vagaId} onValueChange={setVagaId}>
            <SelectTrigger className="h-9 w-48">
              <SelectValue placeholder="Selecione a vaga" />
            </SelectTrigger>
            <SelectContent>
              {vagasDisponiveis.map((v) => (
                <SelectItem key={v.id} value={v.id}>
                  {v.cargo}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            size="sm"
            className="gap-1.5"
            disabled={!vagaId || triar.isPending}
            onClick={() =>
              triar.mutate(
                { curriculoId: curriculo.id, vagaId },
                { onSuccess: () => toast.success(`${curriculo.nome} triado e adicionado ao Kanban.`) }
              )
            }
          >
            <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
            Triar
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Descartar"
            disabled={descartar.isPending}
            onClick={() => descartar.mutate(curriculo.id)}
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </Button>
        </>
      ) : (
        <StatusBadge status={curriculo.status} />
      )}
    </div>
  );
}

export function CaixaEntradaTab() {
  const [statusFilter, setStatusFilter] = useState("novo");
  const caixaEntrada = useCaixaEntrada();
  const jobs = useJobs({});

  const vagasDisponiveis = (jobs.data ?? [])
    .filter((v) => v.status === "em_triagem" || v.status === "aberta" || v.status === "aprovada")
    .map((v) => ({ id: v.id, cargo: v.cargo }));

  const filtered = (caixaEntrada.data ?? []).filter((c) => statusFilter === "todos" || c.status === statusFilter);

  return (
    <div className="space-y-4">
      <FilterPills
        value={statusFilter}
        onChange={setStatusFilter}
        options={STATUS_PILLS.map((p) => ({
          ...p,
          count: (caixaEntrada.data ?? []).filter((c) => p.key === "todos" || c.status === p.key).length,
        }))}
      />

      {caixaEntrada.isLoading ? (
        <LoadingState label="Carregando caixa de entrada..." />
      ) : filtered.length === 0 ? (
        <EmptyState icon={Inbox} title="Nada por aqui" description="Nenhum currículo neste filtro." />
      ) : (
        <div className="space-y-1.5">
          {filtered.map((curriculo) => (
            <CurriculoRow key={curriculo.id} curriculo={curriculo} vagasDisponiveis={vagasDisponiveis} />
          ))}
        </div>
      )}
    </div>
  );
}
