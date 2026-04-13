do $$
begin
  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'inquiries'
      and column_name = 'status'
  ) then
    alter table public.inquiries
      add column status text not null default 'received';
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'inquiries'
      and column_name = 'consultation_result'
  ) then
    alter table public.inquiries
      add column consultation_result text;
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'inquiries'
      and column_name = 'updated_at'
  ) then
    alter table public.inquiries
      add column updated_at timestamptz not null default now();
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'inquiries_status_check'
      and conrelid = 'public.inquiries'::regclass
  ) then
    alter table public.inquiries
      add constraint inquiries_status_check
      check (status in ('received', 'contacted', 'in_progress', 'completed', 'closed')) not valid;
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'inquiries_consultation_result_length_check'
      and conrelid = 'public.inquiries'::regclass
  ) then
    alter table public.inquiries
      add constraint inquiries_consultation_result_length_check
      check (consultation_result is null or char_length(trim(consultation_result)) <= 4000) not valid;
  end if;
end
$$;

create or replace function public.touch_inquiries_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_inquiries_updated_at on public.inquiries;

create trigger trg_inquiries_updated_at
before update on public.inquiries
for each row
execute function public.touch_inquiries_updated_at();

grant update (status, consultation_result) on table public.inquiries to authenticated;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'inquiries'
      and policyname = 'Admins can update inquiries'
  ) then
    create policy "Admins can update inquiries"
      on public.inquiries
      for update
      to authenticated
      using (
        exists (
          select 1
          from public.profiles
          where profiles.id = auth.uid()
            and profiles.role = 'admin'
        )
      )
      with check (
        exists (
          select 1
          from public.profiles
          where profiles.id = auth.uid()
            and profiles.role = 'admin'
        )
        and status in ('received', 'contacted', 'in_progress', 'completed', 'closed')
        and (consultation_result is null or char_length(trim(consultation_result)) <= 4000)
      );
  end if;
end
$$;
