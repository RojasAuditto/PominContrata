import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/tone";
import { Dot } from "./dot";

type StatCardSize = "sm" | "md" | "lg" | "xl";

interface StatCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  description?: string;
  tone?: Tone;
  delta?: { value: string; direction: "up" | "down" };
  size?: StatCardSize;
  icon?: LucideIcon;
  topRight?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

const PADDING_BY_SIZE: Record<StatCardSize, string> = {
  sm: "p-5",
  md: "p-6",
  lg: "p-7",
  xl: "p-8",
};

const VALUE_SIZE_BY_SIZE: Record<StatCardSize, string> = {
  sm: "text-2xl",
  md: "text-[34px] 2xl:text-4xl",
  lg: "text-4xl 2xl:text-5xl",
  xl: "text-5xl 2xl:text-6xl",
};

/**
 * KPI padrão do Design System — dot + label uppercase + valor display.
 * Usar SEMPRE para métricas numéricas (nunca <Card> shadcn puro).
 */
export function StatCard({
  label,
  value,
  subtitle,
  description,
  tone = "blue",
  delta,
  size = "md",
  icon: Icon,
  topRight,
  children,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border/50 bg-card",
        PADDING_BY_SIZE[size],
        className
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Dot tone={tone} />
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
            {label}
          </span>
        </div>
        {topRight ??
          (Icon && <Icon className="h-4 w-4 shrink-0 text-foreground/40" strokeWidth={1.75} />) ??
          (delta && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 text-[12px] font-semibold",
                delta.direction === "up" ? "text-success" : "text-destructive"
              )}
            >
              {delta.direction === "up" ? (
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={2.25} />
              )}
              {delta.value}
            </span>
          ))}
      </div>

      <div className={cn("mt-5 font-display font-semibold leading-none tracking-tight", VALUE_SIZE_BY_SIZE[size])}>
        {value}
      </div>

      {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
      {children && <div className="mt-4">{children}</div>}
      {description && <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}

export function KpiGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("grid grid-cols-2 gap-3 sm:grid-cols-4", className)}>{children}</div>;
}
