import type { TalentSearchResult } from "@/features/talent-pool/api";
import { UserAvatar } from "@/components/shared/user-avatar";
import { FitBadge } from "@/components/shared/fit-badge";
import { empresas, getVaga } from "@/lib/mock-db";

interface TalentResultRowProps {
  result: TalentSearchResult;
  onOpen: (id: string) => void;
}

export function TalentResultRow({ result, onOpen }: TalentResultRowProps) {
  const { candidato, matchScore, matchedKeywords } = result;
  const vaga = getVaga(candidato.vagaId);
  const empresa = vaga ? empresas.find((e) => e.id === vaga.empresaId) : undefined;

  return (
    <div
      onClick={() => onOpen(candidato.id)}
      className="hub-row flex cursor-pointer items-center gap-3 rounded-[5px] px-3 py-3 transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.025]"
    >
      <UserAvatar name={candidato.nome} size={40} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-medium">{candidato.nome}</p>
          <FitBadge score={candidato.analiseIA.fitScore} showIcon={false} />
        </div>
        <p className="truncate text-[12px] text-muted-foreground">
          {candidato.cargoPretendido}
          {empresa ? ` · ${empresa.sigla}` : ""}
        </p>
        {matchedKeywords.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {matchedKeywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded border border-primary/30 bg-primary/15 px-1.5 py-0.5 text-[10px] text-primary"
              >
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="shrink-0 text-right">
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Score</p>
        <p className="font-display text-lg font-semibold tabular-nums">{matchScore}</p>
      </div>
    </div>
  );
}
