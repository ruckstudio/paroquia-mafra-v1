import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useEventos } from "@/hooks/useEventos";
import { EventoForm, EventoFormData } from "@/components/admin/eventos/EventoForm";

export default function EventoNovo() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createEvento, isCreating } = useEventos();

  const handleSubmit = async (data: EventoFormData) => {
    await createEvento({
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
      created_by: user?.id,
    });
    navigate("/admin/eventos");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">Novo evento</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Crie um novo evento ou atividade para a paróquia.
        </p>
      </div>
      <EventoForm onSubmit={handleSubmit} isSubmitting={isCreating} />
    </div>
  );
}
