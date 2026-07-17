"use client";

import { useDroppable } from "@dnd-kit/core";
import type { Candidato, WorkflowStage } from "@/types/entities";
import { KanbanCard } from "./kanban-card";
import { cn } from "@/lib/utils";

interface KanbanColumnProps {
  stage: WorkflowStage;
  candidatos: Candidato[];
  empresaSigla: string;
  onOpenCandidate: (id: string) => void;
}

export function KanbanColumn({ stage, candidatos, empresaSigla, onOpenCandidate }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.key });

  return (
    <div className="flex w-72 shrink-0 flex-col rounded-[5px] bg-muted/40">
      <div className="flex items-center justify-between px-3 py-2.5">
        <span className="text-[13px] font-medium">{stage.label}</span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
          {candidatos.length}
        </span>
      </div>
      <div
        ref={setNodeRef}
        className={cn(
          "hub-scroll flex-1 space-y-2 overflow-y-auto px-2 pb-2 transition-colors",
          isOver && "bg-primary/[0.06]"
        )}
        style={{ minHeight: 120, maxHeight: "calc(100vh - 15rem)" }}
      >
        {candidatos.map((candidato) => (
          <KanbanCard key={candidato.id} candidato={candidato} empresaSigla={empresaSigla} onOpen={onOpenCandidate} />
        ))}
      </div>
    </div>
  );
}
