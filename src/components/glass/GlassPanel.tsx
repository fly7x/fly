import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";
import { GlassSurface } from "./GlassSurface";

type GlassPanelProps = ComponentPropsWithoutRef<"div"> & {
  strong?: boolean;
  /** Adds a subtle accent glow behind the panel (violet/blue). Use sparingly. */
  glow?: boolean;
};

/**
 * A GlassSurface with standard panel padding/spacing -- the default
 * building block for cards, sidebars, sheet content and similar
 * medium-size containers. For raw control (custom padding, full-bleed
 * toolbars) use GlassSurface directly.
 */
export function GlassPanel({ className, strong, glow, children, ...props }: GlassPanelProps) {
  return (
    <div className={cn("relative", glow && "before:absolute before:-inset-1 before:-z-10 before:rounded-[inherit] before:bg-[var(--accent-gradient)] before:opacity-20 before:blur-xl")}>
      <GlassSurface
        className={cn("p-5 sm:p-6", className)}
        strong={strong}
        {...props}
      >
        {children}
      </GlassSurface>
    </div>
  );
}
