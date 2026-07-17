"use client";

import { toast } from "sonner";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/shared/user-avatar";
import { FitBadge } from "@/components/shared/fit-badge";
import { StageProgress } from "@/components/shared/stage-progress";
import { SLAIndicator } from "@/components/shared/sla-indicator";
import { LoadingState } from "@/components/shared/loading-state";
import {
  useAdvanceCandidateStage,
  useCandidate,
  useMoveToTalentPool,
  useRegisterExit,
} from "@/features/candidates/hooks";
import { getUsuario, getVaga, WORKFLOW_STAGES } from "@/lib/mock-db";
import { formatDaysSince } from "@/lib/format";
import { ResumoTab } from "./tabs/resumo-tab";
import { ChecklistTab } from "./tabs/checklist-tab";
import { ComentariosTab } from "./tabs/comentarios-tab";
import { ArquivosTab } from "./tabs/arquivos-tab";
import { DiscTab } from "./tabs/disc-tab";
import { EntrevistasTab } from "./tabs/entrevistas-tab";
import { ProcessTimeline } from "./process-timeline";

interface CandidateDrawerProps {
  candidateId: string | null;
  onClose: () => void;
  defaultTab?: string;
}

export function CandidateDrawer({ candidateId, onClose, defaultTab = "resumo" }: CandidateDrawerProps) {
  const { data: candidato, isLoading } = useCandidate(candidateId ?? undefined);
  const advanceStage = useAdvanceCandidateStage();
  const registerExit = useRegisterExit(candidato?.vagaId ?? "");
  const moveToTalentPool = useMoveToTalentPool(candidato?.vagaId ?? "");

  const vaga = candidato ? getVaga(candidato.vagaId) : undefined;
  const stageIndex = candidato ? WORKFLOW_STAGES.findIndex((s) => s.key === candidato.etapa) : -1;
  const nextStage = stageIndex >= 0 ? WORKFLOW_STAGES[stageIndex + 1] : undefined;

  return (
    <Sheet open={Boolean(candidateId)} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto p-0 sm:max-w-xl">
        <SheetTitle className="sr-only">Detalhes do candidato</SheetTitle>
        {isLoading || !candidato ? (
          <LoadingState />
        ) : (
          <div className="flex h-full flex-col">
            <div className="space-y-3 border-b border-border p-6">
              <div className="flex items-center gap-3">
                <UserAvatar name={candidato.nome} size={56} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-lg font-semibold">{candidato.nome}</p>
                  <p className="truncate text-[13px] text-muted-foreground">
                    {candidato.cargoPretendido}
                    {vaga ? ` · ${getUsuario(vaga.gestorId)?.nome ?? ""}` : ""}
                  </p>
                </div>
                <FitBadge score={candidato.analiseIA.fitScore} />
              </div>
              <StageProgress value={stageIndex + 1} max={WORKFLOW_STAGES.length} />
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-muted-foreground">
                  Parado há {formatDaysSince(candidato.entradaEtapaEm)} em {WORKFLOW_STAGES[stageIndex]?.label}
                </span>
                <SLAIndicator status={candidato.slaStatus} />
              </div>
            </div>

            <Tabs defaultValue={defaultTab} className="flex flex-1 flex-col overflow-hidden">
              <TabsList className="hub-scroll mx-6 mt-4 w-auto justify-start overflow-x-auto">
                <TabsTrigger value="resumo">Resumo</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="checklist">Checklist</TabsTrigger>
                <TabsTrigger value="comentarios">Comentários</TabsTrigger>
                <TabsTrigger value="arquivos">Arquivos</TabsTrigger>
                <TabsTrigger value="disc">DISC</TabsTrigger>
                <TabsTrigger value="entrevistas">Entrevistas</TabsTrigger>
              </TabsList>

              <div className="hub-scroll flex-1 overflow-y-auto p-6">
                <TabsContent value="resumo" className="mt-0">
                  <ResumoTab candidato={candidato} />
                </TabsContent>
                <TabsContent value="timeline" className="mt-0">
                  <ProcessTimeline eventos={candidato.timeline} />
                </TabsContent>
                <TabsContent value="checklist" className="mt-0">
                  <ChecklistTab candidato={candidato} />
                </TabsContent>
                <TabsContent value="comentarios" className="mt-0">
                  <ComentariosTab candidato={candidato} />
                </TabsContent>
                <TabsContent value="arquivos" className="mt-0">
                  <ArquivosTab candidato={candidato} />
                </TabsContent>
                <TabsContent value="disc" className="mt-0">
                  <DiscTab candidato={candidato} />
                </TabsContent>
                <TabsContent value="entrevistas" className="mt-0">
                  <EntrevistasTab candidato={candidato} />
                </TabsContent>
              </div>
            </Tabs>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border p-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  registerExit.mutate(candidato.id, {
                    onSuccess: () => {
                      toast.success("Saída registrada.");
                      onClose();
                    },
                  })
                }
              >
                Registrar saída
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  moveToTalentPool.mutate(candidato.id, {
                    onSuccess: () => {
                      toast.success("Candidato movido para o Banco de Talentos.");
                      onClose();
                    },
                  })
                }
              >
                Banco de talentos
              </Button>
              {nextStage && (
                <Button
                  size="sm"
                  onClick={() =>
                    advanceStage.mutate(
                      { candidateId: candidato.id, vagaId: candidato.vagaId, novaEtapa: nextStage.key },
                      { onSuccess: () => toast.success(`Candidato avançado para ${nextStage.label}.`) }
                    )
                  }
                >
                  Avançar para {nextStage.label}
                </Button>
              )}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
