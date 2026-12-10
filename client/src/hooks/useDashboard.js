"use client";

import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboardService";
import { queryKeys } from "@/lib/queryClient";

export function useDashboardStats() {
  return useQuery({
    queryKey: queryKeys.dashboard.stats,
    queryFn: async () => {
      const res = await dashboardService.getStats();
      return res.data;
    },
    staleTime: 60 * 1000,
  });
}

export function usePatientsPerDoctor() {
  return useQuery({
    queryKey: queryKeys.dashboard.patientsPerDoctor,
    queryFn: async () => {
      const res = await dashboardService.getPatientsPerDoctor();
      return res.data || [];
    },
    staleTime: 60 * 1000,
  });
}

export function useRegistrationTrends(period = "week") {
  return useQuery({
    queryKey: queryKeys.dashboard.registrations(period),
    queryFn: async () => {
      const res = await dashboardService.getRegistrations(period);
      return res.data || [];
    },
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}
