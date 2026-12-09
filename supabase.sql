create table public.responses (
  id uuid primary key default gen_random_uuid(),
  answers jsonb not null
);

alter table public.responses enable row level security;

grant insert on public.responses to anon;

create policy "anon darf nur einfuegen"
  on public.responses
  for insert
  to anon
  with check (true);