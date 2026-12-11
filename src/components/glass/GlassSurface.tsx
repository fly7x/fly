import { cn } from "@/lib/utils";
import type { ElementType, HTMLAttributes } from "react";

type GlassSurfaceProps = HTMLAttributes<HTMLElement> & {
  /** Element/component to render as. Defaults to "div". */
  as?: ElementType;
  /** Use the stronger (less transparent) glass tint. */
  strong?: boolean;
  /** Disable rounding (callers that need a square edge, e.g. full-bleed toolbars). */
  rounded?: boolean;
};

/**
 * Base liquid-glass surface: translucent + blurred background, soft inner
 * highlight, outer shadow. This is the one primitive every other glass
 * component (GlassPanel, GlassButton, floating toolbars, nav, modals)
 * builds on, so the blur/readability trade-off only has to be tuned once.
 *
 * Deliberately NOT used for large content panels (long text, PDF canvases)
 * -- glass is for chrome (nav, toolbars, cards, modals), not for things the
 * user needs to read for a long time.
 */
export function GlassSurface({
  as,
  strong = false,
  rounded = true,
  className,
  ...props
}: GlassSurfaceProps) {
  // `ElementType` is a union too wide for JSX to type-check a generic
  // spread against; narrowing it here is the standard escape hatch for a
  // small polymorphic wrapper like this one.
  const Component = (as ?? "div") as "div";

  return (
    <Component
      className={cn(
        "glass-surface",
        strong && "glass-surface-strong",
        rounded && "rounded-2xl",
        className,
      )}
      {...props}
    />
  );
}
