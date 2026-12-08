import { getCollection, getEntry } from 'astro:content';

/** Textos fixos por id (ver src/content/site/copy.json). */
export async function copy() {
  const itens = await getCollection('site');
  return Object.fromEntries(itens.map((i) => [i.id, i.data])) as Record<string, { valor: string; apoio?: string }>;
}

/** Cases publicados, na ordem definida. */
export async function cases() {
  const todos = await getCollection('cases', ({ data }) => data.publicado);
  return todos.sort((a, b) => a.data.ordem - b.data.ordem);
}

export async function perfil() {
  const p = await getEntry('perfil', 'cris');
  if (!p) throw new Error('src/content/perfil/cris.md não encontrado');
  return p;
}
