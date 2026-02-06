import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAviso, useAvisos } from "@/hooks/useAvisos";
import { AvisoForm, AvisoFormData } from "@/components/admin/avisos/AvisoForm";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function AvisoEditar() {
  const { t } = useTranslation("admin");
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: aviso, isLoading, error } = useAviso(id);
  const { updateAviso, isUpdating } = useAvisos();

  const handleSubmit = async (data: AvisoFormData) => {
    if (!id) return;

    await updateAviso({
      id,
      titulo: data.titulo,
      conteudo: data.conteudo || null,
      tipo: data.tipo,
      link_url: data.link_url || null,
      data_expiracao: data.data_expiracao?.toISOString() || null,
      ativo: data.ativo,
    });
    navigate("/admin/avisos");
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

  if (error || !aviso) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <AlertTriangle className="h-12 w-12 text-destructive" />
        <h2 className="mt-4 text-xl font-semibold">{t("avisos.list.empty")}</h2>
        <p className="mt-2 text-muted-foreground">
          {t("avisos.list.emptyDescription")}
        </p>
        <Button asChild className="mt-6">
          <Link to="/admin/avisos">{t("common.back")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl font-semibold text-foreground">
          {t("avisos.edit")}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {aviso.titulo}
        </p>
      </div>

      {/* Form */}
      <AvisoForm aviso={aviso} onSubmit={handleSubmit} isSubmitting={isUpdating} />
    </div>
  );
}
