import { fakerPT_BR as faker } from "@faker-js/faker";
import type {
  Arquivo,
  Candidato,
  ChecklistItem,
  Comentario,
  Departamento,
  Empresa,
  Entrevista,
  Area,
  Nucleo,
  Origem,
  PapelUsuario,
  TimelineEvento,
  Usuario,
  Vaga,
  WorkflowStage,
  WorkflowStageKey,
} from "@/types/entities";

faker.seed(4200);

export const WORKFLOW_STAGES: WorkflowStage[] = [
  { key: "novos", label: "Novos", slaDias: 2 },
  { key: "triagem", label: "Triagem", slaDias: 3 },
  { key: "entrevista_rh", label: "Entrevista RH", slaDias: 4 },
  { key: "entrevista_gestor", label: "Entrevista Gestor", slaDias: 5 },
  { key: "oferta", label: "Oferta", slaDias: 3 },
  { key: "contratacao", label: "Contratação", slaDias: 2 },
];

export const CARGOS = [
  "Analista Fiscal",
  "Analista Contábil",
  "Analista de Departamento Pessoal",
  "Analista de Folha de Pagamento",
  "Coordenador de RH",
  "Analista de Recrutamento e Seleção",
  "Assistente Administrativo",
  "Analista Financeiro",
  "Analista de Controladoria",
  "Auxiliar Fiscal",
  "Especialista em Power BI",
  "Analista de BPO Fiscal",
  "Consultor Tributário",
  "Analista de Faturamento",
  "Supervisor de Contas a Pagar",
  "Analista de Auditoria Interna",
];

export const COMPETENCIAS_POOL = [
  "Lucro Real",
  "Lucro Presumido",
  "Power BI",
  "SPED Fiscal",
  "eSocial",
  "Excel Avançado",
  "SAP",
  "Protheus",
  "Conciliação Bancária",
  "Departamento Pessoal",
  "Rotinas Trabalhistas",
  "Gestão de Equipes",
  "Comunicação",
  "Negociação",
  "Legislação Tributária",
  "Contas a Pagar",
  "Contas a Receber",
  "Fechamento Contábil",
];

const ORIGENS: Origem[] = ["linkedin", "indicacao", "banco_talentos", "site_carreiras", "outros"];

export const CANAIS_DIVULGACAO = ["LinkedIn", "Site de Carreiras", "Indicação Interna", "Gupy", "InfoJobs"];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomItems<T>(arr: T[], count: number): T[] {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, count);
}

