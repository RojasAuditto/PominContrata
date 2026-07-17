import { fakerPT_BR as faker } from "@faker-js/faker";
import { mockDelay } from "@/lib/mock-delay";

export type NotificacaoTipo = "sla" | "aprovacao" | "candidato" | "sistema";

export interface Notificacao {
  id: string;
  titulo: string;
  descricao: string;
  tipo: NotificacaoTipo;
  lida: boolean;
  criadaEm: string;
}

const TEMPLATES: Array<{ titulo: string; descricao: string; tipo: NotificacaoTipo }> = [
  { titulo: "SLA em risco", descricao: "Vaga de Analista Fiscal está a 2 dias do SLA vencer.", tipo: "sla" },
  { titulo: "Aprovação pendente", descricao: "Vaga de Coordenador de RH aguarda sua aprovação.", tipo: "aprovacao" },
  { titulo: "Novo candidato triado", descricao: "3 candidatos avançaram para Entrevista RH.", tipo: "candidato" },
  { titulo: "Proposta aceita", descricao: "Candidato aceitou a proposta para Analista Contábil.", tipo: "candidato" },
  { titulo: "Atualização do sistema", descricao: "Novo painel de Analytics Estratégico disponível.", tipo: "sistema" },
  { titulo: "Candidato parado", descricao: "Um candidato está há 6 dias sem movimentação.", tipo: "sla" },
];

let notificacoesStore: Notificacao[] | null = null;

function buildNotificacoes(): Notificacao[] {
  return TEMPLATES.map((template, idx) => ({
    id: faker.string.uuid(),
    ...template,
    lida: idx > 2,
    criadaEm: faker.date.recent({ days: 5 }).toISOString(),
  }));
}

export async function listNotificacoes(): Promise<Notificacao[]> {
  await mockDelay(150);
  if (!notificacoesStore) notificacoesStore = buildNotificacoes();
  return notificacoesStore;
}

export async function marcarComoLida(id: string): Promise<void> {
  await mockDelay(100);
  const notificacao = notificacoesStore?.find((n) => n.id === id);
  if (notificacao) notificacao.lida = true;
}

export async function marcarTodasComoLidas(): Promise<void> {
  await mockDelay(150);
  notificacoesStore?.forEach((n) => (n.lida = true));
}
