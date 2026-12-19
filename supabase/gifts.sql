-- TO. MYSELF: 받은 선물. schema.sql 다음에 SQL Editor에서 한 번 실행한다.
-- 표를 직접 읽을 수 없게 하고(정책 없음), 함수로만 다룬다. 그래야 보낸 사람 id가 어떤 응답에도 나가지 않는다.

create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  to_user uuid not null references auth.users (id) on delete cascade,
  from_user uuid references auth.users (id) on delete set null, -- null이면 서비스가 보낸 선물
  wrap_color text not null,
  line text not null check (char_length(line) <= 100),
  created_at timestamptz not null default now(),
  opened_at timestamptz
);
alter table public.gifts enable row level security;

-- 내가 받은 선물. 보낸 사람은 별명만 보인다.
create or replace function public.my_gifts()
returns table (id uuid, wrap_color text, line text, from_label text, opened_at timestamptz)
language sql security definer set search_path = public as $$
  select g.id, g.wrap_color, g.line, coalesce(p.nickname, '이 서비스'), g.opened_at
  from public.gifts g left join public.profiles p on p.id = g.from_user
  where g.to_user = auth.uid()
  order by g.created_at, g.id;
$$;

create or replace function public.open_gift(gift_id uuid) returns void
language sql security definer set search_path = public as $$
  update public.gifts set opened_at = now() where id = gift_id and to_user = auth.uid() and opened_at is null;
$$;

-- 처음 로그인하면 서비스가 보내는 선물 3개. 받은 선물이 하나도 없을 때만 넣는다.
create or replace function public.seed_my_gifts() returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or exists (select 1 from public.gifts where to_user = auth.uid()) then return; end if;
  insert into public.gifts (to_user, wrap_color, line) values
    (auth.uid(), 'knit', '연말엔 다들 한두 개쯤 남겨 둬요'),
    (auth.uid(), 'gold', '놓은 목표도 한 해의 일부예요'),
    (auth.uid(), 'cream', '내년 일은 내년의 내가 이어서 해요');
end $$;

revoke all on function public.my_gifts(), public.open_gift(uuid), public.seed_my_gifts() from public, anon;
grant execute on function public.my_gifts(), public.open_gift(uuid), public.seed_my_gifts() to authenticated;