function daysAgoISO(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

// ---------------------------------------------------------------------------
// Empresas / hierarquia organizacional
// ---------------------------------------------------------------------------

export const empresas: Empresa[] = [
  { id: "emp-1", nome: "Grupo Pomin Holding", sigla: "GPH" },
  { id: "emp-2", nome: "Pomin BPO Fiscal", sigla: "PBF" },
  { id: "emp-3", nome: "Pomin Contabilidade", sigla: "PCT" },
  { id: "emp-4", nome: "Pomin Departamento Pessoal", sigla: "PDP" },
  { id: "emp-5", nome: "Pomin Consultoria Tributária", sigla: "PCTB" },
  { id: "emp-6", nome: "Pomin Auditoria", sigla: "PAU" },
];

const AREA_NOMES = ["Fiscal", "Contábil", "Departamento Pessoal", "Financeiro", "Comercial", "Tecnologia"];
export const areas: Area[] = empresas.flatMap((empresa, empresaIdx) =>
  AREA_NOMES.slice(0, 3 + (empresaIdx % 3)).map((nome, idx) => ({
    id: `area-${empresa.id}-${idx}`,
    nome,
    empresaId: empresa.id,
  }))
);

const DEPARTAMENTO_NOMES = ["Operações", "Atendimento", "Qualidade", "Projetos"];
export const departamentos: Departamento[] = areas.flatMap((area, areaIdx) =>
  DEPARTAMENTO_NOMES.slice(0, 2 + (areaIdx % 2)).map((nome, idx) => ({
    id: `dep-${area.id}-${idx}`,
    nome,
    areaId: area.id,
  }))
);

const NUCLEO_NOMES = ["Núcleo A", "Núcleo B", "Núcleo C"];
export const nucleos: Nucleo[] = departamentos.flatMap((departamento, depIdx) =>
  NUCLEO_NOMES.slice(0, 1 + (depIdx % 3)).map((nome, idx) => ({
    id: `nuc-${departamento.id}-${idx}`,
    nome,
    departamentoId: departamento.id,
  }))
);

// ---------------------------------------------------------------------------
// Usuários (gestores, recrutadores, aprovadores)
// ---------------------------------------------------------------------------

function buildUsuario(papel: PapelUsuario, cargo: string): Usuario {
  const nome = faker.person.fullName();
  return {
    id: faker.string.uuid(),
    nome,
    email: faker.internet.email({ firstName: nome.split(" ")[0] }).toLowerCase(),
    cargo,
    papel,
  };
}

/** Usuário logado (mock) — usado pelo shell e pelas telas "Minhas Vagas"/"Meus Candidatos". */
export const CURRENT_USER: Usuario = {
  id: "current-user",
  nome: "Bruno Bernardi",
  email: "bruno.bernardi@grupopomin.com.br",
  cargo: "Head de Recrutamento",
  papel: "recrutador",
};

export const gestores: Usuario[] = Array.from({ length: 14 }, () => buildUsuario("gestor", "Gestor de Área"));
export const recrutadores: Usuario[] = [
  CURRENT_USER,
  ...Array.from({ length: 6 }, () => buildUsuario("recrutador", "Analista de R&S")),
];
export const aprovadores: Usuario[] = Array.from({ length: 8 }, () =>
  buildUsuario("aprovador", "Diretor(a)")
);
export const usuarios: Usuario[] = [...gestores, ...recrutadores, ...aprovadores];

export function getUsuario(id: string): Usuario | undefined {
  return usuarios.find((u) => u.id === id);
}

// ---------------------------------------------------------------------------
// Vagas
// ---------------------------------------------------------------------------

const JOB_STATUS_WEIGHTS: Array<[Vaga["status"], number]> = [
  ["aberta", 8],
  ["aprovada", 5],
  ["recusada", 2],
  ["em_triagem", 9],
  ["entrevistas", 8],
  ["fechamento", 5],
  ["onboarding", 5],
  ["declinada", 2],
];

function weightedJobStatus(): Vaga["status"] {
  const total = JOB_STATUS_WEIGHTS.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = Math.random() * total;
  for (const [status, weight] of JOB_STATUS_WEIGHTS) {
    if (roll < weight) return status;
    roll -= weight;
  }
  return "em_triagem";
}

function buildVaga(index: number): Vaga {
  const empresa = randomItem(empresas);
  const empresaAreas = areas.filter((a) => a.empresaId === empresa.id);
  const area = randomItem(empresaAreas);
  const areaDepartamentos = departamentos.filter((d) => d.areaId === area.id);
  const departamento = randomItem(areaDepartamentos);
  const departamentoNucleos = nucleos.filter((n) => n.departamentoId === departamento.id);
  const nucleo = randomItem(departamentoNucleos);
  const status = weightedJobStatus();
  const prioridade = randomItem<Vaga["prioridade"]>(["baixa", "media", "alta", "urgente"]);

  return {
    id: `vaga-${index}`,
    cargo: randomItem(CARGOS),
    empresaId: empresa.id,
    areaId: area.id,
    departamentoId: departamento.id,
    nucleoId: nucleo.id,
    gestorId: randomItem(gestores).id,
    recrutadorId: randomItem(recrutadores).id,
    status,
    prioridade,
    slaDias: 25 + Math.floor(Math.random() * 25),
    dataAbertura: daysAgoISO(Math.floor(Math.random() * 40)),
    descricao: faker.lorem.paragraphs(2),
    competencias: randomItems(COMPETENCIAS_POOL, 4 + Math.floor(Math.random() * 3)),
    vagasDisponiveis: 1 + Math.floor(Math.random() * 3),
    workflow: WORKFLOW_STAGES,
    aprovadores: randomItems(aprovadores, 2).map((aprovador) => ({
      usuarioId: aprovador.id,
      status: status === "aberta" ? "pendente" : status === "recusada" ? "rejeitado" : "aprovado",
      decididoEm: status === "aberta" ? undefined : daysAgoISO(Math.floor(Math.random() * 30)),
    })),
    canaisDivulgacao: randomItems(CANAIS_DIVULGACAO, 2),
  };
}

export const vagas: Vaga[] = Array.from({ length: 42 }, (_, i) => buildVaga(i));

// Atribui algumas vagas ao usuário logado (mock), para "Minhas Vagas"/"Meus Candidatos".
for (const vaga of vagas.slice(0, 7)) {
  vaga.recrutadorId = CURRENT_USER.id;
}

export function getVaga(id: string): Vaga | undefined {
  return vagas.find((v) => v.id === id);
}

// ---------------------------------------------------------------------------
// Candidatos
// ---------------------------------------------------------------------------

const SUBETAPAS: Record<WorkflowStageKey, string[]> = {
  novos: ["Currículo recebido", "Aguardando triagem"],
  triagem: ["Análise de currículo", "Validação de requisitos"],
  entrevista_rh: ["Agendamento", "Entrevista realizada", "Aguardando feedback"],
  entrevista_gestor: ["Agendamento", "Entrevista realizada", "Aguardando decisão"],
  oferta: ["Proposta em elaboração", "Proposta enviada", "Aguardando aceite"],
  contratacao: ["Documentação", "Exames admissionais", "Onboarding agendado"],
};

function buildPerfilDISC(): Candidato["analiseIA"]["perfilDISC"] {
  const raw = { D: Math.random(), I: Math.random(), S: Math.random(), C: Math.random() };
  const total = raw.D + raw.I + raw.S + raw.C;
  const normalized = {
    d: Math.round((raw.D / total) * 100),
    i: Math.round((raw.I / total) * 100),
    s: Math.round((raw.S / total) * 100),
    c: Math.round((raw.C / total) * 100),
  };
  const predominante = (Object.entries(raw).sort((a, b) => b[1] - a[1])[0][0]) as "D" | "I" | "S" | "C";
  return { ...normalized, predominante };
}

function buildAnaliseIA(cargo: string, competencias: string[]): Candidato["analiseIA"] {
  const fitScore = 45 + Math.floor(Math.random() * 55);
  return {
    fitScore,
    resumoExecutivo: `Profissional com sólida experiência em ${competencias.slice(0, 2).join(" e ")}, aderente ao perfil de ${cargo}. Histórico consistente e boa comunicação em entrevistas anteriores.`,
    competenciasIdentificadas: competencias,
    pontosFortes: randomItems(
      ["Comunicação clara", "Alta produtividade", "Visão analítica", "Proatividade", "Liderança", "Atenção a detalhes"],
      3
    ),
    riscos: randomItems(
      ["Pretensão salarial acima da faixa", "Pouca experiência em gestão de equipe", "Disponibilidade de horário limitada", "Mudança recente de área"],
      1 + Math.floor(Math.random() * 2)
    ),
    recomendacao:
      fitScore >= 80
        ? "Avançar imediatamente para entrevista com o gestor."
        : fitScore >= 60
          ? "Recomendado para entrevista de triagem com RH."
          : "Manter em banco de talentos para futuras vagas.",
    perfilDISC: buildPerfilDISC(),
  };
}

function buildChecklist(etapa: WorkflowStageKey): ChecklistItem[] {
  const stageIndex = WORKFLOW_STAGES.findIndex((s) => s.key === etapa);
  return WORKFLOW_STAGES.filter((_, idx) => idx <= stageIndex).map((stage) => ({
    id: faker.string.uuid(),
    label: `Concluir etapa: ${stage.label}`,
    concluido: WORKFLOW_STAGES.findIndex((s) => s.key === stage.key) < stageIndex,
  }));
}

function buildComentarios(): Comentario[] {
  const count = Math.floor(Math.random() * 3);
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    autorId: randomItem(recrutadores).id,
    texto: faker.lorem.sentence(),
    criadoEm: daysAgoISO(Math.floor(Math.random() * 20)),
  }));
}

