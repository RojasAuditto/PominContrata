export type UUID = string;

export interface Empresa {
  id: UUID;
  nome: string;
  sigla: string;
}

export interface Area {
  id: UUID;
  nome: string;
  empresaId: UUID;
}

export interface Departamento {
  id: UUID;
  nome: string;
  areaId: UUID;
}

export interface Nucleo {
  id: UUID;
  nome: string;
  departamentoId: UUID;
}

export type PapelUsuario = "gestor" | "recrutador" | "aprovador" | "admin";

export interface Usuario {
  id: UUID;
  nome: string;
  email: string;
  cargo: string;
  papel: PapelUsuario;
  avatarUrl?: string;
}

export type JobPriority = "baixa" | "media" | "alta" | "urgente";

export type JobStatus =
  | "aberta"
  | "aprovada"
  | "recusada"
  | "em_triagem"
  | "entrevistas"
  | "fechamento"
  | "onboarding"
  | "declinada";

export type WorkflowStageKey =
  | "novos"
  | "triagem"
  | "entrevista_rh"
  | "entrevista_gestor"
  | "oferta"
  | "contratacao";

export interface WorkflowStage {
  key: WorkflowStageKey;
  label: string;
  slaDias: number;
}

export interface Aprovador {
  usuarioId: UUID;
  status: "pendente" | "aprovado" | "rejeitado";
  decididoEm?: string;
  comentario?: string;
}

export interface Vaga {
  id: UUID;
  cargo: string;
  empresaId: UUID;
  areaId: UUID;
  departamentoId: UUID;
  nucleoId: UUID;
  gestorId: UUID;
  recrutadorId: UUID;
  status: JobStatus;
  prioridade: JobPriority;
  slaDias: number;
  dataAbertura: string;
  descricao: string;
  competencias: string[];
  vagasDisponiveis: number;
  workflow: WorkflowStage[];
  aprovadores: Aprovador[];
  canaisDivulgacao: string[];
}

export type Origem = "linkedin" | "indicacao" | "banco_talentos" | "site_carreiras" | "outros";

export type SlaStatus = "no_prazo" | "atencao" | "atrasado";

export interface PerfilDISC {
  d: number;
  i: number;
  s: number;
  c: number;
  predominante: "D" | "I" | "S" | "C";
}

export interface AnaliseIA {
  fitScore: number;
  resumoExecutivo: string;
  competenciasIdentificadas: string[];
  pontosFortes: string[];
  riscos: string[];
  recomendacao: string;
  perfilDISC: PerfilDISC;
}

export interface ChecklistItem {
  id: UUID;
  label: string;
  concluido: boolean;
}

export interface Comentario {
  id: UUID;
  autorId: UUID;
  texto: string;
  criadoEm: string;
}

export interface Arquivo {
  id: UUID;
  nome: string;
  tipo: string;
  tamanhoKb: number;
  enviadoEm: string;
}

export interface Entrevista {
  id: UUID;
  tipo: "rh" | "gestor" | "tecnica";
  data: string;
  entrevistadorId: UUID;
  status: "agendada" | "realizada" | "cancelada";
  notas?: string;
}

export interface TimelineEvento {
  id: UUID;
  tipo: string;
  descricao: string;
  data: string;
  autorId?: UUID;
}

export type CandidatoStatusFinal = "ativo" | "contratado" | "banco_talentos" | "reprovado" | "desistiu";

export interface Candidato {
  id: UUID;
  nome: string;
  avatarUrl?: string;
  cargoPretendido: string;
  vagaId: UUID;
  etapa: WorkflowStageKey;
  subetapa: string;
  origem: Origem;
  responsavelId: UUID;
  entradaEtapaEm: string;
  slaStatus: SlaStatus;
  statusFinal: CandidatoStatusFinal;
  telefone: string;
  email: string;
  formacao: string;
  empresasAnteriores: string[];
  idiomas: string[];
  certificacoes: string[];
  analiseIA: AnaliseIA;
  checklist: ChecklistItem[];
  comentarios: Comentario[];
  arquivos: Arquivo[];
  entrevistas: Entrevista[];
  timeline: TimelineEvento[];
}
