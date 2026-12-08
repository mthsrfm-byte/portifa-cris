# Portfólio Cris Bianchi · "Mesa pra dois?"

Base do portfólio da Cris. Site estático em [Astro](https://astro.build), com conteúdo em Markdown/JSON e painel visual pelo [Pages CMS](https://pagescms.org).

> Estado: **base de conteúdo**. As páginas ainda não têm design: só HTML semântico para validar a estrutura.

## Rodar

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # gera dist/
```

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| Projetos ("Cardápio") | `src/content/cases/*.md`, um arquivo por case |
| Bio, experiência, formação, contatos | `src/content/perfil/cris.md` |
| Textos fixos do site (copy da jornada, navegação) | `src/content/site/copy.json` |
| Regras dos campos (o "back-end") | `src/content.config.ts` |
| Imagens | `public/assets/{cases,ilustracoes,recortes,fotos,acervo}` |
| Briefing, conceito, pendências | `docs/` |

Um campo errado ou faltando quebra o build com uma mensagem dizendo qual arquivo e qual campo. Isso é proposital.

## Editar sem código (Pages CMS)

1. Entrar em https://app.pagescms.org com a conta do GitHub.
2. Abrir o repositório `portifa-cris`.
3. Editar **Cardápio**, **Quem cozinha** ou **Textos do site**. Cada "salvar" vira um commit no repo.

A configuração do painel está em `.pages.yml`. Quem for editar precisa ter acesso ao repositório no GitHub.

## Convenções

- `provisorio: true` marca conteúdo de exemplo. Nada provisório deve ir ao ar como se fosse real.
- `publicado: false` esconde um case sem apagar.
- `destaque: true` coloca o case em "Sugestões da casa".
- `objeto` é o item da mesa que representa o case (garrafa, livro, câmera…).