function buildArquivos(): Arquivo[] {
  return [
    {
      id: faker.string.uuid(),
      nome: "Curriculo.pdf",
      tipo: "pdf",
      tamanhoKb: 200 + Math.floor(Math.random() * 400),
      enviadoEm: daysAgoISO(Math.floor(Math.random() * 30)),
    },
  ];
}

function buildEntrevistas(etapa: WorkflowStageKey): Entrevista[] {
  const stageIndex = WORKFLOW_STAGES.findIndex((s) => s.key === etapa);
  const entrevistas: Entrevista[] = [];
  if (stageIndex >= WORKFLOW_STAGES.findIndex((s) => s.key === "entrevista_rh")) {
    entrevistas.push({
      id: faker.string.uuid(),
      tipo: "rh",
      data: daysAgoISO(Math.floor(Math.random() * 15)),
      entrevistadorId: randomItem(recrutadores).id,
      status: "realizada",
      notas: faker.lorem.sentence(),
    });
  }
  if (stageIndex >= WORKFLOW_STAGES.findIndex((s) => s.key === "entrevista_gestor")) {
    entrevistas.push({
      id: faker.string.uuid(),
      tipo: "gestor",
      data: daysAgoISO(Math.floor(Math.random() * 10)),
      entrevistadorId: randomItem(gestores).id,
      status: "realizada",
      notas: faker.lorem.sentence(),
    });
  }
  return entrevistas;
}

