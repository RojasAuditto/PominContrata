import { useQuery } from "@tanstack/react-query";
import {
  getBottlenecks,
  getDashboardKpis,
  getFunnelData,
  getHiresOverTime,
  getSlaData,
  getSourceData,
  getStageTimeData,
  type HiresGranularity,
} from "./api";

export function useDashboardKpis() {
  return useQuery({ queryKey: ["dashboard", "kpis"], queryFn: getDashboardKpis });
}

export function useFunnelData() {
  return useQuery({ queryKey: ["dashboard", "funnel"], queryFn: getFunnelData });
}

export function useSlaData() {
  return useQuery({ queryKey: ["dashboard", "sla"], queryFn: getSlaData });
}

export function useSourceData() {
  return useQuery({ queryKey: ["dashboard", "source"], queryFn: getSourceData });
}

export function useHiresOverTime(granularity: HiresGranularity = "mensal") {
  return useQuery({
    queryKey: ["dashboard", "hires", granularity],
    queryFn: () => getHiresOverTime(granularity),
  });
}

export function useStageTimeData() {
  return useQuery({ queryKey: ["dashboard", "stage-time"], queryFn: getStageTimeData });
}

export function useBottlenecks() {
  return useQuery({ queryKey: ["dashboard", "bottlenecks"], queryFn: getBottlenecks });
}
