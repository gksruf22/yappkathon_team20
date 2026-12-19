-- TO. MYSELF: 별명 수정. story.sql 다음에 한 번 실행한다.

alter table public.profiles drop constraint if exists profiles_nickname_ok;
alter table public.profiles add constraint profiles_nickname_ok
  check (char_length(btrim(nickname)) between 2 and 16 and nickname !~* '(씨발|시발|병신|지랄|꺼져|죽어|죽고|자살|쓰레기)');

-- 본인 행만 고친다. id는 바꿀 수 없다(with check).
drop policy if exists "update own profile" on public.profiles;
create policy "update own profile" on public.profiles for update
  using (auth.uid() = id) with check (auth.uid() = id);
