
CREATE POLICY "anyone upload designs" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'designs');
CREATE POLICY "admin read designs" ON storage.objects FOR SELECT TO authenticated USING (bucket_id='designs' AND public.has_role(auth.uid(),'admin'));
CREATE POLICY "anyone upload proofs" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'payment-proofs');
CREATE POLICY "admin read proofs" ON storage.objects FOR SELECT TO authenticated USING (bucket_id='payment-proofs' AND public.has_role(auth.uid(),'admin'));
