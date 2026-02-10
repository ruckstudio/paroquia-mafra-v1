export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      avisos: {
        Row: {
          ativo: boolean | null
          conteudo: string | null
          created_at: string | null
          created_by: string | null
          data_expiracao: string | null
          data_publicacao: string | null
          id: string
          link_url: string | null
          tipo: string
          titulo: string
        }
        Insert: {
          ativo?: boolean | null
          conteudo?: string | null
          created_at?: string | null
          created_by?: string | null
          data_expiracao?: string | null
          data_publicacao?: string | null
          id?: string
          link_url?: string | null
          tipo: string
          titulo: string
        }
        Update: {
          ativo?: boolean | null
          conteudo?: string | null
          created_at?: string | null
          created_by?: string | null
          data_expiracao?: string | null
          data_publicacao?: string | null
          id?: string
          link_url?: string | null
          tipo?: string
          titulo?: string
        }
        Relationships: []
      }
      configuracoes: {
        Row: {
          chave: string
          updated_at: string
          valor: string
        }
        Insert: {
          chave: string
          updated_at?: string
          valor: string
        }
        Update: {
          chave?: string
          updated_at?: string
          valor?: string
        }
        Relationships: []
      }
      eventos: {
        Row: {
          categoria: string
          created_at: string | null
          created_by: string | null
          data_fim: string | null
          data_inicio: string
          descricao: string | null
          id: string
          imagem_url: string | null
          inscricao_necessaria: boolean | null
          limite_vagas: number | null
          local: string
          publicado: boolean | null
          slug: string | null
          titulo: string
        }
        Insert: {
          categoria: string
          created_at?: string | null
          created_by?: string | null
          data_fim?: string | null
          data_inicio: string
          descricao?: string | null
          id?: string
          imagem_url?: string | null
          inscricao_necessaria?: boolean | null
          limite_vagas?: number | null
          local: string
          publicado?: boolean | null
          slug?: string | null
          titulo: string
        }
        Update: {
          categoria?: string
          created_at?: string | null
          created_by?: string | null
          data_fim?: string | null
          data_inicio?: string
          descricao?: string | null
          id?: string
          imagem_url?: string | null
          inscricao_necessaria?: boolean | null
          limite_vagas?: number | null
          local?: string
          publicado?: boolean | null
          slug?: string | null
          titulo?: string
        }
        Relationships: []
      }
      homilias: {
        Row: {
          audio_url: string
          created_at: string | null
          created_by: string | null
          data: string
          downloads: number | null
          duracao: number | null
          evangelho_referencia: string | null
          evangelho_texto: string | null
          id: string
          publicado: boolean | null
          reproducoes: number | null
          slug: string | null
          tags: string[] | null
          tempo_liturgico: string | null
          titulo: string
          transcricao: string | null
          updated_at: string | null
        }
        Insert: {
          audio_url: string
          created_at?: string | null
          created_by?: string | null
          data: string
          downloads?: number | null
          duracao?: number | null
          evangelho_referencia?: string | null
          evangelho_texto?: string | null
          id?: string
          publicado?: boolean | null
          reproducoes?: number | null
          slug?: string | null
          tags?: string[] | null
          tempo_liturgico?: string | null
          titulo: string
          transcricao?: string | null
          updated_at?: string | null
        }
        Update: {
          audio_url?: string
          created_at?: string | null
          created_by?: string | null
          data?: string
          downloads?: number | null
          duracao?: number | null
          evangelho_referencia?: string | null
          evangelho_texto?: string | null
          id?: string
          publicado?: boolean | null
          reproducoes?: number | null
          slug?: string | null
          tags?: string[] | null
          tempo_liturgico?: string | null
          titulo?: string
          transcricao?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      horarios_missas: {
        Row: {
          ativo: boolean | null
          dia_semana: number
          hora: string
          id: string
          local: string
          observacao: string | null
          tipo: string
          updated_at: string | null
        }
        Insert: {
          ativo?: boolean | null
          dia_semana: number
          hora: string
          id?: string
          local: string
          observacao?: string | null
          tipo: string
          updated_at?: string | null
        }
        Update: {
          ativo?: boolean | null
          dia_semana?: number
          hora?: string
          id?: string
          local?: string
          observacao?: string | null
          tipo?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      mensagens_contacto: {
        Row: {
          assunto: string
          created_at: string
          email: string
          id: string
          lida: boolean
          mensagem: string
          nome: string
          telefone: string | null
        }
        Insert: {
          assunto: string
          created_at?: string
          email: string
          id?: string
          lida?: boolean
          mensagem: string
          nome: string
          telefone?: string | null
        }
        Update: {
          assunto?: string
          created_at?: string
          email?: string
          id?: string
          lida?: boolean
          mensagem?: string
          nome?: string
          telefone?: string | null
        }
        Relationships: []
      }
      pedidos_sacramentos: {
        Row: {
          created_at: string | null
          dados: Json
          data_agendada: string | null
          data_pretendida: string | null
          estado: string | null
          id: string
          notas_internas: string | null
          numero_pedido: string | null
          tipo: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          dados: Json
          data_agendada?: string | null
          data_pretendida?: string | null
          estado?: string | null
          id?: string
          notas_internas?: string | null
          numero_pedido?: string | null
          tipo: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          dados?: Json
          data_agendada?: string | null
          data_pretendida?: string | null
          estado?: string | null
          id?: string
          notas_internas?: string | null
          numero_pedido?: string | null
          tipo?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          id: string
          nome: string
          preferred_language: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          id: string
          nome: string
          preferred_language?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          id?: string
          nome?: string
          preferred_language?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "super_admin" | "admin" | "editor" | "viewer"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["super_admin", "admin", "editor", "viewer"],
    },
  },
} as const
