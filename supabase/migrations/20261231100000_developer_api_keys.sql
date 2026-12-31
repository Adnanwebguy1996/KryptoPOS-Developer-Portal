-- Developer API credentials: raw secrets are never persisted.
create table if not exists public.developer_api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  key_prefix text not null,
  key_hash text not null unique,
  scopes text[] not null default array['payments:read']::text[],
  environment text not null default 'test' check (environment in ('test', 'live')),
  created_at timestamptz not null default now(),
  last_used_at timestamptz,
  expires_at timestamptz,
  revoked_at timestamptz,
  constraint developer_api_keys_scopes_valid check (
    scopes <@ array['payments:read', 'payments:write', 'webhooks:read', 'webhooks:write']::text[]
  )
);
create index if not exists developer_api_keys_user_created_idx on public.developer_api_keys (user_id, created_at desc);
create index if not exists developer_api_keys_active_prefix_idx on public.developer_api_keys (key_prefix) where revoked_at is null;
alter table public.developer_api_keys enable row level security;
revoke all on table public.developer_api_keys from anon;
grant select, insert on table public.developer_api_keys to authenticated;
grant update (revoked_at) on table public.developer_api_keys to authenticated;
drop policy if exists "Users can view their own API keys" on public.developer_api_keys;
create policy "Users can view their own API keys" on public.developer_api_keys for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users can create their own API keys" on public.developer_api_keys;
create policy "Users can create their own API keys" on public.developer_api_keys for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users can revoke their own API keys" on public.developer_api_keys;
create policy "Users can revoke their own API keys" on public.developer_api_keys for update to authenticated using ((select auth.uid()) = user_id and revoked_at is null) with check ((select auth.uid()) = user_id and revoked_at is not null);
comment on table public.developer_api_keys is 'Developer API credentials. key_hash stores SHA-256 only; raw secrets are never persisted.';
