do $$
begin
  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'inquiries'
      and column_name = 'receipt_number'
  ) then
    alter table public.inquiries
      add column receipt_number text;
  end if;
end
$$;

comment on column public.inquiries.receipt_number is '사용자/관리자에게 표시하는 접수번호 (형식: YYYYMMDD-101)';

create table if not exists public.inquiry_receipt_counters (
  receipt_date date primary key,
  last_sequence integer not null check (last_sequence >= 100),
  updated_at timestamptz not null default now()
);

comment on table public.inquiry_receipt_counters is '문의 접수번호 일자별 순번 카운터';

create or replace function public.assign_inquiry_receipt_number()
returns trigger
language plpgsql
as $$
declare
  receipt_date_kr date;
  next_sequence integer;
begin
  if new.receipt_number is not null and btrim(new.receipt_number) <> '' then
    return new;
  end if;

  receipt_date_kr := timezone('Asia/Seoul', coalesce(new.created_at, now()))::date;

  insert into public.inquiry_receipt_counters as counters (
    receipt_date,
    last_sequence,
    updated_at
  )
  values (
    receipt_date_kr,
    101,
    now()
  )
  on conflict (receipt_date) do update
  set
    last_sequence = counters.last_sequence + 1,
    updated_at = now()
  returning last_sequence into next_sequence;

  new.receipt_number := to_char(receipt_date_kr, 'YYYYMMDD') || '-' || next_sequence::text;

  return new;
end;
$$;

drop trigger if exists trg_assign_inquiry_receipt_number on public.inquiries;

create trigger trg_assign_inquiry_receipt_number
before insert on public.inquiries
for each row
execute function public.assign_inquiry_receipt_number();

do $$
begin
  if exists (
    select 1
    from pg_trigger
    where tgname = 'trg_inquiries_updated_at'
      and tgrelid = 'public.inquiries'::regclass
      and not tgisinternal
  ) then
    alter table public.inquiries disable trigger trg_inquiries_updated_at;
  end if;
end
$$;

alter table public.inquiries
  drop constraint if exists inquiries_name_length_check,
  drop constraint if exists inquiries_phone_length_check,
  drop constraint if exists inquiries_phone_characters_check,
  drop constraint if exists inquiries_type_allowed_check,
  drop constraint if exists inquiries_message_length_check,
  drop constraint if exists inquiries_status_check,
  drop constraint if exists inquiries_consultation_result_length_check;

with numbered_inquiries as (
  select
    inquiry.id,
    timezone('Asia/Seoul', inquiry.created_at)::date as receipt_date,
    row_number() over (
      partition by timezone('Asia/Seoul', inquiry.created_at)::date
      order by inquiry.created_at asc, inquiry.id asc
    ) + 100 as receipt_sequence
  from public.inquiries as inquiry
)
update public.inquiries as inquiry
set receipt_number = to_char(numbered_inquiries.receipt_date, 'YYYYMMDD') || '-' || numbered_inquiries.receipt_sequence::text
from numbered_inquiries
where inquiry.id = numbered_inquiries.id
  and (inquiry.receipt_number is null or btrim(inquiry.receipt_number) = '');

do $$
begin
  if exists (
    select 1
    from pg_trigger
    where tgname = 'trg_inquiries_updated_at'
      and tgrelid = 'public.inquiries'::regclass
      and not tgisinternal
  ) then
    alter table public.inquiries enable trigger trg_inquiries_updated_at;
  end if;
end
$$;

alter table public.inquiries
  add constraint inquiries_name_length_check
  check (char_length(trim(name)) between 2 and 50) not valid,
  add constraint inquiries_phone_length_check
  check (char_length(regexp_replace(phone, '[^0-9]', '', 'g')) between 9 and 12) not valid,
  add constraint inquiries_phone_characters_check
  check (phone ~ '^[0-9+()\-\s]+$') not valid,
  add constraint inquiries_type_allowed_check
  check (type in ('장례접수', '회원가입신청', '상품문의', '행정장지안내')) not valid,
  add constraint inquiries_message_length_check
  check (char_length(trim(message)) between 10 and 2000) not valid,
  add constraint inquiries_status_check
  check (status in ('received', 'contacted', 'in_progress', 'completed', 'closed')) not valid,
  add constraint inquiries_consultation_result_length_check
  check (consultation_result is null or char_length(trim(consultation_result)) <= 4000) not valid;

insert into public.inquiry_receipt_counters (
  receipt_date,
  last_sequence,
  updated_at
)
select
  timezone('Asia/Seoul', inquiry.created_at)::date as receipt_date,
  max(split_part(inquiry.receipt_number, '-', 2)::integer) as last_sequence,
  now() as updated_at
from public.inquiries as inquiry
where inquiry.receipt_number is not null
  and inquiry.receipt_number ~ '^[0-9]{8}-[0-9]{3,}$'
group by timezone('Asia/Seoul', inquiry.created_at)::date
on conflict (receipt_date) do update
set
  last_sequence = greatest(public.inquiry_receipt_counters.last_sequence, excluded.last_sequence),
  updated_at = now();

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'inquiries_receipt_number_format_check'
      and conrelid = 'public.inquiries'::regclass
  ) then
    alter table public.inquiries
      add constraint inquiries_receipt_number_format_check
      check (receipt_number ~ '^[0-9]{8}-[0-9]{3,}$') not valid;
  end if;
end
$$;

create unique index if not exists inquiries_receipt_number_idx
  on public.inquiries (receipt_number);

alter table public.inquiries
  alter column receipt_number set not null;