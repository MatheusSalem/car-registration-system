-- Rode este script no SQL Editor do seu projeto Supabase (Database > SQL Editor).

create table if not exists public.cars (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  modelo text not null,
  fabricante text not null,
  ano integer not null check (ano >= 1886 and ano <= 2100),
  created_at timestamptz not null default now()
);

alter table public.cars enable row level security;

-- Cada usuário só vê, cria, edita e apaga os próprios carros.
create policy "Users can view own cars"
  on public.cars for select
  using (auth.uid() = user_id);

create policy "Users can insert own cars"
  on public.cars for insert
  with check (auth.uid() = user_id);

create policy "Users can update own cars"
  on public.cars for update
  using (auth.uid() = user_id);

create policy "Users can delete own cars"
  on public.cars for delete
  using (auth.uid() = user_id);

create index if not exists cars_user_id_idx on public.cars(user_id);
