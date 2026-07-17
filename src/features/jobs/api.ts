import { mockDelay } from "@/lib/mock-delay";
import {
  aprovadores,
  areas,
  CANAIS_DIVULGACAO,
  COMPETENCIAS_POOL,
  departamentos,
  empresas,
  gestores,
  getVaga,
  nucleos,
  recrutadores,
  vagas,
  WORKFLOW_STAGES,
} from "@/lib/mock-db";
import type { JobPriority, JobStatus, Vaga } from "@/types/entities";

export interface JobFilters {
  search?: string;
  empresaId?: string;
  areaId?: string;
  departamentoId?: string;
  nucleoId?: string;
  gestorId?: string;
  status?: JobStatus;
  prioridade?: JobPriority;
}

function matchesFilters(vaga: Vaga, filters: JobFilters): boolean {
  if (filters.search) {
    const term = filters.search.toLowerCase();
    if (!vaga.cargo.toLowerCase().includes(term)) return false;
  }
  if (filters.empresaId && vaga.empresaId !== filters.empresaId) return false;
  if (filters.areaId && vaga.areaId !== filters.areaId) return false;
  if (filters.departamentoId && vaga.departamentoId !== filters.departamentoId) return false;
  if (filters.nucleoId && vaga.nucleoId !== filters.nucleoId) return false;
  if (filters.gestorId && vaga.gestorId !== filters.gestorId) return false;
  if (filters.status && vaga.status !== filters.status) return false;
  if (filters.prioridade && vaga.prioridade !== filters.prioridade) return false;
  return true;
}

export async function listJobs(filters: JobFilters = {}): Promise<Vaga[]> {
  await mockDelay();
  return vagas.filter((vaga) => matchesFilters(vaga, filters));
}

export async function getJob(id: string): Promise<Vaga | undefined> {
  await mockDelay();
  return getVaga(id);
}

export interface JobKpis {
  abertas: number;
  aprovadas: number;
  recusadas: number;
  emTriagem: number;
  entrevistas: number;
  fechamento: number;
  onboarding: number;
  declinadas: number;
  total: number;
}

export async function getJobKpis(): Promise<JobKpis> {
  await mockDelay(150);
  return {
    abertas: vagas.filter((v) => v.status === "aberta").length,
    aprovadas: vagas.filter((v) => v.status === "aprovada").length,
    recusadas: vagas.filter((v) => v.status === "recusada").length,
    emTriagem: vagas.filter((v) => v.status === "em_triagem").length,
    entrevistas: vagas.filter((v) => v.status === "entrevistas").length,
    fechamento: vagas.filter((v) => v.status === "fechamento").length,
    onboarding: vagas.filter((v) => v.status === "onboarding").length,
    declinadas: vagas.filter((v) => v.status === "declinada").length,
    total: vagas.length,
  };
}

export interface CreateJobInput {
  cargo: string;
  empresaId: string;
  areaId: string;
  departamentoId: string;
  nucleoId: string;
  gestorId: string;
  recrutadorId: string;
  prioridade: JobPriority;
  slaDias: number;
  descricao: string;
  competencias: string[];
  vagasDisponiveis: number;
  aprovadorIds: string[];
  canaisDivulgacao: string[];
}

export async function createJob(input: CreateJobInput): Promise<Vaga> {
  await mockDelay(500);
  const novaVaga: Vaga = {
    id: `vaga-${Date.now()}`,
    cargo: input.cargo,
    empresaId: input.empresaId,
    areaId: input.areaId,
    departamentoId: input.departamentoId,
    nucleoId: input.nucleoId,
    gestorId: input.gestorId,
    recrutadorId: input.recrutadorId,
    status: "aberta",
    prioridade: input.prioridade,
    slaDias: input.slaDias,
    dataAbertura: new Date().toISOString(),
    descricao: input.descricao,
    competencias: input.competencias,
    vagasDisponiveis: input.vagasDisponiveis,
    workflow: WORKFLOW_STAGES,
    aprovadores: input.aprovadorIds.map((usuarioId) => ({ usuarioId, status: "pendente" as const })),
    canaisDivulgacao: input.canaisDivulgacao,
  };
  vagas.unshift(novaVaga);
  return novaVaga;
}

export async function cancelJobs(ids: string[]): Promise<void> {
  await mockDelay(300);
  for (const vaga of vagas) {
    if (ids.includes(vaga.id)) vaga.status = "declinada";
  }
}

export async function listEmpresas() {
  await mockDelay(100);
  return empresas;
}

export async function listAreas(empresaId?: string) {
  await mockDelay(100);
  return empresaId ? areas.filter((a) => a.empresaId === empresaId) : areas;
}

export async function listDepartamentos(areaId?: string) {
  await mockDelay(100);
  return areaId ? departamentos.filter((d) => d.areaId === areaId) : departamentos;
}

export async function listNucleos(departamentoId?: string) {
  await mockDelay(100);
  return departamentoId ? nucleos.filter((n) => n.departamentoId === departamentoId) : nucleos;
}

export async function listGestores() {
  await mockDelay(100);
  return gestores;
}

export async function listRecrutadores() {
  await mockDelay(100);
  return recrutadores;
}

export async function listAprovadores() {
  await mockDelay(100);
  return aprovadores;
}

export async function listCompetenciasSugeridas() {
  await mockDelay(80);
  return COMPETENCIAS_POOL;
}

export async function listCanaisDivulgacao() {
  await mockDelay(80);
  return CANAIS_DIVULGACAO;
}
