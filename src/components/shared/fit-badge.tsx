import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { toneClasses, type Tone } from "@/lib/tone";

function toneForScore(score: number): Tone {
  if (score >= 80) return "emerald";
  if (score >= 60) return "blue";
  if (score >= 40) return "amber";
  return "rose";
}

interface FitBadgeProps {
  score: number;
  className?: string;
  showIcon?: boolean;
}

/** Badge de Fit IA — protagonista visual da inteligência do produto. */
export function FitBadge({ score, className, showIcon = true }: FitBadgeProps) {
  const tone = toneForScore(score);
  const classes = toneClasses(tone);

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold tabular-nums",
        classes.badge,
        className
      )}
    >
      {showIcon && <Sparkles className="h-3 w-3" strokeWidth={1.75} />}
      {score}% fit
    </span>
  );
}
