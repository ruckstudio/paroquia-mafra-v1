import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AudioUploader } from "@/components/admin/homilias/AudioUploader";
import { AudioPlayer } from "@/components/admin/homilias/AudioPlayer";
import { HomiliaForm, HomiliaFormData } from "@/components/admin/homilias/HomiliaForm";
import { useHomilias, useUploadAudio } from "@/hooks/useHomilias";
import { useAuth } from "@/contexts/AuthContext";

export default function HomiliaNova() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createHomilia, isCreating } = useHomilias();
  const { uploadAudio, progress, isUploading, deleteAudio } = useUploadAudio();
  
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [step, setStep] = useState<1 | 2>(1);

  const handleUploadComplete = (url: string, file: File) => {
    setAudioUrl(url);
    setAudioFile(file);
    // Auto-advance to step 2 after a short delay
    setTimeout(() => setStep(2), 500);
  };

  const handleRemoveAudio = async () => {
    if (audioUrl) {
      await deleteAudio(audioUrl);
    }
    setAudioUrl(null);
    setAudioFile(null);
    setStep(1);
  };

  const handleSubmit = async (data: HomiliaFormData, publicar: boolean) => {
    if (!audioUrl) return;

    const tags = data.tags
      ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : null;

    await createHomilia({
      titulo: data.titulo,
      data: data.data.toISOString().split("T")[0],
      evangelho_referencia: data.evangelho_referencia,
      evangelho_texto: data.evangelho_texto || null,
      tempo_liturgico: data.tempo_liturgico,
      tags,
      transcricao: data.transcricao || null,
      audio_url: audioUrl,
      publicado: publicar,
      created_by: user?.id || null,
    });

    navigate("/admin/homilias");
  };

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
        <div>
          <h1 className="font-serif text-2xl font-semibold text-foreground">
            Nova Homilia
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Passo {step} de 2:{" "}
            {step === 1 ? "Carregar áudio" : "Preencher metadados"}
          </p>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center gap-2">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
            step >= 1
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          1
        </div>
        <div
          className={`h-1 flex-1 rounded ${
            step >= 2 ? "bg-primary" : "bg-muted"
          }`}
        />
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
            step >= 2
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          2
        </div>
      </div>

      {/* Step 1: Audio Upload */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music className="h-5 w-5" />
              Carregar Ficheiro de Áudio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AudioUploader
              onUploadComplete={handleUploadComplete}
              uploadAudio={uploadAudio}
              progress={progress}
              isUploading={isUploading}
            />
          </CardContent>
        </Card>
      )}

      {/* Step 2: Metadata Form */}
      {step === 2 && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Audio Preview */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Music className="h-5 w-5" />
                    Áudio
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRemoveAudio}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    Alterar
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {audioUrl && (
                  <AudioPlayer src={audioUrl} title={audioFile?.name} />
                )}
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Informações da Homilia</CardTitle>
              </CardHeader>
              <CardContent>
                <HomiliaForm
                  onSubmit={handleSubmit}
                  isSubmitting={isCreating}
                  audioUrl={audioUrl || undefined}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
