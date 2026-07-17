"use client";

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { TagInput } from "@/components/shared/tag-input";
import { useCompetenciasSugeridas } from "@/features/jobs/hooks";
import type { JobWizardForm } from "./schema";

export function StepCompetencias({ form }: { form: JobWizardForm }) {
  const sugeridas = useCompetenciasSugeridas();

  return (
    <section className="space-y-4 rounded-2xl border border-border/50 bg-card p-6">
      <h3 className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">Competências</h3>
      <FormField
        control={form.control}
        name="competencias"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Competências desejadas*</FormLabel>
            <FormControl>
              <TagInput
                value={field.value}
                onChange={field.onChange}
                suggestions={sugeridas.data ?? []}
                placeholder="Digite e pressione Enter para adicionar..."
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </section>
  );
}
