"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Bookmark, Search, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { FilterPills } from "@/components/shared/filter-pills";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingState } from "@/components/shared/loading-state";
import { CandidateDrawer } from "@/components/candidate/candidate-drawer";
import { TalentResultRow } from "@/components/talent-pool/talent-result-row";
import { useTalentSearch } from "@/features/talent-pool/hooks";
import { useCreatePerfil } from "@/features/profiles/hooks";
import { useDebouncedValue } from "@/hooks/use-debounce";
import type { CandidatoStatusFinal } from "@/types/entities";

const STATUS_PILLS = [
  { key: "todos", label: "Todos" },
  { key: "banco_talentos", label: "Pré Selecionados" },
  { key: "ativo", label: "Em Processo Seletivo" },
  { key: "reprovado_desistiu", label: "Não aprovados" },
];

function matchesStatusPill(statusFinal: CandidatoStatusFinal, pill: string): boolean {
  if (pill === "todos") return true;
  if (pill === "reprovado_desistiu") return statusFinal === "reprovado" || statusFinal === "desistiu";
  return statusFinal === pill;
}

interface BancoCandidatosTabProps {
  initialQuery?: string;
}

export function BancoCandidatosTab({ initialQuery = "" }: BancoCandidatosTabProps) {
  const [query, setQuery] = useState(initialQuery);
  const [statusPill, setStatusPill] = useState("todos");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [nomePerfil, setNomePerfil] = useState("");

  const debouncedQuery = useDebouncedValue(query, 350);
  const search = useTalentSearch(debouncedQuery);
  const createPerfil = useCreatePerfil();

  const results = (search.data ?? []).filter((r) => matchesStatusPill(r.candidato.statusFinal, statusPill));

  function handleSavePerfil() {
    if (!nomePerfil.trim() || !query.trim()) return;
    createPerfil.mutate(
      { nome: nomePerfil.trim(), query: query.trim() },
      {
        onSuccess: () => {
          toast.success("Perfil salvo em Minhas Vagas > Meus Perfis.");
          setSaveDialogOpen(false);
          setNomePerfil("");
        },
      }
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border/50 bg-card p-6">
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.75}
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Ex: "Analista Fiscal com Lucro Real e Power BI"'
              className="h-12 pl-11 text-base"
            />
          </div>
          <Button
            variant="outline"
            className="h-12 gap-2 sm:w-auto"
            disabled={!query.trim()}
            onClick={() => setSaveDialogOpen(true)}
          >
            <Bookmark className="h-4 w-4" strokeWidth={1.75} />
            Salvar como perfil
          </Button>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[12px] text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />A IA rankeia os candidatos por aderência semântica
          ao que você descrever.
        </p>
      </div>

      <FilterPills value={statusPill} onChange={setStatusPill} options={STATUS_PILLS} />

      {search.isLoading ? (
        <LoadingState label="Buscando candidatos..." />
      ) : results.length > 0 ? (
        <div className="space-y-1.5">
          <p className="px-1 text-[13px] text-muted-foreground">{results.length} candidato(s) encontrado(s)</p>
          {results.map((result) => (
            <TalentResultRow key={result.candidato.id} result={result} onOpen={setSelectedId} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Sparkles}
          title="Nenhum candidato encontrado"
          description="Tente descrever cargo, competências ou certificações desejadas, ou ajuste o filtro de status."
        />
      )}

      <CandidateDrawer candidateId={selectedId} onClose={() => setSelectedId(null)} />

      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Salvar como perfil</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="nome-perfil">Nome do perfil</Label>
              <Input
                id="nome-perfil"
                value={nomePerfil}
                onChange={(e) => setNomePerfil(e.target.value)}
                placeholder="Ex: Analista Fiscal Sênior"
              />
            </div>
            <p className="text-[12px] text-muted-foreground">Busca: &ldquo;{query}&rdquo;</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSaveDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSavePerfil} disabled={!nomePerfil.trim() || createPerfil.isPending}>
              Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
