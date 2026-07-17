import { cn } from "@/lib/utils";

export function ChartCard({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-border/50 bg-card p-6", className)}>
      <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">{title}</h3>
      {children}
    </div>
  );
}

export const CHART_AXIS_STYLE = { fontSize: 11, fill: "hsl(var(--muted-foreground))" };
export const CHART_GRID_COLOR = "hsl(var(--border))";
