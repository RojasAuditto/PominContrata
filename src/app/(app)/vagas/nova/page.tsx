"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Loader2, PencilLine, Sparkles } from "lucide-react";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PremiumButton } from "@/components/shared/premium-button";
import { PageHeader } from "@/components/shared/page-header";
import { WizardHeader } from "@/components/jobs/job-wizard/wizard-header";
import { StepDadosGerais } from "@/components/jobs/job-wizard/step-1-dados-gerais";
import { StepDescricao } from "@/components/jobs/job-wizard/step-2-descricao";
import { StepCompetencias } from "@/components/jobs/job-wizard/step-3-competencias";
import { StepWorkflow } from "@/components/jobs/job-wizard/step-4-workflow";
import { StepAprovadores } from "@/components/jobs/job-wizard/step-5-aprovadores";
import { StepDivulgacao } from "@/components/jobs/job-wizard/step-6-divulgacao";
import { StepResumo } from "@/components/jobs/job-wizard/step-7-resumo";
import {
  JOB_WIZARD_DEFAULTS,
  jobWizardSchema,
  STEP_FIELDS,
  STEP_LABELS,
  type JobWizardValues,
} from "@/components/jobs/job-wizard/schema";
import { useCreateJob } from "@/features/jobs/hooks";
import { parseJobDescription } from "@/features/jobs/ai-parse";
import { mockDelay } from "@/lib/mock-delay";

const STEP_COMPONENTS = [
  StepDadosGerais,
  StepDescricao,
  StepCompetencias,
  StepWorkflow,
  StepAprovadores,
  StepDivulgacao,
  StepResumo,
];

export default function NovaVagaPage() {
  const router = useRouter();
  const [method, setMethod] = useState<"manual" | "ia" | null>(null);
  const [iaTexto, setIaTexto] = useState("");
  const [iaLoading, setIaLoading] = useState(false);
  const [step, setStep] = useState(0);
  const createJob = useCreateJob();

  const form = useForm<JobWizardValues>({
    resolver: zodResolver(jobWizardSchema),
    defaultValues: JOB_WIZARD_DEFAULTS,
    mode: "onChange",
  });

  const StepComponent = STEP_COMPONENTS[step];
  const isLastStep = step === STEP_LABELS.length - 1;

  async function handleNext() {
    const fields = STEP_FIELDS[step];
    const valid = fields.length === 0 || (await form.trigger(fields));
    if (valid) setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
  }

  function handleBack() {
    if (step === 0) router.push("/vagas");
    else setStep((s) => Math.max(s - 1, 0));
  }

  async function handleGenerateWithAI() {
    setIaLoading(true);
    await mockDelay(900);
    const parsed = parseJobDescription(iaTexto);
    form.reset({
      ...JOB_WIZARD_DEFAULTS,
      cargo: parsed.cargo,
      competencias: parsed.competencias,
      descricao: parsed.descricao,
      prioridade: parsed.prioridade,
    });
    setIaLoading(false);
    setStep(0);
    setMethod("manual");
    toast.success("Rascunho gerado pela IA — revise e complete os campos organizacionais.");
  }

  async function handleSubmit(values: JobWizardValues) {
    try {
      const vaga = await createJob.mutateAsync({
        cargo: values.cargo,
        empresaId: values.empresaId,
        areaId: values.areaId,
        departamentoId: values.departamentoId,
        nucleoId: values.nucleoId,
        gestorId: values.gestorId,
        recrutadorId: values.recrutadorId,
        prioridade: values.prioridade,
        slaDias: values.slaDias,
        descricao: values.descricao,
        competencias: values.competencias,
        vagasDisponiveis: values.vagasDisponiveis,
        aprovadorIds: values.aprovadorIds,
        canaisDivulgacao: values.canaisDivulgacao,
      });
      toast.success("Vaga criada e enviada para aprovação.");
      router.push(`/vagas/${vaga.id}/kanban`);
    } catch {
      toast.error("Não foi possível criar a vaga. Tente novamente.");
    }
  }

  if (method === "ia") {
    return (
      <div className="max-w-2xl space-y-6">
        <PageHeader
          title="Criar com IA"
          subtitle="Descreva a vaga em texto livre — a IA sugere cargo, competências e prioridade"
          backHref="/vagas/nova"
        />

        <section className="space-y-3 rounded-2xl border border-border/50 bg-card p-6">
          <Textarea
            value={iaTexto}
            onChange={(e) => setIaTexto(e.target.value)}
            placeholder='Ex: "Preciso de um Analista Fiscal urgente, com experiência em Lucro Real, SPED Fiscal e Power BI, para atuar na área de BPO Fiscal."'
            className="min-h-[180px]"
            disabled={iaLoading}
          />
          <p className="text-[12px] text-muted-foreground">
            A IA reconhece cargos e competências do vocabulário do Grupo Pomin e pré-preenche o assistente para você
            revisar.
          </p>
        </section>

        <div className="flex justify-between gap-2">
          <Button type="button" variant="outline" onClick={() => setMethod(null)} disabled={iaLoading}>
            Voltar
          </Button>
          <PremiumButton
            type="button"
            disabled={iaTexto.trim().length < 10 || iaLoading}
            onClick={handleGenerateWithAI}
          >
            {iaLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
            ) : (
              <Sparkles className="h-4 w-4" strokeWidth={1.75} />
            )}
            {iaLoading ? "Gerando..." : "Gerar com IA"}
          </PremiumButton>
        </div>
      </div>
    );
  }

  if (!method) {
    return (
      <div className="max-w-3xl space-y-6">
        <PageHeader title="Abrir Vaga" subtitle="Como você quer abrir esta vaga?" backHref="/vagas" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border/50 bg-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="hub-gradient flex h-10 w-10 items-center justify-center rounded-[5px] text-primary-foreground">
                <Sparkles className="h-5 w-5" strokeWidth={1.75} />
              </span>
            </div>
            <h3 className="mb-1 font-display text-base font-semibold">Criar com IA</h3>
            <p className="text-[13px] text-muted-foreground">
              Descreva a vaga em texto livre e a IA preenche cargo, competências e prioridade automaticamente.
            </p>
            <Button className="mt-4 w-full" variant="outline" onClick={() => setMethod("ia")}>
              Descrever vaga
            </Button>
          </div>

          <div className="rounded-2xl border border-border/50 bg-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-[5px] bg-primary/15 text-primary">
                <PencilLine className="h-5 w-5" strokeWidth={1.75} />
              </span>
            </div>
            <h3 className="mb-1 font-display text-base font-semibold">Criar manualmente</h3>
            <p className="text-[13px] text-muted-foreground">
              Preencha o assistente em 7 etapas com todos os dados da vaga, workflow e aprovadores.
            </p>
            <Button className="mt-4 w-full" onClick={() => setMethod("manual")}>
              Começar
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        title="Abrir Vaga"
        subtitle="Assistente de abertura de vaga em 7 etapas"
        backHref="/vagas"
      />

      <WizardHeader labels={STEP_LABELS} currentStep={step} />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <StepComponent form={form} />

          <div className="flex justify-between gap-2">
            <Button type="button" variant="outline" onClick={handleBack}>
              {step === 0 ? "Cancelar" : "Voltar"}
            </Button>
            {isLastStep ? (
              <PremiumButton type="submit" disabled={createJob.isPending}>
                {createJob.isPending && <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />}
                Criar vaga
              </PremiumButton>
            ) : (
              <Button type="button" onClick={handleNext}>
                Próxima etapa
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
