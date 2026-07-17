import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listNotificacoes, marcarComoLida, marcarTodasComoLidas } from "./api";

const KEY = ["notifications"];

export function useNotificacoes() {
  return useQuery({ queryKey: KEY, queryFn: listNotificacoes });
}

export function useMarcarComoLida() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: marcarComoLida,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
}

export function useMarcarTodasComoLidas() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: marcarTodasComoLidas,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
}
