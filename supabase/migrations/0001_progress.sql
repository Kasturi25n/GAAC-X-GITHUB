-- Optional progress sync for Lagrange Point Explorer.
-- Stores only lesson completions and quiz scores, keyed to the Supabase auth user.
-- No profile data is stored; deleting the auth user deletes their rows.

create table if not exists public.learning_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  lesson_id text not null check (char_length(lesson_id) between 1 and 100),
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table if not exists public.quiz_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  quiz_id text not null check (char_length(quiz_id) between 1 and 100),
  score int not null check (score >= 0),
  total int not null check (total > 0),
  attempted_at timestamptz not null default now(),
  check (score <= total)
);

create index if not exists quiz_attempts_user_id_idx on public.quiz_attempts (user_id);

alter table public.learning_progress enable row level security;
alter table public.quiz_attempts enable row level security;

-- (select auth.uid()) is evaluated once per query instead of once per row.
create policy "Users read own lesson progress" on public.learning_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users insert own lesson progress" on public.learning_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users delete own lesson progress" on public.learning_progress
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Users read own quiz attempts" on public.quiz_attempts
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users insert own quiz attempts" on public.quiz_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users delete own quiz attempts" on public.quiz_attempts
  for delete to authenticated using ((select auth.uid()) = user_id);
