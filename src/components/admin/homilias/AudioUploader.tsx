import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, Music, X, CheckCircle2, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AudioUploaderProps {
  onUploadComplete: (url: string, file: File) => void;
  uploadAudio: (file: File) => Promise<string>;
  progress: number;
  isUploading: boolean;
  currentAudioUrl?: string;
  onRemove?: () => void;
}

const ACCEPTED_FORMATS = {
  "audio/mpeg": [".mp3"],
  "audio/mp4": [".m4a"],
  "audio/wav": [".wav"],
  "audio/x-wav": [".wav"],
};

const MAX_SIZE = 100 * 1024 * 1024; // 100MB

export function AudioUploader({
  onUploadComplete,
  uploadAudio,
  progress,
  isUploading,
  currentAudioUrl,
  onRemove,
}: AudioUploaderProps) {
  const [error, setError] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      setError(null);
      setIsComplete(false);

      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];

      // Validate file size
      if (file.size > MAX_SIZE) {
        setError("O ficheiro excede o limite de 100MB");
        return;
      }

      setUploadedFile(file);

      try {
        const url = await uploadAudio(file);
        setIsComplete(true);
        onUploadComplete(url, file);
      } catch (err) {
        setError("Erro ao carregar o ficheiro. Tente novamente.");
        setUploadedFile(null);
      }
    },
    [uploadAudio, onUploadComplete]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      onDrop,
      accept: ACCEPTED_FORMATS,
      maxFiles: 1,
      maxSize: MAX_SIZE,
      disabled: isUploading,
    });

  const handleRemove = () => {
    setUploadedFile(null);
    setIsComplete(false);
    setError(null);
    onRemove?.();
  };

  // Show rejection errors
  const rejectionError =
    fileRejections.length > 0
      ? fileRejections[0].errors[0].code === "file-too-large"
        ? "O ficheiro excede o limite de 100MB"
        : "Formato não suportado. Use MP3, M4A ou WAV"
      : null;

  const displayError = error || rejectionError;

  if (currentAudioUrl && !uploadedFile) {
    return (
      <div className="rounded-lg border-2 border-dashed border-border bg-muted/30 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Music className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Áudio atual</p>
              <p className="text-sm text-muted-foreground">
                Ficheiro já carregado
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleRemove}>
            <Upload className="mr-2 h-4 w-4" />
            Substituir
          </Button>
        </div>
      </div>
    );
  }

  if (isUploading || (uploadedFile && !isComplete)) {
    return (
      <div className="rounded-lg border-2 border-dashed border-accent bg-accent/5 p-6">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
            <Music className="h-6 w-6 text-accent animate-pulse" />
          </div>
          <div className="w-full max-w-xs space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground truncate max-w-[200px]">
                {uploadedFile?.name}
              </span>
              <span className="text-muted-foreground">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
          <p className="text-sm text-muted-foreground">
            A carregar ficheiro...
          </p>
        </div>
      </div>
    );
  }

  if (isComplete && uploadedFile) {
    return (
      <div className="rounded-lg border-2 border-dashed border-green-500 bg-green-50 dark:bg-green-950/20 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-foreground truncate max-w-[200px]">
                {uploadedFile.name}
              </p>
              <p className="text-sm text-green-600">
                Upload concluído com sucesso
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRemove}
            className="text-muted-foreground hover:text-destructive"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div
        {...getRootProps()}
        className={cn(
          "relative cursor-pointer rounded-lg border-2 border-dashed p-8 transition-colors",
          isDragActive
            ? "border-accent bg-accent/5"
            : "border-border hover:border-accent hover:bg-muted/30",
          displayError && "border-destructive bg-destructive/5"
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4 text-center">
          <div
            className={cn(
              "flex h-16 w-16 items-center justify-center rounded-full",
              isDragActive ? "bg-accent/20" : "bg-muted"
            )}
          >
            {displayError ? (
              <AlertCircle className="h-8 w-8 text-destructive" />
            ) : (
              <Upload
                className={cn(
                  "h-8 w-8",
                  isDragActive ? "text-accent" : "text-muted-foreground"
                )}
              />
            )}
          </div>
          {isDragActive ? (
            <div>
              <p className="text-lg font-medium text-accent">
                Largue o ficheiro aqui
              </p>
            </div>
          ) : (
            <div>
              <p className="text-lg font-medium text-foreground">
                Arraste o ficheiro de áudio aqui
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                ou clique para selecionar
              </p>
            </div>
          )}
          <p className="text-xs text-muted-foreground">
            Formatos: MP3, M4A, WAV • Máximo: 100MB
          </p>
        </div>
      </div>
      {displayError && (
        <p className="text-sm text-destructive flex items-center gap-1">
          <AlertCircle className="h-4 w-4" />
          {displayError}
        </p>
      )}
    </div>
  );
}
