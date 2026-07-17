import { AlertTriangle, CheckCircle2, Sparkles } from "lucide-react";
import type { Candidato } from "@/types/entities";

export function ResumoTab({ candidato }: { candidato: Candidato }) {
  const { analiseIA } = candidato;

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-primary/20 bg-primary/[0.04] p-4">
        <div className="mb-2 flex items-center gap-2 text-primary">
          <Sparkles className="h-4 w-4" strokeWidth={1.75} />
          <span className="text-[11px] font-medium uppercase tracking-[0.08em]">Análise da IA</span>
        </div>
        <p className="text-[13px] leading-relaxed">{analiseIA.resumoExecutivo}</p>
        <p className="mt-2 text-[13px] font-medium text-primary">{analiseIA.recomendacao}</p>
      </section>

      <section>
        <h4 className="mb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Competências identificadas
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {analiseIA.competenciasIdentificadas.map((c) => (
            <span key={c} className="rounded border border-border px-2 py-0.5 text-[12px]">
              {c}
            </span>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <section>
          <h4 className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-success">
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            Pontos fortes
          </h4>
          <ul className="space-y-1 text-[13px] text-muted-foreground">
            {analiseIA.pontosFortes.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </section>
        <section>
          <h4 className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-warning">
            <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.75} />
            Riscos
          </h4>
          <ul className="space-y-1 text-[13px] text-muted-foreground">
            {analiseIA.riscos.map((r) => (
              <li key={r}>• {r}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-2xl border border-border/50 bg-card p-4">
        <h4 className="mb-3 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Dados do candidato
        </h4>
        <dl className="grid grid-cols-1 gap-3 text-[13px] sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Telefone</dt>
            <dd>{candidato.telefone}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-muted-foreground">E-mail</dt>
            <dd className="truncate">{candidato.email}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Formação</dt>
            <dd>{candidato.formacao}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Idiomas</dt>
            <dd>{candidato.idiomas.join(", ")}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">Empresas anteriores</dt>
            <dd>{candidato.empresasAnteriores.join(", ")}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">Certificações</dt>
            <dd>{candidato.certificacoes.join(", ")}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
