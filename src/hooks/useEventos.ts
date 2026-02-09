import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";

export type Evento = Tables<"eventos">;
export type EventoInsert = TablesInsert<"eventos">;
export type EventoUpdate = TablesUpdate<"eventos">;

export type CategoriaEvento = "liturgica" | "cultural" | "social" | "formacao" | "jovens" | "outro";

export const CATEGORIA_LABELS: Record<CategoriaEvento, string> = {
  liturgica: "Litúrgica",
  cultural: "Cultural",
  social: "Social",
  formacao: "Formação",
  jovens: "Jovens",
  outro: "Outro",
};

export const CATEGORIA_COLORS: Record<CategoriaEvento, { bg: string; text: string }> = {
  liturgica: { bg: "bg-purple-100 dark:bg-purple-900/30", text: "text-purple-700 dark:text-purple-400" },
  cultural: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-400" },
  social: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-700 dark:text-green-400" },
  formacao: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-400" },
  jovens: { bg: "bg-pink-100 dark:bg-pink-900/30", text: "text-pink-700 dark:text-pink-400" },
  outro: { bg: "bg-gray-100 dark:bg-gray-900/30", text: "text-gray-700 dark:text-gray-400" },
};

export interface EventosFilters {
  categoria?: CategoriaEvento;
  publicado?: boolean;
  search?: string;
}

export function useEventos(filters?: EventosFilters) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["eventos", filters],
    queryFn: async () => {
      let q = supabase
        .from("eventos")
        .select("*")
        .order("data_inicio", { ascending: false });

      if (filters?.categoria) {
        q = q.eq("categoria", filters.categoria);
      }

      if (filters?.publicado !== undefined) {
        q = q.eq("publicado", filters.publicado);
      }

      const { data, error } = await q;
      if (error) throw error;

      if (filters?.search && data) {
        const searchLower = filters.search.toLowerCase();
        return data.filter(
          (e) =>
            e.titulo.toLowerCase().includes(searchLower) ||
            e.descricao?.toLowerCase().includes(searchLower) ||
            e.local.toLowerCase().includes(searchLower)
        );
      }

      return data as Evento[];
    },
  });

  const createMutation = useMutation({
    mutationFn: async (evento: EventoInsert) => {
      const { data, error } = await supabase
        .from("eventos")
        .insert(evento)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["eventos"] });
      toast({ title: "Evento criado", description: "O evento foi criado com sucesso." });
    },
    onError: (error) => {
      toast({ title: "Erro ao criar", description: error.message, variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...updates }: EventoUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from("eventos")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["eventos"] });
      toast({ title: "Evento atualizado", description: "As alterações foram guardadas." });
    },
    onError: (error) => {
      toast({ title: "Erro ao atualizar", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("eventos").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["eventos"] });
      toast({ title: "Evento eliminado", description: "O evento foi removido." });
    },
    onError: (error) => {
      toast({ title: "Erro ao eliminar", description: error.message, variant: "destructive" });
    },
  });

  const togglePublicadoMutation = useMutation({
    mutationFn: async ({ id, publicado }: { id: string; publicado: boolean }) => {
      const { data, error } = await supabase
        .from("eventos")
        .update({ publicado })
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["eventos"] });
      toast({
        title: data.publicado ? "Evento publicado" : "Evento ocultado",
        description: data.publicado
          ? "O evento está agora visível no site."
          : "O evento foi ocultado do site.",
      });
    },
    onError: (error) => {
      toast({ title: "Erro ao alterar estado", description: error.message, variant: "destructive" });
    },
  });

  return {
    eventos: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    createEvento: createMutation.mutateAsync,
    updateEvento: updateMutation.mutateAsync,
    deleteEvento: deleteMutation.mutateAsync,
    togglePublicado: togglePublicadoMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isToggling: togglePublicadoMutation.isPending,
  };
}

export function useEvento(id: string | undefined) {
  return useQuery({
    queryKey: ["evento", id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("eventos")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data as Evento | null;
    },
    enabled: !!id,
  });
}
