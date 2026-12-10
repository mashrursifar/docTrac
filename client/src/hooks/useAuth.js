"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authService } from "@/services/authService";
import { queryKeys } from "@/lib/queryClient";
import { getApiErrorMessage } from "@/lib/utils";

export function useMe(options = {}) {
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: async () => {
      const res = await authService.getMe();
      return res.user;
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
    ...options,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      if (data?.user) {
        queryClient.setQueryData(queryKeys.auth.me, data.user);
      }
      toast.success("Welcome back to Doctor Tracker");
      router.replace("/dashboard");
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.clear();
      toast.success("Signed out successfully");
      router.replace("/login");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to sign out"));
    },
  });
}
