import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createPerfil, deletePerfil, listPerfis } from "./api";

const PERFIS_KEY = ["profiles"];

export function usePerfis() {
  return useQuery({ queryKey: PERFIS_KEY, queryFn: listPerfis });
}

export function useCreatePerfil() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ nome, query }: { nome: string; query: string }) => createPerfil(nome, query),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PERFIS_KEY }),
  });
}

export function useDeletePerfil() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePerfil(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PERFIS_KEY }),
  });
}
