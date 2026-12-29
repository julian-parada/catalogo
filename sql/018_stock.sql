-- 018 · Unidades disponibles por producto (opcional) y su interruptor por tienda
-- Sin unidades escritas (null) el producto no muestra cantidad.
-- La tienda solo muestra las cantidades si mostrar_stock está activo en Ajustes (apagado por defecto).
-- Se puede correr dos veces.
alter table public.prendas add column if not exists stock integer;

do $$ begin
  alter table public.prendas add constraint prendas_stock_chk check (stock is null or stock >= 0);
exception when duplicate_object then null; end $$;

alter table public.configuracion add column if not exists mostrar_stock boolean not null default false;
