-- Create the generations table
create table if not exists public.generations (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references auth.users(id) not null,
    gui_code text not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.generations enable row level security;

-- Create policy for users to see their own generations
create policy "Users can view own generations" on public.generations
    for select
    using (auth.uid() = user_id);

-- Create policy for users to insert their own generations
create policy "Users can insert own generations" on public.generations
    for insert
    with check (auth.uid() = user_id);
