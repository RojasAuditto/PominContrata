import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  descartarCurriculo,
  listCaixaEntrada,
  listConexoes,
  listCriterios,
  toggleConexao,
  triarCurriculo,
  updateCriterio,
} from "./api";

const CAIXA_ENTRADA_KEY = ["screening", "caixa-entrada"];
const CRITERIOS_KEY = ["screening", "criterios"];
const CONEXOES_KEY = ["screening", "conexoes"];

export function useCaixaEntrada() {
  return useQuery({ queryKey: CAIXA_ENTRADA_KEY, queryFn: listCaixaEntrada });
}

export function useTriarCurriculo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ curriculoId, vagaId }: { curriculoId: string; vagaId: string }) =>
      triarCurriculo(curriculoId, vagaId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CAIXA_ENTRADA_KEY });
      queryClient.invalidateQueries({ queryKey: ["candidates"] });
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export function useDescartarCurriculo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (curriculoId: string) => descartarCurriculo(curriculoId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CAIXA_ENTRADA_KEY }),
  });
}

export function useCriterios() {
  return useQuery({ queryKey: CRITERIOS_KEY, queryFn: listCriterios });
}

export function useUpdateCriterio() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ vagaId, scoreMinimo }: { vagaId: string; scoreMinimo: number }) =>
      updateCriterio(vagaId, scoreMinimo),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CRITERIOS_KEY }),
  });
}

export function useConexoes() {
  return useQuery({ queryKey: CONEXOES_KEY, queryFn: listConexoes });
}

export function useToggleConexao() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => toggleConexao(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: CONEXOES_KEY }),
  });
}
