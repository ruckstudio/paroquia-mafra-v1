import { useState } from "react";
import { Bell, AlertTriangle, Info, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import SimplePageHero from "@/components/SimplePageHero";
import { usePublicAvisos, formatDatePt } from "@/hooks/usePublicData";
import { TIPO_COLORS, type TipoAviso } from "@/hooks/useAvisos";

const TIPO_ICONS: Record<TipoAviso, React.ElementType> = {
  urgente: AlertTriangle,
  importante: Bell,
  informativo: Info,
};

const TIPO_LABELS: Record<TipoAviso, string> = {
  urgente: "Urgente",
  importante: "Importante",
  informativo: "Informativo",
};

const FILTROS = [
  { value: "todos", label: "Todos" },
  { value: "urgente", label: "Urgentes" },
  { value: "importante", label: "Importantes" },
  { value: "informativo", label: "Informativos" },
];

function AvisosSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-4 w-32" />
            </div>
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function Avisos() {
  const [filtro, setFiltro] = useState("todos");
  const [search, setSearch] = useState("");
  const { data: avisos, isLoading } = usePublicAvisos(100);

  const filtered = avisos?.filter((a) => {
    const matchTipo = filtro === "todos" || a.tipo === filtro;
    const matchSearch =
      !search ||
      a.titulo.toLowerCase().includes(search.toLowerCase()) ||
      a.conteudo?.toLowerCase().includes(search.toLowerCase());
    return matchTipo && matchSearch;
  });

  return (
    <>
      <SimplePageHero
        title="Avisos Paroquiais"
        subtitle="Comunicações e informações importantes da paróquia."
        breadcrumbs={[{ label: "Avisos" }]}
      />

      <section className="heritage-section">
        <div className="heritage-container space-y-6">
          {/* Search + Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Pesquisar avisos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {FILTROS.map((f) => (
                <Button
                  key={f.value}
                  variant={filtro === f.value ? "default" : "outline"}
                  size="sm"
                  className="shrink-0"
                  onClick={() => setFiltro(f.value)}
                >
                  {f.label}
                </Button>
              ))}
            </div>
          </div>

          {/* List */}
          {isLoading ? (
            <AvisosSkeleton />
          ) : !filtered || filtered.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <Bell className="h-12 w-12 text-muted-foreground/40 mb-4" />
              <h3 className="font-serif text-lg font-medium text-foreground mb-1">
                Sem avisos de momento
              </h3>
              <p className="text-sm text-muted-foreground">
                Não existem avisos ativos. Volte mais tarde.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((aviso) => {
                const tipo = aviso.tipo as TipoAviso;
                const colors = TIPO_COLORS[tipo];
                const Icon = TIPO_ICONS[tipo] || Info;
                return (
                  <Card
                    key={aviso.id}
                    className={`border ${colors?.border || "border-border"} shadow-heritage hover:shadow-md transition-shadow`}
                  >
                    <CardContent className="p-5 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge className={`${colors?.bg || ""} ${colors?.text || ""} border-0`}>
                          <Icon className="h-3 w-3 mr-1" />
                          {TIPO_LABELS[tipo] || tipo}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {aviso.data_publicacao
                            ? formatDatePt(aviso.data_publicacao)
                            : aviso.created_at
                              ? formatDatePt(aviso.created_at)
                              : ""}
                        </span>
                        {aviso.link_url && (
                          <a
                            href={aviso.link_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-accent hover:underline ml-auto"
                          >
                            Ver mais →
                          </a>
                        )}
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-foreground">
                        {aviso.titulo}
                      </h3>
                      {aviso.conteudo && (
                        <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                          {aviso.conteudo}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
