"use client";

import { FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { useCanaisDivulgacao } from "@/features/jobs/hooks";
import type { JobWizardForm } from "./schema";

export function StepDivulgacao({ form }: { form: JobWizardForm }) {
  const canais = useCanaisDivulgacao();

  return (
    <section className="space-y-4 rounded-2xl border border-border/50 bg-card p-6">
      <h3 className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
        Canais de divulgação
      </h3>
      <FormField
        control={form.control}
        name="canaisDivulgacao"
        render={({ field }) => (
          <FormItem className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {canais.data?.map((canal) => {
              const checked = field.value.includes(canal);
              return (
                <label
                  key={canal}
                  className="hub-row flex cursor-pointer items-center gap-3 rounded-[5px] px-3 py-2.5"
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={(value) => {
                      field.onChange(value ? [...field.value, canal] : field.value.filter((c) => c !== canal));
                    }}
                  />
                  <span className="text-sm">{canal}</span>
                </label>
              );
            })}
            <FormMessage />
          </FormItem>
        )}
      />
    </section>
  );
}
