
-- Key-value table for parish settings
CREATE TABLE public.configuracoes (
  chave TEXT PRIMARY KEY,
  valor TEXT NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.configuracoes ENABLE ROW LEVEL SECURITY;

-- Anyone can read settings (public site needs them)
CREATE POLICY "Anyone can view configuracoes"
  ON public.configuracoes FOR SELECT
  USING (true);

-- Only admins/super_admins can modify
CREATE POLICY "Admins can manage configuracoes"
  ON public.configuracoes FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'super_admin'::app_role));

-- Seed default values
INSERT INTO public.configuracoes (chave, valor) VALUES
  ('paroquia_nome', 'Paróquia de São Bartolomeu'),
  ('paroquia_localizacao', 'Coimbra, Portugal'),
  ('paroquia_contacto', 'geral@paroquiasaobartolomeu.pt');
