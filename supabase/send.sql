-- TO. MYSELF 3단계: 다른 사람의 트리 둘러보기와 선물 보내기. gifts.sql 다음에 한 번 실행한다.

-- 한 사람이 같은 사람에게 한 번만 보낼 수 있다.
create unique index if not exists gifts_one_per_pair on public.gifts (from_user, to_user) where from_user is not null;

-- 선물을 받을 수 있는 트리(상자를 포장한 사람) 목록. 받은 선물이 적은 트리가 먼저 나온다.
-- 이미 보낸 사람과 나는 빠진다. 이메일 같은 정보는 나가지 않는다.
create or replace function public.browse_trees()
returns table (user_id uuid, nickname text, received int, wrap_color text)
language sql security definer set search_path = public as $$
  select p.id, p.nickname,
         (select count(*)::int from public.gifts g where g.to_user = p.id and g.from_user is not null),
         b.wrap_color
  from public.boxes b
  join public.profiles p on p.id = b.user_id
  where b.user_id <> auth.uid()
    and not exists (select 1 from public.gifts x where x.to_user = p.id and x.from_user = auth.uid())
  order by 3 asc, random()
  limit 20;
$$;

create or replace function public.send_gift(to_id uuid, color text, msg text) returns void
language plpgsql security definer set search_path = public as $$
declare line text := btrim(msg);
begin
  if auth.uid() is null then raise exception 'login'; end if;
  if to_id = auth.uid() then raise exception 'self'; end if;
  if color not in ('evergreen', 'knit', 'gold', 'cream') then raise exception 'bad'; end if;
  if line is null or char_length(line) < 1 or char_length(line) > 40 then raise exception 'bad'; end if;
  -- 욕설과 상처가 될 말은 막는다 (최소한의 목록)
  if line ~* '(씨발|시발|병신|지랄|꺼져|죽어|죽고|자살|못났|한심|실패|쓰레기)' then raise exception 'bad'; end if;
  if not exists (select 1 from public.boxes where user_id = to_id) then raise exception 'bad'; end if;
  if (select count(*) from public.gifts where from_user = auth.uid() and created_at > now() - interval '1 day') >= 5
    then raise exception 'limit'; end if;
  begin
    insert into public.gifts (to_user, from_user, wrap_color, line) values (to_id, auth.uid(), color, line);
  exception when unique_violation then raise exception 'dup';
  end;
end $$;

revoke all on function public.browse_trees(), public.send_gift(uuid, text, text) from public, anon;
grant execute on function public.browse_trees(), public.send_gift(uuid, text, text) to authenticated;
