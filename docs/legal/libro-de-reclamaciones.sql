-- Ejecutar una vez en el proyecto Supabase que recibe las reclamaciones.
begin;
create table public.complaint_sheets (
  number bigint generated always as identity primary key,
  submission_key text not null unique,
  received_at timestamptz not null default now(),
  payload jsonb not null,
  provider_response text,
  responded_at timestamptz,
  copy_sent_at timestamptz
);
alter table public.complaint_sheets enable row level security;
revoke all on public.complaint_sheets from public, anon, authenticated;
grant select, insert, update on public.complaint_sheets to service_role;
grant usage on sequence public.complaint_sheets_number_seq to service_role;
commit;
