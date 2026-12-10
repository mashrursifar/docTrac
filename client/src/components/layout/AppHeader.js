"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ChevronRight, LogOut } from "lucide-react";
import { getInitials } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

function getHeaderMeta(pathname) {
  if (pathname === "/dashboard") {
    return {
      title: "Dashboard",
      breadcrumbs: [{ label: "Dashboard" }],
    };
  }
  if (pathname === "/doctors") {
    return {
      title: "Doctors",
      breadcrumbs: [{ label: "Dashboard", href: "/dashboard" }, { label: "Doctors" }],
    };
  }
  if (pathname.startsWith("/doctors/")) {
    return {
      title: "Doctor Profile",
      breadcrumbs: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Doctors", href: "/doctors" },
        { label: "Details" },
      ],
    };
  }
  if (pathname === "/patients") {
    return {
      title: "Patients",
      breadcrumbs: [{ label: "Dashboard", href: "/dashboard" }, { label: "Patients" }],
    };
  }
  return {
    title: "Doctor Tracker",
    breadcrumbs: [{ label: "Dashboard", href: "/dashboard" }],
  };
}

export default function AppHeader({ user, onOpenMobileMenu, onLogout, isLoggingOut }) {
  const pathname = usePathname();
  const { title, breadcrumbs } = getHeaderMeta(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-border bg-surface/95 backdrop-blur-xs px-4 sm:px-6 lg:px-8 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-border bg-surface text-text-primary hover:bg-background lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-[12px] text-text-secondary">
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-text-secondary/60" aria-hidden="true" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-primary transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-text-primary">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
          <h1 className="text-[18px] sm:text-[20px] font-semibold tracking-tight text-text-primary truncate sm:hidden">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <Badge variant="default" className="hidden sm:inline-flex">
          {user?.role === "admin" ? "Administrator" : user?.role || "Admin"}
        </Badge>

        <div className="flex items-center gap-2.5 pl-2 border-l border-border">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[12px] font-semibold text-primary">
            {getInitials(user?.name || "Admin")}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-[13px] font-medium text-text-primary leading-tight">
              {user?.name || "Admin"}
            </p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            disabled={isLoggingOut}
            aria-label="Sign out"
            title="Sign out"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-text-secondary hover:bg-background hover:text-error transition-colors cursor-pointer disabled:opacity-50"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
