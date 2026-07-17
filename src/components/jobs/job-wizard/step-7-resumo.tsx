"use client";

import { StatusBadge } from "@/components/shared/status-badge";
import {
  useAprovadores,
  useAreas,
  useDepartamentos,
  useEmpresas,
  useGestores,
  useNucleos,
  useRecrutadores,
} from "@/features/jobs/hooks";
import type { JobWizardForm } from "./schema";

function SummaryRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}

export function StepResumo({ form }: { form: JobWizardForm }) {
  const values = form.watch();
  const empresas = useEmpresas();
  const areas = useAreas(values.empresaId || undefined);
  const departamentos = useDepartamentos(values.areaId || undefined);
  const nucleos = useNucleos(values.departamentoId || undefined);
  const gestores = useGestores();
  const recrutadores = useRecrutadores();
  const aprovadores = useAprovadores();

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-border/50 bg-card p-6">
        <h3 className="mb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Resumo da vaga
        </h3>
        <div className="divide-y divide-border/60">
          <SummaryRow label="Cargo" value={values.cargo || "—"} />
          <SummaryRow label="Empresa" value={empresas.data?.find((e) => e.id === values.empresaId)?.nome ?? "—"} />
          <SummaryRow label="Área" value={areas.data?.find((a) => a.id === values.areaId)?.nome ?? "—"} />
          <SummaryRow
            label="Departamento"
            value={departamentos.data?.find((d) => d.id === values.departamentoId)?.nome ?? "—"}
          />
          <SummaryRow label="Núcleo" value={nucleos.data?.find((n) => n.id === values.nucleoId)?.nome ?? "—"} />
          <SummaryRow label="Gestor" value={gestores.data?.find((g) => g.id === values.gestorId)?.nome ?? "—"} />
          <SummaryRow
            label="Recrutador"
            value={recrutadores.data?.find((r) => r.id === values.recrutadorId)?.nome ?? "—"}
          />
          <SummaryRow label="Prioridade" value={<StatusBadge status={values.prioridade} />} />
          <SummaryRow label="Vagas disponíveis" value={values.vagasDisponiveis} />
          <SummaryRow label="SLA de preenchimento" value={`${values.slaDias} dias`} />
        </div>
      </section>

      <section className="rounded-2xl border border-border/50 bg-card p-6">
        <h3 className="mb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">Descrição</h3>
        <p className="text-[13px] leading-relaxed text-muted-foreground">{values.descricao || "—"}</p>
      </section>

      <section className="rounded-2xl border border-border/50 bg-card p-6">
        <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Competências
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {values.competencias.map((c) => (
            <span key={c} className="rounded border border-primary/30 bg-primary/15 px-2 py-0.5 text-[12px] text-primary">
              {c}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border/50 bg-card p-6">
        <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Aprovadores e divulgação
        </h3>
        <SummaryRow
          label="Aprovadores"
          value={values.aprovadorIds
            .map((id) => aprovadores.data?.find((a) => a.id === id)?.nome)
            .filter(Boolean)
            .join(", ") || "—"}
        />
        <SummaryRow label="Canais" value={values.canaisDivulgacao.join(", ") || "—"} />
      </section>
    </div>
  );
}
