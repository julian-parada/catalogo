-- 017 · Foto de portada para celular (cuadrada), opcional
-- Si la tienda no sube una, el celular usa la foto de PC (como hoy).
-- Se puede correr dos veces.
alter table public.configuracion
  add column if not exists banner_movil_url text;
