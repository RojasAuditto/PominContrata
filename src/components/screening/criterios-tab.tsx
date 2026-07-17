"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingState } from "@/components/shared/loading-state";
import { useCriterios, useUpdateCriterio } from "@/features/screening/hooks";
import type { CriterioTriagem } from "@/features/screening/api";

function CriterioRow({ criterio }: { criterio: CriterioTriagem }) {
  const [scoreMinimo, setScoreMinimo] = useState(criterio.scoreMinimo);
  const updateCriterio = useUpdateCriterio();

  return (
    <div className="rounded-2xl border border-border/50 bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium">{criterio.cargo}</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {criterio.competencias.map((c) => (
              <span key={c} className="rounded border border-border px-2 py-0.5 text-[12px]">
                {c}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-[12px]">Score mínimo</Label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={0}
              max={100}
              className="h-9 w-20"
              value={scoreMinimo}
              onChange={(e) => setScoreMinimo(Number(e.target.value))}
              onBlur={() => updateCriterio.mutate({ vagaId: criterio.vagaId, scoreMinimo })}
            />
            <span className="text-[13px] text-muted-foreground">%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CriteriosTab() {
  const criterios = useCriterios();

  if (criterios.isLoading) return <LoadingState label="Carregando critérios..." />;
  if (!criterios.data || criterios.data.length === 0) {
    return (
      <EmptyState
        icon={SlidersHorizontal}
        title="Nenhuma vaga para configurar"
        description="Vagas abertas, aprovadas ou em triagem aparecem aqui para você definir o score mínimo de aderência da IA."
      />
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-[13px] text-muted-foreground">
        Defina o score mínimo de aderência da IA para cada vaga — candidatos abaixo do score não avançam
        automaticamente na triagem.
      </p>
      {criterios.data.map((criterio) => (
        <CriterioRow key={criterio.vagaId} criterio={criterio} />
      ))}
    </div>
  );
}
