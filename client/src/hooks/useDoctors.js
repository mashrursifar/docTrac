"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { doctorService } from "@/services/doctorService";
import { queryKeys } from "@/lib/queryClient";
import { getApiErrorMessage } from "@/lib/utils";

export function useDoctors(filters = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.doctors.list(filters),
    queryFn: () => doctorService.getDoctors(filters),
    placeholderData: keepPreviousData,
    ...options,
  });
}

export function useDoctor(id) {
  return useQuery({
    queryKey: queryKeys.doctors.detail(id),
    queryFn: async () => {
      const res = await doctorService.getDoctorById(id);
      return res.data;
    },
    enabled: Boolean(id),
  });
}

export function useDoctorPatients(id, filters = {}) {
  return useQuery({
    queryKey: queryKeys.doctors.patients(id, filters),
    queryFn: () => doctorService.getDoctorPatients(id, filters),
    enabled: Boolean(id),
  });
}

export function useCreateDoctor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: doctorService.createDoctor,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
      toast.success(res?.message || "Doctor added successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to add doctor"));
    },
  });
}

export function useUpdateDoctor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: doctorService.updateDoctor,
    onSuccess: (res, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.all });
      if (variables?.id) {
        queryClient.invalidateQueries({
          queryKey: queryKeys.doctors.detail(variables.id),
        });
        queryClient.invalidateQueries({
          queryKey: queryKeys.doctors.patients(variables.id),
        });
      }
      queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
      toast.success(res?.message || "Doctor updated successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to update doctor"));
    },
  });
}

export function useDeleteDoctor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: doctorService.deleteDoctor,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
      toast.success(res?.message || "Doctor deleted successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to delete doctor"));
    },
  });
}
