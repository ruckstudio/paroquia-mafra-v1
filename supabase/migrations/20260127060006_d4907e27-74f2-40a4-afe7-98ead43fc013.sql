
-- Inserir horários de missas de teste com tipos válidos
INSERT INTO public.horarios_missas (dia_semana, hora, local, tipo, ativo, observacao) VALUES
(0, '09:00:00', 'Igreja Matriz', 'dominical', true, 'Missa com coro'),
(0, '11:30:00', 'Igreja Matriz', 'dominical', true, 'Missa solene'),
(0, '18:00:00', 'Capela de São Pedro', 'dominical', true, null),
(6, '18:30:00', 'Igreja Matriz', 'dominical', true, 'Missa vespertina de sábado'),
(2, '09:00:00', 'Igreja Matriz', 'ferial', true, null),
(4, '09:00:00', 'Igreja Matriz', 'ferial', true, null),
(5, '18:00:00', 'Igreja Matriz', 'especial', true, 'Adoração ao Santíssimo');
