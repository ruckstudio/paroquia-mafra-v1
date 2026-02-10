import { useState } from "react";
import { MapPin, Calendar, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import SimplePageHero from "@/components/SimplePageHero";
import { usePublicEventos, formatEventDate, type Evento } from "@/hooks/usePublicData";

const CATEGORIAS = [
  { value: "todas", label: "Todas" },
  { value: "liturgica", label: "Litúrgica" },
  { value: "cultural", label: "Cultural" },
  { value: "solidariedade", label: "Solidariedade" },
  { value: "formacao", label: "Formação" },
];

function EventoCard({ evento }: { evento: Evento }) {
  const { day, month } = formatEventDate(evento.data_inicio);
  return (
    <Card className="border-accent/20 shadow-heritage hover:shadow-md transition-shadow">
      <CardContent className="flex gap-4 p-5">
        <div className="flex flex-col items-center justify-center rounded-lg bg-accent/10 px-3 py-2 min-w-[60px]">
          <span className="text-2xl font-bold text-accent leading-none">{day}</span>
          <span className="text-xs font-medium text-accent uppercase">{month}</span>
        </div>
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif font-semibold text-foreground line-clamp-1">{evento.titulo}</h3>
            <Badge variant="secondary" className="shrink-0 text-xs">{evento.categoria}</Badge>
          </div>
          {evento.descricao && (
            <p className="text-sm text-muted-foreground line-clamp-2">{evento.descricao}</p>
          )}
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {evento.local}
            </span>
            {evento.inscricao_necessaria && (
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" /> Inscrição necessária
                {evento.limite_vagas && ` (${evento.limite_vagas} vagas)`}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function EventosSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="flex gap-4 p-5">
            <Skeleton className="h-16 w-[60px] rounded-lg" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function Eventos() {
  const [categoria, setCategoria] = useState("todas");
  const { data: eventos, isLoading } = usePublicEventos(50);

  const filtered = eventos?.filter(
    (e) => categoria === "todas" || e.categoria === categoria
  );

  return (
    <>
      <SimplePageHero
        title="Eventos"
        subtitle="Calendário de eventos e atividades da comunidade."
        breadcrumbs={[
          { label: "Comunidade" },
          { label: "Eventos" },
        ]}
      />

      <section className="heritage-section">
        <div className="heritage-container space-y-6">
          {/* Category filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible scrollbar-none">
            {CATEGORIAS.map((cat) => (
              <Button
                key={cat.value}
                variant={categoria === cat.value ? "default" : "outline"}
                size="sm"
                className="shrink-0"
                onClick={() => setCategoria(cat.value)}
              >
                {cat.label}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <EventosSkeleton />
          ) : !filtered || filtered.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground/40 mb-4" />
              <h3 className="font-serif text-lg font-medium text-foreground mb-1">
                Sem eventos próximos
              </h3>
              <p className="text-sm text-muted-foreground">
                De momento não há eventos agendados. Volte mais tarde.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((evento) => (
                <EventoCard key={evento.id} evento={evento} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
