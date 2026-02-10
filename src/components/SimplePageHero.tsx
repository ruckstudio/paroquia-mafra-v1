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
    <section className="relative bg-gradient-to-b from-secondary/80 via-secondary/40 to-background border-b border-border overflow-hidden">
      {/* Subtle decorative pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 lg:py-16">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground overflow-x-auto">
            <Link to="/" className="hover:text-foreground transition-colors whitespace-nowrap">
              Início
            </Link>
            {breadcrumbs.map((item, index) => (
              <span key={index} className="flex items-center gap-1">
                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                {item.href ? (
                  <Link to={item.href} className="hover:text-foreground transition-colors whitespace-nowrap">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-foreground font-medium whitespace-nowrap">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Decorative accent line */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-0.5 w-10 bg-accent rounded-full" />
        </div>

        {/* Title */}
        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">{title}</h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-2.5 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
