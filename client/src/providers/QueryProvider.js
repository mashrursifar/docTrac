"use client";

import { useState, useEffect, useRef } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createQueryClient, queryKeys } from "@/lib/queryClient";
import { setUnauthorizedHandler } from "@/lib/api";
import { authService } from "@/services/authService";

export default function QueryProvider({ children }) {
  const [queryClient] = useState(() => createQueryClient());
  const logoutRequestStarted = useRef(false);
  const router = useRouter();

  useEffect(() => {
    setUnauthorizedHandler(() => {
      if (!logoutRequestStarted.current) {
        logoutRequestStarted.current = true;
        authService
          .logout()
          .catch(() => {})
          .finally(() => {
            logoutRequestStarted.current = false;
          });
      }
      queryClient.setQueryData(queryKeys.auth.me, null);
      queryClient.clear();
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        toast.error("Your session has expired. Please sign in again.");
        router.replace("/login");
      }
    });

    return () => setUnauthorizedHandler(null);
  }, [queryClient, router]);

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
