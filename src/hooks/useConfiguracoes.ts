import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useConfiguracoes(chaves?: string[]) {
  return useQuery({
    queryKey: ["configuracoes", chaves],
    queryFn: async () => {
      let query = supabase.from("configuracoes").select("chave, valor");
      if (chaves && chaves.length > 0) {
        query = query.in("chave", chaves);
      }
      const { data, error } = await query;
      if (error) throw error;
      const config: Record<string, string> = {};
      for (const row of data ?? []) {
        config[row.chave] = row.valor;
      }
      return config;
    },
    staleTime: 1000 * 60 * 10,
  });
}
