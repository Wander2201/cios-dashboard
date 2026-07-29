-- supabase/schema.sql
--
-- Esquema inicial para guardar historial de métricas de Instagram. Sin esto, el dashboard
-- solo puede mostrar el estado actual (lo que devuelve la Graph API hoy) — este historial es
-- lo que después permite comparativas "este post vs. tu promedio" en el reporte PDF y en el
-- Dashboard, y alimentará la futura IA Estratégica (Bloque 2).

create table if not exists accounts (
  id uuid primary key default gen_random_uuid(),
  ig_user_id text unique not null,
  username text not null,
  created_at timestamptz not null default now()
);

create table if not exists media_snapshots (
  id uuid primary key default gen_random_uuid(),
  account_id uuid references accounts (id) on delete cascade,
  media_id text not null,
  media_type text,
  caption text,
  permalink text,
  posted_at timestamptz,
  captured_at timestamptz not null default now(),
  reach integer,
  saved integer,
  likes integer,
  comments integer,
  shares integer,
  plays integer,
  engagement_rate numeric,
  unique (media_id, captured_at)
);

create index if not exists media_snapshots_account_idx on media_snapshots (account_id, posted_at desc);

-- Habilitar RLS y dejar solo lectura pública de agregados si en algún momento se expone
-- esto directamente al navegador. Mientras tanto, todo el acceso de escritura debe pasar
-- por el service role key desde el servidor (route handlers / cron), nunca desde el cliente.
alter table accounts enable row level security;
alter table media_snapshots enable row level security;
