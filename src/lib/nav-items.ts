import { BarChart3, Briefcase, CalendarCheck, LayoutDashboard, PlusCircle, Settings, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/vagas/nova", label: "Abrir Vaga", icon: PlusCircle },
  { href: "/vagas", label: "Minhas Vagas", icon: Briefcase },
  { href: "/triagem", label: "Triagem", icon: Users },
  { href: "/entrevistas", label: "Gerenciamento de Entrevistas", icon: CalendarCheck },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/configuracoes/workflow", label: "Configurações", icon: Settings },
];
