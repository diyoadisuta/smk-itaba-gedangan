import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

export const reader = createReader(process.cwd(), keystaticConfig);

type OrderedEntry<T> = { slug: string; entry: T & { urutan?: number | null; tampil?: boolean } };

export function activeSorted<T>(list: OrderedEntry<T>[]): OrderedEntry<T>[] {
  return list
    .filter((item) => item.entry.tampil !== false)
    .sort((a, b) => (a.entry.urutan ?? 999) - (b.entry.urutan ?? 999));
}

export async function getIdentitas() {
  const data = await reader.singletons.identitas.read();
  if (!data) throw new Error('Singleton identitas.json tidak ditemukan.');
  return data;
}
