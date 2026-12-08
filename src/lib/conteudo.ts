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

export async function processo() {
  return (await getCollection('processo')).sort((a, b) => a.data.ordem - b.data.ordem);
}

const PADRAO: Record<string, string> = {
  identidade: 'obj-garrafa',
  editorial: 'obj-revista',
  fotografia: 'obj-camera',
  conteudo: 'obj-celular',
  campanha: 'obj-caixa',
  audiovisual: 'obj-camera',
  outro: 'obj-caderno',
};
/** Caminho da ilustração do objeto que representa o case. */
export function ilustracaoDoCase(d: { ilustracao?: string; categoria: string }) {
  const nome = d.ilustracao || PADRAO[d.categoria] || 'obj-caderno';
  return nome.startsWith('/') ? nome : `/assets/ilustracoes/${nome}.webp`;
}
