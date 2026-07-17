import { AlertTriangle, Briefcase, TrendingDown, UserCog } from "lucide-react";
import type { Bottleneck } from "@/features/dashboard/api";
import { EmptyState } from "@/components/shared/empty-state";
import { toneClasses } from "@/lib/tone";
import { cn } from "@/lib/utils";

const ICON_BY_TYPE: Record<Bottleneck["tipo"], typeof UserCog> = {
  gestor: UserCog,
  recrutador: UserCog,
  etapa: TrendingDown,
  vaga: Briefcase,
};

export function BottleneckList({ items }: { items: Bottleneck[] }) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={AlertTriangle}
        title="Nenhum gargalo identificado"
        description="Todos os indicadores operacionais estão dentro do esperado."
      />
    );
  }

  return (
    <div className="space-y-1.5">
      {items.map((item, idx) => {
        const Icon = ICON_BY_TYPE[item.tipo];
        const classes = toneClasses(item.severidade);
        return (
          <div key={idx} className="hub-row flex items-center gap-3 rounded-[5px] px-3 py-2.5">
            <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px]", classes.bg)}>
              <Icon className={cn("h-4 w-4", classes.text)} strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{item.label}</p>
              <p className="truncate text-[12px] text-muted-foreground">{item.detalhe}</p>
            </div>
            <span className={cn("shrink-0 rounded border px-2 py-0.5 text-[11px] font-semibold", classes.badge)}>
              {item.valor}
            </span>
          </div>
        );
      })}
    </div>
  );
}
