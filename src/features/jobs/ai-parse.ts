import { CARGOS, COMPETENCIAS_POOL } from "@/lib/mock-db";
import type { JobWizardValues } from "@/components/jobs/job-wizard/schema";

const COMBINING_DIACRITIC_MIN = 0x0300;
const COMBINING_DIACRITIC_MAX = 0x036f;

function normalize(text: string): string {
  let result = "";
  for (const char of text.normalize("NFD")) {
    const code = char.codePointAt(0) ?? 0;
    if (code < COMBINING_DIACRITIC_MIN || code > COMBINING_DIACRITIC_MAX) result += char;
  }
  return result.toLowerCase();
}

export interface ParsedJobDraft {
  cargo: string;
  competencias: string[];
  descricao: string;
  prioridade: JobWizardValues["prioridade"];
}

/**
 * Heurística mock de "IA" — sem LLM real, extrai cargo/competências/prioridade
 * de um texto livre por correspondência com os vocabulários conhecidos.
 */
export function parseJobDescription(texto: string): ParsedJobDraft {
  const normalizado = normalize(texto);

  const cargo = CARGOS.find((c) => normalizado.includes(normalize(c))) ?? CARGOS[0];
  const competencias = COMPETENCIAS_POOL.filter((c) => normalizado.includes(normalize(c)));

  let prioridade: JobWizardValues["prioridade"] = "media";
  if (normalizado.includes("urgente") || normalizado.includes("urgencia")) prioridade = "urgente";
  else if (normalizado.includes("alta prioridade") || normalizado.includes("prioridade alta")) prioridade = "alta";
  else if (normalizado.includes("sem pressa") || normalizado.includes("baixa prioridade")) prioridade = "baixa";

  const descricao =
    texto.trim().length >= 20
      ? texto.trim()
      : `${texto.trim()} — descrição gerada automaticamente a partir do texto fornecido.`;

  return {
    cargo,
    competencias: competencias.length > 0 ? competencias : COMPETENCIAS_POOL.slice(0, 3),
    descricao,
    prioridade,
  };
}
