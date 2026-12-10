import api from "@/lib/api";

export const doctorService = {
  getDoctors: async (params = {}) => {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== "" && v !== undefined && v !== null)
    );
    const { data } = await api.get("/doctors", { params: cleanParams });
    return data;
  },

  getDoctorById: async (id) => {
    const { data } = await api.get(`/doctors/${id}`);
    return data;
  },

  getDoctorPatients: async (id, params = {}) => {
    const { data } = await api.get(`/doctors/${id}/patients`, { params });
    return data;
  },

  createDoctor: async (payload) => {
    const { data } = await api.post("/doctors", payload);
    return data;
  },

  updateDoctor: async ({ id, ...payload }) => {
    const { data } = await api.put(`/doctors/${id}`, payload);
    return data;
  },

  deleteDoctor: async (id) => {
    const { data } = await api.delete(`/doctors/${id}`);
    return data;
  },
};
