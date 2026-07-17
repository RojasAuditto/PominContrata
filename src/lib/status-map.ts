import type { JobStatus } from "@/types/entities";

export type StatusTone = "blue" | "emerald" | "amber" | "rose" | "indigo" | "neutral";

/** Status terminais de vaga — não contam como "vaga ativa" em KPIs/gargalos. */
export const TERMINAL_JOB_STATUSES: JobStatus[] = ["onboarding", "declinada", "recusada"];

export interface StatusConfig {
  label: string;
  tone: StatusTone;
}

/**
 * Mapa único de status → label/tone, usado pelo <StatusBadge>.
 * Cobre os status genéricos do Design System (seção 11.4) + os status de
 * domínio do PominContrata (vaga, candidato, aprovação).
 */
export const STATUS_MAP: Record<string, StatusConfig> = {
  // Genéricos do Design System
  pending: { label: "Pendente", tone: "amber" },
  late: { label: "Atrasado", tone: "rose" },
  in_progress: { label: "Em andamento", tone: "blue" },
  completed_on_time: { label: "Concluído no prazo", tone: "emerald" },
  delivered_late: { label: "Entregue com atraso", tone: "amber" },
  not_sent: { label: "Não enviado", tone: "neutral" },
  overdue_not_sent: { label: "Vencido sem envio", tone: "rose" },
  approved: { label: "Aprovado", tone: "emerald" },
  pending_approval: { label: "Aguardando aprovação", tone: "amber" },
  adjustment_requested: { label: "Ajuste solicitado", tone: "amber" },
  rejected: { label: "Rejeitado", tone: "rose" },
  not_started: { label: "Não iniciado", tone: "neutral" },
  completed: { label: "Concluído", tone: "emerald" },
  delayed: { label: "Atrasado", tone: "rose" },
  cancelled: { label: "Cancelado", tone: "neutral" },
  praise: { label: "Elogio", tone: "emerald" },
  improvement: { label: "Melhoria", tone: "amber" },
  guidance: { label: "Orientação", tone: "indigo" },
  alert: { label: "Alerta", tone: "rose" },
  mixed: { label: "Misto", tone: "indigo" },

  // Vaga (JobStatus)
  aberta: { label: "Aberta", tone: "blue" },
  aprovada: { label: "Aprovada", tone: "emerald" },
  recusada: { label: "Recusada", tone: "rose" },
  em_triagem: { label: "Em triagem", tone: "indigo" },
  entrevistas: { label: "Entrevistas", tone: "indigo" },
  fechamento: { label: "Fechamento", tone: "amber" },
  onboarding: { label: "Onboarding", tone: "emerald" },
  declinada: { label: "Declinada", tone: "neutral" },

  // SLA (SlaStatus)
  no_prazo: { label: "No prazo", tone: "emerald" },
  atencao: { label: "Atenção", tone: "amber" },
  atrasado: { label: "Atrasado", tone: "rose" },

  // Candidato (CandidatoStatusFinal)
  ativo: { label: "Ativo", tone: "blue" },
  contratado: { label: "Contratado", tone: "emerald" },
  banco_talentos: { label: "Banco de talentos", tone: "indigo" },
  reprovado: { label: "Reprovado", tone: "rose" },
  desistiu: { label: "Desistiu", tone: "neutral" },

  // Currículo recebido (CurriculoStatus)
  novo: { label: "Novo", tone: "blue" },
  triado: { label: "Triado", tone: "emerald" },
  descartado: { label: "Descartado", tone: "neutral" },

  // Prioridade da vaga
  baixa: { label: "Baixa", tone: "neutral" },
  media: { label: "Média", tone: "indigo" },
  alta: { label: "Alta", tone: "amber" },
  urgente: { label: "Urgente", tone: "rose" },
};

export function getStatusConfig(status: string): StatusConfig {
  return STATUS_MAP[status] ?? { label: status, tone: "neutral" };
}
