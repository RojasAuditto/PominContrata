import { mockDelay } from "@/lib/mock-delay";
import { candidatos, getUsuario, vagas, WORKFLOW_STAGES } from "@/lib/mock-db";
import { TERMINAL_JOB_STATUSES } from "@/lib/status-map";

export interface DashboardKpis {
  abertas: number;
  aprovadas: number;
  recusadas: number;
  emTriagem: number;
  entrevistas: number;
  fechamento: number;
  onboarding: number;
  declinadas: number;
  timeToHireDias: number;
  timeToFillDias: number;
  slaPercentual: number;
  conversaoPercentual: number;
  fitMedio: number;
}

export async function getDashboardKpis(): Promise<DashboardKpis> {
  await mockDelay(200);
  const ativos = candidatos.filter((c) => c.statusFinal === "ativo" || c.statusFinal === "contratado");
  const noPrazo = candidatos.filter((c) => c.slaStatus === "no_prazo").length;
  const contratados = candidatos.filter((c) => c.statusFinal === "contratado").length;
  const fitMedio = Math.round(
    candidatos.reduce((sum, c) => sum + c.analiseIA.fitScore, 0) / candidatos.length
  );

  return {
    abertas: vagas.filter((v) => v.status === "aberta").length,
    aprovadas: vagas.filter((v) => v.status === "aprovada").length,
    recusadas: vagas.filter((v) => v.status === "recusada").length,
    emTriagem: vagas.filter((v) => v.status === "em_triagem").length,
    entrevistas: vagas.filter((v) => v.status === "entrevistas").length,
    fechamento: vagas.filter((v) => v.status === "fechamento").length,
    onboarding: vagas.filter((v) => v.status === "onboarding").length,
    declinadas: vagas.filter((v) => v.status === "declinada").length,
    timeToHireDias: 27,
    timeToFillDias: 34,
    slaPercentual: Math.round((noPrazo / candidatos.length) * 100),
    conversaoPercentual: Math.round((contratados / Math.max(ativos.length, 1)) * 100),
    fitMedio,
  };
}

export interface FunnelDatum {
  etapa: string;
  total: number;
}

export async function getFunnelData(): Promise<FunnelDatum[]> {
  await mockDelay(200);
  return WORKFLOW_STAGES.map((stage) => ({
    etapa: stage.label,
    total: candidatos.filter((c) => c.etapa === stage.key && c.statusFinal !== "reprovado").length,
  }));
}

export interface SlaDatum {
  status: string;
  total: number;
}

export async function getSlaData(): Promise<SlaDatum[]> {
  await mockDelay(200);
  return [
    { status: "No prazo", total: candidatos.filter((c) => c.slaStatus === "no_prazo").length },
    { status: "Atenção", total: candidatos.filter((c) => c.slaStatus === "atencao").length },
    { status: "Atrasado", total: candidatos.filter((c) => c.slaStatus === "atrasado").length },
  ];
}

export interface SourceDatum {
  origem: string;
  total: number;
}

const ORIGEM_LABELS: Record<string, string> = {
  linkedin: "LinkedIn",
  indicacao: "Indicação",
  banco_talentos: "Banco de Talentos",
  site_carreiras: "Site de Carreiras",
  outros: "Outros",
};

