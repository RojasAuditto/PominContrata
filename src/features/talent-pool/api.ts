import { candidatos } from "@/lib/mock-db";
import { mockDelay } from "@/lib/mock-delay";
import type { Candidato } from "@/types/entities";

export interface TalentSearchResult {
  candidato: Candidato;
  matchScore: number;
  matchedKeywords: string[];
}

const COMBINING_DIACRITIC_MIN = 0x0300;
const COMBINING_DIACRITIC_MAX = 0x036f;

function stripDiacritics(text: string): string {
  let result = "";
  for (const char of text) {
    const code = char.codePointAt(0) ?? 0;
    if (code < COMBINING_DIACRITIC_MIN || code > COMBINING_DIACRITIC_MAX) {
      result += char;
    }
  }
  return result;
}

function tokenize(text: string): string[] {
  return stripDiacritics(text.toLowerCase().normalize("NFD"))
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/**
 * Busca semântica mock: sem embeddings reais, o "ranking inteligente" é
 * simulado combinando overlap de palavras-chave com o fitScore da IA.
 */
export async function searchTalentPool(query: string): Promise<TalentSearchResult[]> {
  await mockDelay(400);
  const tokens = tokenize(query);

  if (tokens.length === 0) {
    return [...candidatos]
      .sort((a, b) => b.analiseIA.fitScore - a.analiseIA.fitScore)
      .slice(0, 30)
      .map((candidato) => ({ candidato, matchScore: candidato.analiseIA.fitScore, matchedKeywords: [] }));
  }

  const results = candidatos.map((candidato) => {
    const haystack = tokenize(
      [
        candidato.cargoPretendido,
        ...candidato.analiseIA.competenciasIdentificadas,
        ...candidato.certificacoes,
        candidato.formacao,
      ].join(" ")
    );
    const matchedKeywords = tokens.filter((token) => haystack.some((word) => word.includes(token)));
    const overlapRatio = matchedKeywords.length / tokens.length;
    const matchScore = Math.round(overlapRatio * 70 + candidato.analiseIA.fitScore * 0.3);
    return { candidato, matchScore, matchedKeywords };
  });

  return results
    .filter((result) => result.matchedKeywords.length > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 60);
}
