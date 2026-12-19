"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Menu, Sprout, User, X } from "lucide-react";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export interface NavbarUser {
  id?: string;
  name: string;
  email?: string;
  role?: string;
  district?: string;
}

export interface NavbarProps {
  user?: NavbarUser | null;
  authSlot?: React.ReactNode;
  onSignOut?: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) {
    return "AS";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function AswennaMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg bg-paddy text-ivory shrink-0 border border-paddy-hover",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20V5" />
        <path d="M12 11c-3.5 0-6-2.2-6-5.5 3.3 0 6 2.2 6 5.5Z" />
        <path d="M12 14c3.5 0 6-2.2 6-5.5-3.3 0-6 2.2-6 5.5Z" />
        <path d="M7 20h10" />
      </svg>
    </span>
  );
}

export function Navbar({ user = null, authSlot, onSignOut }: NavbarProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  const renderAuthContent = (mobile = false) => {
    if (authSlot) {
      return authSlot;
    }

    if (user) {
      return (
        <div
          className={cn(
            "flex items-center gap-2.5",
            mobile ? "flex-col items-stretch w-full" : "flex-row"
          )}
        >
          <Link
            href="/dashboard"
            className={cn(
              "inline-flex items-center gap-2.5 rounded-lg border border-warm bg-card px-3 py-1.5 hover:border-warm-strong transition-colors",
              mobile && "w-full py-2.5"
            )}
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-paddy text-xs font-semibold text-ivory shrink-0">
              {getInitials(user.name)}
            </span>
            <span className="flex flex-col text-left min-w-0">
              <span className="text-xs font-semibold text-ink truncate">
                {user.name}
              </span>
              <span className="text-[11px] text-ink-muted truncate">
                {user.role ? user.role : "Member"}
                {user.district ? ` · ${user.district}` : ""}
              </span>
            </span>
          </Link>

          {onSignOut ? (
            <Button
              variant="ghost"
              size={mobile ? "md" : "sm"}
              onClick={onSignOut}
              leftIcon={<LogOut className="h-3.5 w-3.5" aria-hidden="true" />}
              fullWidth={mobile}
            >
              Sign out
            </Button>
          ) : (
            <Link href="/dashboard" className={mobile ? "w-full" : undefined}>
              <Button
                variant="secondary"
                size={mobile ? "md" : "sm"}
                leftIcon={<User className="h-3.5 w-3.5" aria-hidden="true" />}
                fullWidth={mobile}
              >
                Dashboard
              </Button>
            </Link>
          )}
        </div>
      );
    }

    return (
      <div
        className={cn(
          "flex items-center gap-2.5",
          mobile ? "flex-col items-stretch w-full" : "flex-row"
        )}
      >
        <Link href="/login" className={mobile ? "w-full" : undefined}>
          <Button variant="ghost" size={mobile ? "md" : "sm"} fullWidth={mobile}>
            Sign in
          </Button>
        </Link>
        <Link href="/register" className={mobile ? "w-full" : undefined}>
          <Button
            variant="primary"
            size={mobile ? "md" : "sm"}
            leftIcon={<Sprout className="h-3.5 w-3.5" aria-hidden="true" />}
            fullWidth={mobile}
          >
            Join Exchange
          </Button>
        </Link>
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-warm bg-ivory">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paddy"
          >
            <AswennaMark />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-semibold tracking-tight text-ink">
                Aswenna
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Direct Harvest Exchange
              </span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paddy",
                    isActive
                      ? "bg-paddy-tint text-paddy"
                      : "text-ink-muted hover:bg-linen hover:text-ink"
                  )}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <Badge variant="terracotta" size="sm" dot>
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          {renderAuthContent(false)}
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
          aria-controls="mobile-nav-drawer"
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-warm bg-card text-ink hover:bg-linen transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paddy"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-ink/45"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setDrawerOpen(false);
            }
          }}
        >
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="w-full max-w-xs h-full bg-ivory border-l border-warm shadow-modal flex flex-col animate-drawer-enter"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-warm">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-2.5"
              >
                <AswennaMark className="h-8 w-8" />
                <span className="font-display text-lg font-semibold text-ink">
                  Aswenna
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-warm bg-card text-ink-muted hover:text-ink hover:bg-linen transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile primary navigation"
              className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-1.5"
            >
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-paddy-tint text-paddy border border-[#CBE0D2]"
                        : "text-ink hover:bg-linen border border-transparent"
                    )}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <Badge variant="terracotta" size="sm" dot>
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-warm bg-linen/70">
              {renderAuthContent(true)}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
