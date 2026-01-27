import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";

export type Aviso = Tables<"avisos">;
export type AvisoInsert = TablesInsert<"avisos">;
export type AvisoUpdate = TablesUpdate<"avisos">;

export type TipoAviso = "urgente" | "importante" | "informativo";

export const TIPO_LABELS: Record<TipoAviso, string> = {
  urgente: "Urgente",
  importante: "Importante",
  informativo: "Informativo",
};

export const TIPO_COLORS: Record<TipoAviso, { bg: string; text: string; border: string }> = {
  urgente: { 
    bg: "bg-red-100 dark:bg-red-900/30", 
    text: "text-red-700 dark:text-red-400",
    border: "border-red-200 dark:border-red-800"
  },
  importante: { 
    bg: "bg-amber-100 dark:bg-amber-900/30", 
    text: "text-amber-700 dark:text-amber-400",
    border: "border-amber-200 dark:border-amber-800"
  },
  informativo: { 
    bg: "bg-blue-100 dark:bg-blue-900/30", 
    text: "text-blue-700 dark:text-blue-400",
    border: "border-blue-200 dark:border-blue-800"
  },
};

export interface AvisosFilters {
  tipo?: TipoAviso;
  ativo?: boolean;
  search?: string;
}

export function useAvisos(filters?: AvisosFilters) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["avisos", filters],
    queryFn: async () => {
      let q = supabase
        .from("avisos")
        .select("*")
        .order("created_at", { ascending: false });

      if (filters?.tipo) {
        q = q.eq("tipo", filters.tipo);
      }

      if (filters?.ativo !== undefined) {
        q = q.eq("ativo", filters.ativo);
      }

      const { data, error } = await q;

      if (error) throw error;

      // Client-side search filter
      if (filters?.search && data) {
        const searchLower = filters.search.toLowerCase();
        return data.filter((aviso) => {
          return (
            aviso.titulo.toLowerCase().includes(searchLower) ||
            aviso.conteudo?.toLowerCase().includes(searchLower)
          );
        });
      }

      return data as Aviso[];
    },
  });

  const createMutation = useMutation({
    mutationFn: async (aviso: AvisoInsert) => {
      const { data, error } = await supabase
        .from("avisos")
        .insert(aviso)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["avisos"] });
      toast({
        title: "Aviso criado",
        description: "O aviso foi criado com sucesso.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erro ao criar",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...updates }: AvisoUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from("avisos")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["avisos"] });
      toast({
        title: "Aviso atualizado",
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
      const { error } = await supabase.from("avisos").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["avisos"] });
      toast({
        title: "Aviso eliminado",
        description: "O aviso foi removido.",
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

  const toggleAtivoMutation = useMutation({
    mutationFn: async ({ id, ativo }: { id: string; ativo: boolean }) => {
      const { data, error } = await supabase
        .from("avisos")
        .update({ ativo })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["avisos"] });
      toast({
        title: data.ativo ? "Aviso ativado" : "Aviso desativado",
        description: data.ativo
          ? "O aviso está agora visível no site."
          : "O aviso foi ocultado do site.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erro ao alterar estado",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Count by type
  const countsByType = useQuery({
    queryKey: ["avisos-counts"],
    queryFn: async () => {
      const { data, error } = await supabase.from("avisos").select("tipo, ativo");

      if (error) throw error;

      const counts = {
        urgente: 0,
        importante: 0,
        informativo: 0,
        ativos: 0,
        inativos: 0,
      };

      data?.forEach((a) => {
        if (counts[a.tipo as TipoAviso] !== undefined) {
          counts[a.tipo as TipoAviso]++;
        }
        if (a.ativo) {
          counts.ativos++;
        } else {
          counts.inativos++;
        }
      });

      return counts;
    },
  });

  return {
    avisos: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    createAviso: createMutation.mutateAsync,
    updateAviso: updateMutation.mutateAsync,
    deleteAviso: deleteMutation.mutateAsync,
    toggleAtivo: toggleAtivoMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isToggling: toggleAtivoMutation.isPending,
    countsByType: countsByType.data ?? {
      urgente: 0,
      importante: 0,
      informativo: 0,
      ativos: 0,
      inativos: 0,
    },
  };
}

export function useAviso(id: string | undefined) {
  return useQuery({
    queryKey: ["aviso", id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("avisos")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      return data as Aviso | null;
    },
    enabled: !!id,
  });
}
