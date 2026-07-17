import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import type { Candidato } from "@/types/entities";

export function ArquivosTab({ candidato }: { candidato: Candidato }) {
  if (candidato.arquivos.length === 0) {
    return <p className="text-sm text-muted-foreground">Nenhum arquivo enviado.</p>;
  }

  return (
    <div className="space-y-2">
      {candidato.arquivos.map((arquivo) => (
        <div key={arquivo.id} className="hub-row flex items-center gap-3 rounded-[5px] px-3 py-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] bg-muted">
            <FileText className="h-4 w-4 text-muted-foreground" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px]">{arquivo.nome}</p>
            <p className="text-[11px] text-muted-foreground">
              {(arquivo.tamanhoKb / 1024).toFixed(1)} MB · {formatDate(arquivo.enviadoEm)}
            </p>
          </div>
          <Button variant="ghost" size="icon" aria-label="Baixar arquivo">
            <Download className="h-4 w-4" strokeWidth={1.75} />
          </Button>
        </div>
      ))}
    </div>
  );
}
