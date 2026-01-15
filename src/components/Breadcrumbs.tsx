import { Link, useLocation } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface BreadcrumbConfig {
  [key: string]: string;
}

const routeLabels: BreadcrumbConfig = {
  "": "Início",
  "paroquia": "Paróquia",
  "historia": "História",
  "paroco": "Pároco",
  "templos": "Templos",
  "galeria": "Galeria",
  "equipa": "Equipa Pastoral",
  "liturgia": "Liturgia",
  "horarios": "Horários",
  "calendario": "Calendário",
  "homilias": "Homilias",
  "comunidade": "Comunidade",
  "grupos": "Grupos",
  "catequese": "Catequese",
  "servicos": "Serviços",
  "sacramentos": "Sacramentos",
  "contacto": "Contacto",
};

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  // Don't show breadcrumbs on homepage
  if (pathnames.length === 0) {
    return null;
  }

  return (
    <nav className="bg-secondary/50 border-b border-border/50 backdrop-blur-sm">
      <div className="heritage-container py-3">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link 
                  to="/" 
                  className="flex items-center gap-1.5 text-muted-foreground hover:text-accent transition-colors"
                >
                  <Home className="w-4 h-4" />
                  <span className="hidden sm:inline">Início</span>
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            {pathnames.map((value, index) => {
              const to = `/${pathnames.slice(0, index + 1).join("/")}`;
              const isLast = index === pathnames.length - 1;
              const label = routeLabels[value] || value.charAt(0).toUpperCase() + value.slice(1);

              return (
                <BreadcrumbItem key={to}>
                  <BreadcrumbSeparator>
                    <ChevronRight className="w-4 h-4 text-muted-foreground/50" />
                  </BreadcrumbSeparator>
                  {isLast ? (
                    <BreadcrumbPage className="font-medium text-foreground">
                      {label}
                    </BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link 
                        to={to}
                        className="text-muted-foreground hover:text-accent transition-colors"
                      >
                        {label}
                      </Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </nav>
  );
};

export default Breadcrumbs;