export async function getSourceData(): Promise<SourceDatum[]> {
  await mockDelay(200);
  const counts = new Map<string, number>();
  for (const candidato of candidatos) {
    counts.set(candidato.origem, (counts.get(candidato.origem) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([origem, total]) => ({
    origem: ORIGEM_LABELS[origem] ?? origem,
    total,
  }));
}

export type HiresGranularity = "semanal" | "mensal" | "trimestral";

export interface HiresDatum {
  mes: string;
  contratacoes: number;
}

const HIRES_LABELS: Record<HiresGranularity, string[]> = {
  semanal: ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"],
  mensal: ["Fev", "Mar", "Abr", "Mai", "Jun", "Jul"],
  trimestral: ["T1", "T2", "T3", "T4"],
};

export async function getHiresOverTime(granularity: HiresGranularity = "mensal"): Promise<HiresDatum[]> {
  await mockDelay(200);
  const labels = HIRES_LABELS[granularity];
  const scale = granularity === "trimestral" ? 3 : granularity === "semanal" ? 0.6 : 1;
  return labels.map((mes, idx) => ({
    mes,
    contratacoes: Math.max(1, Math.round((4 + Math.sin(idx) * 3 + idx * 1.5) * scale)),
  }));
}

export interface StageTimeDatum {
  etapa: string;
  diasMedio: number;
}

export async function getStageTimeData(): Promise<StageTimeDatum[]> {
  await mockDelay(200);
  return WORKFLOW_STAGES.map((stage) => {
    const candidatosNaEtapa = candidatos.filter((c) => c.etapa === stage.key);
    const diasMedio =
      candidatosNaEtapa.length === 0
        ? 0
        : Math.round(
            candidatosNaEtapa.reduce((sum, c) => {
              const dias = (Date.now() - new Date(c.entradaEtapaEm).getTime()) / (1000 * 60 * 60 * 24);
              return sum + dias;
            }, 0) / candidatosNaEtapa.length
          );
    return { etapa: stage.label, diasMedio };
  });
}

export interface Bottleneck {
  tipo: "gestor" | "recrutador" | "etapa" | "vaga";
  label: string;
  detalhe: string;
  valor: string;
  severidade: "amber" | "rose";
}

export async function getBottlenecks(): Promise<Bottleneck[]> {
  await mockDelay(250);
  const bottlenecks: Bottleneck[] = [];

  // Gestor mais lento (maior tempo médio de vagas em aprovação/andamento sob sua responsabilidade)
  const gestorAtraso = new Map<string, { total: number; atrasadas: number }>();
  for (const vaga of vagas) {
    const entry = gestorAtraso.get(vaga.gestorId) ?? { total: 0, atrasadas: 0 };
    entry.total += 1;
    const diasAberta = (Date.now() - new Date(vaga.dataAbertura).getTime()) / (1000 * 60 * 60 * 24);
    if (diasAberta > vaga.slaDias) entry.atrasadas += 1;
    gestorAtraso.set(vaga.gestorId, entry);
  }
  const piorGestor = Array.from(gestorAtraso.entries()).sort((a, b) => b[1].atrasadas - a[1].atrasadas)[0];
  if (piorGestor && piorGestor[1].atrasadas > 0) {
    const usuario = getUsuario(piorGestor[0]);
    bottlenecks.push({
      tipo: "gestor",
      label: usuario?.nome ?? "Gestor",
      detalhe: `${piorGestor[1].atrasadas} vaga(s) além do SLA de abertura`,
      valor: `${piorGestor[1].atrasadas} atrasada(s)`,
      severidade: piorGestor[1].atrasadas > 2 ? "rose" : "amber",
    });
  }

  // Recrutador mais sobrecarregado (mais candidatos ativos sob responsabilidade)
  const cargaRecrutador = new Map<string, number>();
  for (const candidato of candidatos) {
    if (candidato.statusFinal !== "ativo") continue;
    cargaRecrutador.set(candidato.responsavelId, (cargaRecrutador.get(candidato.responsavelId) ?? 0) + 1);
  }
  const piorRecrutador = Array.from(cargaRecrutador.entries()).sort((a, b) => b[1] - a[1])[0];
  if (piorRecrutador) {
    const usuario = getUsuario(piorRecrutador[0]);
    bottlenecks.push({
      tipo: "recrutador",
      label: usuario?.nome ?? "Recrutador",
      detalhe: `${piorRecrutador[1]} candidatos ativos sob responsabilidade`,
      valor: `${piorRecrutador[1]} candidatos`,
      severidade: piorRecrutador[1] > 25 ? "rose" : "amber",
    });
  }

  // Etapa com maior abandono (reprovados/desistiu por etapa — aproximado pela etapa atual)
  const abandonoPorEtapa = new Map<string, number>();
  for (const candidato of candidatos) {
    if (candidato.statusFinal !== "reprovado" && candidato.statusFinal !== "desistiu") continue;
    abandonoPorEtapa.set(candidato.etapa, (abandonoPorEtapa.get(candidato.etapa) ?? 0) + 1);
  }
  const piorEtapa = Array.from(abandonoPorEtapa.entries()).sort((a, b) => b[1] - a[1])[0];
  if (piorEtapa) {
    const stage = WORKFLOW_STAGES.find((s) => s.key === piorEtapa[0]);
    bottlenecks.push({
      tipo: "etapa",
      label: stage?.label ?? piorEtapa[0],
      detalhe: "Etapa com maior taxa de abandono do funil",
      valor: `${piorEtapa[1]} saída(s)`,
      severidade: "amber",
    });
  }

  // Vagas que precisam de atenção (SLA de abertura estourado)
  const vagasAtrasadas = vagas.filter((vaga) => {
    if (TERMINAL_JOB_STATUSES.includes(vaga.status)) return false;
    const diasAberta = (Date.now() - new Date(vaga.dataAbertura).getTime()) / (1000 * 60 * 60 * 24);
    return diasAberta > vaga.slaDias;
  });
  if (vagasAtrasadas.length > 0) {
    bottlenecks.push({
      tipo: "vaga",
      label: `${vagasAtrasadas.length} vaga(s) precisam de atenção`,
      detalhe: "SLA de preenchimento estourado",
      valor: `${vagasAtrasadas.length} vaga(s)`,
      severidade: vagasAtrasadas.length > 5 ? "rose" : "amber",
    });
  }

  return bottlenecks;
}
