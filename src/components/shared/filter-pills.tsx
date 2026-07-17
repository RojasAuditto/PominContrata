"use client";

import { cn } from "@/lib/utils";

export interface FilterPillOption {
  key: string;
  label: string;
  count?: number;
}

interface FilterPillsProps {
  value: string;
  onChange: (key: string) => void;
  options: FilterPillOption[];
  fullWidth?: boolean;
  className?: string;
}

/** Substitui <Tabs> para filtros enum curtos, com contagem inline (seção 11.5). */
export function FilterPills({ value, onChange, options, fullWidth, className }: FilterPillsProps) {
  return (
    <div
      className={cn(
        "filter-pills-track inline-flex items-center gap-0.5 rounded-md p-0.5",
        fullWidth && "w-full flex-wrap sm:w-fit sm:flex-nowrap",
        className
      )}
    >
      {options.map((option) => {
        const isActive = option.key === value;
        return (
          <button
            key={option.key}
            type="button"
            onClick={() => onChange(option.key)}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded px-4 text-[13px] font-medium transition-colors",
              isActive
                ? "filter-pill-active text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {option.label}
            {option.count !== undefined && (
              <span className={cn("tabular-nums", isActive ? "text-foreground" : "text-muted-foreground/70")}>
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