function buildTimeline(etapa: WorkflowStageKey, entradaEtapaEm: string): TimelineEvento[] {
  const stageIndex = WORKFLOW_STAGES.findIndex((s) => s.key === etapa);
  const events: TimelineEvento[] = WORKFLOW_STAGES.filter((_, idx) => idx <= stageIndex).map((stage, idx) => ({
    id: faker.string.uuid(),
    tipo: "mudanca_etapa",
    descricao: `Candidato avançou para ${stage.label}`,
    data: daysAgoISO((stageIndex - idx + 1) * 3),
  }));
  events.push({
    id: faker.string.uuid(),
    tipo: "entrada_etapa_atual",
    descricao: `Aguardando ação na etapa atual`,
    data: entradaEtapaEm,
  });
  return events;
}

function slaStatusFor(entradaEtapaEm: string, slaDias: number): Candidato["slaStatus"] {
  const diasParado = Math.floor((Date.now() - new Date(entradaEtapaEm).getTime()) / (1000 * 60 * 60 * 24));
  if (diasParado > slaDias) return "atrasado";
  if (diasParado > slaDias * 0.7) return "atencao";
  return "no_prazo";
}

function buildCandidato(vaga: Vaga, index: number): Candidato {
  const etapa = randomItem(WORKFLOW_STAGES).key;
  const stage = WORKFLOW_STAGES.find((s) => s.key === etapa)!;
  const entradaEtapaEm = daysAgoISO(Math.floor(Math.random() * stage.slaDias * 1.3));
  const nome = faker.person.fullName();
  const competencias = randomItems(vaga.competencias, Math.min(3, vaga.competencias.length));

  return {
    id: `cand-${vaga.id}-${index}`,
    nome,
    cargoPretendido: vaga.cargo,
    vagaId: vaga.id,
    etapa,
    subetapa: randomItem(SUBETAPAS[etapa]),
    origem: randomItem(ORIGENS),
    responsavelId: vaga.recrutadorId,
    entradaEtapaEm,
    slaStatus: slaStatusFor(entradaEtapaEm, stage.slaDias),
    statusFinal: etapa === "contratacao" && Math.random() > 0.6 ? "contratado" : "ativo",
    telefone: faker.phone.number(),
    email: faker.internet.email({ firstName: nome.split(" ")[0] }).toLowerCase(),
    formacao: randomItem(["Ciências Contábeis", "Administração", "Gestão de RH", "Economia", "Direito"]),
    empresasAnteriores: randomItems(
      ["Ambev", "Localiza", "Magazine Luiza", "Grupo Boticário", "Vale", "Itaú", "BPO Fiscal Ltda"],
      2
    ),
    idiomas: randomItems(["Inglês intermediário", "Inglês avançado", "Espanhol básico"], 1),
    certificacoes: randomItems(["MBA em Gestão Tributária", "Certificação SAP FI", "Excel Avançado - FGV"], 1),
    analiseIA: buildAnaliseIA(vaga.cargo, competencias),
    checklist: buildChecklist(etapa),
    comentarios: buildComentarios(),
    arquivos: buildArquivos(),
    entrevistas: buildEntrevistas(etapa),
    timeline: buildTimeline(etapa, entradaEtapaEm),
  };
}

