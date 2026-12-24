import 'server-only';
import { notFound } from 'next/navigation';
import { isTaal, type Taal } from './talen';

export type MetTaal<T = object> = { params: Promise<{ taal: string } & T> };
/** Leest de taal uit het adres. Onbekend is een 404. */
export async function taalUit(params: Promise<{ taal: string }>): Promise<Taal> {
  const { taal } = await params;
  if (!isTaal(taal)) notFound();
  return taal;
}
