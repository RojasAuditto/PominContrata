import { cn } from "@/lib/utils";
import type { Candidato } from "@/types/entities";

const DISC_META = {
  D: { label: "Dominância", bar: "bg-hub-rose" },
  I: { label: "Influência", bar: "bg-hub-amber" },
  S: { label: "Estabilidade", bar: "bg-hub-emerald" },
  C: { label: "Conformidade", bar: "bg-hub-blue" },
} as const;

export function DiscTab({ candidato }: { candidato: Candidato }) {
  const { d, i, s, c, predominante } = candidato.analiseIA.perfilDISC;
  const values: Record<keyof typeof DISC_META, number> = { D: d, I: i, S: s, C: c };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border/50 bg-card p-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground">Perfil predominante</p>
        <p className="mt-1 font-display text-2xl font-semibold">{DISC_META[predominante].label}</p>
      </div>
      <div className="space-y-3">
        {(Object.keys(values) as Array<keyof typeof values>).map((key) => (
          <div key={key}>
            <div className="mb-1 flex items-center justify-between text-[13px]">
              <span>
                {key} · {DISC_META[key].label}
              </span>
              <span className="font-medium tabular-nums">{values[key]}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className={cn("h-full rounded-full", DISC_META[key].bar)} style={{ width: `${values[key]}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
