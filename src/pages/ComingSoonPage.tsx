import { Construction, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SimplePageHero from "@/components/SimplePageHero";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ComingSoonPageProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export default function ComingSoonPage({ title, subtitle, breadcrumbs }: ComingSoonPageProps) {
  return (
    <>
      <SimplePageHero
        title={title}
        subtitle={subtitle}
        breadcrumbs={breadcrumbs}
      />
      <section className="heritage-section">
        <div className="heritage-container">
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
              <Construction className="w-8 h-8 text-accent" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">
              Página em construção
            </h2>
            <p className="text-muted-foreground max-w-md mb-8">
              Estamos a trabalhar nesta página. Em breve estará disponível com toda a informação que precisa.
            </p>
            <Button asChild variant="outline">
              <Link to="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar à página inicial
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
