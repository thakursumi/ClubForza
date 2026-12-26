create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email text,
  membership_interest text not null check (membership_interest in ('individual', 'couple', 'coaching', 'visit', 'general')),
  fitness_goal text,
  preferred_contact_method text not null check (preferred_contact_method in ('whatsapp', 'phone', 'email')),
  preferred_visit_date date,
  message text check (message is null or char_length(message) <= 1200),
  source_page text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  consent boolean not null default false,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
revoke all on table public.leads from anon, authenticated;
grant insert, select on table public.leads to service_role;
