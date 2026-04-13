create extension if not exists pgcrypto with schema extensions;

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) > 0),
  phone text not null check (char_length(trim(phone)) > 0),
  type text not null default '장례접수' check (char_length(trim(type)) > 0),
  message text not null check (char_length(trim(message)) > 0),
  created_at timestamptz not null default now()
);

comment on table public.inquiries is '예은라이프 문의 폼 접수 데이터';
comment on column public.inquiries.type is '문의 유형 (장례접수, 회원가입신청, 상품문의, 행정장지안내 등)';

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);

alter table public.inquiries enable row level security;

grant usage on schema public to anon, authenticated, service_role;
grant insert on table public.inquiries to anon, authenticated;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'inquiries'
      and policyname = 'Allow public inquiry inserts'
  ) then
    create policy "Allow public inquiry inserts"
      on public.inquiries
      for insert
      to anon, authenticated
      with check (
        char_length(trim(name)) > 0
        and char_length(trim(phone)) > 0
        and char_length(trim(type)) > 0
        and char_length(trim(message)) > 0
      );
  end if;
end
$$;
