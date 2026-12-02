import { forwardRef } from "react";

interface SpotlightOverlayProps {
  color?: string;
  size?: number;
}

/**
 * Absolutely-positioned glow that follows the cursor. Pair with useSpotlight()
 * for the ref/onMouseMove, and put "group relative overflow-hidden" on the
 * hoverable ancestor so this fades in via group-hover.
 */
export const SpotlightOverlay = forwardRef<HTMLSpanElement, SpotlightOverlayProps>(
  ({ color = "rgba(207, 165, 103, 0.30)", size = 96 }, ref) => (
    <span
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute rounded-full opacity-0 blur-md transition-opacity duration-300 -translate-x-1/2 -translate-y-1/2 group-hover:opacity-100"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}, transparent 70%)`,
      }}
    />
  )
);
SpotlightOverlay.displayName = "SpotlightOverlay";
