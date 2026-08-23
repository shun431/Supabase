-- 不動産管理アプリ用 物件テーブル
-- Supabaseの SQL Editor で実行してください

-- 物件テーブルの作成
create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  name text not null,                 -- 物件名
  rent integer not null,              -- 家賃（円）
  area text not null,                 -- エリア名
  layout text not null,               -- 間取り（例：1LDK）
  user_id uuid not null references auth.users(id) on delete cascade, -- 登録したユーザー
  created_at timestamptz not null default now()
);

-- RLS（行レベルセキュリティ）を有効化
alter table public.properties enable row level security;

-- 自分が登録した物件のみ閲覧できる
create policy "自分の物件のみ閲覧可能"
  on public.properties
  for select
  using (auth.uid() = user_id);

-- 自分のユーザーIDで登録した物件のみ追加できる
create policy "自分の物件のみ登録可能"
  on public.properties
  for insert
  with check (auth.uid() = user_id);

-- 自分が登録した物件のみ更新できる
create policy "自分の物件のみ更新可能"
  on public.properties
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 自分が登録した物件のみ削除できる
create policy "自分の物件のみ削除可能"
  on public.properties
  for delete
  using (auth.uid() = user_id);
