import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  cancelJobs,
  createJob,
  getJob,
  getJobKpis,
  listAprovadores,
  listAreas,
  listCanaisDivulgacao,
  listCompetenciasSugeridas,
  listDepartamentos,
  listEmpresas,
  listGestores,
  listJobs,
  listNucleos,
  listRecrutadores,
  type CreateJobInput,
  type JobFilters,
} from "./api";

export const jobsKeys = {
  all: ["jobs"] as const,
  list: (filters: JobFilters) => ["jobs", "list", filters] as const,
  detail: (id: string) => ["jobs", "detail", id] as const,
  kpis: ["jobs", "kpis"] as const,
};

export function useJobs(filters: JobFilters = {}) {
  return useQuery({ queryKey: jobsKeys.list(filters), queryFn: () => listJobs(filters) });
}

export function useJob(id: string | undefined) {
  return useQuery({
    queryKey: jobsKeys.detail(id ?? ""),
    queryFn: () => getJob(id as string),
    enabled: Boolean(id),
  });
}

export function useJobKpis() {
  return useQuery({ queryKey: jobsKeys.kpis, queryFn: getJobKpis });
}

export function useCreateJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateJobInput) => createJob(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobsKeys.all });
    },
  });
}

export function useCancelJobs() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ids: string[]) => cancelJobs(ids),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: jobsKeys.all }),
  });
}

export function useEmpresas() {
  return useQuery({ queryKey: ["empresas"], queryFn: listEmpresas });
}

export function useAreas(empresaId?: string) {
  return useQuery({ queryKey: ["areas", empresaId], queryFn: () => listAreas(empresaId) });
}

export function useDepartamentos(areaId?: string) {
  return useQuery({ queryKey: ["departamentos", areaId], queryFn: () => listDepartamentos(areaId) });
}

export function useNucleos(departamentoId?: string) {
  return useQuery({ queryKey: ["nucleos", departamentoId], queryFn: () => listNucleos(departamentoId) });
}

export function useGestores() {
  return useQuery({ queryKey: ["gestores"], queryFn: listGestores });
}

export function useRecrutadores() {
  return useQuery({ queryKey: ["recrutadores"], queryFn: listRecrutadores });
}

export function useAprovadores() {
  return useQuery({ queryKey: ["aprovadores"], queryFn: listAprovadores });
}

export function useCompetenciasSugeridas() {
  return useQuery({ queryKey: ["competencias-sugeridas"], queryFn: listCompetenciasSugeridas });
}

export function useCanaisDivulgacao() {
  return useQuery({ queryKey: ["canais-divulgacao"], queryFn: listCanaisDivulgacao });
}
