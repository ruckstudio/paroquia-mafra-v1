import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

// Types
export type Aviso = Tables<"avisos">;
export type Evento = Tables<"eventos">;
export type HorarioMissa = Tables<"horarios_missas">;
export type Homilia = Tables<"homilias">;

/**
 * Fetch active avisos (announcements) for public display
 */
export function usePublicAvisos(limit = 5) {
  return useQuery({
    queryKey: ["public-avisos", limit],
    queryFn: async () => {
      const now = new Date().toISOString();
      const { data, error } = await supabase
        .from("avisos")
        .select("*")
        .eq("ativo", true)
        .or(`data_expiracao.is.null,data_expiracao.gt.${now}`)
        .order("tipo", { ascending: true }) // urgente first
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data as Aviso[];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Fetch upcoming published events
 */
export function usePublicEventos(limit = 5) {
  return useQuery({
    queryKey: ["public-eventos", limit],
    queryFn: async () => {
      const now = new Date().toISOString();
      const { data, error } = await supabase
        .from("eventos")
        .select("*")
        .eq("publicado", true)
        .gte("data_inicio", now)
        .order("data_inicio", { ascending: true })
        .limit(limit);

      if (error) throw error;
      return data as Evento[];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Fetch active mass schedules
 */
export function usePublicHorarios() {
  return useQuery({
    queryKey: ["public-horarios"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("horarios_missas")
        .select("*")
        .eq("ativo", true)
        .order("dia_semana", { ascending: true })
        .order("hora", { ascending: true });

      if (error) throw error;
      return data as HorarioMissa[];
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

/**
 * Fetch the latest published homily
 */
export function useLatestHomilia() {
  return useQuery({
    queryKey: ["latest-homilia"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("homilias")
        .select("*")
        .eq("publicado", true)
        .order("data", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      return data as Homilia | null;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Fetch published homilies with pagination
 */
export function usePublicHomilias(limit = 10, offset = 0) {
  return useQuery({
    queryKey: ["public-homilias", limit, offset],
    queryFn: async () => {
      const { data, error, count } = await supabase
        .from("homilias")
        .select("*", { count: "exact" })
        .eq("publicado", true)
        .order("data", { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) throw error;
      return { data: data as Homilia[], count };
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// Helper to format day of week from number
export const diasSemana: Record<number, string> = {
  0: "Domingo",
  1: "Segunda-feira",
  2: "Terça-feira",
  3: "Quarta-feira",
  4: "Quinta-feira",
  5: "Sexta-feira",
  6: "Sábado",
};

// Helper to get short day name
export const diasSemanaCurtos: Record<number, string> = {
  0: "Dom",
  1: "Seg",
  2: "Ter",
  3: "Qua",
  4: "Qui",
  5: "Sex",
  6: "Sáb",
};

// Helper to format time from HH:MM:SS to HH:MM
export function formatTime(time: string): string {
  return time.slice(0, 5);
}

// Helper to format duration in seconds to MM:SS
export function formatDuration(seconds: number | null): string {
  if (!seconds) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

// Helper to format date in Portuguese
export function formatDatePt(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Helper to format event date for cards
export function formatEventDate(dateString: string): { day: string; month: string } {
  const date = new Date(dateString);
  return {
    day: date.getDate().toString(),
    month: date.toLocaleDateString("pt-PT", { month: "short" }).replace(".", ""),
  };
}