function buildCandidatosStore(): Candidato[] {
  const activeJobs = vagas.filter((v) => v.status === "em_triagem" || v.status === "entrevistas" || v.status === "fechamento");
  const pool = activeJobs.length > 0 ? activeJobs : vagas;
  return Array.from({ length: 300 }, (_, i) => buildCandidato(randomItem(pool), i));
}

export const candidatos: Candidato[] = buildCandidatosStore();

export function getCandidato(id: string): Candidato | undefined {
  return candidatos.find((c) => c.id === id);
}

// ---------------------------------------------------------------------------
// Caixa de Entrada (currículos recebidos, ainda não triados)
// ---------------------------------------------------------------------------

export type CurriculoStatus = "novo" | "triado" | "descartado";

export interface CurriculoRecebido {
  id: string;
  nome: string;
  cargoPretendido: string;
  origem: Origem;
  recebidoEm: string;
  status: CurriculoStatus;
  vagaSugeridaId?: string;
  fitSugerido: number;
}

function buildCurriculoRecebido(index: number): CurriculoRecebido {
  const nome = faker.person.fullName();
  const cargoPretendido = randomItem(CARGOS);
  const vagasCompatíveis = vagas.filter(
    (v) => v.cargo === cargoPretendido && (v.status === "em_triagem" || v.status === "aberta" || v.status === "aprovada")
  );
  const vagaSugerida = vagasCompatíveis.length > 0 ? randomItem(vagasCompatíveis) : undefined;

  return {
    id: `curriculo-${index}`,
    nome,
    cargoPretendido,
    origem: randomItem(ORIGENS),
    recebidoEm: daysAgoISO(Math.floor(Math.random() * 10)),
    status: Math.random() > 0.75 ? randomItem<CurriculoStatus>(["triado", "descartado"]) : "novo",
    vagaSugeridaId: vagaSugerida?.id,
    fitSugerido: 40 + Math.floor(Math.random() * 55),
  };
}

export const curriculosRecebidos: CurriculoRecebido[] = Array.from({ length: 18 }, (_, i) =>
  buildCurriculoRecebido(i)
);

/** Transforma um currículo da Caixa de Entrada em um Candidato real, na etapa "Novos" do Kanban da vaga escolhida. */
export function criarCandidatoDeTriagem(curriculo: CurriculoRecebido, vaga: Vaga): Candidato {
  const etapa: WorkflowStageKey = "novos";
  const entradaEtapaEm = new Date().toISOString();
  const competencias = randomItems(vaga.competencias, Math.min(3, vaga.competencias.length));

  const candidato: Candidato = {
    id: `cand-triagem-${curriculo.id}`,
    nome: curriculo.nome,
    cargoPretendido: vaga.cargo,
    vagaId: vaga.id,
    etapa,
    subetapa: randomItem(SUBETAPAS[etapa]),
    origem: curriculo.origem,
    responsavelId: vaga.recrutadorId,
    entradaEtapaEm,
    slaStatus: "no_prazo",
    statusFinal: "ativo",
    telefone: faker.phone.number(),
    email: faker.internet.email({ firstName: curriculo.nome.split(" ")[0] }).toLowerCase(),
    formacao: randomItem(["Ciências Contábeis", "Administração", "Gestão de RH", "Economia", "Direito"]),
    empresasAnteriores: randomItems(["Ambev", "Localiza", "Magazine Luiza", "Grupo Boticário", "Vale", "Itaú"], 2),
    idiomas: randomItems(["Inglês intermediário", "Inglês avançado", "Espanhol básico"], 1),
    certificacoes: [],
    analiseIA: buildAnaliseIA(vaga.cargo, competencias),
    checklist: buildChecklist(etapa),
    comentarios: [],
    arquivos: buildArquivos(),
    entrevistas: [],
    timeline: [
      {
        id: faker.string.uuid(),
        tipo: "triagem",
        descricao: "Candidato triado a partir da Caixa de Entrada",
        data: entradaEtapaEm,
      },
    ],
  };

  candidatos.unshift(candidato);
  curriculo.status = "triado";
  return candidato;
}

export function descartarCurriculo(curriculo: CurriculoRecebido): void {
  curriculo.status = "descartado";
}
