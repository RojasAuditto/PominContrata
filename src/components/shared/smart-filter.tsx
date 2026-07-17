"use client";

import { Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { FilterPills, type FilterPillOption } from "./filter-pills";
import { SearchBar } from "./search-bar";

interface SmartFilterProps {
  pillOptions: FilterPillOption[];
  pillValue: string;
  onPillChange: (key: string) => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filtersContent?: React.ReactNode;
  activeFilterCount?: number;
  className?: string;
}

/** Linha de filtros padrão: pílulas + busca + popover de filtros avançados. */
export function SmartFilter({
  pillOptions,
  pillValue,
  onPillChange,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  filtersContent,
  activeFilterCount = 0,
  className,
}: SmartFilterProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <FilterPills value={pillValue} onChange={onPillChange} options={pillOptions} />
      <SearchBar
        value={searchValue}
        onChange={onSearchChange}
        placeholder={searchPlaceholder}
        className="min-w-[200px] flex-1"
      />
      {filtersContent && (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" strokeWidth={1.75} />
              <span className="hidden sm:inline">Mais filtros</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                  {activeFilterCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 space-y-4">
            {filtersContent}
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}
