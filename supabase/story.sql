-- TO. MYSELF: 내 이야기(공개)와 직접 쓰는 응원의 말. send.sql 다음에 한 번 실행한다.
-- 이야기는 본인이 포장할 때 직접 적은 한 줄뿐이다. 목표 목록은 공개되지 않는다.

alter table public.boxes add column if not exists story text not null default '';
alter table public.boxes drop constraint if exists boxes_story_ok;
alter table public.boxes add constraint boxes_story_ok
  check (char_length(story) <= 100 and story !~* '(씨발|시발|병신|지랄|꺼져|죽어|죽고|자살|쓰레기)');

-- 이야기를 적은 사람만 목록에 나온다. 받은 선물이 적은 트리가 먼저.
drop function if exists public.browse_trees();
create function public.browse_trees()
returns table (user_id uuid, nickname text, story text, received int, wrap_color text)
language sql security definer set search_path = public as $$
  select p.id, p.nickname, b.story,
         (select count(*)::int from public.gifts g where g.to_user = p.id and g.from_user is not null),
         b.wrap_color
  from public.boxes b
  join public.profiles p on p.id = b.user_id
  where b.user_id <> auth.uid()
    and b.story <> ''
    and not exists (select 1 from public.gifts x where x.to_user = p.id and x.from_user = auth.uid())
  order by 4 asc, random()
  limit 20;
$$;

-- 응원의 말은 100자까지 직접 쓴다.
alter table public.gifts drop constraint if exists gifts_line_check;
alter table public.gifts add constraint gifts_line_check check (char_length(line) <= 100);

create or replace function public.send_gift(to_id uuid, color text, msg text) returns void
language plpgsql security definer set search_path = public as $$
declare line text := btrim(msg);
begin
  if auth.uid() is null then raise exception 'login'; end if;
  if to_id = auth.uid() then raise exception 'self'; end if;
  if color not in ('evergreen', 'knit', 'gold', 'cream') then raise exception 'bad'; end if;
  if line is null or char_length(line) < 1 or char_length(line) > 100 then raise exception 'bad'; end if;
  -- 욕설과 상처가 될 말은 막는다 (최소한의 목록)
  if line ~* '(씨발|시발|병신|지랄|꺼져|죽어|죽고|자살|못났|한심|쓰레기)' then raise exception 'bad'; end if;
  if not exists (select 1 from public.boxes where user_id = to_id and story <> '') then raise exception 'bad'; end if;
  if (select count(*) from public.gifts where from_user = auth.uid() and created_at > now() - interval '1 day') >= 5
    then raise exception 'limit'; end if;
  begin
    insert into public.gifts (to_user, from_user, wrap_color, line) values (to_id, auth.uid(), color, line);
  exception when unique_violation then raise exception 'dup';
  end;
end $$;

revoke all on function public.browse_trees(), public.send_gift(uuid, text, text) from public, anon;
grant execute on function public.browse_trees(), public.send_gift(uuid, text, text) to authenticated;
