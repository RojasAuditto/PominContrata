"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard, KpiGrid } from "@/components/shared/stat-card";
import { FilterPills } from "@/components/shared/filter-pills";
import { CardSkeleton } from "@/components/shared/loading-state";
import { ErrorState } from "@/components/shared/error-state";
import { FunnelChart } from "@/components/dashboard/funnel-chart";
import { SlaChart } from "@/components/dashboard/sla-chart";
import { SourceChart } from "@/components/dashboard/source-chart";
import { HiresChart } from "@/components/dashboard/hires-chart";
import { StageTimeChart } from "@/components/dashboard/stage-time-chart";
import { BottleneckList } from "@/components/dashboard/bottleneck-list";
import type { HiresGranularity } from "@/features/dashboard/api";
import {
  useBottlenecks,
  useDashboardKpis,
  useFunnelData,
  useHiresOverTime,
  useSlaData,
  useSourceData,
  useStageTimeData,
} from "@/features/dashboard/hooks";

const GRANULARITY_OPTIONS = [
  { key: "semanal", label: "Semanal" },
  { key: "mensal", label: "Mensal" },
  { key: "trimestral", label: "Trimestral" },
];

export default function DashboardPage() {
  const [granularity, setGranularity] = useState<HiresGranularity>("mensal");
  const kpis = useDashboardKpis();
  const funnel = useFunnelData();
  const sla = useSlaData();
  const source = useSourceData();
  const hires = useHiresOverTime(granularity);
  const stageTime = useStageTimeData();
  const bottlenecks = useBottlenecks();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        subtitle="Visão executiva do funil de contratação — Grupo Pomin"
        actions={
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Exportar</span>
          </Button>
        }
      />

      {kpis.isError ? (
        <ErrorState onRetry={() => kpis.refetch()} />
      ) : kpis.isLoading || !kpis.data ? (
        <KpiGrid className="sm:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </KpiGrid>
      ) : (
        <>
          <KpiGrid className="sm:grid-cols-4">
            <StatCard label="Abertas" value={kpis.data.abertas} tone="blue" size="sm" />
            <StatCard label="Aprovadas" value={kpis.data.aprovadas} tone="emerald" size="sm" />
            <StatCard label="Recusadas" value={kpis.data.recusadas} tone="rose" size="sm" />
            <StatCard label="Em triagem" value={kpis.data.emTriagem} tone="indigo" size="sm" />
            <StatCard label="Entrevistas" value={kpis.data.entrevistas} tone="indigo" size="sm" />
            <StatCard label="Fechamento" value={kpis.data.fechamento} tone="amber" size="sm" />
            <StatCard label="Onboarding" value={kpis.data.onboarding} tone="emerald" size="sm" />
            <StatCard label="Declinadas" value={kpis.data.declinadas} tone="neutral" size="sm" />
          </KpiGrid>

          <KpiGrid className="sm:grid-cols-5">
            <StatCard label="Time to Hire" value={`${kpis.data.timeToHireDias}d`} tone="indigo" size="sm" />
            <StatCard label="Time to Fill" value={`${kpis.data.timeToFillDias}d`} tone="indigo" size="sm" />
            <StatCard label="SLA" value={`${kpis.data.slaPercentual}%`} tone="emerald" size="sm" />
            <StatCard label="Conversão" value={`${kpis.data.conversaoPercentual}%`} tone="blue" size="sm" />
            <StatCard label="Fit médio (IA)" value={`${kpis.data.fitMedio}%`} tone="amber" size="sm" />
          </KpiGrid>
        </>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {funnel.data && <FunnelChart data={funnel.data} />}
        {sla.data && <SlaChart data={sla.data} />}
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] text-muted-foreground">Visão de contratações por período</p>
        <FilterPills value={granularity} onChange={(key) => setGranularity(key as HiresGranularity)} options={GRANULARITY_OPTIONS} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {source.data && <SourceChart data={source.data} />}
        {hires.data && <HiresChart data={hires.data} />}
      </div>

      {stageTime.data && <StageTimeChart data={stageTime.data} />}

      <section className="rounded-2xl border border-border/50 bg-card p-6">
        <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Vagas e processos que precisam de atenção
        </h3>
        {bottlenecks.data && <BottleneckList items={bottlenecks.data} />}
      </section>
    </div>
  );
}
