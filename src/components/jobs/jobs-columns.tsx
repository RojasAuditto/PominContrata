"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Area, Departamento, Empresa, Usuario, Vaga } from "@/types/entities";
import { StatusBadge } from "@/components/shared/status-badge";
import { SLAIndicator } from "@/components/shared/sla-indicator";
import { UserAvatar } from "@/components/shared/user-avatar";
import { selectionColumn } from "@/components/shared/data-grid";
import { formatDate } from "@/lib/format";
import { computeSlaStatus } from "@/lib/sla";

interface JobLookups {
  empresas: Map<string, Empresa>;
  areas: Map<string, Area>;
  departamentos: Map<string, Departamento>;
  gestores: Map<string, Usuario>;
  recrutadores: Map<string, Usuario>;
}

export function buildJobColumns(lookups: JobLookups): ColumnDef<Vaga, unknown>[] {
  return [
    selectionColumn<Vaga>(),
    {
      id: "cargo",
      header: "Cargo",
      accessorFn: (vaga) => vaga.cargo,
      cell: ({ row }) => {
        const vaga = row.original;
        return (
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{vaga.cargo}</p>
            <p className="truncate text-[12px] text-muted-foreground">
              {lookups.empresas.get(vaga.empresaId)?.sigla ?? "—"}
            </p>
          </div>
        );
      },
    },
    {
      id: "area",
      header: "Área / Depto.",
      size: 160,
      accessorFn: (vaga) => lookups.areas.get(vaga.areaId)?.nome ?? "",
      cell: ({ row }) => {
        const vaga = row.original;
        return (
          <div className="min-w-0">
            <p className="truncate text-[13px]">{lookups.areas.get(vaga.areaId)?.nome ?? "—"}</p>
            <p className="truncate text-[12px] text-muted-foreground">
              {lookups.departamentos.get(vaga.departamentoId)?.nome ?? "—"}
            </p>
          </div>
        );
      },
    },
    {
      id: "gestor",
      header: "Gestor",
      size: 170,
      accessorFn: (vaga) => lookups.gestores.get(vaga.gestorId)?.nome ?? "",
      cell: ({ row }) => {
        const gestor = lookups.gestores.get(row.original.gestorId);
        if (!gestor) return <span className="text-muted-foreground">—</span>;
        return (
          <div className="flex min-w-0 items-center gap-2">
            <UserAvatar name={gestor.nome} size={28} />
            <span className="truncate text-[13px]">{gestor.nome}</span>
          </div>
        );
      },
    },
    {
      id: "recrutador",
      header: "Recrutador",
      size: 170,
      accessorFn: (vaga) => lookups.recrutadores.get(vaga.recrutadorId)?.nome ?? "",
      cell: ({ row }) => {
        const recrutador = lookups.recrutadores.get(row.original.recrutadorId);
        if (!recrutador) return <span className="text-muted-foreground">—</span>;
        return (
          <div className="flex min-w-0 items-center gap-2">
            <UserAvatar name={recrutador.nome} size={28} />
            <span className="truncate text-[13px]">{recrutador.nome}</span>
          </div>
        );
      },
    },
    {
      id: "status",
      header: "Status",
      size: 150,
      accessorFn: (vaga) => vaga.status,
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      id: "prioridade",
      header: "Prioridade",
      size: 110,
      accessorFn: (vaga) => vaga.prioridade,
      cell: ({ row }) => <StatusBadge status={row.original.prioridade} />,
    },
    {
      id: "sla",
      header: "SLA",
      size: 120,
      accessorFn: (vaga) => computeSlaStatus(vaga.dataAbertura, vaga.slaDias),
      cell: ({ row }) => <SLAIndicator status={computeSlaStatus(row.original.dataAbertura, row.original.slaDias)} />,
    },
    {
      id: "dataAbertura",
      header: "Abertura",
      size: 110,
      accessorFn: (vaga) => vaga.dataAbertura,
      cell: ({ row }) => (
        <span className="text-[13px] text-muted-foreground">{formatDate(row.original.dataAbertura)}</span>
      ),
    },
  ];
}
