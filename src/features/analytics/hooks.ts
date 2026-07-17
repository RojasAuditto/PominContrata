import { useQuery } from "@tanstack/react-query";
import { getCompanyOpenJobs, getHiresBySource, getRecruiterLoad, getTopCompetencias } from "./api";

export function useRecruiterLoad() {
  return useQuery({ queryKey: ["analytics", "recruiter-load"], queryFn: getRecruiterLoad });
}

export function useCompanyOpenJobs() {
  return useQuery({ queryKey: ["analytics", "company-open-jobs"], queryFn: getCompanyOpenJobs });
}

export function useTopCompetencias() {
  return useQuery({ queryKey: ["analytics", "top-competencias"], queryFn: getTopCompetencias });
}

export function useHiresBySource() {
  return useQuery({ queryKey: ["analytics", "hires-by-source"], queryFn: getHiresBySource });
}
