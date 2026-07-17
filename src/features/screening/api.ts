import { mockDelay } from "@/lib/mock-delay";
import {
  criarCandidatoDeTriagem,
  curriculosRecebidos,
  descartarCurriculo as descartarCurriculoMock,
  getVaga,
  vagas,
  type CurriculoRecebido,
} from "@/lib/mock-db";
import type { Candidato } from "@/types/entities";

export type { CurriculoRecebido };

export async function listCaixaEntrada(): Promise<CurriculoRecebido[]> {
  await mockDelay(200);
  return [...curriculosRecebidos].sort((a, b) => (a.recebidoEm < b.recebidoEm ? 1 : -1));
}

export async function triarCurriculo(curriculoId: string, vagaId: string): Promise<Candidato> {
  await mockDelay(400);
  const curriculo = curriculosRecebidos.find((c) => c.id === curriculoId);
  const vaga = getVaga(vagaId);
  if (!curriculo) throw new Error("Currículo não encontrado");
  if (!vaga) throw new Error("Vaga não encontrada");
  return criarCandidatoDeTriagem(curriculo, vaga);
}

export async function descartarCurriculo(curriculoId: string): Promise<void> {
  await mockDelay(200);
  const curriculo = curriculosRecebidos.find((c) => c.id === curriculoId);
  if (curriculo) descartarCurriculoMock(curriculo);
}

export interface CriterioTriagem {
  vagaId: string;
  cargo: string;
  competencias: string[];
  scoreMinimo: number;
}

const criteriosStore = new Map<string, number>();

export async function listCriterios(): Promise<CriterioTriagem[]> {
  await mockDelay(200);
  return vagas
    .filter((v) => v.status === "em_triagem" || v.status === "aberta" || v.status === "aprovada")
    .map((v) => ({
      vagaId: v.id,
      cargo: v.cargo,
      competencias: v.competencias,
      scoreMinimo: criteriosStore.get(v.id) ?? 60,
    }));
}

export async function updateCriterio(vagaId: string, scoreMinimo: number): Promise<void> {
  await mockDelay(150);
  criteriosStore.set(vagaId, scoreMinimo);
}

export interface Conexao {
  id: string;
  tipo: "email" | "site";
  nome: string;
  conectado: boolean;
}

let conexoesStore: Conexao[] = [
  { id: "conn-1", tipo: "email", nome: "Outlook — RH Grupo Pomin", conectado: true },
  { id: "conn-2", tipo: "email", nome: "Gmail — Recrutamento", conectado: false },
  { id: "conn-3", tipo: "site", nome: "LinkedIn Jobs", conectado: true },
  { id: "conn-4", tipo: "site", nome: "Gupy", conectado: false },
  { id: "conn-5", tipo: "site", nome: "Site de Carreiras Pomin", conectado: true },
];

export async function listConexoes(): Promise<Conexao[]> {
  await mockDelay(150);
  return conexoesStore;
}

export async function toggleConexao(id: string): Promise<void> {
  await mockDelay(200);
  conexoesStore = conexoesStore.map((c) => (c.id === id ? { ...c, conectado: !c.conectado } : c));
}
