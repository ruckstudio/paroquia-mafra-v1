import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";

export type Homilia = Tables<"homilias">;
export type HomiliaInsert = TablesInsert<"homilias">;
export type HomiliaUpdate = TablesUpdate<"homilias">;

export interface HomiliasFilters {
  search?: string;
  tempoLiturgico?: string;
  dateFrom?: Date;
  dateTo?: Date;
  publicado?: boolean;
}

export function useHomilias(filters?: HomiliasFilters) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["homilias", filters],
    queryFn: async () => {
      let q = supabase
        .from("homilias")
        .select("*")
        .order("data", { ascending: false });

      if (filters?.search) {
        q = q.or(`titulo.ilike.%${filters.search}%,evangelho_referencia.ilike.%${filters.search}%`);
      }

      if (filters?.tempoLiturgico) {
        q = q.eq("tempo_liturgico", filters.tempoLiturgico);
      }

      if (filters?.dateFrom) {
        q = q.gte("data", filters.dateFrom.toISOString().split("T")[0]);
      }

      if (filters?.dateTo) {
        q = q.lte("data", filters.dateTo.toISOString().split("T")[0]);
      }

      if (filters?.publicado !== undefined) {
        q = q.eq("publicado", filters.publicado);
      }

      const { data, error } = await q;

      if (error) throw error;
      return data as Homilia[];
    },
  });

  const createMutation = useMutation({
    mutationFn: async (homilia: HomiliaInsert) => {
      const { data, error } = await supabase
        .from("homilias")
        .insert(homilia)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["homilias"] });
      toast({
        title: "Homilia criada",
        description: "A homilia foi guardada com sucesso.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erro ao criar homilia",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...updates }: HomiliaUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from("homilias")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["homilias"] });
      toast({
        title: "Homilia atualizada",
        description: "As alterações foram guardadas.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erro ao atualizar",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      // First get the audio URL to delete the file
      const { data: homilia } = await supabase
        .from("homilias")
        .select("audio_url")
        .eq("id", id)
        .single();

      if (homilia?.audio_url) {
        // Extract file path from URL
        const url = new URL(homilia.audio_url);
        const pathParts = url.pathname.split("/storage/v1/object/public/homilias/");
        if (pathParts[1]) {
          await supabase.storage.from("homilias").remove([pathParts[1]]);
        }
      }

      const { error } = await supabase.from("homilias").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["homilias"] });
      toast({
        title: "Homilia eliminada",
        description: "A homilia foi removida permanentemente.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erro ao eliminar",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return {
    homilias: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    createHomilia: createMutation.mutateAsync,
    updateHomilia: updateMutation.mutateAsync,
    deleteHomilia: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}

export function useHomilia(id: string | undefined) {
  return useQuery({
    queryKey: ["homilia", id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("homilias")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data as Homilia;
    },
    enabled: !!id,
  });
}

export function useUploadAudio() {
  const { toast } = useToast();
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const uploadAudio = async (file: File): Promise<string> => {
    setIsUploading(true);
    setProgress(0);

    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `audios/${fileName}`;

      // Simulate progress since Supabase doesn't provide real progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90));
      }, 200);

      const { error: uploadError } = await supabase.storage
        .from("homilias")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      clearInterval(progressInterval);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from("homilias")
        .getPublicUrl(filePath);

      setProgress(100);
      return urlData.publicUrl;
    } catch (error: any) {
      toast({
        title: "Erro no upload",
        description: error.message,
        variant: "destructive",
      });
      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  const deleteAudio = async (audioUrl: string) => {
    try {
      const url = new URL(audioUrl);
      const pathParts = url.pathname.split("/storage/v1/object/public/homilias/");
      if (pathParts[1]) {
        await supabase.storage.from("homilias").remove([pathParts[1]]);
      }
    } catch (error: any) {
      console.error("Error deleting audio:", error);
    }
  };

  return {
    uploadAudio,
    deleteAudio,
    progress,
    isUploading,
  };
}
