"use client";

import { useEffect } from "react";
import { Input } from "@/components/ui/input";
import { WORKFLOW_STAGES } from "@/lib/mock-db";
import type { JobWizardForm } from "./schema";

export function StepWorkflow({ form }: { form: JobWizardForm }) {
  const workflow = form.watch("workflow");

  useEffect(() => {
    if (workflow.length === 0) {
      form.setValue(
        "workflow",
        WORKFLOW_STAGES.map((stage) => ({ ...stage }))
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workflow.length]);

  return (
    <section className="space-y-4 rounded-2xl border border-border/50 bg-card p-6">
      <div>
        <h3 className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Workflow do processo seletivo
        </h3>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Ajuste o SLA de cada etapa. As etapas seguem o padrão do Grupo Pomin.
        </p>
      </div>

      <div className="space-y-1.5">
        <div className="grid grid-cols-[1fr_140px] gap-3 px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          <span>Etapa</span>
          <span>SLA (dias)</span>
        </div>
        {workflow.map((stage, idx) => (
          <div key={stage.key} className="hub-row grid grid-cols-[1fr_140px] items-center gap-3 rounded-[5px] px-3 py-2.5">
            <span className="text-sm">{stage.label}</span>
            <Input
              type="number"
              min={1}
              value={stage.slaDias}
              onChange={(e) => {
                const next = [...workflow];
                next[idx] = { ...next[idx], slaDias: Number(e.target.value) };
                form.setValue("workflow", next);
              }}
              className="h-9"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
