import { useNavigate, useParams, Link } from "react-router-dom";
import { useHorario, useHorarios } from "@/hooks/useHorarios";
import { HorarioForm, HorarioFormData } from "@/components/admin/horarios/HorarioForm";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HorarioEditar() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: horario, isLoading, error } = useHorario(id);
  const { updateHorario, isUpdating } = useHorarios();

  const handleSubmit = async (data: HorarioFormData) => {
    if (!id) return;
    await updateHorario({
      id,
      tipo: data.tipo,
      dia_semana: data.dia_semana,
      hora: data.hora,
      local: data.local,
      observacao: data.observacao || null,
      ativo: data.ativo,
    });
    navigate("/admin/horarios");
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
            <Skeleton className="h-10 w-full" />
            <div className="grid gap-6 sm:grid-cols-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !horario) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <AlertTriangle className="h-12 w-12 text-destructive" />
        <h2 className="mt-4 text-xl font-semibold">Horário não encontrado</h2>
        <p className="mt-2 text-muted-foreground">O horário que procura não existe ou foi removido.</p>
        <Button asChild className="mt-6">
          <Link to="/admin/horarios">Voltar aos horários</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">Editar horário</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {horario.local} — {horario.hora?.slice(0, 5)}
        </p>
      </div>
      <HorarioForm horario={horario} onSubmit={handleSubmit} isSubmitting={isUpdating} />
    </div>
  );
}
