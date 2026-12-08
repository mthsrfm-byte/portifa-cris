import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

/**
 * Cases ("Cardápio"). Um arquivo .md por projeto em src/content/cases.
 * O corpo do markdown é o texto livre do case (o "livro de receitas").
 */
const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string().max(200),
    categoria: z.enum(['identidade', 'editorial', 'fotografia', 'campanha', 'audiovisual', 'conteudo', 'outro']),
    ano: z.number().int().optional(),
    contexto: z.string().optional(), // cliente, disciplina ou projeto pessoal
    papel: z.string().optional(), // o que a Cris fez
    desafio: z.string().optional(),
    entregaveis: z.array(z.string()).default([]),
    resultados: z.string().optional(),
    // objeto da mesa que representa o case (garrafa, livro, câmera...)
    objeto: z.string(),
    // ilustração do objeto em /assets/ilustracoes (sem extensão usa a padrão da categoria)
    ilustracao: z.string().optional(),
    capa: z.string().optional(), // caminho em /assets/cases/...
    galeria: z.array(z.object({ src: z.string(), legenda: z.string().optional() })).default([]),
    destaque: z.boolean().default(false), // "Sugestões da casa"
    ordem: z.number().default(100),
    provisorio: z.boolean().default(true), // true = conteúdo de exemplo, não publicar como real
    publicado: z.boolean().default(true),
  }),
});

/** Perfil da Cris ("Quem cozinha"). Um único arquivo: src/content/perfil/cris.md */
const perfil = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/perfil' }),
  schema: z.object({
    nome: z.string(),
    titulo: z.string(),
    cidade: z.string(),
    email: z.string().email(),
    linkedin: z.string().url(),
    instagram: z.string().url().optional(),
    foto: z.string().optional(),
    experiencias: z.array(
      z.object({ lugar: z.string(), cargo: z.string(), periodo: z.string(), descricao: z.string().optional() }),
    ),
    formacao: z.array(z.object({ curso: z.string(), nivel: z.string(), instituicao: z.string(), periodo: z.string() })),
    cursos: z.array(z.object({ curso: z.string(), instituicao: z.string(), ano: z.string() })).default([]),
    ferramentas: z.array(z.string()).default([]),
    idiomas: z.array(z.string()).default([]),
  }),
});

/** Textos fixos do site (copy de cada momento da jornada e navegação). */
const site = defineCollection({
  loader: file('./src/content/site/copy.json'),
  schema: z.object({
    valor: z.string(),
    apoio: z.string().optional(),
    provisorio: z.boolean().default(true),
  }),
});

/** Passos do processo ("O que acontece na cozinha"). */
const processo = defineCollection({
  loader: file('./src/content/site/processo.json'),
  schema: z.object({
    ordem: z.number(),
    cozinha: z.string(), // o termo da cozinha
    titulo: z.string(), // o equivalente em comunicação
    texto: z.string(),
  }),
});

export const collections = { cases, perfil, site, processo };
