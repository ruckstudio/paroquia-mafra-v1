import { useLocation, Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const routeLabels: Record<string, string> = {
  admin: "Dashboard",
  homilias: "Homilias",
  nova: "Nova",
  editar: "Editar",
  pedidos: "Pedidos",
  avisos: "Avisos",
  eventos: "Eventos",
  horarios: "Horários",
  configuracoes: "Definições",
  perfil: "Perfil",
};

export function AdminBreadcrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  // Remove "admin" from breadcrumb display but keep it in paths
  const displayPaths = pathnames.slice(1);

  if (displayPaths.length === 0) {
    return null;
  }

  return (
    <Breadcrumb className="mb-6">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link to="/admin" className="flex items-center gap-1.5">
              <Home className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {displayPaths.map((path, index) => {
          const isLast = index === displayPaths.length - 1;
          const href = `/admin/${displayPaths.slice(0, index + 1).join("/")}`;
          const label = routeLabels[path] || path.charAt(0).toUpperCase() + path.slice(1);

          // Check if this is a UUID (for detail pages)
          const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(path);
          const displayLabel = isUuid ? "Detalhe" : label;

          return (
            <BreadcrumbItem key={path}>
              <BreadcrumbSeparator>
                <ChevronRight className="h-4 w-4" />
              </BreadcrumbSeparator>
              {isLast ? (
                <BreadcrumbPage>{displayLabel}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link to={href}>{displayLabel}</Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
