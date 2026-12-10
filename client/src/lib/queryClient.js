import { QueryClient } from "@tanstack/react-query";

export const queryKeys = {
  auth: {
    me: ["auth", "me"],
  },
  dashboard: {
    all: ["dashboard"],
    stats: ["dashboard", "stats"],
    patientsPerDoctor: ["dashboard", "patients-per-doctor"],
    registrations: (period) => ["dashboard", "registrations", period],
  },
  doctors: {
    all: ["doctors"],
    list: (filters) => ["doctors", "list", filters],
    detail: (id) => ["doctors", "detail", id],
    patients: (id, filters = {}) => ["doctors", "patients", id, filters],
  },
  patients: {
    all: ["patients"],
    list: (filters) => ["patients", "list", filters],
  },
};

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        gcTime: 5 * 60 * 1000,
        retry: (failureCount, error) => {
          const status = error?.response?.status;
          if (status === 401 || status === 403 || status === 404) {
            return false;
          }
          return failureCount < 1;
        },
        refetchOnWindowFocus: false,
      },
    },
  });
}
