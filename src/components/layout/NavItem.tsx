"use client";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { useSpotlight } from "@/lib/useSpotlight";
import { SpotlightOverlay } from "@/components/ui/SpotlightOverlay";

interface NavItemProps {
  href: string;
  icon: LucideIcon;
  label: string;
  isActive: boolean;
}

export function NavItem({ href, icon: Icon, label, isActive }: NavItemProps) {
  const { spotRef, onMouseMove } = useSpotlight();

  return (
    <Link
      href={href}
      onMouseMove={onMouseMove}
      className={`group relative overflow-hidden flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
        isActive
          ? "bg-primary text-on-primary font-medium"
          : "text-on-surface-variant hover:text-on-surface hover:bg-surface-raised"
      }`}
    >
      {!isActive && <SpotlightOverlay ref={spotRef} />}
      <Icon className="w-4 h-4 flex-shrink-0" />
      {label}
    </Link>
  );
}
