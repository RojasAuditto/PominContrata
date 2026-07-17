import { mockDelay } from "@/lib/mock-delay";
import { empresas, recrutadores, WORKFLOW_STAGES } from "@/lib/mock-db";

export interface WorkflowStageConfig {
  key: string;
  label: string;
  slaDias: number;
  responsavelId?: string;
  automatico: boolean;
}

export interface WorkflowConfig {
  empresaId: string;
  etapas: WorkflowStageConfig[];
  notificacoesEmail: boolean;
  notificacoesWhatsapp: boolean;
}

const configs = new Map<string, WorkflowConfig>();

function defaultConfig(empresaId: string): WorkflowConfig {
  return {
    empresaId,
    etapas: WORKFLOW_STAGES.map((stage, idx) => ({
      key: stage.key,
      label: stage.label,
      slaDias: stage.slaDias,
      responsavelId: recrutadores[idx % recrutadores.length]?.id,
      automatico: stage.key === "novos",
    })),
    notificacoesEmail: true,
    notificacoesWhatsapp: false,
  };
}

export async function getWorkflowConfig(empresaId: string): Promise<WorkflowConfig> {
  await mockDelay(200);
  if (!configs.has(empresaId)) configs.set(empresaId, defaultConfig(empresaId));
  return configs.get(empresaId) as WorkflowConfig;
}

export async function updateWorkflowConfig(config: WorkflowConfig): Promise<WorkflowConfig> {
  await mockDelay(350);
  configs.set(config.empresaId, config);
  return config;
}

export async function listEmpresasForWorkflow() {
  await mockDelay(100);
  return empresas;
}
