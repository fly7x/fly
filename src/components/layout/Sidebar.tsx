"use client";

import { GlassSurface } from "@/components/glass/GlassSurface";
import {
  TOPICAL_QUESTION_APP_ROUTE,
  TOPICAL_QUESTION_BOOKMARK_ROUTE,
} from "@/constants/constants";
import { cn } from "@/lib/utils";
import {
  BookMarked,
  LayoutDashboard,
  Library,
  Settings,
  UploadCloud,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";

type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  /** Not built yet in this stage -- shown but disabled, so the IA is
   * visible from day one without faking a working page. */
  soon?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Past paper library", href: TOPICAL_QUESTION_APP_ROUTE, icon: Library },
  { label: "Bookmarks", href: TOPICAL_QUESTION_BOOKMARK_ROUTE, icon: BookMarked },
  { label: "Personal uploads", href: "/uploads", icon: UploadCloud, soon: true },
  { label: "Settings", href: "/settings", icon: Settings, soon: true },
];

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * Slide-over navigation drawer. Deliberately NOT a persistent rail that
 * shifts page content in this stage: existing routes (topical, admin,
 * auth, etc.) have no left-margin reserved for a sidebar, and reflowing
 * every one of them is out of scope for Stage 1. New pages built in later
 * stages (Dashboard, Library) can opt into a persistent rail via their own
 * nested layout without this component needing to change.
 */
export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <div
        aria-hidden
        className={cn(
          "fixed inset-0 z-100001 bg-black/60 transition-opacity duration-(--duration-base) ease-(--ease-premium)",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
      />
      <GlassSurface
        as="nav"
        aria-label="Primary"
        rounded={false}
        strong
        className={cn(
          "fixed top-0 bottom-0 left-0 z-100002 flex w-(--sidebar-width) max-w-[85vw] flex-col gap-1 border-y-0 border-l-0 p-4 transition-transform duration-(--duration-base) ease-(--ease-premium)",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="glow-text text-lg font-semibold">NoteOverflow</span>
          <button
            aria-label="Close menu"
            className="rounded-md p-1.5 text-foreground/70 hover:bg-[var(--glass-bg-strong)] hover:text-foreground"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {NAV_ITEMS.map(({ label, href, icon: Icon, soon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);

          if (soon) {
            return (
              <div
                key={href}
                aria-disabled
                className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-foreground/40"
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{label}</span>
                <span className="ml-auto rounded-full border border-(--glass-border) px-2 py-0.5 text-[10px] uppercase">
                  Soon
                </span>
              </div>
            );
          }

          return (
            <Link
              key={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-[var(--glass-bg-strong)] text-foreground shadow-(--glow-soft)"
                  : "text-foreground/70 hover:bg-[var(--glass-bg-strong)] hover:text-foreground",
              )}
              href={href}
              onClick={onClose}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          );
        })}
      </GlassSurface>
    </>
  );
}
