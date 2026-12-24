import { Pool } from 'pg';

const g = globalThis as unknown as { _pool?: Pool; _klaar?: Promise<unknown> };

export const heeftDb = () => Boolean(process.env.DATABASE_URL);

/* het slot voorkomt dat twee servers tegelijk tabellen aanmaken */
const SCHEMA = `
select pg_advisory_xact_lock(731906);
create table if not exists praktijken (
  id bigserial primary key,
  slug text unique not null,
  naam text not null,
  soort text not null,
  plaats text not null,
  provincie text not null,
  straat text,
  postcode text,
  website text,
  telefoon text,
  omschrijving text not null default '',
  behandelingen text[] not null default '{}',
  contactnaam text not null,
  email text not null,
  status text not null default 'actief',
  prime boolean not null default false,
  token_hash text unique not null,
  ip_hash text,
  gemaakt timestamptz not null default now(),
  gewijzigd timestamptz not null default now()
);
alter table praktijken add column if not exists rubrieken text[] not null default '{}';
alter table praktijken add column if not exists verloopt timestamptz not null default now() + interval '12 months';
create table if not exists betalingen (
  ref text primary key,
  slug text not null,
  order_id text,
  betaald timestamptz,
  gemaakt timestamptz not null default now()
);
alter table betalingen add column if not exists vanaf timestamptz;
create table if not exists primes (slug text primary key, tot timestamptz not null, gemaakt timestamptz not null default now());
create index if not exists praktijken_ip on praktijken (ip_hash, gemaakt);
create table if not exists berichten (
  id bigserial primary key,
  soort text not null,
  naam text not null,
  email text not null,
  praktijk text,
  bericht text not null,
  afgehandeld boolean not null default false,
  ip_hash text,
  gemaakt timestamptz not null default now()
);
create table if not exists meldingen (
  id text primary key,
  soort text not null,
  gegevens jsonb not null,
  sleutel text unique,
  gemaild timestamptz,
  besluit text,
  besloten timestamptz,
  gemaakt timestamptz not null default now()
);
create table if not exists verborgen (slug text primary key, gemaakt timestamptz not null default now());
create table if not exists pogingen (ip_hash text not null, gemaakt timestamptz not null default now());
`;

export async function sql<T = Record<string, unknown>>(tekst: string, waarden: unknown[] = []): Promise<T[]> {
  if (!heeftDb()) throw new Error('DATABASE_URL ontbreekt');
  g._pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: Number(process.env.DB_MAX || 3) });
  g._klaar ??= g._pool.query(SCHEMA).catch((e) => {
    g._klaar = undefined;
    throw e;
  });
  await g._klaar;
  return (await g._pool.query(tekst, waarden)).rows as T[];
}
