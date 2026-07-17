"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { LoadingState } from "@/components/shared/loading-state";
import { ErrorState } from "@/components/shared/error-state";
import { KanbanBoard } from "@/components/kanban/kanban-board";
import { CandidateDrawer } from "@/components/candidate/candidate-drawer";
import { useJob } from "@/features/jobs/hooks";
import { useKanban } from "@/features/candidates/hooks";
import { empresas } from "@/lib/mock-db";

export default function VagaKanbanPage() {
  const params = useParams<{ jobId: string }>();
  const jobId = params.jobId;
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);

  const job = useJob(jobId);
  const kanban = useKanban(jobId);
  const vaga = job.data;

  if (job.isLoading || kanban.isLoading) return <LoadingState label="Carregando processo seletivo..." />;
  if (job.isError || !vaga) return <ErrorState onRetry={() => job.refetch()} />;

  const empresa = empresas.find((e) => e.id === vaga.empresaId);

  return (
    <div className="space-y-6">
      <PageHeader
        title={vaga.cargo}
        subtitle={`${empresa?.nome ?? ""} · Processo seletivo`}
        backHref="/vagas"
        actions={<StatusBadge status={vaga.status} />}
      />

      {kanban.data && (
        <KanbanBoard
          vagaId={jobId}
          columns={kanban.data}
          empresaSigla={empresa?.sigla ?? ""}
          onOpenCandidate={setSelectedCandidateId}
        />
      )}

      <CandidateDrawer candidateId={selectedCandidateId} onClose={() => setSelectedCandidateId(null)} />
    </div>
  );
}
