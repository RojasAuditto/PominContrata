"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard, KpiGrid } from "@/components/shared/stat-card";
import { FunnelChart } from "@/components/dashboard/funnel-chart";
import { HiresChart } from "@/components/dashboard/hires-chart";
import { StageTimeChart } from "@/components/dashboard/stage-time-chart";
import { RecruiterLoadChart } from "@/components/analytics/recruiter-load-chart";
import { CompanyJobsChart } from "@/components/analytics/company-jobs-chart";
import { TopCompetenciasChart } from "@/components/analytics/top-competencias-chart";
import { HiresBySourceChart } from "@/components/analytics/hires-by-source-chart";
import { useDashboardKpis, useFunnelData, useHiresOverTime, useStageTimeData } from "@/features/dashboard/hooks";
import {
  useCompanyOpenJobs,
  useHiresBySource,
  useRecruiterLoad,
  useTopCompetencias,
} from "@/features/analytics/hooks";

export default function AnalyticsPage() {
  const kpis = useDashboardKpis();
  const funnel = useFunnelData();
  const hires = useHiresOverTime();
  const stageTime = useStageTimeData();
  const recruiterLoad = useRecruiterLoad();
  const companyJobs = useCompanyOpenJobs();
  const topCompetencias = useTopCompetencias();
  const hiresBySource = useHiresBySource();

  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" subtitle="Indicadores executivos, operacionais e estratégicos" />

      <Tabs defaultValue="executivo">
        <TabsList>
          <TabsTrigger value="executivo">Executivo</TabsTrigger>
          <TabsTrigger value="operacional">Operacional</TabsTrigger>
          <TabsTrigger value="estrategico">Estratégico</TabsTrigger>
        </TabsList>

        <TabsContent value="executivo" className="space-y-6 pt-6">
          {kpis.data && (
            <KpiGrid className="sm:grid-cols-4">
              <StatCard label="Fit médio (IA)" value={`${kpis.data.fitMedio}%`} tone="blue" size="lg" />
              <StatCard label="Time to Hire" value={`${kpis.data.timeToHireDias}d`} tone="indigo" size="lg" />
              <StatCard label="SLA" value={`${kpis.data.slaPercentual}%`} tone="emerald" size="lg" />
              <StatCard label="Conversão" value={`${kpis.data.conversaoPercentual}%`} tone="amber" size="lg" />
            </KpiGrid>
          )}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {funnel.data && <FunnelChart data={funnel.data} />}
            {hires.data && <HiresChart data={hires.data} />}
          </div>
        </TabsContent>

        <TabsContent value="operacional" className="space-y-6 pt-6">
          {recruiterLoad.data && <RecruiterLoadChart data={recruiterLoad.data} />}
          {stageTime.data && <StageTimeChart data={stageTime.data} />}
        </TabsContent>

        <TabsContent value="estrategico" className="space-y-6 pt-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {companyJobs.data && <CompanyJobsChart data={companyJobs.data} />}
            {hiresBySource.data && <HiresBySourceChart data={hiresBySource.data} />}
          </div>
          {topCompetencias.data && <TopCompetenciasChart data={topCompetencias.data} />}
        </TabsContent>
      </Tabs>
    </div>
  );
}
