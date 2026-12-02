"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  Calendar,
  ChevronsUp,
  List,
  Kanban,
  Search,
  User,
  Settings,
  Users,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { ProjectList } from "@/components/projects/ProjectList";
import { NavItem } from "./NavItem";

const navItems = [
  { href: "/today", icon: CalendarDays, label: "Hoje" },
  { href: "/tasks", icon: List, label: "Todas" },
  { href: "/kanban", icon: Kanban, label: "Kanban" },
  { href: "/calendar", icon: Calendar, label: "Calendário" },
  { href: "/search", icon: Search, label: "Busca" },
  { href: "/profile", icon: User, label: "Perfil" },
  { href: "/settings", icon: Settings, label: "Config." },
];

const STORAGE_KEY = "ascend:sidebar-collapsed";

export function Sidebar() {
  const pathname = usePathname();
  const myProfile = useQuery(api.userProfiles.getMyProfile);
  const isMaster = myProfile?.role === "master";
  const [collapsed, setCollapsed] = useState(false);

  // Read the saved preference after mount (avoids a server/client hydration mismatch).
  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === "1") setCollapsed(true);
  }, []);

  function toggle() {
    setCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      return next;
    });
  }

  return (
    <aside
      className={`${collapsed ? "w-16" : "w-56"} flex-shrink-0 border-r border-border bg-surface flex flex-col h-full overflow-hidden transition-[width] duration-300 ease-in-out`}
    >
      <div
        className={`border-b border-border ${collapsed ? "flex flex-col items-center gap-2 px-2 py-4" : "flex items-center justify-between gap-2 px-4 py-4"}`}
      >
        <div
          className="flex items-center gap-3 text-primary"
          role="img"
          aria-label="Ascend"
        >
          <ChevronsUp className={collapsed ? "h-6 w-6" : "h-5 w-5"} aria-hidden="true" />
          {!collapsed && (
            <span className="text-sm font-bold uppercase tracking-[0.22em] text-on-surface">
              Ascend
            </span>
          )}
        </div>
        <button
          onClick={toggle}
          className="p-1.5 rounded-md hover:bg-surface-raised text-on-surface-variant hover:text-on-surface transition-colors flex-shrink-0"
          aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
          title={collapsed ? "Expandir menu" : "Recolher menu"}
        >
          {collapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      </div>

      <nav className="flex-1 p-2 space-y-1 overflow-y-auto overflow-x-hidden">
        {navItems.map(({ href, icon, label }) => (
          <NavItem
            key={href}
            href={href}
            icon={icon}
            label={label}
            isActive={pathname === href || pathname.startsWith(href + "/")}
            collapsed={collapsed}
          />
        ))}

        {isMaster && (
          <NavItem
            href="/admin"
            icon={Users}
            label="Equipe"
            isActive={pathname === "/admin" || pathname.startsWith("/admin/")}
            collapsed={collapsed}
          />
        )}

        {!collapsed && <ProjectList />}
      </nav>
    </aside>
  );
}
