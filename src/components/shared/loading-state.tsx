import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function LoadingState({ className, label }: { className?: string; label?: string }) {
  return (
    <div className={cn("flex min-h-[40vh] flex-col items-center justify-center gap-3", className)}>
      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" strokeWidth={1.75} />
      {label && <p className="text-sm text-muted-foreground">{label}</p>}
    </div>
  );
}

export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse rounded-2xl border border-border/50 bg-card p-6", className)}>
      <div className="mb-4 h-3 w-24 rounded bg-muted" />
      <div className="h-8 w-32 rounded bg-muted" />
    </div>
  );
}
