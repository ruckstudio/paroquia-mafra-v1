import { NavLink, useLocation, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Mic,
  FileText,
  Bell,
  Calendar,
  Clock,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Church,
  Users,
  User,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useMensagensNaoLidas } from "@/hooks/useMensagens";

interface AdminSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/admin/homilias", icon: Mic, label: "Homilias" },
  { to: "/admin/pedidos", icon: FileText, label: "Pedidos" },
  { to: "/admin/mensagens", icon: MessageSquare, label: "Mensagens", badge: true },
  { to: "/admin/avisos", icon: Bell, label: "Avisos" },
  { to: "/admin/eventos", icon: Calendar, label: "Eventos" },
  { to: "/admin/horarios", icon: Clock, label: "Horários" },
];

const settingsItems = [
  { to: "/admin/utilizadores", icon: Users, label: "Utilizadores" },
  { to: "/admin/configuracoes", icon: Settings, label: "Definições" },
];

export function AdminSidebar({ collapsed, onToggle }: AdminSidebarProps) {
  const location = useLocation();
  const { signOut, profile } = useAuth();
  const { data: naoLidas } = useMensagensNaoLidas();

  const isActive = (path: string, end?: boolean) => {
    if (end) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const NavItem = ({
    to,
    icon: Icon,
    label,
    end,
    badge,
  }: {
    to: string;
    icon: typeof LayoutDashboard;
    label: string;
    end?: boolean;
    badge?: boolean;
  }) => {
    const active = isActive(to, end);

    const content = (
      <NavLink
        to={to}
        className={cn(
          "relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
          active
            ? "bg-sidebar-accent text-sidebar-accent-foreground"
            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
        )}
      >
        <Icon className="h-5 w-5 shrink-0" />
        {!collapsed && <span className="flex-1">{label}</span>}
        {!collapsed && badge && naoLidas && naoLidas > 0 ? (
          <span className="ml-auto flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5 text-xs font-medium text-primary-foreground">
            {naoLidas}
          </span>
        ) : null}
        {collapsed && badge && naoLidas && naoLidas > 0 ? (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-medium text-primary-foreground">
            {naoLidas}
          </span>
        ) : null}
      </NavLink>
    );

    if (collapsed) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent side="right" sideOffset={10}>
            {label}
          </TooltipContent>
        </Tooltip>
      );
    }

    return content;
  };

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            {/* Brand icon - decorative, uses brand gold */}
            <Church className="h-6 w-6 text-brand" />
            <span className="font-serif text-lg font-semibold text-sidebar-foreground">
              Admin
            </span>
          </div>
        )}
        {collapsed && <Church className="mx-auto h-6 w-6 text-brand" />}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className={cn(
            "h-8 w-8 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
            collapsed && "mx-auto"
          )}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </div>

        <Separator className="my-4 bg-sidebar-border" />

        <div className="space-y-1">
          {settingsItems.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-3">
        {!collapsed && profile && (
          <Link to="/admin/perfil" className="mb-3 block rounded-md px-3 py-2 hover:bg-sidebar-accent/50 transition-colors">
            <p className="truncate text-sm font-medium text-sidebar-foreground">
              {profile.nome}
            </p>
            <p className="truncate text-xs text-sidebar-foreground/50">Ver perfil</p>
          </Link>
        )}
        {collapsed && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Link to="/admin/perfil" className="mb-3 flex h-9 w-9 mx-auto items-center justify-center rounded-md hover:bg-sidebar-accent/50 transition-colors">
                <User className="h-5 w-5 text-sidebar-foreground/70" />
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={10}>Perfil</TooltipContent>
          </Tooltip>
        )}
        
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              onClick={signOut}
              className={cn(
                "w-full justify-start gap-3 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                collapsed && "justify-center px-0"
              )}
            >
              <LogOut className="h-5 w-5 shrink-0" />
              {!collapsed && <span>Sair</span>}
            </Button>
          </TooltipTrigger>
          {collapsed && (
            <TooltipContent side="right" sideOffset={10}>
              Sair
            </TooltipContent>
          )}
        </Tooltip>
      </div>
    </aside>
  );
}
