import { Suspense } from "react";
import { Activity } from "lucide-react";
import DashboardShell from "@/components/layout/DashboardShell";

export default function DashboardLayout({ children }) {
  return (
    <Suspense
      fallback={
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
      }
    >
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
