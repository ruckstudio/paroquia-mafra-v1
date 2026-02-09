-- Fix: The public SELECT policy should be PERMISSIVE, not RESTRICTIVE
-- Drop the restrictive one and recreate as permissive
DROP POLICY IF EXISTS "Anyone can view horarios" ON public.horarios_missas;

CREATE POLICY "Anyone can view active horarios"
  ON public.horarios_missas
  FOR SELECT
  USING (ativo = true);
