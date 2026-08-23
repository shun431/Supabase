# 不動産管理Webアプリ

Supabase認証機能付きの不動産管理Webアプリです。

## セットアップ

1. 依存パッケージをインストール

```bash
npm install
```

2. `.env.example` を `.env` にコピーし、SupabaseのProject URLとPublishable keyを設定する

```bash
cp .env.example .env
```

```
VITE_SUPABASE_URL=Supabaseのプロジェクトurl
VITE_SUPABASE_ANON_KEY=Supabaseのpublishable key
```

3. Supabaseのテーブルを作成する

Supabaseダッシュボードの「SQL Editor」で `supabase/schema.sql` の内容を実行してください。
`properties` テーブルが作成され、RLS（行レベルセキュリティ）と「自分が登録した物件のみ操作できる」ポリシーが設定されます。

4. 開発サーバーを起動

```bash
npm run dev
```

## 機能

- メールアドレス＋パスワードでの会員登録・ログイン（Supabase Auth）
- ログイン後は物件一覧画面に遷移
- 物件の登録・一覧表示・編集・削除（Supabase DB、CRUD）
- 未ログイン時はログイン画面にリダイレクト
- ログアウトボタン

## データベース

- `properties` テーブル：物件名（name）・家賃（rent）・エリア名（area）・間取り（layout）・登録ユーザー（user_id）を保存
- RLSにより、各ユーザーは自分が登録した物件のみ閲覧・編集・削除できる

## 技術構成

- React + Vite
- react-router-dom（画面遷移）
- @supabase/supabase-js（認証・DB連携）
