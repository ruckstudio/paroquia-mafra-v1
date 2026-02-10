-- Add new configuration keys for parish contact info
INSERT INTO public.configuracoes (chave, valor) VALUES
  ('paroquia_telefone', '+351 261 816 170'),
  ('paroquia_morada', 'Terreiro D. João V'),
  ('paroquia_morada_linha2', '2640-492 Mafra'),
  ('paroquia_horario_secretaria', 'Segunda a Sexta: 9h30 – 12h30 / 14h30 – 18h00 | Sábado: 9h30 – 12h30')
ON CONFLICT (chave) DO NOTHING;