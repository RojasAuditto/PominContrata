"use client";

import { useRef } from "react";
import {
  type ColumnDef,
  type OnChangeFn,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { LoadingState } from "./loading-state";

interface DataGridProps<TData> {
  data: TData[];
  columns: ColumnDef<TData, unknown>[];
  getRowId?: (row: TData) => string;
  onRowClick?: (row: TData) => void;
  enableRowSelection?: boolean;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;
  columnVisibility?: VisibilityState;
  onColumnVisibilityChange?: OnChangeFn<VisibilityState>;
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;
  isLoading?: boolean;
  emptyState?: React.ReactNode;
  rowHeight?: number;
  maxHeight?: number;
  className?: string;
}

/**
 * Grid denso genérico sobre TanStack Table + virtualização — usado por
 * Gestão de Vagas e Banco de Talentos. Renderiza linhas como .hub-row em
 * vez de <table> literal (padrão de listagem do Design System, seção 18).
 */
export function DataGrid<TData>({
  data,
  columns,
  getRowId,
  onRowClick,
  enableRowSelection,
  rowSelection,
  onRowSelectionChange,
  columnVisibility,
  onColumnVisibilityChange,
  sorting,
  onSortingChange,
  isLoading,
  emptyState,
  rowHeight = 56,
  maxHeight = 640,
  className,
}: DataGridProps<TData>) {
  const parentRef = useRef<HTMLDivElement>(null);

  const table = useReactTable({
    data,
    columns,
    getRowId: getRowId as ((row: TData, index: number) => string) | undefined,
    state: { rowSelection, columnVisibility, sorting },
    enableRowSelection,
    onRowSelectionChange,
    onColumnVisibilityChange,
    onSortingChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const rows = table.getRowModel().rows;

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => rowHeight,
    overscan: 8,
  });

  if (isLoading) return <LoadingState />;
  if (rows.length === 0 && emptyState) return <>{emptyState}</>;

  const gridTemplateColumns = table
    .getVisibleLeafColumns()
    .map((column) => {
      const size = column.columnDef.size;
      return size ? `${size}px` : "minmax(0, 1fr)";
    })
    .join(" ");

  return (
    <div className={cn("space-y-1.5", className)}>
      <div
        className="grid items-center gap-3 px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground"
        style={{ gridTemplateColumns }}
      >
        {table.getFlatHeaders().map((header) => {
          const canSort = header.column.getCanSort();
          const sortDir = header.column.getIsSorted();
          return (
            <button
              key={header.id}
              type="button"
              disabled={!canSort}
              onClick={header.column.getToggleSortingHandler()}
              className={cn(
                "flex items-center gap-1 truncate text-left",
                canSort && "cursor-pointer hover:text-foreground"
              )}
            >
              {flexRender(header.column.columnDef.header, header.getContext())}
              {canSort &&
                (sortDir === "asc" ? (
                  <ArrowUp className="h-3 w-3" strokeWidth={2} />
                ) : sortDir === "desc" ? (
                  <ArrowDown className="h-3 w-3" strokeWidth={2} />
                ) : (
                  <ChevronsUpDown className="h-3 w-3 opacity-40" strokeWidth={2} />
                ))}
            </button>
          );
        })}
      </div>

      <div ref={parentRef} className="hub-scroll overflow-auto" style={{ maxHeight }}>
        <div style={{ height: virtualizer.getTotalSize(), position: "relative" }}>
          {virtualizer.getVirtualItems().map((virtualRow) => {
            const row = rows[virtualRow.index];
            return (
              <div
                key={row.id}
                data-index={virtualRow.index}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: virtualRow.size,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
                className="px-0 py-[3px]"
              >
                <div
                  onClick={() => onRowClick?.(row.original)}
                  className={cn(
                    "hub-row grid h-full items-center gap-3 rounded-[5px] px-3 transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.025]",
                    onRowClick && "cursor-pointer"
                  )}
                  style={{ gridTemplateColumns }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <div key={cell.id} className="min-w-0 truncate text-sm">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function selectionColumn<TData>(): ColumnDef<TData, unknown> {
  return {
    id: "__selection",
    size: 36,
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllRowsSelected() || (table.getIsSomeRowsSelected() && "indeterminate")}
        onCheckedChange={(value) => table.toggleAllRowsSelected(Boolean(value))}
        aria-label="Selecionar todos"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(Boolean(value))}
        onClick={(e) => e.stopPropagation()}
        aria-label="Selecionar linha"
      />
    ),
  };
}
