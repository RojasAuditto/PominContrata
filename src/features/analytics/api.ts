import { mockDelay } from "@/lib/mock-delay";
import { candidatos, empresas, recrutadores, vagas } from "@/lib/mock-db";
import { TERMINAL_JOB_STATUSES } from "@/lib/status-map";

export interface RecruiterLoadDatum {
  recrutador: string;
  ativos: number;
  contratados: number;
}

export async function getRecruiterLoad(): Promise<RecruiterLoadDatum[]> {
  await mockDelay(200);
  return recrutadores.map((r) => ({
    recrutador: r.nome.split(" ")[0],
    ativos: candidatos.filter((c) => c.responsavelId === r.id && c.statusFinal === "ativo").length,
    contratados: candidatos.filter((c) => c.responsavelId === r.id && c.statusFinal === "contratado").length,
  }));
}

export interface CompanyOpenJobsDatum {
  empresa: string;
  abertas: number;
}

export async function getCompanyOpenJobs(): Promise<CompanyOpenJobsDatum[]> {
  await mockDelay(200);
  return empresas.map((e) => ({
    empresa: e.sigla,
    abertas: vagas.filter((v) => v.empresaId === e.id && !TERMINAL_JOB_STATUSES.includes(v.status)).length,
  }));
}

export interface TopCompetenciaDatum {
  competencia: string;
  total: number;
}

export async function getTopCompetencias(): Promise<TopCompetenciaDatum[]> {
  await mockDelay(200);
  const counts = new Map<string, number>();
  for (const vaga of vagas) {
    for (const competencia of vaga.competencias) {
      counts.set(competencia, (counts.get(competencia) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([competencia, total]) => ({ competencia, total }));
}

export interface HiresBySourceDatum {
  origem: string;
  contratados: number;
}

const ORIGEM_LABELS: Record<string, string> = {
  linkedin: "LinkedIn",
  indicacao: "Indicação",
  banco_talentos: "Banco de Talentos",
  site_carreiras: "Site de Carreiras",
  outros: "Outros",
};

export async function getHiresBySource(): Promise<HiresBySourceDatum[]> {
  await mockDelay(200);
  const contratados = candidatos.filter((c) => c.statusFinal === "contratado");
  const counts = new Map<string, number>();
  for (const c of contratados) {
    counts.set(c.origem, (counts.get(c.origem) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([origem, total]) => ({
    origem: ORIGEM_LABELS[origem] ?? origem,
    contratados: total,
  }));
}
