"use client";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import type { JobWizardForm } from "./schema";

export function StepDescricao({ form }: { form: JobWizardForm }) {
  return (
    <section className="space-y-4 rounded-2xl border border-border/50 bg-card p-6">
      <h3 className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
        Descrição da vaga
      </h3>
      <FormField
        control={form.control}
        name="descricao"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Descrição completa*</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Descreva as responsabilidades, requisitos e diferenciais da vaga..."
                className="min-h-[220px]"
                {...field}
              />
            </FormControl>
            <p className="text-[12px] text-muted-foreground">
              {field.value?.length ?? 0} caracteres — mínimo de 20.
            </p>
            <FormMessage />
          </FormItem>
        )}
      />
    </section>
  );
}
