"use client";

import { FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { UserAvatar } from "@/components/shared/user-avatar";
import { useAprovadores } from "@/features/jobs/hooks";
import type { JobWizardForm } from "./schema";

export function StepAprovadores({ form }: { form: JobWizardForm }) {
  const aprovadores = useAprovadores();

  return (
    <section className="space-y-4 rounded-2xl border border-border/50 bg-card p-6">
      <h3 className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
        Aprovadores do workflow
      </h3>
      <FormField
        control={form.control}
        name="aprovadorIds"
        render={({ field }) => (
          <FormItem className="space-y-2">
            {aprovadores.data?.map((aprovador) => {
              const checked = field.value.includes(aprovador.id);
              return (
                <label
                  key={aprovador.id}
                  className="hub-row flex cursor-pointer items-center gap-3 rounded-[5px] px-3 py-2.5"
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={(value) => {
                      field.onChange(
                        value ? [...field.value, aprovador.id] : field.value.filter((id) => id !== aprovador.id)
                      );
                    }}
                  />
                  <UserAvatar name={aprovador.nome} size={28} />
                  <div className="min-w-0">
                    <p className="truncate text-sm">{aprovador.nome}</p>
                    <p className="truncate text-[12px] text-muted-foreground">{aprovador.cargo}</p>
                  </div>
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
