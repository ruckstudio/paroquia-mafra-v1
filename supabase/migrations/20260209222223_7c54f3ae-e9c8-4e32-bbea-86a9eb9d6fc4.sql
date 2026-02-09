-- Allow anonymous users to insert sacrament requests (public forms)
CREATE POLICY "Anyone can submit pedidos"
ON public.pedidos_sacramentos
FOR INSERT
TO anon, authenticated
WITH CHECK (true);
