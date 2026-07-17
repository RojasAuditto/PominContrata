import { cn } from "@/lib/utils";
import { getStatusConfig } from "@/lib/status-map";
import { toneClasses } from "@/lib/tone";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

/**
 * Badge de status semântico — usar SEMPRE que houver um status de domínio
 * (vaga, candidato, aprovação). Nunca usar <Badge> shadcn puro para isso.
 */
export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = getStatusConfig(status);
  const classes = toneClasses(config.tone);

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide",
        classes.badge,
        className
      )}
    >
      {config.label}
    </span>
  );
}
