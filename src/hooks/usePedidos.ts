import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tables, TablesUpdate } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";

export type Pedido = Tables<"pedidos_sacramentos">;
export type PedidoUpdate = TablesUpdate<"pedidos_sacramentos">;

export type TipoPedido = "batismo" | "casamento" | "catequese" | "voluntariado";
export type EstadoPedido = "pendente" | "em_analise" | "aprovado" | "rejeitado" | "concluido";

export const TIPO_LABELS: Record<string, string> = {
  batismo: "Batismo",
  casamento: "Casamento",
  catequese: "Catequese",
  voluntariado: "Voluntariado",
};

export const ESTADO_LABELS: Record<string, string> = {
  pendente: "Pendente",
  em_analise: "Em Análise",
  aprovado: "Aprovado",
  rejeitado: "Rejeitado",
  concluido: "Concluído",
};

export const ESTADO_COLORS: Record<string, { bg: string; text: string }> = {
  pendente: { bg: "bg-orange-100 dark:bg-orange-900/30", text: "text-orange-700 dark:text-orange-400" },
  em_analise: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-400" },
  aprovado: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-700 dark:text-green-400" },
  rejeitado: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-400" },
  concluido: { bg: "bg-gray-100 dark:bg-gray-800", text: "text-gray-700 dark:text-gray-400" },
};

export interface PedidosFilters {
  tipo?: TipoPedido;
  estado?: EstadoPedido;
  search?: string;
}

export interface PedidoDados {
  nome?: string;
  email?: string;
  telefone?: string;
  morada?: string;
  data_nascimento?: string;
  // Batismo
  nome_crianca?: string;
  data_nascimento_crianca?: string;
  nome_pai?: string;
  nome_mae?: string;
  nome_padrinho?: string;
  nome_madrinha?: string;
  // Casamento
  nome_noivo?: string;
  nome_noiva?: string;
  data_casamento_pretendida?: string;
  // Catequese
  ano_catequese?: string;
  // Voluntariado
  area_interesse?: string;
  disponibilidade?: string;
  experiencia?: string;
  // Other fields
  [key: string]: string | undefined;
}

export function usePedidos(filters?: PedidosFilters) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["pedidos", filters],
    queryFn: async () => {
      let q = supabase
        .from("pedidos_sacramentos")
        .select("*")
        .order("created_at", { ascending: false });

      if (filters?.tipo) {
        q = q.eq("tipo", filters.tipo);
      }

      if (filters?.estado) {
        q = q.eq("estado", filters.estado);
      }

      const { data, error } = await q;

      if (error) throw error;
      
      // Client-side search filter (searches in dados JSON)
      if (filters?.search && data) {
        const searchLower = filters.search.toLowerCase();
        return data.filter((pedido) => {
          const dados = pedido.dados as PedidoDados;
          const searchableFields = [
            dados.nome,
            dados.email,
            dados.nome_crianca,
            dados.nome_noivo,
            dados.nome_noiva,
            pedido.numero_pedido,
          ];
          return searchableFields.some(
            (field) => field?.toLowerCase().includes(searchLower)
          );
        });
      }

      return data as Pedido[];
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...updates }: PedidoUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from("pedidos_sacramentos")
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pedidos"] });
      toast({
        title: "Pedido atualizado",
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
      const { error } = await supabase
        .from("pedidos_sacramentos")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pedidos"] });
      toast({
        title: "Pedido eliminado",
        description: "O pedido foi removido.",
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

  // Count by type
  const countsByType = useQuery({
    queryKey: ["pedidos-counts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("pedidos_sacramentos")
        .select("tipo");

      if (error) throw error;

      const counts: Record<string, number> = {
        batismo: 0,
        casamento: 0,
        catequese: 0,
        voluntariado: 0,
      };

      data?.forEach((p) => {
        if (counts[p.tipo] !== undefined) {
          counts[p.tipo]++;
        }
      });

      return counts;
    },
  });

  return {
    pedidos: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    updatePedido: updateMutation.mutateAsync,
    deletePedido: deleteMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    countsByType: countsByType.data ?? {},
  };
}

export function usePedido(id: string | undefined) {
  return useQuery({
    queryKey: ["pedido", id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("pedidos_sacramentos")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      return data as Pedido | null;
    },
    enabled: !!id,
  });
}
