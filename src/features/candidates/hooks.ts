import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Candidato, WorkflowStageKey } from "@/types/entities";
import {
  addComment,
  advanceCandidateStage,
  getCandidate,
  listCandidatesByJob,
  listCandidatesGroupedByStage,
  moveToTalentPool,
  registerExit,
  toggleChecklistItem,
  type KanbanColumnData,
} from "./api";

export const candidatesKeys = {
  byJob: (vagaId: string) => ["candidates", "byJob", vagaId] as const,
  kanban: (vagaId: string) => ["candidates", "kanban", vagaId] as const,
  detail: (id: string) => ["candidates", "detail", id] as const,
};

export function useCandidatesByJob(vagaId: string) {
  return useQuery({ queryKey: candidatesKeys.byJob(vagaId), queryFn: () => listCandidatesByJob(vagaId) });
}

export function useKanban(vagaId: string) {
  return useQuery({
    queryKey: candidatesKeys.kanban(vagaId),
    queryFn: () => listCandidatesGroupedByStage(vagaId),
    enabled: Boolean(vagaId),
  });
}

export function useCandidate(id: string | undefined) {
  return useQuery({
    queryKey: candidatesKeys.detail(id ?? ""),
    queryFn: () => getCandidate(id as string),
    enabled: Boolean(id),
  });
}

interface AdvanceStageVars {
  candidateId: string;
  vagaId: string;
  novaEtapa: WorkflowStageKey;
}

export function useAdvanceCandidateStage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ candidateId, novaEtapa }: AdvanceStageVars) => advanceCandidateStage(candidateId, novaEtapa),
    onMutate: async ({ candidateId, vagaId, novaEtapa }) => {
      const queryKey = candidatesKeys.kanban(vagaId);
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<KanbanColumnData[]>(queryKey);

      if (previous) {
        let moved: Candidato | undefined;
        const stripped = previous.map((column) => ({
          ...column,
          candidatos: column.candidatos.filter((c) => {
            if (c.id === candidateId) {
              moved = c;
              return false;
            }
            return true;
          }),
        }));
        if (moved) {
          const optimisticCandidate = { ...moved, etapa: novaEtapa };
          const next = stripped.map((column) =>
            column.stage.key === novaEtapa
              ? { ...column, candidatos: [optimisticCandidate, ...column.candidatos] }
              : column
          );
          queryClient.setQueryData(queryKey, next);
        }
      }

      return { previous, queryKey };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(context.queryKey, context.previous);
      }
    },
    onSettled: (_data, _err, vars) => {
      queryClient.invalidateQueries({ queryKey: candidatesKeys.kanban(vars.vagaId) });
      queryClient.invalidateQueries({ queryKey: candidatesKeys.detail(vars.candidateId) });
    },
  });
}

export function useAddComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, texto, autorId }: { id: string; texto: string; autorId: string }) =>
      addComment(id, texto, autorId),
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({ queryKey: candidatesKeys.detail(vars.id) });
    },
  });
}

export function useToggleChecklistItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, itemId }: { id: string; itemId: string }) => toggleChecklistItem(id, itemId),
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({ queryKey: candidatesKeys.detail(vars.id) });
    },
  });
}

export function useRegisterExit(vagaId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => registerExit(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: candidatesKeys.kanban(vagaId) });
      queryClient.invalidateQueries({ queryKey: candidatesKeys.detail(id) });
    },
  });
}

export function useMoveToTalentPool(vagaId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => moveToTalentPool(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: candidatesKeys.kanban(vagaId) });
      queryClient.invalidateQueries({ queryKey: candidatesKeys.detail(id) });
    },
  });
}
