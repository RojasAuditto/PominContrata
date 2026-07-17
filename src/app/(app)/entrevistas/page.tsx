"use client";

import { useState } from "react";
import { CalendarClock } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard, KpiGrid } from "@/components/shared/stat-card";
import { EmptyState } from "@/components/shared/empty-state";
import { FilterPills } from "@/components/shared/filter-pills";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { CandidateDrawer } from "@/components/candidate/candidate-drawer";
import { candidatos, getUsuario, getVaga } from "@/lib/mock-db";
import { formatDateTime } from "@/lib/format";
import type { Entrevista } from "@/types/entities";

const TIPO_LABEL: Record<Entrevista["tipo"], string> = {
  rh: "Entrevista RH",
  gestor: "Entrevista Gestor",
  tecnica: "Entrevista Técnica",
};

const STATUS_LABEL: Record<Entrevista["status"], string> = {
  agendada: "pending",
  realizada: "completed",
  cancelada: "cancelled",
};

const STATUS_PILLS = [
  { key: "todas", label: "Todas" },
  { key: "agendada", label: "Agendadas" },
  { key: "realizada", label: "Realizadas" },
  { key: "cancelada", label: "Canceladas" },
];

interface EntrevistaAgregada {
  entrevista: Entrevista;
  candidatoId: string;
  candidatoNome: string;
  vagaCargo: string;
}

export default function EntrevistasPage() {
  const [statusFilter, setStatusFilter] = useState("todas");
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);

  const todas: EntrevistaAgregada[] = candidatos.flatMap((c) =>
    c.entrevistas.map((entrevista) => ({
      entrevista,
      candidatoId: c.id,
      candidatoNome: c.nome,
      vagaCargo: getVaga(c.vagaId)?.cargo ?? c.cargoPretendido,
    }))
  );

  const agendadas = todas.filter((e) => e.entrevista.status === "agendada").length;
  const realizadas = todas.filter((e) => e.entrevista.status === "realizada").length;
  const canceladas = todas.filter((e) => e.entrevista.status === "cancelada").length;

  const filtradas = todas
    .filter((e) => statusFilter === "todas" || e.entrevista.status === statusFilter)
    .sort((a, b) => (a.entrevista.data < b.entrevista.data ? 1 : -1));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Gerenciamento de Entrevistas"
        subtitle="Visão consolidada das entrevistas em todos os processos seletivos"
      />

      <KpiGrid className="sm:grid-cols-3">
        <StatCard label="Agendadas" value={agendadas} tone="amber" />
        <StatCard label="Realizadas" value={realizadas} tone="emerald" />
        <StatCard label="Canceladas" value={canceladas} tone="rose" />
      </KpiGrid>

      <FilterPills value={statusFilter} onChange={setStatusFilter} options={STATUS_PILLS} />

      {filtradas.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title="Nenhuma entrevista neste filtro"
          description="Ajuste o filtro de status para ver outras entrevistas."
        />
      ) : (
        <div className="space-y-1.5">
          {filtradas.map(({ entrevista, candidatoId, candidatoNome, vagaCargo }) => {
            const entrevistador = getUsuario(entrevista.entrevistadorId);
            return (
              <button
                key={entrevista.id}
                onClick={() => setSelectedCandidateId(candidatoId)}
                className="hub-row flex w-full flex-wrap items-center gap-3 rounded-[5px] px-3 py-2.5 text-left transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.025]"
              >
                <UserAvatar name={candidatoNome} size={32} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{candidatoNome}</p>
                  <p className="truncate text-[12px] text-muted-foreground">
                    {vagaCargo} · {TIPO_LABEL[entrevista.tipo]}
                  </p>
                </div>
                {entrevistador && (
                  <div className="hidden items-center gap-2 sm:flex">
                    <UserAvatar name={entrevistador.nome} size={28} />
                    <span className="text-[12px] text-muted-foreground">{entrevistador.nome}</span>
                  </div>
                )}
                <span className="shrink-0 text-[12px] text-muted-foreground">{formatDateTime(entrevista.data)}</span>
                <StatusBadge status={STATUS_LABEL[entrevista.status]} />
              </button>
            );
          })}
        </div>
      )}

      <EmptyState
        icon={CalendarClock}
        title="Agenda completa chega em breve"
        description="Calendário integrado, agendamento automático e lembretes por e-mail/WhatsApp chegam em uma próxima etapa."
      />

      <CandidateDrawer
        candidateId={selectedCandidateId}
        onClose={() => setSelectedCandidateId(null)}
        defaultTab="entrevistas"
      />
    </div>
  );
}
