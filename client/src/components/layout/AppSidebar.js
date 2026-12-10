"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  LayoutDashboard,
  Stethoscope,
  Users,
  LogOut,
  X,
  Activity,
} from "lucide-react";
import { cn, getInitials } from "@/lib/utils";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Doctors",
    href: "/doctors",
    icon: Stethoscope,
  },
  {
    label: "Patients",
    href: "/patients",
    icon: Users,
  },
];

function SidebarContent({ user, onLogout, isLoggingOut, onClose }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-primary text-white">
      {/* Brand header */}
      <div className="flex h-[68px] items-center justify-between px-5 border-b border-white/10 shrink-0">
        <Link
          href="/dashboard"
          onClick={onClose}
          className="flex items-center gap-2.5 focus-visible:outline-white rounded-[8px]"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-secondary text-white shadow-xs">
            <Activity className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold tracking-tight leading-none">
              Doctor Tracker
            </span>
            <span className="text-[11px] text-accent/75 mt-1 leading-none">
              Clinical Admin
            </span>
          </div>
        </Link>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-[8px] p-1.5 text-white/75 hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav aria-label="Main navigation" className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-white/50">
          Management
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-[14px] font-medium transition-colors duration-150",
                isActive
                  ? "bg-secondary text-white shadow-xs"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0",
                  isActive ? "text-accent" : "text-white/70"
                )}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User profile & Logout */}
      <div className="border-t border-white/10 p-3.5 shrink-0">
        <div className="flex items-center gap-3 rounded-[10px] bg-white/5 px-3 py-2.5 mb-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-[12px] font-semibold text-white">
            {getInitials(user?.name || "Admin")}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-white leading-tight">
              {user?.name || "Administrator"}
            </p>
            <p className="truncate text-[11px] text-white/65 leading-tight mt-0.5">
              {user?.email || "admin@doctortracker"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          disabled={isLoggingOut}
          className="flex w-full items-center gap-2.5 rounded-[8px] px-3 py-2 text-[13px] font-medium text-white/80 hover:bg-white/10 hover:text-white transition-colors duration-150 disabled:opacity-50 cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{isLoggingOut ? "Signing out..." : "Sign out"}</span>
        </button>
      </div>
    </div>
  );
}

export default function AppSidebar({
  user,
  onLogout,
  isLoggingOut,
  mobileOpen,
  onMobileClose,
}) {
  const mobileMenuRef = useRef(null);
  const closeMenuRef = useRef(onMobileClose);

  useEffect(() => {
    closeMenuRef.current = onMobileClose;
  }, [onMobileClose]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusableElements = () =>
      Array.from(
        mobileMenuRef.current?.querySelectorAll(
          'a[href], button:not([disabled])'
        ) || []
      ).filter((element) => element.getClientRects().length > 0);

    getFocusableElements()[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenuRef.current?.();
        return;
      }
      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement && document.contains(previousFocus)) {
        previousFocus.focus();
      }
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop fixed/sticky sidebar */}
      <aside className="hidden lg:block lg:w-[250px] lg:shrink-0">
        <div className="sticky top-0 h-screen w-[250px]">
          <SidebarContent
            user={user}
            onLogout={onLogout}
            isLoggingOut={isLoggingOut}
          />
        </div>
      </aside>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div ref={mobileMenuRef} className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu" tabIndex={-1}>
          <div
            className="fixed inset-0 bg-[#153E3A]/40 backdrop-blur-[1px]"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[260px] max-w-[80vw] h-full shadow-xl">
            <SidebarContent
              user={user}
              onLogout={onLogout}
              isLoggingOut={isLoggingOut}
              onClose={onMobileClose}
            />
          </div>
        </div>
      )}
    </>
  );
}
