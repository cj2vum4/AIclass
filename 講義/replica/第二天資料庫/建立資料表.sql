-- 第二天經營看板：在你自己的 Supabase 專案 → SQL Editor 貼上全部內容 → Run（只要執行一次，重跑也不會刪資料）。
-- 建好兩張表：readings（回報數字）可以讀、可以新增；issues（主管回報）可以讀、可以新增，只能改裁示的 4 欄。
-- 看板網頁只用 Publishable key；同一個專案可以放好幾個看板，用「看板代號 board」分開。
-- 注意：拿得到 Publishable key 的人都讀得到這兩張表，只放虛構或可以公開的數字。

create table if not exists public.readings (
  id          bigint generated always as identity primary key,
  board       text not null check (char_length(board) between 3 and 60),
  metric      text not null check (char_length(metric) between 1 and 20),
  value       numeric not null,
  reporter    text check (char_length(reporter) <= 40),
  day         date not null default ((now() at time zone 'Asia/Taipei')::date),
  created_at  timestamptz not null default now()
);
create index if not exists readings_board_day on public.readings (board, day);

create table if not exists public.issues (
  id             bigint generated always as identity primary key,
  board          text not null check (char_length(board) between 3 and 60),
  reporter       text not null check (char_length(reporter) <= 40),
  title          text not null check (char_length(title) <= 80),
  what           text check (char_length(what) <= 1000),
  impact         text check (char_length(impact) <= 1000),
  ask            text check (char_length(ask) <= 1000),
  due            text check (char_length(due) <= 60),
  status         text not null default '待裁示' check (status in ('待裁示', '已裁示')),
  decision       text check (decision in ('同意', '不同意', '再談')),
  decision_note  text check (char_length(decision_note) <= 300),
  decided_at     timestamptz,
  created_at     timestamptz not null default now()
);
create index if not exists issues_board on public.issues (board, created_at desc);

alter table public.readings enable row level security;
alter table public.issues   enable row level security;

drop policy if exists "readings_read"   on public.readings;
drop policy if exists "readings_add"    on public.readings;
drop policy if exists "issues_read"     on public.issues;
drop policy if exists "issues_add"      on public.issues;
drop policy if exists "issues_decide"   on public.issues;

create policy "readings_read" on public.readings for select to anon using (true);
create policy "readings_add"  on public.readings for insert to anon with check (true);
create policy "issues_read"   on public.issues   for select to anon using (true);
create policy "issues_add"    on public.issues   for insert to anon
  with check (status = '待裁示' and decision is null and decided_at is null);
create policy "issues_decide" on public.issues   for update to anon using (true) with check (true);

-- 欄位權限：學員網頁只能新增與讀取；issues 只能改裁示的 4 欄
revoke all on public.readings from anon, authenticated;
revoke all on public.issues   from anon, authenticated;
grant select, insert on public.readings to anon;
grant select, insert on public.issues   to anon;
grant update (status, decision, decision_note, decided_at) on public.issues to anon;
