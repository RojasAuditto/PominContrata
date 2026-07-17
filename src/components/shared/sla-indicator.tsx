import { AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SlaStatus } from "@/types/entities";
import { toneClasses } from "@/lib/tone";

const SLA_CONFIG: Record<SlaStatus, { label: string; icon: typeof Clock; tone: "emerald" | "amber" | "rose" }> = {
  no_prazo: { label: "No prazo", icon: CheckCircle2, tone: "emerald" },
  atencao: { label: "Atenção", icon: Clock, tone: "amber" },
  atrasado: { label: "Atrasado", icon: AlertTriangle, tone: "rose" },
};

interface SLAIndicatorProps {
  status: SlaStatus;
  className?: string;
}

export function SLAIndicator({ status, className }: SLAIndicatorProps) {
  const config = SLA_CONFIG[status];
  const classes = toneClasses(config.tone);
  const Icon = config.icon;

  return (
    <span className={cn("inline-flex items-center gap-1 text-[12px] font-medium", classes.text, className)}>
      <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
      {config.label}
    </span>
  );
}
