create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 1 and 100),
  contact text not null check (char_length(trim(contact)) between 1 and 200),
  service_interest text not null check (
    service_interest in (
      'Umrah',
      'Hajj',
      'Ziyarat',
      'Family or group travel',
      'Other travel enquiry'
    )
  ),
  message text not null default '' check (char_length(message) <= 2000),
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

alter table public.inquiries
  drop constraint if exists inquiries_service_interest_check;

alter table public.inquiries
  add constraint inquiries_service_interest_check check (
    service_interest in (
      'Umrah',
      'Hajj',
      'Ziyarat',
      'Family or group travel',
      'Other travel enquiry'
    )
  );

revoke all on table public.inquiries from anon, authenticated;
grant insert on table public.inquiries to anon, authenticated;

drop policy if exists "Allow valid public enquiries" on public.inquiries;

create policy "Allow valid public enquiries"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) between 1 and 100
    and char_length(trim(contact)) between 1 and 200
    and service_interest in (
      'Umrah',
      'Hajj',
      'Ziyarat',
      'Family or group travel',
      'Other travel enquiry'
    )
    and char_length(message) <= 2000
  );
