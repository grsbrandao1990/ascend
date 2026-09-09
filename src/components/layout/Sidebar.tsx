"use client";
import { usePathname } from "next/navigation";
import { CalendarDays, Calendar, List, Kanban, Search, User, Settings, Users } from "lucide-react";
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

export function Sidebar() {
  const pathname = usePathname();
  const myProfile = useQuery(api.userProfiles.getMyProfile);
  const isMaster = myProfile?.role === "master";

  return (
    <aside className="w-56 flex-shrink-0 border-r border-border bg-surface flex flex-col h-full">
      <div className="px-4 py-4 border-b border-border flex items-center">
        <img
          src="/logo-horizontal.svg"
          alt="Ascend"
          className="h-10 w-auto max-w-full"
        />
      </div>

      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {navItems.map(({ href, icon, label }) => (
          <NavItem
            key={href}
            href={href}
            icon={icon}
            label={label}
            isActive={pathname === href || pathname.startsWith(href + "/")}
          />
        ))}

        {isMaster && (
          <NavItem
            href="/admin"
            icon={Users}
            label="Equipe"
            isActive={pathname === "/admin" || pathname.startsWith("/admin/")}
          />
        )}

        <ProjectList />
      </nav>
    </aside>
  );
}
