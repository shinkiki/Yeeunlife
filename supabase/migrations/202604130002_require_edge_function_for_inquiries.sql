drop policy if exists "Allow public inquiry inserts" on public.inquiries;

revoke insert on table public.inquiries from anon, authenticated;
