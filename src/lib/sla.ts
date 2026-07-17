import type { SlaStatus } from "@/types/entities";
import { daysSince } from "./format";

export function computeSlaStatus(referenceDateIso: string, slaDias: number): SlaStatus {
  const dias = daysSince(referenceDateIso);
  if (dias > slaDias) return "atrasado";
  if (dias > slaDias * 0.7) return "atencao";
  return "no_prazo";
}
