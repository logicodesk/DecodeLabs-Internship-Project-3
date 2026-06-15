-- Create users table
create table public.users (
  id text primary key,
  email text not null,
  first_name text,
  last_name text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create generations table
create table public.generations (
  id uuid default gen_random_uuid() primary key,
  user_id text references public.users(id) on delete cascade,
  prompt text not null,
  enhanced_prompt text,
  image_urls text[] not null,
  resolution text not null,
  aspect_ratio text not null,
  count integer not null,
  model text not null,
  favorite boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Indexes for performance
create index idx_generations_user_id on public.generations(user_id);
create index idx_generations_created_at on public.generations(created_at desc);

-- Function to automatically update 'updated_at'
create or replace function update_modified_column()
returns trigger as $$
begin
    new.updated_at = now();
    return new;
end;
$$ language plpgsql;

create trigger set_timestamp_users
before update on public.users
for each row
execute procedure update_modified_column();

create trigger set_timestamp_generations
before update on public.generations
for each row
execute procedure update_modified_column();
