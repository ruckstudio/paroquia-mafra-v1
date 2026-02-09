import { useNavigate } from "react-router-dom";
import { useHorarios } from "@/hooks/useHorarios";
import { HorarioForm, HorarioFormData } from "@/components/admin/horarios/HorarioForm";

export default function HorarioNovo() {
  const navigate = useNavigate();
  const { createHorario, isCreating } = useHorarios();

  const handleSubmit = async (data: HorarioFormData) => {
    await createHorario({
      tipo: data.tipo,
      dia_semana: data.dia_semana,
      hora: data.hora,
      local: data.local,
      observacao: data.observacao || null,
      ativo: data.ativo,
    });
    navigate("/admin/horarios");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">Novo horário</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Adicione um novo horário de missa ou celebração.
        </p>
      </div>
      <HorarioForm onSubmit={handleSubmit} isSubmitting={isCreating} />
    </div>
  );
}
