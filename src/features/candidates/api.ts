import { fakerPT_BR as faker } from "@faker-js/faker";
import { mockDelay } from "@/lib/mock-delay";
import { candidatos, getCandidato, WORKFLOW_STAGES } from "@/lib/mock-db";
import type { Candidato, WorkflowStageKey } from "@/types/entities";

export async function listCandidatesByJob(vagaId: string): Promise<Candidato[]> {
  await mockDelay();
  return candidatos.filter((c) => c.vagaId === vagaId);
}

export interface KanbanColumnData {
  stage: (typeof WORKFLOW_STAGES)[number];
  candidatos: Candidato[];
}

export async function listCandidatesGroupedByStage(vagaId: string): Promise<KanbanColumnData[]> {
  await mockDelay();
  const jobCandidates = candidatos.filter((c) => c.vagaId === vagaId && c.statusFinal === "ativo");
  return WORKFLOW_STAGES.map((stage) => ({
    stage,
    candidatos: jobCandidates.filter((c) => c.etapa === stage.key),
  }));
}

export async function getCandidate(id: string): Promise<Candidato | undefined> {
  await mockDelay(150);
  return getCandidato(id);
}

function recalcSlaStatus(entradaEtapaEm: string, slaDias: number): Candidato["slaStatus"] {
  const diasParado = Math.floor((Date.now() - new Date(entradaEtapaEm).getTime()) / (1000 * 60 * 60 * 24));
  if (diasParado > slaDias) return "atrasado";
  if (diasParado > slaDias * 0.7) return "atencao";
  return "no_prazo";
}

export async function advanceCandidateStage(id: string, novaEtapa: WorkflowStageKey): Promise<Candidato> {
  await mockDelay(250);
  const candidato = getCandidato(id);
  if (!candidato) throw new Error("Candidato não encontrado");

  const stage = WORKFLOW_STAGES.find((s) => s.key === novaEtapa)!;
  candidato.etapa = novaEtapa;
  candidato.entradaEtapaEm = new Date().toISOString();
  candidato.slaStatus = recalcSlaStatus(candidato.entradaEtapaEm, stage.slaDias);
  candidato.subetapa = "Aguardando ação";
  candidato.timeline.push({
    id: faker.string.uuid(),
    tipo: "mudanca_etapa",
    descricao: `Candidato movido para ${stage.label}`,
    data: new Date().toISOString(),
  });
  if (novaEtapa === "contratacao") {
    candidato.statusFinal = "contratado";
  }
  return candidato;
}

export async function addComment(id: string, texto: string, autorId: string): Promise<Candidato> {
  await mockDelay(200);
  const candidato = getCandidato(id);
  if (!candidato) throw new Error("Candidato não encontrado");
  candidato.comentarios.unshift({
    id: faker.string.uuid(),
    autorId,
    texto,
    criadoEm: new Date().toISOString(),
  });
  return candidato;
}

export async function toggleChecklistItem(id: string, itemId: string): Promise<Candidato> {
  await mockDelay(150);
  const candidato = getCandidato(id);
  if (!candidato) throw new Error("Candidato não encontrado");
  const item = candidato.checklist.find((i) => i.id === itemId);
  if (item) item.concluido = !item.concluido;
  return candidato;
}

export async function registerExit(id: string): Promise<Candidato> {
  await mockDelay(300);
  const candidato = getCandidato(id);
  if (!candidato) throw new Error("Candidato não encontrado");
  candidato.statusFinal = "reprovado";
  candidato.timeline.push({
    id: faker.string.uuid(),
    tipo: "saida",
    descricao: "Saída do processo seletivo registrada",
    data: new Date().toISOString(),
  });
  return candidato;
}

export async function moveToTalentPool(id: string): Promise<Candidato> {
  await mockDelay(300);
  const candidato = getCandidato(id);
  if (!candidato) throw new Error("Candidato não encontrado");
  candidato.statusFinal = "banco_talentos";
  candidato.timeline.push({
    id: faker.string.uuid(),
    tipo: "banco_talentos",
    descricao: "Candidato movido para o Banco de Talentos",
    data: new Date().toISOString(),
  });
  return candidato;
}
