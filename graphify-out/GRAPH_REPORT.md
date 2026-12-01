# Graph Report - dask  (2026-12-01)

## Corpus Check
- 150 files · ~111,044 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 10, .css 1)

## Summary
- 930 nodes · 2563 edges · 42 communities (34 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd401f75`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- devDependencies
- documento.ts
- documento.ts
- 1. Abertura cinematográfica (scroll controla o vídeo)
- components.json
- field.tsx
- compilerOptions
- seletor-imagem.tsx
- sessao.ts
- cine-test.mjs
- admin/acoes.ts
- README.md
- postcss.config.mjs
- CLAUDE.md — Colégio Dask
- Histórico, decisões e pendências
- Grafo de conhecimento do código (Graphify)
- Design
- AGENTS.md
- editor.tsx
- Publicação (Vercel)
- dependencies
- Ferramentas, skills e servidores MCP
- scripts
- campos.tsx
- Colégio Dask — novo site
- eslint
- Conteúdo: de onde vem e onde editar
- form-noticia.tsx
- Ajudando no projeto
- next
- Arquitetura
- react
- Button
- app/layout.tsx
- encaixe-secoes.tsx
- sequencia-frames.ts
- vitest

## God Nodes (most connected - your core abstractions)
1. `react` - 49 edges
2. `next` - 44 edges
3. `Editor()` - 36 edges
4. `SiteHeader()` - 36 edges
5. `Button()` - 36 edges
6. `useConfig()` - 32 edges
7. `txt()` - 30 edges
8. `contatoDe()` - 29 edges
9. `lucide-react` - 26 edges
10. `Ensino()` - 25 edges

## Surprising Connections (you probably didn't know these)
- `Mapa rápido` --references--> `useConfig()`  [INFERRED]
  CLAUDE.md → site/components/config-site.tsx
- `Regras de conteúdo (importante)` --references--> `useConfig()`  [INFERRED]
  CLAUDE.md → site/components/config-site.tsx
- `Regras que valem sempre` --references--> `useConfig()`  [INFERRED]
  docs/COLABORACAO.md → site/components/config-site.tsx
- `Notícias: como atualizar` --references--> `resumoInteiro()`  [INFERRED]
  docs/CONTEUDO.md → site/lib/noticias-tipos.ts
- `Sincronização e trabalho em equipe` --references--> `prepararTempoReal()`  [INFERRED]
  docs/PAINEL.md → site/lib/supabase/navegador.ts

## Import Cycles
- None detected.

## Communities (42 total, 8 thin omitted)

### Community 0 - "devDependencies"
Cohesion: 0.11
Nodes (25): prettier, prettier-plugin-tailwindcss, shadcn, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom (+17 more)

### Community 1 - "documento.ts"
Cohesion: 0.05
Nodes (86): Tipos e dados, CampoEscolha(), Acesso(), CentralDoAluno(), Contexto, useConfig(), Linhas(), PaginaInicial() (+78 more)

### Community 2 - "documento.ts"
Cohesion: 0.07
Nodes (36): docsPadrao, Grupo, grupoPorId, grupos, icones, IdGrupo, link, acoesDoBotao (+28 more)

### Community 3 - "1. Abertura cinematográfica (scroll controla o vídeo)"
Cohesion: 0.12
Nodes (16): 1. Abertura cinematográfica (scroll controla o vídeo), 2. Robótica: zoom pelo scroll (`showcase.tsx`), 3. Conquistas pelo scroll (`conquistas.tsx`), 4. Entradas ao rolar (`motion.tsx` + `[data-reveal]`), 5. Outras animações, Animações, Carregamento, Como a sincronização funciona (+8 more)

### Community 4 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 5 - "field.tsx"
Cohesion: 0.14
Nodes (17): TourForm, FormularioLogin(), avisos, Login(), metadata, AdminTour(), endereco(), FormTour() (+9 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "seletor-imagem.tsx"
Cohesion: 0.18
Nodes (19): sonner, Midia(), BibliotecaMidia(), Historico(), comprimir(), doSite, enviarImagem(), Grade() (+11 more)

### Community 8 - "sessao.ts"
Cohesion: 0.08
Nodes (33): Banco (Supabase), Criar uma pessoa da equipe, Economia de espaço, O que continua fixo (diferenças honestas em relação ao Elementor), O que dá para fazer, Painel administrativo (backend com Supabase), Segurança, Sincronização e trabalho em equipe (+25 more)

### Community 9 - "cine-test.mjs"
Cohesion: 0.07
Nodes (28): sanitize-html, chrome, errors, evalJs(), pending, report, send(), categorias (+20 more)

### Community 10 - "admin/acoes.ts"
Cohesion: 0.06
Nodes (71): Como funciona, apagarMidia(), apagarNoticia(), enderecoDoTour(), lerRascunho(), lerVersao(), listarVersoes(), NoticiaForm (+63 more)

### Community 17 - "CLAUDE.md — Colégio Dask"
Cohesion: 0.12
Nodes (17): 1. Consulte o grafo antes de ler arquivos (economiza tokens), 2. Toda mudança vira commit e push (a Vercel publica a partir do GitHub), Armadilhas conhecidas, CLAUDE.md — Colégio Dask, Colaboradores, Comandos (rodar dentro de `site/`), Duas regras que valem sempre, Fluxo de trabalho com Git (+9 more)

### Community 18 - "Histórico, decisões e pendências"
Cohesion: 0.17
Nodes (12): Auditorias, Como foram gerados os dados, Decisões do cliente (por ordem), Estado dos testes (honesto), Histórico, decisões e pendências, Levantamento, O que foi feito, Pedido original (+4 more)

### Community 19 - "Grafo de conhecimento do código (Graphify)"
Cohesion: 0.22
Nodes (9): Como foi gerado aqui, Como usar, Economia medida, Grafo de conhecimento do código (Graphify), Instalação (cada colaborador, uma vez), Manter o grafo atualizado, O que NÃO está no grafo (de propósito), O que tem no grafo (+1 more)

### Community 20 - "Design"
Cohesion: 0.22
Nodes (9): Acessibilidade, Cores (tokens em `site/app/globals.css`), Design, Espaço, Ideia, Imagens, O que é proibido (e por quê), Responsivo (+1 more)

### Community 23 - "editor.tsx"
Cohesion: 0.06
Nodes (70): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, DocDaPagina, EstadoDoc, metadata, MontagemVisual(), EditorInformacoes() (+62 more)

### Community 24 - "Publicação (Vercel)"
Cohesion: 0.25
Nodes (8): Cuidados, Domínio, Estado atual, Fluxo normal: commit + push = deploy, Publicar manualmente (CLI, sem Git), Publicação (Vercel), Quem colabora e quer ver a própria versão, Se o deploy por Git falhar

### Community 25 - "dependencies"
Cohesion: 0.11
Nodes (18): next-themes, react-dom, @supabase/supabase-js, tw-animate-css, dependencies, class-variance-authority@^0.7.1, cn@^0.5.0, lucide-react@^1.62.0 (+10 more)

### Community 26 - "Ferramentas, skills e servidores MCP"
Cohesion: 0.29
Nodes (7): Atalhos do shadcn, Ferramentas, skills e servidores MCP, Graphify (grafo de conhecimento do código), Navegador de teste, Programas instalados na máquina (via `winget`), Servidores MCP configurados (em `~/.claude.json`, nível do usuário), Skills do Claude Code usadas (instaladas em `~/.claude/skills/`)

### Community 27 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, format, lint, start, test, typecheck

### Community 28 - "campos.tsx"
Cohesion: 0.29
Nodes (18): CampoCor(), CampoImagem(), CampoImagens(), CampoItens(), CampoLink(), CampoLista(), CampoRegistros(), CartaoRegistro() (+10 more)

### Community 29 - "Colégio Dask — novo site"
Cohesion: 0.33
Nodes (6): Antes de publicar de verdade, Colégio Dask — novo site, Começando, Documentação, Estrutura do repositório, Regras de trabalho (resumo; detalhes no [CLAUDE.md](CLAUDE.md))

### Community 30 - "eslint"
Cohesion: 0.33
Nodes (5): eslint, eslint-config-next, eslintConfig, eslint@^9, eslint-config-next@^16.4.6

### Community 31 - "Conteúdo: de onde vem e onde editar"
Cohesion: 0.40
Nodes (5): Contatos usados (do site da escola), Conteúdo: de onde vem e onde editar, Fotos, Notícias: como atualizar, Onde editar cada coisa

### Community 32 - "form-noticia.tsx"
Cohesion: 0.26
Nodes (14): EditarNoticia(), FormNoticia(), paraDataLocal(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+6 more)

### Community 33 - "Ajudando no projeto"
Cohesion: 0.22
Nodes (9): Acessos (quem convida é o dono do projeto), Achar as coisas sem ler tudo, Ajudando no projeto, Como enviar uma mudança, O que está em aberto, O que nunca vai para o Git, Regras que valem sempre, Rodar no seu computador (+1 more)

### Community 34 - "next"
Cohesion: 0.06
Nodes (66): lucide-react, next, generateMetadata(), PaginaCentralDoAluno(), generateMetadata(), generateViewport(), caminhos, metadata (+58 more)

### Community 35 - "Arquitetura"
Cohesion: 0.25
Nodes (8): Arquitetura, Cabeçalho (`site-header.tsx`), Central do aluno (`app/central-do-aluno/page.tsx`), Como a home é montada (`app/page.tsx`), Fonte, tema e acessibilidade global, Mapa de arquivos de `site/`, Seletor de série (`ensino.tsx`), Testes

### Community 36 - "react"
Cohesion: 0.25
Nodes (8): class-variance-authority, cn, radix-ui, react, ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants

### Community 37 - "Button"
Cohesion: 0.22
Nodes (11): ErroPainel(), AdminNoticias(), data, Linha, semAcento(), TabelaNoticias(), Badge(), badgeVariants (+3 more)

### Community 38 - "app/layout.tsx"
Cohesion: 0.09
Nodes (38): lenis, RootLayout(), schibsted, AcaoDoElemento, BotaoBarra(), Caixa, caixaDa(), caixaDoElemento() (+30 more)

### Community 39 - "encaixe-secoes.tsx"
Cohesion: 0.25
Nodes (12): EncaixeSecoes(), faixas(), ANTES, DEPOIS, escolherEncaixe(), Faixa, FOLGA_FIM, OCUPACAO_LIVRE (+4 more)

### Community 40 - "sequencia-frames.ts"
Cohesion: 0.31
Nodes (7): criarSequencia(), Estado, ImagemCarregavel, OpcoesSequencia, Sequencia, ImagemFalsa, montar()

### Community 42 - "vitest"
Cohesion: 0.33
Nodes (4): vite-tsconfig-paths, vitest, vite-tsconfig-paths@^5.1.4, vitest@^5.1.2

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `form-noticia.tsx`, `documento.ts`, `next`, `devDependencies`, `field.tsx`, `Button`, `seletor-imagem.tsx`, `sessao.ts`, `app/layout.tsx`, `encaixe-secoes.tsx`, `admin/acoes.ts`, `editor.tsx`, `dependencies`, `campos.tsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1076923076923077 - nodes in this community are weakly interconnected._
- **Why does `useConfig()` connect `documento.ts` to `Ajudando no projeto`, `next`, `app/layout.tsx`, `admin/acoes.ts`, `CLAUDE.md — Colégio Dask`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `documento.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05454545454545454 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `form-noticia.tsx`, `documento.ts`, `devDependencies`, `field.tsx`, `Button`, `app/layout.tsx`, `sessao.ts`, `admin/acoes.ts`, `editor.tsx`, `dependencies`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `documento.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06794871794871794 - nodes in this community are weakly interconnected._
- **Should `1. Abertura cinematográfica (scroll controla o vídeo)` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._