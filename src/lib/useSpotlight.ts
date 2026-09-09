"use client";
import { useRef, useCallback } from "react";

/** Tracks the cursor over an element so a spotlight glow (see SpotlightOverlay) can follow it. */
export function useSpotlight() {
  const spotRef = useRef<HTMLSpanElement>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const spot = spotRef.current;
    if (!spot) return;
    spot.style.left = `${e.clientX - rect.left}px`;
    spot.style.top = `${e.clientY - rect.top}px`;
  }, []);

  return { spotRef, onMouseMove };
}
