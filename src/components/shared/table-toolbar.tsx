"use client";

import { Columns3, Download, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export interface ColumnToggleOption {
  id: string;
  label: string;
  visible: boolean;
}

interface TableToolbarProps {
  totalCount: number;
  selectedCount?: number;
  columns?: ColumnToggleOption[];
  onToggleColumn?: (id: string) => void;
  onSaveView?: () => void;
  onExport?: () => void;
  groupBy?: { value: string; options: { value: string; label: string }[]; onChange: (value: string) => void };
  bulkActions?: React.ReactNode;
  className?: string;
}

export function TableToolbar({
  totalCount,
  selectedCount = 0,
  columns,
  onToggleColumn,
  onSaveView,
  onExport,
  bulkActions,
  className,
}: TableToolbarProps) {
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-2", className)}>
      <div className="text-[13px] text-muted-foreground">
        {selectedCount > 0 ? (
          <span className="font-medium text-foreground">{selectedCount} selecionado(s)</span>
        ) : (
          <span>{totalCount} resultado(s)</span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {selectedCount > 0 && bulkActions}

        {columns && onToggleColumn && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Columns3 className="h-4 w-4" strokeWidth={1.75} />
                <span className="hidden md:inline">Colunas</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Ocultar colunas</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {columns.map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  checked={column.visible}
                  onCheckedChange={() => onToggleColumn(column.id)}
                >
                  {column.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {onSaveView && (
          <Button variant="outline" size="sm" className="gap-2" onClick={onSaveView}>
            <Save className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden md:inline">Salvar visão</span>
          </Button>
        )}

        {onExport && (
          <Button variant="outline" size="sm" className="gap-2" onClick={onExport}>
            <Download className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden md:inline">Exportar</span>
          </Button>
        )}
      </div>
    </div>
  );
}
