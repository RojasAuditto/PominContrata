"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Bookmark, Briefcase, Plus, Search, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import type { RowSelectionState, SortingState, VisibilityState } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard, KpiGrid } from "@/components/shared/stat-card";
import { SmartFilter } from "@/components/shared/smart-filter";
import { TableToolbar } from "@/components/shared/table-toolbar";
import { DataGrid } from "@/components/shared/data-grid";
import { EmptyState } from "@/components/shared/empty-state";
import { CardSkeleton } from "@/components/shared/loading-state";
import { buildJobColumns } from "@/components/jobs/jobs-columns";
import { StatusBadge } from "@/components/shared/status-badge";
import { FitBadge } from "@/components/shared/fit-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { CandidateDrawer } from "@/components/candidate/candidate-drawer";
import {
  useAreas,
  useCancelJobs,
  useDepartamentos,
  useEmpresas,
  useGestores,
  useJobKpis,
  useJobs,
  useRecrutadores,
} from "@/features/jobs/hooks";
import type { JobFilters } from "@/features/jobs/api";
import { useDeletePerfil, usePerfis } from "@/features/profiles/hooks";
import { downloadCsv } from "@/lib/csv";
import { formatDate, formatDateTime } from "@/lib/format";
import { candidatos, CURRENT_USER, empresas as empresasMock, getVaga } from "@/lib/mock-db";

const STATUS_OPTIONS = [
  { key: "todas", label: "Todas" },
  { key: "aberta", label: "Abertas" },
  { key: "aprovada", label: "Aprovadas" },
  { key: "recusada", label: "Recusadas" },
  { key: "em_triagem", label: "Em triagem" },
  { key: "entrevistas", label: "Entrevistas" },
  { key: "fechamento", label: "Fechamento" },
  { key: "onboarding", label: "Onboarding" },
  { key: "declinada", label: "Declinadas" },
] as const;

