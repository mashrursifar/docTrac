"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Activity } from "lucide-react";
import { useMe, useLogout } from "@/hooks/useAuth";
import { getApiErrorMessage } from "@/lib/utils";
import AppSidebar from "@/components/layout/AppSidebar";
import AppHeader from "@/components/layout/AppHeader";
import ErrorState from "@/components/shared/ErrorState";

export default function DashboardShell({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const { data: user, isLoading, isError, error, refetch } = useMe();
  const logoutMutation = useLogout();
  const isUnauthorized = error?.response?.status === 401;

  useEffect(() => {
    if (!isLoading && (isUnauthorized || (!isError && !user))) {
      router.replace("/login");
    }
  }, [isLoading, isError, isUnauthorized, user, router]);

  if (isLoading || (!user && !isError)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-primary text-white animate-pulse">
            <Activity className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="text-sm font-medium text-text-secondary">
            Verifying clinical session...
          </p>
        </div>
      </div>
    );
  }

  if (isError && !isUnauthorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-lg">
          <ErrorState
            title="Unable to verify your session"
            message={getApiErrorMessage(error, "Please check the API connection and try again.")}
            onRetry={() => refetch()}
          />
        </div>
      </div>
    );
  }

  if (isUnauthorized || !user) return null;

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <AppSidebar
        user={user}
        onLogout={() => logoutMutation.mutate()}
        isLoggingOut={logoutMutation.isPending}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader
          user={user}
          onOpenMobileMenu={() => setMobileOpen(true)}
          onLogout={() => logoutMutation.mutate()}
          isLoggingOut={logoutMutation.isPending}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
