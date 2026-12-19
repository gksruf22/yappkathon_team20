-- TO. MYSELF 1단계: 프로필, 트리, 내 상자. Supabase SQL Editor에서 한 번 실행한다.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nickname text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.trees (
  user_id uuid primary key references auth.users (id) on delete cascade,
  decorations jsonb not null default '[]'::jsonb,
  ornament_public boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.boxes (
  user_id uuid primary key references auth.users (id) on delete cascade,
  items jsonb not null default '[]'::jsonb,
  ribbon text not null,
  wrap_color text not null,
  letter text not null default '',
  packed_at date not null,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.trees enable row level security;
alter table public.boxes enable row level security;

-- 본인 행만 읽고 쓴다. (다른 사람에게 보이는 조회는 3단계에서 별도 함수로 연다)
create policy "own profile" on public.profiles for select using (auth.uid() = id);
create policy "own tree" on public.trees for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own box" on public.boxes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 가입하면 랜덤 별명과 빈 트리를 만든다. 이메일은 프로필에 복사하지 않는다.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  adj text[] := array['눈 내리는','조용한','포근한','졸린','반짝이는','느긋한','따뜻한','새벽의'];
  noun text[] := array['여우','토끼','고래','다람쥐','부엉이','펭귄','사슴','곰'];
begin
  insert into public.profiles (id, nickname)
  values (new.id, adj[1 + floor(random() * array_length(adj, 1))::int] || ' ' || noun[1 + floor(random() * array_length(noun, 1))::int]);
  insert into public.trees (user_id) values (new.id);
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
