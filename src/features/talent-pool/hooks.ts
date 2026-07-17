import { useQuery } from "@tanstack/react-query";
import { searchTalentPool } from "./api";

export function useTalentSearch(query: string) {
  return useQuery({
    queryKey: ["talent-pool", "search", query],
    queryFn: () => searchTalentPool(query),
  });
}
