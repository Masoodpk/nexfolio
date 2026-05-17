create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.portfolios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  slug text not null unique,
  template_id text not null default 'studio',
  theme jsonb not null default '{"accent":"#c56f4f","font":"sans"}'::jsonb,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.portfolio_sections (
  id uuid primary key default gen_random_uuid(),
  portfolio_id uuid not null references public.portfolios(id) on delete cascade,
  type text not null,
  content jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.portfolios enable row level security;
alter table public.portfolio_sections enable row level security;

create policy "Users can view their profile"
on public.profiles for select
using (auth.uid() = id);

create policy "Users can update their profile"
on public.profiles for update
using (auth.uid() = id);

create policy "Users can create their profile"
on public.profiles for insert
with check (auth.uid() = id);

create policy "Users can view their portfolios"
on public.portfolios for select
using (auth.uid() = user_id or published = true);

create policy "Users can create portfolios"
on public.portfolios for insert
with check (auth.uid() = user_id);

create policy "Users can update their portfolios"
on public.portfolios for update
using (auth.uid() = user_id);

create policy "Users can delete their portfolios"
on public.portfolios for delete
using (auth.uid() = user_id);

create policy "Users can view sections"
on public.portfolio_sections for select
using (
  exists (
    select 1
    from public.portfolios
    where portfolios.id = portfolio_sections.portfolio_id
    and (portfolios.user_id = auth.uid() or portfolios.published = true)
  )
);

create policy "Users can create sections"
on public.portfolio_sections for insert
with check (
  exists (
    select 1
    from public.portfolios
    where portfolios.id = portfolio_sections.portfolio_id
    and portfolios.user_id = auth.uid()
  )
);

create policy "Users can update sections"
on public.portfolio_sections for update
using (
  exists (
    select 1
    from public.portfolios
    where portfolios.id = portfolio_sections.portfolio_id
    and portfolios.user_id = auth.uid()
  )
);

create policy "Users can delete sections"
on public.portfolio_sections for delete
using (
  exists (
    select 1
    from public.portfolios
    where portfolios.id = portfolio_sections.portfolio_id
    and portfolios.user_id = auth.uid()
  )
);

create index portfolio_sections_portfolio_order_idx
on public.portfolio_sections(portfolio_id, sort_order);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
