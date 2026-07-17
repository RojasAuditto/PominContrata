"use client";

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import type { Candidato } from "@/types/entities";
import { UserAvatar } from "@/components/shared/user-avatar";
import { FitBadge } from "@/components/shared/fit-badge";
import { SLAIndicator } from "@/components/shared/sla-indicator";
import { StageProgress } from "@/components/shared/stage-progress";
import { WORKFLOW_STAGES, getUsuario } from "@/lib/mock-db";
import { formatDaysSince } from "@/lib/format";
import { cn } from "@/lib/utils";

const ORIGEM_LABELS: Record<string, string> = {
  linkedin: "LinkedIn",
  indicacao: "Indicação",
  banco_talentos: "Banco de Talentos",
  site_carreiras: "Site de Carreiras",
  outros: "Outros",
};

interface KanbanCardProps {
  candidato: Candidato;
  empresaSigla: string;
  onOpen: (id: string) => void;
}

export function KanbanCard({ candidato, empresaSigla, onOpen }: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: candidato.id,
    data: { candidato },
  });

  const responsavel = getUsuario(candidato.responsavelId);
  const stageIndex = WORKFLOW_STAGES.findIndex((s) => s.key === candidato.etapa);

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform) }}
      {...listeners}
      {...attributes}
      onClick={() => !isDragging && onOpen(candidato.id)}
      className={cn(
        "hub-card cursor-pointer space-y-2.5 rounded-[5px] p-3 transition-shadow hover:shadow-sm",
        isDragging && "z-50 opacity-60 shadow-md"
      )}
    >
      <div className="flex items-start gap-2.5">
        <UserAvatar name={candidato.nome} size={32} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium">{candidato.nome}</p>
          <p className="truncate text-[12px] text-muted-foreground">{candidato.cargoPretendido}</p>
        </div>
        <FitBadge score={candidato.analiseIA.fitScore} showIcon={false} />
      </div>

      <StageProgress value={stageIndex + 1} max={WORKFLOW_STAGES.length} />

      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="truncate">{empresaSigla}</span>
        <span className="truncate">{ORIGEM_LABELS[candidato.origem] ?? candidato.origem}</span>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-black/[0.06] pt-2 dark:border-white/[0.10]">
        <div className="flex min-w-0 items-center gap-1.5">
          {responsavel && <UserAvatar name={responsavel.nome} size={28} />}
          <span className="truncate text-[11px] text-muted-foreground">{formatDaysSince(candidato.entradaEtapaEm)}</span>
        </div>
        <SLAIndicator status={candidato.slaStatus} />
      </div>

      <p className="truncate text-[11px] text-muted-foreground/80">{candidato.subetapa}</p>
    </div>
  );
}
