import type { UseFormReturn } from "react-hook-form";
import { z } from "zod";

export const jobWizardSchema = z.object({
  cargo: z.string().min(2, "Informe o cargo"),
  empresaId: z.string().min(1, "Selecione a empresa"),
  areaId: z.string().min(1, "Selecione a área"),
  departamentoId: z.string().min(1, "Selecione o departamento"),
  nucleoId: z.string().min(1, "Selecione o núcleo"),
  gestorId: z.string().min(1, "Selecione o gestor"),
  recrutadorId: z.string().min(1, "Selecione o recrutador"),
  prioridade: z.enum(["baixa", "media", "alta", "urgente"]),
  vagasDisponiveis: z.number().min(1, "Informe ao menos 1 vaga"),
  slaDias: z.number().min(1, "Informe o SLA em dias"),
  descricao: z.string().min(20, "Descreva a vaga com mais detalhes (mín. 20 caracteres)"),
  competencias: z.array(z.string()).min(1, "Adicione ao menos uma competência"),
  workflow: z
    .array(z.object({ key: z.string(), label: z.string(), slaDias: z.number().min(1) }))
    .min(1),
  aprovadorIds: z.array(z.string()).min(1, "Selecione ao menos um aprovador"),
  canaisDivulgacao: z.array(z.string()).min(1, "Selecione ao menos um canal"),
});

export type JobWizardValues = z.infer<typeof jobWizardSchema>;

export type JobWizardForm = UseFormReturn<JobWizardValues>;

export const STEP_LABELS = [
  "Dados gerais",
  "Descrição",
  "Competências",
  "Workflow",
  "Aprovadores",
  "Divulgação",
  "Resumo",
];

export const STEP_FIELDS: Array<(keyof JobWizardValues)[]> = [
  ["cargo", "empresaId", "areaId", "departamentoId", "nucleoId", "gestorId", "recrutadorId", "prioridade", "vagasDisponiveis", "slaDias"],
  ["descricao"],
  ["competencias"],
  ["workflow"],
  ["aprovadorIds"],
  ["canaisDivulgacao"],
  [],
];

export const JOB_WIZARD_DEFAULTS: JobWizardValues = {
  cargo: "",
  empresaId: "",
  areaId: "",
  departamentoId: "",
  nucleoId: "",
  gestorId: "",
  recrutadorId: "",
  prioridade: "media",
  vagasDisponiveis: 1,
  slaDias: 30,
  descricao: "",
  competencias: [],
  workflow: [],
  aprovadorIds: [],
  canaisDivulgacao: [],
};
