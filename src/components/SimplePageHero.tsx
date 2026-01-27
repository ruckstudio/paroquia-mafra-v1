import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SimplePageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export default function SimplePageHero({ title, subtitle, breadcrumbs }: SimplePageHeroProps) {
  return (
    <section className="bg-gradient-to-b from-muted/50 to-background border-b">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Início
            </Link>
            {breadcrumbs.map((item, index) => (
              <span key={index} className="flex items-center gap-1">
                <ChevronRight className="h-4 w-4" />
                {item.href ? (
                  <Link to={item.href} className="hover:text-foreground transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-foreground font-medium">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Title */}
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground">{title}</h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
