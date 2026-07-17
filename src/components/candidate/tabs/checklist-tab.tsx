"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { useToggleChecklistItem } from "@/features/candidates/hooks";
import type { Candidato } from "@/types/entities";
import { cn } from "@/lib/utils";

export function ChecklistTab({ candidato }: { candidato: Candidato }) {
  const toggleItem = useToggleChecklistItem();

  if (candidato.checklist.length === 0) {
    return <p className="text-sm text-muted-foreground">Nenhum item de checklist para esta etapa.</p>;
  }

  return (
    <div className="space-y-1.5">
      {candidato.checklist.map((item) => (
        <label key={item.id} className="hub-row flex cursor-pointer items-center gap-3 rounded-[5px] px-3 py-2.5">
          <Checkbox
            checked={item.concluido}
            onCheckedChange={() => toggleItem.mutate({ id: candidato.id, itemId: item.id })}
          />
          <span className={cn("text-[13px]", item.concluido && "text-muted-foreground line-through")}>
            {item.label}
          </span>
        </label>
      ))}
    </div>
  );
}
