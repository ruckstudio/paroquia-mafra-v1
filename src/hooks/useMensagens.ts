import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";

export type Mensagem = Tables<"mensagens_contacto">;

export interface MensagensFilters {
  search?: string;
  lida?: boolean;
}

export function useMensagens(filters?: MensagensFilters) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["mensagens", filters],
    queryFn: async () => {
      let q = supabase
        .from("mensagens_contacto")
        .select("*")
        .order("created_at", { ascending: false });

      if (filters?.lida !== undefined) {
        q = q.eq("lida", filters.lida);
      }

      const { data, error } = await q;
      if (error) throw error;

      if (filters?.search && data) {
        const s = filters.search.toLowerCase();
        return data.filter((m) =>
          [m.nome, m.email, m.assunto].some((f) => f?.toLowerCase().includes(s))
        );
      }

      return data as Mensagem[];
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, lida }: { id: string; lida: boolean }) => {
      const { error } = await supabase
        .from("mensagens_contacto")
        .update({ lida })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mensagens"] });
      queryClient.invalidateQueries({ queryKey: ["mensagens-nao-lidas"] });
    },
    onError: (error) => {
      toast({ title: "Erro ao atualizar", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("mensagens_contacto").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mensagens"] });
      queryClient.invalidateQueries({ queryKey: ["mensagens-nao-lidas"] });
      toast({ title: "Mensagem eliminada", description: "A mensagem foi removida." });
    },
    onError: (error) => {
      toast({ title: "Erro ao eliminar", description: error.message, variant: "destructive" });
    },
  });

  return {
    mensagens: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    toggleLida: updateMutation.mutateAsync,
    deleteMensagem: deleteMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}

export function useMensagem(id: string | undefined) {
  return useQuery({
    queryKey: ["mensagem", id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("mensagens_contacto")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data as Mensagem | null;
    },
    enabled: !!id,
  });
}

export function useMensagensNaoLidas() {
  return useQuery({
    queryKey: ["mensagens-nao-lidas"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("mensagens_contacto")
        .select("*", { count: "exact", head: true })
        .eq("lida", false);
      if (error) throw error;
      return count ?? 0;
    },
  });
}
