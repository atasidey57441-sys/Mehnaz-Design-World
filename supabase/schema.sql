-- Run this once in Supabase: SQL Editor > New query > paste > Run.
create table public.orders (
  id             bigint generated always as identity primary key,
  created_at     timestamptz not null default now(),
  status         text not null default 'new',
  name           text not null,
  phone          text not null,
  phone_key      text not null,
  needed_by      date,
  note           text,
  summary        text,
  design         jsonb not null,
  estimate_price integer,
  estimate_days  integer
);

create index orders_phone_recent on public.orders (phone_key, created_at);

-- Customers' details: no access with the public key. Only the server can read and add rows.
alter table public.orders enable row level security;
revoke all on public.orders from anon, authenticated;
grant select, insert on public.orders to service_role;
