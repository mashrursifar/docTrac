"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { patientService } from "@/services/patientService";
import { queryKeys } from "@/lib/queryClient";
import { getApiErrorMessage } from "@/lib/utils";

export function usePatients(filters = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.patients.list(filters),
    queryFn: () => patientService.getPatients(filters),
    placeholderData: keepPreviousData,
    ...options,
  });
}

export function useCreatePatient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: patientService.createPatient,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
      toast.success(res?.message || "Patient registered successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to register patient"));
    },
  });
}

export function useUpdatePatient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: patientService.updatePatient,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
      toast.success(res?.message || "Patient updated successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to update patient"));
    },
  });
}

export function useDeletePatient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: patientService.deletePatient,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.doctors.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
      toast.success(res?.message || "Patient removed successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to delete patient"));
    },
  });
}
