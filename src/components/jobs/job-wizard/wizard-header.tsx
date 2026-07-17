import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function WizardHeader({ labels, currentStep }: { labels: string[]; currentStep: number }) {
  return (
    <ol className="hub-scroll flex items-center gap-1 overflow-x-auto pb-1">
      {labels.map((label, idx) => {
        const isDone = idx < currentStep;
        const isCurrent = idx === currentStep;
        return (
          <li key={label} className="flex shrink-0 items-center gap-1">
            <div
              className={cn(
                "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors sm:px-3",
                isCurrent && "bg-primary/15 text-primary",
                isDone && !isCurrent && "text-success",
                !isCurrent && !isDone && "text-muted-foreground"
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px]",
                  isCurrent && "border-primary bg-primary text-primary-foreground",
                  isDone && !isCurrent && "border-success bg-success text-success-foreground",
                  !isCurrent && !isDone && "border-border"
                )}
              >
                {isDone ? <Check className="h-3 w-3" strokeWidth={3} /> : idx + 1}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </div>
            {idx < labels.length - 1 && <div className="h-px w-4 shrink-0 bg-border sm:w-6" />}
          </li>
        );
      })}
    </ol>
  );
}
