"use client";

import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  backHref?: string;
  className?: string;
}

/** Header padrão de página — título à esquerda, 1 CTA primário à direita. */
export function PageHeader({ title, subtitle, actions, backHref, className }: PageHeaderProps) {
  const router = useRouter();

  return (
    <div className={cn("mb-6", className)}>
      {backHref && (
        <button
          onClick={() => router.push(backHref)}
          className="mb-2 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronRight className="h-4 w-4 rotate-180" strokeWidth={1.75} />
          Voltar
        </button>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="truncate font-display text-2xl font-semibold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
