export type Tone = "blue" | "emerald" | "amber" | "rose" | "indigo" | "neutral";

interface ToneClasses {
  dot: string;
  text: string;
  bg: string;
  border: string;
  badge: string;
}

/**
 * Mapa único de tone → classes Tailwind (tokens semânticos).
 * Usado por StatCard, StatusBadge, FitBadge e SLAIndicator para manter
 * a paleta categórica consistente em todo o app (seção 2 do design system).
 */
export const TONE_CLASSES: Record<Tone, ToneClasses> = {
  blue: {
    dot: "bg-hub-blue",
    text: "text-hub-blue",
    bg: "bg-primary/15",
    border: "border-primary/30",
    badge: "bg-primary/15 text-primary border-primary/30",
  },
  emerald: {
    dot: "bg-hub-emerald",
    text: "text-success",
    bg: "bg-success/15",
    border: "border-success/30",
    badge: "bg-success/15 text-success border-success/30",
  },
  amber: {
    dot: "bg-hub-amber",
    text: "text-warning",
    bg: "bg-warning/15",
    border: "border-warning/30",
    badge: "bg-warning/15 text-warning border-warning/30",
  },
  rose: {
    dot: "bg-hub-rose",
    text: "text-destructive",
    bg: "bg-destructive/15",
    border: "border-destructive/30",
    badge: "bg-destructive/15 text-destructive border-destructive/30",
  },
  indigo: {
    dot: "bg-hub-indigo",
    text: "text-hub-indigo",
    bg: "bg-hub-indigo/15",
    border: "border-hub-indigo/30",
    badge: "bg-hub-indigo/15 text-hub-indigo border-hub-indigo/30",
  },
  neutral: {
    dot: "bg-muted-foreground/50",
    text: "text-muted-foreground",
    bg: "bg-muted",
    border: "border-border",
    badge: "bg-muted text-muted-foreground border-border",
  },
};

export function toneClasses(tone: Tone): ToneClasses {
  return TONE_CLASSES[tone];
}
