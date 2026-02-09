import { useNavigate, useParams, Link } from "react-router-dom";
import { useEvento, useEventos } from "@/hooks/useEventos";
import { EventoForm, EventoFormData } from "@/components/admin/eventos/EventoForm";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EventoEditar() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: evento, isLoading, error } = useEvento(id);
  const { updateEvento, isUpdating } = useEventos();

  const handleSubmit = async (data: EventoFormData) => {
    if (!id) return;
    await updateEvento({
      id,
      titulo: data.titulo,
      descricao: data.descricao || null,
      categoria: data.categoria,
      local: data.local,
      data_inicio: data.data_inicio.toISOString(),
      data_fim: data.data_fim?.toISOString() || null,
      inscricao_necessaria: data.inscricao_necessaria,
      limite_vagas: data.limite_vagas ?? null,
      imagem_url: data.imagem_url || null,
      publicado: data.publicado,
    });
    navigate("/admin/eventos");
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-48" />
          <Skeleton className="mt-2 h-4 w-64" />
        </div>
        <Card>
          <CardContent className="pt-6 space-y-6">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-24 w-full" />
            <div className="grid gap-6 sm:grid-cols-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !evento) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <AlertTriangle className="h-12 w-12 text-destructive" />
        <h2 className="mt-4 text-xl font-semibold">Evento não encontrado</h2>
        <p className="mt-2 text-muted-foreground">O evento que procura não existe ou foi removido.</p>
        <Button asChild className="mt-6">
          <Link to="/admin/eventos">Voltar aos eventos</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">Editar evento</h1>
        <p className="mt-1 text-sm text-muted-foreground">{evento.titulo}</p>
      </div>
      <EventoForm evento={evento} onSubmit={handleSubmit} isSubmitting={isUpdating} />
    </div>
  );
}
