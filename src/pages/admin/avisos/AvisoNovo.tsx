import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useAvisos } from "@/hooks/useAvisos";
import { AvisoForm, AvisoFormData } from "@/components/admin/avisos/AvisoForm";

export default function AvisoNovo() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createAviso, isCreating } = useAvisos();

  const handleSubmit = async (data: AvisoFormData) => {
    await createAviso({
      titulo: data.titulo,
      conteudo: data.conteudo || null,
      tipo: data.tipo,
      link_url: data.link_url || null,
      data_expiracao: data.data_expiracao?.toISOString() || null,
      ativo: data.ativo,
      created_by: user?.id,
    });
    navigate("/admin/avisos");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">Novo Aviso</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Criar um novo aviso para a paróquia
        </p>
      </div>

      {/* Form */}
      <AvisoForm onSubmit={handleSubmit} isSubmitting={isCreating} />
    </div>
  );
}
