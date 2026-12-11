"use client";

import User from "@/components/NavBar/User";
import { GlassSurface } from "@/components/glass/GlassSurface";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TOPICAL_QUESTION_APP_ROUTE } from "@/constants/constants";
import { cn } from "@/lib/utils";
import { Menu, SearchIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

type TopBarProps = {
  onMenuClick: () => void;
};

/**
 * Fixed top bar, same height/position contract as the old NavBar
 * (h-16 / 4rem, fixed to the viewport) so existing pages that already pad
 * for a fixed header (e.g. `pt-16`) keep lining up correctly without any
 * changes to those pages. Visuals are fully re-themed to the glass/dark
 * design; auth state/session UI (`<User />`) is reused as-is.
 */
export function TopBar({ onMenuClick }: TopBarProps) {
  const pathname = usePathname();

  return (
    <GlassSurface
      as="header"
      rounded={false}
      className="fixed top-0 right-0 left-0 z-100000 flex h-(--topbar-height) items-center gap-3 border-x-0 border-t-0 px-3 sm:px-6"
    >
      <Button
        aria-label="Open menu"
        className="shrink-0 text-foreground hover:bg-[var(--glass-bg-strong)]"
        onClick={onMenuClick}
        size="icon"
        variant="ghost"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <Link className="hidden shrink-0 items-center lg:flex" href="/">
        <Image alt="logo" height={28} src="/assets/logo-full-colorised-white.webp" width={245} />
      </Link>
      <Link className="flex shrink-0 items-center lg:hidden" href="/">
        <Image
          alt="logo"
          height={36}
          src="/assets/logo-bg-colorised-modified-small.webp"
          width={36}
        />
      </Link>

      <Link href="/search" className="ml-2 flex h-10 w-full max-w-md items-center">
        <Input
          className={cn(
            "h-full w-full rounded-xl rounded-r-none border border-(--navbar-input-border)",
            "bg-transparent text-(--navbar-text) placeholder:text-white/40",
          )}
          placeholder="Search past paper question"
          readOnly
          value=""
        />
        <Button className="h-full rounded-xl rounded-l-none border border-(--navbar-input-border) bg-(--navbar-button-bg) hover:bg-[var(--glass-bg-strong)]">
          <SearchIcon className="text-(--navbar-text)" />
        </Button>
      </Link>

      <div className="ml-auto flex shrink-0 items-center gap-2">
        {pathname !== TOPICAL_QUESTION_APP_ROUTE && (
          <Button
            asChild
            className="hidden rounded-lg bg-[var(--accent-gradient)] text-white shadow-(--glow-blue) hover:opacity-90 sm:inline-flex"
          >
            <Link href={TOPICAL_QUESTION_APP_ROUTE}>Past papers</Link>
          </Button>
        )}
        <User />
      </div>
    </GlassSurface>
  );
}
