-- Tez - aniversário e foto do perfil, os dois opcionais. Valem as mesmas regras
-- de acesso da tabela, e a exclusão da conta leva os dois junto.
--
-- A foto é guardada aqui mesmo, já reduzida pelo site (src/tez/photo.ts): uma
-- imagem pequena em texto, sem arquivo à parte para proteger ou apagar.
alter table public.profiles
  add column birthday date check (birthday >= '1900-01-01'),
  add column photo text check (photo like 'data:image/jpeg;base64,%' and char_length(photo) <= 200000);
