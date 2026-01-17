import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Music, Headphones, Download, Calendar } from "lucide-react";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AudioUploader } from "@/components/admin/homilias/AudioUploader";
import { AudioPlayer } from "@/components/admin/homilias/AudioPlayer";
import { HomiliaForm, HomiliaFormData } from "@/components/admin/homilias/HomiliaForm";
import { useHomilia, useHomilias, useUploadAudio } from "@/hooks/useHomilias";

export default function HomiliaEditar() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: homilia, isLoading } = useHomilia(id);
  const { updateHomilia, isUpdating } = useHomilias();
  const { uploadAudio, progress, isUploading, deleteAudio } = useUploadAudio();

  const [isReplacingAudio, setIsReplacingAudio] = useState(false);
  const [newAudioUrl, setNewAudioUrl] = useState<string | null>(null);

  const handleUploadComplete = (url: string) => {
    setNewAudioUrl(url);
    setIsReplacingAudio(false);
  };

  const handleCancelReplace = () => {
    if (newAudioUrl) {
      deleteAudio(newAudioUrl);
      setNewAudioUrl(null);
    }
    setIsReplacingAudio(false);
  };

  const handleSubmit = async (data: HomiliaFormData, publicar: boolean) => {
    if (!id) return;

    const tags = data.tags
      ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : null;

    // If we have a new audio, delete the old one
    if (newAudioUrl && homilia?.audio_url) {
      await deleteAudio(homilia.audio_url);
    }

    await updateHomilia({
      id,
      titulo: data.titulo,
      data: data.data.toISOString().split("T")[0],
      evangelho_referencia: data.evangelho_referencia,
      evangelho_texto: data.evangelho_texto || null,
      tempo_liturgico: data.tempo_liturgico,
      tags,
      transcricao: data.transcricao || null,
      audio_url: newAudioUrl || homilia?.audio_url,
      publicado: publicar,
    });

    navigate("/admin/homilias");
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-10" />
          <div>
            <Skeleton className="h-7 w-48" />
            <Skeleton className="mt-1 h-4 w-32" />
          </div>
        </div>
        <Skeleton className="h-[400px]" />
      </div>
    );
  }

  if (!homilia) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-muted-foreground">Homilia não encontrada</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => navigate("/admin/homilias")}
        >
          Voltar à lista
        </Button>
      </div>
    );
  }

  const currentAudioUrl = newAudioUrl || homilia.audio_url;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/admin/homilias")}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="font-serif text-2xl font-semibold text-foreground">
              Editar Homilia
            </h1>
            <Badge
              variant={homilia.publicado ? "default" : "outline"}
              className={
                homilia.publicado
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  : ""
              }
            >
              {homilia.publicado ? "Publicado" : "Rascunho"}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Criada em{" "}
            {format(new Date(homilia.created_at!), "d 'de' MMMM 'de' yyyy", {
              locale: pt,
            })}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Audio & Stats */}
        <div className="space-y-6 lg:col-span-1">
          {/* Audio Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Music className="h-5 w-5" />
                  Áudio
                </span>
                {!isReplacingAudio && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsReplacingAudio(true)}
                    className="text-muted-foreground"
                  >
                    Substituir
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isReplacingAudio ? (
                <div className="space-y-3">
                  <AudioUploader
                    onUploadComplete={handleUploadComplete}
                    uploadAudio={uploadAudio}
                    progress={progress}
                    isUploading={isUploading}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCancelReplace}
                    className="w-full"
                  >
                    Cancelar
                  </Button>
                </div>
              ) : currentAudioUrl ? (
                <AudioPlayer src={currentAudioUrl} />
              ) : (
                <p className="text-center text-muted-foreground py-4">
                  Sem áudio
                </p>
              )}
              {newAudioUrl && (
                <p className="mt-2 text-center text-sm text-green-600">
                  ✓ Novo áudio selecionado
                </p>
              )}
            </CardContent>
          </Card>

          {/* Stats Card */}
          <Card>
            <CardHeader>
              <CardTitle>Estatísticas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-muted/50 p-4 text-center">
                  <Headphones className="mx-auto h-5 w-5 text-muted-foreground" />
                  <p className="mt-2 text-2xl font-semibold">
                    {homilia.reproducoes || 0}
                  </p>
                  <p className="text-xs text-muted-foreground">Reproduções</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-4 text-center">
                  <Download className="mx-auto h-5 w-5 text-muted-foreground" />
                  <p className="mt-2 text-2xl font-semibold">
                    {homilia.downloads || 0}
                  </p>
                  <p className="text-xs text-muted-foreground">Downloads</p>
                </div>
              </div>
              <div className="mt-4 rounded-lg bg-muted/50 p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Última atualização:</span>
                </div>
                <p className="mt-1 text-sm font-medium">
                  {homilia.updated_at
                    ? format(
                        new Date(homilia.updated_at),
                        "d/MM/yyyy 'às' HH:mm",
                        { locale: pt }
                      )
                    : "—"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Informações da Homilia</CardTitle>
            </CardHeader>
            <CardContent>
              <HomiliaForm
                onSubmit={handleSubmit}
                isSubmitting={isUpdating}
                defaultValues={homilia}
                audioUrl={currentAudioUrl}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
