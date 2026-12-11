import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type GlassButtonProps = ComponentProps<typeof Button> & {
  /** Adds the accent gradient as a glowing border/underlay instead of a flat glass tint. */
  accent?: boolean;
};

/**
 * A glass-styled button built on top of the existing shadcn `Button`
 * (same accessibility, focus ring, `asChild`/Slot support, sizes) so it
 * drops into any place a normal Button is used today. Only the visual
 * `variant`/color classes are swapped for the glass treatment.
 */
export function GlassButton({ className, accent, variant, ...props }: GlassButtonProps) {
  return (
    <Button
      variant={variant ?? "ghost"}
      className={cn(
        "glass-surface border-(--glass-border) text-foreground hover:bg-[var(--glass-bg-strong)]",
        accent &&
          "border-transparent bg-[var(--accent-gradient)] text-white shadow-[var(--glow-blue)] hover:opacity-90 hover:bg-[var(--accent-gradient)]",
        className,
      )}
      {...props}
    />
  );
}
