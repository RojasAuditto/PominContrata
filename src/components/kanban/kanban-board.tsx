"use client";

import { DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { toast } from "sonner";
import type { KanbanColumnData } from "@/features/candidates/api";
import { useAdvanceCandidateStage } from "@/features/candidates/hooks";
import type { WorkflowStageKey } from "@/types/entities";
import { KanbanColumn } from "./kanban-column";

interface KanbanBoardProps {
  vagaId: string;
  columns: KanbanColumnData[];
  empresaSigla: string;
  onOpenCandidate: (id: string) => void;
}

export function KanbanBoard({ vagaId, columns, empresaSigla, onOpenCandidate }: KanbanBoardProps) {
  const advanceStage = useAdvanceCandidateStage();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const candidateId = String(active.id);
    const novaEtapa = over.id as WorkflowStageKey;
    const currentColumn = columns.find((column) => column.candidatos.some((c) => c.id === candidateId));
    if (!currentColumn || currentColumn.stage.key === novaEtapa) return;

    const destino = columns.find((column) => column.stage.key === novaEtapa);
    advanceStage.mutate(
      { candidateId, vagaId, novaEtapa },
      {
        onSuccess: () => toast.success(`Candidato movido para ${destino?.stage.label ?? novaEtapa}.`),
        onError: () => toast.error("Não foi possível mover o candidato."),
      }
    );
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="hub-scroll flex gap-3 overflow-x-auto pb-2">
        {columns.map((column) => (
          <KanbanColumn
            key={column.stage.key}
            stage={column.stage}
            candidatos={column.candidatos}
            empresaSigla={empresaSigla}
            onOpenCandidate={onOpenCandidate}
          />
        ))}
      </div>
    </DndContext>
  );
}
