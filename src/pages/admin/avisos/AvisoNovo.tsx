import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthContext";
import { useAvisos } from "@/hooks/useAvisos";
import { AvisoForm, AvisoFormData } from "@/components/admin/avisos/AvisoForm";

export default function AvisoNovo() {
  const { t } = useTranslation("admin");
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
        <h1 className="font-serif text-2xl font-semibold text-foreground">
          {t("avisos.new")}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("avisos.subtitle")}
        </p>
      </div>

      {/* Form */}
      <AvisoForm onSubmit={handleSubmit} isSubmitting={isCreating} />
    </div>
  );
}
