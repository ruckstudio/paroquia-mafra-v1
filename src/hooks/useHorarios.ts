import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";
import { useToast } from "@/hooks/use-toast";

export type Horario = Tables<"horarios_missas">;
export type HorarioInsert = TablesInsert<"horarios_missas">;
export type HorarioUpdate = TablesUpdate<"horarios_missas">;

export type TipoHorario = "dominical" | "ferial" | "especial";

export const TIPO_LABELS: Record<TipoHorario, string> = {
  dominical: "Missa Dominical",
  ferial: "Missa Ferial",
  especial: "Celebração Especial",
};

export const TIPO_COLORS: Record<TipoHorario, { bg: string; text: string }> = {
  dominical: { bg: "bg-purple-100 dark:bg-purple-900/30", text: "text-purple-700 dark:text-purple-400" },
  ferial: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-400" },
  especial: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-400" },
};

export const DIAS_SEMANA: Record<number, string> = {
  0: "Domingo",
  1: "Segunda-feira",
  2: "Terça-feira",
  3: "Quarta-feira",
  4: "Quinta-feira",
  5: "Sexta-feira",
  6: "Sábado",
};

export interface HorariosFilters {
  tipo?: TipoHorario;
  ativo?: boolean;
}

export function useHorarios(filters?: HorariosFilters) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["horarios", filters],
    queryFn: async () => {
      let q = supabase
        .from("horarios_missas")
        .select("*")
        .order("dia_semana", { ascending: true })
        .order("hora", { ascending: true });

      if (filters?.tipo) {
        q = q.eq("tipo", filters.tipo);
      }

      if (filters?.ativo !== undefined) {
        q = q.eq("ativo", filters.ativo);
      }

      const { data, error } = await q;
      if (error) throw error;
      return data as Horario[];
    },
  });

  const createMutation = useMutation({
    mutationFn: async (horario: HorarioInsert) => {
      const { data, error } = await supabase
        .from("horarios_missas")
        .insert(horario)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["horarios"] });
      toast({ title: "Horário criado", description: "O horário foi criado com sucesso." });
    },
    onError: (error) => {
      toast({ title: "Erro ao criar", description: error.message, variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...updates }: HorarioUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from("horarios_missas")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["horarios"] });
      toast({ title: "Horário atualizado", description: "As alterações foram guardadas." });
    },
    onError: (error) => {
      toast({ title: "Erro ao atualizar", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("horarios_missas").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["horarios"] });
      toast({ title: "Horário eliminado", description: "O horário foi removido." });
    },
    onError: (error) => {
      toast({ title: "Erro ao eliminar", description: error.message, variant: "destructive" });
    },
  });

  const toggleAtivoMutation = useMutation({
    mutationFn: async ({ id, ativo }: { id: string; ativo: boolean }) => {
      const { data, error } = await supabase
        .from("horarios_missas")
        .update({ ativo })
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["horarios"] });
      toast({
        title: data.ativo ? "Horário ativado" : "Horário desativado",
        description: data.ativo
          ? "O horário está agora visível no site."
          : "O horário foi ocultado do site.",
      });
    },
    onError: (error) => {
      toast({ title: "Erro ao alterar estado", description: error.message, variant: "destructive" });
    },
  });

  return {
    horarios: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    createHorario: createMutation.mutateAsync,
    updateHorario: updateMutation.mutateAsync,
    deleteHorario: deleteMutation.mutateAsync,
    toggleAtivo: toggleAtivoMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isToggling: toggleAtivoMutation.isPending,
  };
}

export function useHorario(id: string | undefined) {
  return useQuery({
    queryKey: ["horario", id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("horarios_missas")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data as Horario | null;
    },
    enabled: !!id,
  });
}
