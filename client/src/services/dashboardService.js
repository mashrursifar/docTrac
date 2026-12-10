import api from "@/lib/api";

export const dashboardService = {
  getStats: async () => {
    const { data } = await api.get("/dashboard/stats");
    return data;
  },

  getPatientsPerDoctor: async () => {
    const { data } = await api.get("/dashboard/patients-per-doctor");
    return data;
  },

  getRegistrations: async (period = "week") => {
    const { data } = await api.get("/dashboard/registrations", {
      params: { period },
    });
    return data;
  },
};
