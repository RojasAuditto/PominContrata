import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getWorkflowConfig, listEmpresasForWorkflow, updateWorkflowConfig, type WorkflowConfig } from "./api";

export function useWorkflowEmpresas() {
  return useQuery({ queryKey: ["workflow", "empresas"], queryFn: listEmpresasForWorkflow });
}

export function useWorkflowConfig(empresaId: string | undefined) {
  return useQuery({
    queryKey: ["workflow", "config", empresaId],
    queryFn: () => getWorkflowConfig(empresaId as string),
    enabled: Boolean(empresaId),
  });
}

export function useUpdateWorkflowConfig() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (config: WorkflowConfig) => updateWorkflowConfig(config),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["workflow", "config", data.empresaId] });
    },
  });
}
