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
  collapsed?: boolean;
}

export function NavItem({ href, icon: Icon, label, isActive, collapsed = false }: NavItemProps) {
  const { spotRef, onMouseMove } = useSpotlight();

  return (
    <Link
      href={href}
      onMouseMove={onMouseMove}
      title={collapsed ? label : undefined}
      className={`group relative overflow-hidden flex items-center rounded-md text-sm transition-colors ${
        collapsed ? "justify-center px-2 py-2" : "gap-2.5 px-3 py-2"
      } ${
        isActive
          ? "bg-primary text-on-primary font-medium"
          : "text-on-surface-variant hover:text-on-surface hover:bg-surface-raised"
      }`}
    >
      {!isActive && <SpotlightOverlay ref={spotRef} />}
      <Icon className="w-4 h-4 flex-shrink-0" />
      <span
        className={`overflow-hidden whitespace-nowrap transition-all duration-200 ${
          collapsed ? "max-w-0 opacity-0" : "max-w-[160px] opacity-100"
        }`}
      >
        {label}
      </span>
    </Link>
  );
}
