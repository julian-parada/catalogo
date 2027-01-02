-- Anticipo (%) que paga el cliente al pedir productos "por pedido".
-- 0 = sin anticipo (por defecto). Se configura en Ajustes.
alter table public.configuracion add column if not exists anticipo_pct integer not null default 0;
alter table public.configuracion drop constraint if exists configuracion_anticipo_pct_check;
alter table public.configuracion add constraint configuracion_anticipo_pct_check check (anticipo_pct between 0 and 100);