export default function VagasPage() {
  const router = useRouter();
  const [statusFilter, setStatusFilter] = useState<string>("todas");
  const [search, setSearch] = useState("");
  const [empresaId, setEmpresaId] = useState("");
  const [areaId, setAreaId] = useState("");
  const [gestorId, setGestorId] = useState("");
  const [prioridade, setPrioridade] = useState("");
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [sorting, setSorting] = useState<SortingState>([]);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);

  const filters = useMemo<JobFilters>(
    () => ({
      search: search || undefined,
      empresaId: empresaId || undefined,
      areaId: areaId || undefined,
      gestorId: gestorId || undefined,
      prioridade: (prioridade || undefined) as JobFilters["prioridade"],
      status: statusFilter === "todas" ? undefined : (statusFilter as JobFilters["status"]),
    }),
    [search, empresaId, areaId, gestorId, prioridade, statusFilter]
  );

  const allJobs = useJobs({});
  const jobs = useJobs(filters);
  const kpis = useJobKpis();
  const empresas = useEmpresas();
  const areas = useAreas();
  const departamentos = useDepartamentos();
  const gestores = useGestores();
  const recrutadores = useRecrutadores();
  const cancelJobsMutation = useCancelJobs();
  const perfis = usePerfis();
  const deletePerfilMutation = useDeletePerfil();

  const lookups = useMemo(
    () => ({
      empresas: new Map((empresas.data ?? []).map((e) => [e.id, e])),
      areas: new Map((areas.data ?? []).map((a) => [a.id, a])),
      departamentos: new Map((departamentos.data ?? []).map((d) => [d.id, d])),
      gestores: new Map((gestores.data ?? []).map((g) => [g.id, g])),
      recrutadores: new Map((recrutadores.data ?? []).map((r) => [r.id, r])),
    }),
    [empresas.data, areas.data, departamentos.data, gestores.data, recrutadores.data]
  );

  const columns = useMemo(() => buildJobColumns(lookups), [lookups]);

  const pillOptions = STATUS_OPTIONS.map((opt) => ({
    key: opt.key,
    label: opt.label,
    count:
      opt.key === "todas"
        ? (allJobs.data?.length ?? 0)
        : (allJobs.data?.filter((v) => v.status === opt.key).length ?? 0),
  }));

  const meusProcessos = (allJobs.data ?? []).filter((v) => v.recrutadorId === CURRENT_USER.id);
  const meusCandidatos = candidatos.filter((c) => c.responsavelId === CURRENT_USER.id);

  const selectedIds = Object.keys(rowSelection);

  function handleExport() {
    if (!jobs.data) return;
    downloadCsv(
      "vagas.csv",
      jobs.data.map((v) => ({
        cargo: v.cargo,
        empresa: lookups.empresas.get(v.empresaId)?.nome ?? "",
        area: lookups.areas.get(v.areaId)?.nome ?? "",
        gestor: lookups.gestores.get(v.gestorId)?.nome ?? "",
        status: v.status,
        prioridade: v.prioridade,
        abertura: formatDate(v.dataAbertura),
      }))
    );
    toast.success("Exportação gerada com sucesso.");
  }

  function handleCancelSelected() {
    cancelJobsMutation.mutate(selectedIds, {
      onSuccess: () => {
        toast.success(`${selectedIds.length} vaga(s) declinada(s).`);
        setRowSelection({});
      },
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Minhas Vagas"
        subtitle="Central operacional de todas as vagas do Grupo Pomin"
        actions={
          <Button size="sm" className="gap-2" onClick={() => router.push("/vagas/nova")}>
            <Plus className="h-4 w-4" strokeWidth={1.75} />
            Nova vaga
          </Button>
        }
      />

      <Tabs defaultValue="tracking">
        <TabsList>
          <TabsTrigger value="tracking">Tracking</TabsTrigger>
          <TabsTrigger value="processos">Meus Processos Seletivos</TabsTrigger>
          <TabsTrigger value="candidatos">Meus Candidatos</TabsTrigger>
          <TabsTrigger value="perfis">Meus Perfis</TabsTrigger>
        </TabsList>

        <TabsContent value="tracking" className="space-y-6 pt-6">
      {kpis.data && (
        <KpiGrid className="sm:grid-cols-4">
          <StatCard label="Abertas" value={kpis.data.abertas} tone="blue" size="sm" />
          <StatCard label="Aprovadas" value={kpis.data.aprovadas} tone="emerald" size="sm" />
          <StatCard label="Recusadas" value={kpis.data.recusadas} tone="rose" size="sm" />
          <StatCard label="Em triagem" value={kpis.data.emTriagem} tone="indigo" size="sm" />
          <StatCard label="Entrevistas" value={kpis.data.entrevistas} tone="indigo" size="sm" />
          <StatCard label="Fechamento" value={kpis.data.fechamento} tone="amber" size="sm" />
          <StatCard label="Onboarding" value={kpis.data.onboarding} tone="emerald" size="sm" />
          <StatCard label="Declinadas" value={kpis.data.declinadas} tone="neutral" size="sm" />
        </KpiGrid>
      )}

      <SmartFilter
        pillOptions={pillOptions}
        pillValue={statusFilter}
        onPillChange={setStatusFilter}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Buscar por cargo..."
        activeFilterCount={[empresaId, areaId, gestorId, prioridade].filter(Boolean).length}
        filtersContent={
          <>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Empresa</label>
              <Select value={empresaId || "all"} onValueChange={(v) => setEmpresaId(v === "all" ? "" : v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {empresas.data?.map((e) => (
                    <SelectItem key={e.id} value={e.id}>
                      {e.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Área</label>
              <Select value={areaId || "all"} onValueChange={(v) => setAreaId(v === "all" ? "" : v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {areas.data?.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Gestor</label>
              <Select value={gestorId || "all"} onValueChange={(v) => setGestorId(v === "all" ? "" : v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {gestores.data?.map((g) => (
                    <SelectItem key={g.id} value={g.id}>
                      {g.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Prioridade</label>
              <Select value={prioridade || "all"} onValueChange={(v) => setPrioridade(v === "all" ? "" : v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="baixa">Baixa</SelectItem>
                  <SelectItem value="media">Média</SelectItem>
                  <SelectItem value="alta">Alta</SelectItem>
                  <SelectItem value="urgente">Urgente</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        }
      />

      <TableToolbar
        totalCount={jobs.data?.length ?? 0}
        selectedCount={selectedIds.length}
        columns={columns
          .filter((c) => c.id !== "__selection")
          .map((c) => ({
            id: c.id as string,
            label: typeof c.header === "string" ? c.header : (c.id as string),
            visible: columnVisibility[c.id as string] !== false,
          }))}
        onToggleColumn={(id) =>
          setColumnVisibility((prev) => ({ ...prev, [id]: prev[id] === false ? true : false }))
        }
        onSaveView={() => toast.success("Visão salva.")}
        onExport={handleExport}
        bulkActions={
          <Button variant="outline" size="sm" onClick={handleCancelSelected}>
            Cancelar selecionadas
          </Button>
        }
      />

      {jobs.isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <CardSkeleton key={i} className="h-14 rounded-[5px]" />
          ))}
        </div>
      ) : jobs.data && jobs.data.length > 0 ? (
        <DataGrid
          data={jobs.data}
          columns={columns}
          getRowId={(row) => row.id}
          rowSelection={rowSelection}
          onRowSelectionChange={setRowSelection}
          columnVisibility={columnVisibility}
          onColumnVisibilityChange={setColumnVisibility}
          sorting={sorting}
          onSortingChange={setSorting}
          enableRowSelection
          onRowClick={(row) => router.push(`/vagas/${row.id}/kanban`)}
          rowHeight={60}
        />
      ) : (
        <EmptyState
          icon={Briefcase}
          title="Nenhuma vaga encontrada"
          description="Ajuste os filtros ou crie uma nova vaga."
          actionLabel="Nova vaga"
          onAction={() => router.push("/vagas/nova")}
        />
      )}
        </TabsContent>

        <TabsContent value="processos" className="space-y-1.5 pt-6">
          {meusProcessos.length === 0 ? (
            <EmptyState
              icon={Briefcase}
              title="Nenhum processo seletivo seu"
              description="As vagas em que você é o recrutador responsável aparecem aqui."
            />
          ) : (
            meusProcessos.map((vaga) => {
              const empresa = empresasMock.find((e) => e.id === vaga.empresaId);
              const gestor = lookups.gestores.get(vaga.gestorId);
              return (
                <button
                  key={vaga.id}
                  onClick={() => router.push(`/vagas/${vaga.id}/kanban`)}
                  className="hub-row flex w-full items-center gap-3 rounded-[5px] px-3 py-2.5 text-left transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.025]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{vaga.cargo}</p>
                    <p className="truncate text-[12px] text-muted-foreground">
                      {empresa?.nome} {gestor ? `· ${gestor.nome}` : ""}
                    </p>
                  </div>
                  <StatusBadge status={vaga.status} />
                  <span className="shrink-0 text-[13px] text-primary">Consultar vaga</span>
                </button>
              );
            })
          )}
        </TabsContent>

        <TabsContent value="candidatos" className="space-y-1.5 pt-6">
          {meusCandidatos.length === 0 ? (
            <EmptyState
              icon={Users}
              title="Nenhum candidato seu"
              description="Candidatos das vagas em que você é o recrutador responsável aparecem aqui."
            />
          ) : (
            meusCandidatos.map((candidato) => {
              const vaga = getVaga(candidato.vagaId);
              return (
                <button
                  key={candidato.id}
                  onClick={() => setSelectedCandidateId(candidato.id)}
                  className="hub-row flex w-full items-center gap-3 rounded-[5px] px-3 py-2.5 text-left transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.025]"
                >
                  <UserAvatar name={candidato.nome} size={32} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{candidato.nome}</p>
                    <p className="truncate text-[12px] text-muted-foreground">
                      {candidato.cargoPretendido}
                      {vaga ? ` · ${vaga.cargo}` : ""}
                    </p>
                  </div>
                  <FitBadge score={candidato.analiseIA.fitScore} showIcon={false} />
                  <StatusBadge status={candidato.statusFinal} />
                </button>
              );
            })
          )}
        </TabsContent>

        <TabsContent value="perfis" className="space-y-1.5 pt-6">
          {!perfis.data || perfis.data.length === 0 ? (
            <EmptyState
              icon={Bookmark}
              title="Nenhum perfil salvo"
              description='Na Triagem, digite uma busca e clique em "Salvar como perfil" para reutilizá-la aqui.'
            />
          ) : (
            perfis.data.map((perfil) => (
              <div key={perfil.id} className="hub-row flex items-center gap-3 rounded-[5px] px-3 py-2.5">
                <Bookmark className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{perfil.nome}</p>
                  <p className="truncate text-[12px] text-muted-foreground">
                    &ldquo;{perfil.query}&rdquo; · salvo em {formatDateTime(perfil.criadoEm)}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => router.push(`/triagem?q=${encodeURIComponent(perfil.query)}`)}
                >
                  <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Buscar
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Excluir perfil"
                  onClick={() => deletePerfilMutation.mutate(perfil.id)}
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                </Button>
              </div>
            ))
          )}
        </TabsContent>
      </Tabs>

      <CandidateDrawer candidateId={selectedCandidateId} onClose={() => setSelectedCandidateId(null)} />
    </div>
  );
}
