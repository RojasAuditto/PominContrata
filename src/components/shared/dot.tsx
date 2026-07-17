import { cn } from "@/lib/utils";
import { toneClasses, type Tone } from "@/lib/tone";

export function Dot({ tone, className }: { tone: Tone; className?: string }) {
  return <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", toneClasses(tone).dot, className)} />;
}
