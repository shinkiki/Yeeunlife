do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'inquiries_name_length_check'
      and conrelid = 'public.inquiries'::regclass
  ) then
    alter table public.inquiries
      add constraint inquiries_name_length_check
      check (char_length(trim(name)) between 2 and 50) not valid;
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'inquiries_phone_length_check'
      and conrelid = 'public.inquiries'::regclass
  ) then
    alter table public.inquiries
      add constraint inquiries_phone_length_check
      check (char_length(regexp_replace(phone, '[^0-9]', '', 'g')) between 9 and 12) not valid;
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'inquiries_phone_characters_check'
      and conrelid = 'public.inquiries'::regclass
  ) then
    alter table public.inquiries
      add constraint inquiries_phone_characters_check
      check (phone ~ '^[0-9+()\-\s]+$') not valid;
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'inquiries_type_allowed_check'
      and conrelid = 'public.inquiries'::regclass
  ) then
    alter table public.inquiries
      add constraint inquiries_type_allowed_check
      check (type in ('장례접수', '회원가입신청', '상품문의', '행정장지안내')) not valid;
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'inquiries_message_length_check'
      and conrelid = 'public.inquiries'::regclass
  ) then
    alter table public.inquiries
      add constraint inquiries_message_length_check
      check (char_length(trim(message)) between 10 and 2000) not valid;
  end if;
end
$$;

create index if not exists inquiries_phone_created_at_idx
  on public.inquiries ((regexp_replace(phone, '[^0-9]', '', 'g')), created_at desc);

create or replace function public.block_recent_duplicate_inquiries()
returns trigger
language plpgsql
as $$
declare
  normalized_new_phone text;
begin
  normalized_new_phone := regexp_replace(new.phone, '[^0-9]', '', 'g');

  if exists (
    select 1
    from public.inquiries as inquiry
    where regexp_replace(inquiry.phone, '[^0-9]', '', 'g') = normalized_new_phone
      and inquiry.created_at >= now() - interval '3 minutes'
  ) then
    raise exception '같은 연락처로 너무 자주 문의를 등록할 수 없습니다. 잠시 후 다시 시도해주세요.';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_block_recent_duplicate_inquiries on public.inquiries;

create trigger trg_block_recent_duplicate_inquiries
before insert on public.inquiries
for each row
execute function public.block_recent_duplicate_inquiries();

drop policy if exists "Allow public inquiry inserts" on public.inquiries;

create policy "Allow public inquiry inserts"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) between 2 and 50
    and char_length(regexp_replace(phone, '[^0-9]', '', 'g')) between 9 and 12
    and phone ~ '^[0-9+()\-\s]+$'
    and type in ('장례접수', '회원가입신청', '상품문의', '행정장지안내')
    and char_length(trim(message)) between 10 and 2000
  );
