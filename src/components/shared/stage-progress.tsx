import { cn } from "@/lib/utils";

interface StageProgressProps {
  value: number;
  max: number;
  className?: string;
  barClassName?: string;
}

/**
 * Barra de progresso inline — o Design System evita o <Progress> shadcn
 * (seção 11.17) em favor deste padrão bg-muted/bg-hub-blue.
 */
export function StageProgress({ value, max, className, barClassName }: StageProgressProps) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-muted", className)}>
      <div
        className={cn("h-full rounded-full bg-hub-blue transition-all", barClassName)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
