import api from "@/lib/api";

export const patientService = {
  getPatients: async (params = {}) => {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== "" && v !== undefined && v !== null)
    );
    const { data } = await api.get("/patients", { params: cleanParams });
    return data;
  },

  createPatient: async (payload) => {
    const { data } = await api.post("/patients", payload);
    return data;
  },

  updatePatient: async ({ id, ...payload }) => {
    const { data } = await api.put(`/patients/${id}`, payload);
    return data;
  },

  deletePatient: async (id) => {
    const { data } = await api.delete(`/patients/${id}`);
    return data;
  },
};
