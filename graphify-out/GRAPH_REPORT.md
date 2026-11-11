# Graph Report - Dask  (2026-11-11)

## Corpus Check
- 149 files · ~110,243 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 10, .css 1)

## Summary
- 923 nodes · 2547 edges · 44 communities (35 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7ead679a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- ensino.tsx
- conteudo/config.ts
- hero-cinematico.tsx
- components.json
- react
- compilerOptions
- documento.ts
- next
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
- Painel administrativo (backend com Supabase)
- Colégio Dask — novo site
- eslint
- Conteúdo: de onde vem e onde editar
- pagina-inicial.tsx
- @dnd-kit/sortable
- site-header.tsx
- encaixe-secoes.tsx
- esquema.ts
- Arquitetura
- next
- lista-noticias.tsx
- contatoDe
- metodo.tsx
- vitest
- utils.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 50 edges
2. `next` - 43 edges
3. `Button()` - 37 edges
4. `Editor()` - 36 edges
5. `SiteHeader()` - 34 edges
6. `useConfig()` - 32 edges
7. `txt()` - 30 edges
8. `contatoDe()` - 27 edges
9. `Ensino()` - 26 edges
10. `lucide-react` - 25 edges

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

## Communities (44 total, 9 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.11
Nodes (25): prettier, prettier-plugin-tailwindcss, shadcn, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom (+17 more)

### Community 1 - "ensino.tsx"
Cohesion: 0.08
Nodes (52): Tipos e dados, PaginaCentralDoAluno(), CampoEscolha(), Acesso(), CentralDoAluno(), Linhas(), Bloco(), BotaoDaSecao() (+44 more)

### Community 2 - "conteudo/config.ts"
Cohesion: 0.10
Nodes (22): docsPadrao, Grupo, grupoPorId, grupos, icones, IdGrupo, link, Opcao (+14 more)

### Community 3 - "hero-cinematico.tsx"
Cohesion: 0.07
Nodes (37): 1. Abertura cinematográfica (scroll controla o vídeo), 2. Robótica: zoom pelo scroll (`showcase.tsx`), 3. Conquistas pelo scroll (`conquistas.tsx`), 4. Entradas ao rolar (`motion.tsx` + `[data-reveal]`), 5. Outras animações, Animações, Carregamento, Como a sincronização funciona (+29 more)

### Community 4 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 5 - "react"
Cohesion: 0.06
Nodes (69): Regras de design, class-variance-authority, cn, radix-ui, react, enderecoDoTour(), salvarTour(), TourForm (+61 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "documento.ts"
Cohesion: 0.07
Nodes (58): Como funciona, metadata, Previa(), Home(), normalizarDa(), AcaoDoElemento, BotaoBarra(), Caixa (+50 more)

### Community 8 - "next"
Cohesion: 0.07
Nodes (45): server-only, sonner, @supabase/ssr, entrar(), esperar(), EstadoLogin, ipDe(), sair() (+37 more)

### Community 9 - "cine-test.mjs"
Cohesion: 0.08
Nodes (21): sanitize-html, chrome, errors, evalJs(), pending, report, send(), categorias (+13 more)

### Community 10 - "admin/acoes.ts"
Cohesion: 0.14
Nodes (29): apagarMidia(), apagarNoticia(), DocDaPagina, EstadoDoc, lerRascunho(), lerVersao(), listarVersoes(), NoticiaForm (+21 more)

### Community 17 - "CLAUDE.md — Colégio Dask"
Cohesion: 0.12
Nodes (16): 1. Consulte o grafo antes de ler arquivos (economiza tokens), 2. Toda mudança vira commit e push (a Vercel publica a partir do GitHub), Armadilhas conhecidas, CLAUDE.md — Colégio Dask, Colaboradores, Comandos (rodar dentro de `site/`), Duas regras que valem sempre, Fluxo de trabalho com Git (+8 more)

### Community 18 - "Histórico, decisões e pendências"
Cohesion: 0.17
Nodes (12): Auditorias, Como foram gerados os dados, Decisões do cliente (por ordem), Estado dos testes (honesto), Histórico, decisões e pendências, Levantamento, O que foi feito, Pedido original (+4 more)

### Community 19 - "Grafo de conhecimento do código (Graphify)"
Cohesion: 0.22
Nodes (9): Como foi gerado aqui, Como usar, Economia medida, Grafo de conhecimento do código (Graphify), Instalação (cada colaborador, uma vez), Manter o grafo atualizado, O que NÃO está no grafo (de propósito), O que tem no grafo (+1 more)

### Community 20 - "Design"
Cohesion: 0.25
Nodes (8): Cores (tokens em `site/app/globals.css`), Design, Espaço, Ideia, Imagens, O que é proibido (e por quê), Responsivo, Tipografia

### Community 23 - "editor.tsx"
Cohesion: 0.08
Nodes (63): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, metadata, MontagemVisual(), EditorPaginaInicial(), EditorInformacoes(), metadata (+55 more)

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

### Community 28 - "Painel administrativo (backend com Supabase)"
Cohesion: 0.22
Nodes (9): Banco (Supabase), Criar uma pessoa da equipe, Economia de espaço, O que continua fixo (diferenças honestas em relação ao Elementor), O que dá para fazer, Painel administrativo (backend com Supabase), Segurança, Sincronização e trabalho em equipe (+1 more)

### Community 29 - "Colégio Dask — novo site"
Cohesion: 0.33
Nodes (6): Antes de publicar de verdade, Colégio Dask — novo site, Começando, Documentação, Estrutura do repositório, Regras de trabalho (resumo; detalhes no [CLAUDE.md](CLAUDE.md))

### Community 30 - "eslint"
Cohesion: 0.33
Nodes (5): eslint, eslint-config-next, eslintConfig, eslint@^9, eslint-config-next@16.4.2

### Community 31 - "Conteúdo: de onde vem e onde editar"
Cohesion: 0.40
Nodes (5): Contatos usados (do site da escola), Conteúdo: de onde vem e onde editar, Fotos, Notícias: como atualizar, Onde editar cada coisa

### Community 32 - "pagina-inicial.tsx"
Cohesion: 0.17
Nodes (14): Como a home é montada (`app/page.tsx`), Conquistas(), Palavra, palavrasDa(), Noticias(), outraFoto, Showcase(), stages (+6 more)

### Community 33 - "@dnd-kit/sortable"
Cohesion: 0.22
Nodes (9): Acessos (quem convida é o dono do projeto), Achar as coisas sem ler tudo, Ajudando no projeto, Como enviar uma mudança, O que está em aberto, O que nunca vai para o Git, Regras que valem sempre, Rodar no seu computador (+1 more)

### Community 34 - "site-header.tsx"
Cohesion: 0.08
Nodes (28): Acessibilidade, metadata, padrao, Tour360(), Estrutura(), ItemSecao(), LinkDoSite(), atual() (+20 more)

### Community 35 - "encaixe-secoes.tsx"
Cohesion: 0.25
Nodes (12): EncaixeSecoes(), faixas(), ANTES, DEPOIS, escolherEncaixe(), Faixa, FOLGA_FIM, OCUPACAO_LIVRE (+4 more)

### Community 36 - "esquema.ts"
Cohesion: 0.13
Nodes (13): acoesDoBotao, CampoDecl, Definicao, definicoes, elementosPadrao, Faltando, fundos, IdSecao (+5 more)

### Community 37 - "Arquitetura"
Cohesion: 0.29
Nodes (7): Arquitetura, Cabeçalho (`site-header.tsx`), Central do aluno (`app/central-do-aluno/page.tsx`), Fonte, tema e acessibilidade global, Mapa de arquivos de `site/`, Seletor de série (`ensino.tsx`), Testes

### Community 38 - "next"
Cohesion: 0.07
Nodes (53): lenis, lucide-react, next, generateMetadata(), generateMetadata(), generateViewport(), RootLayout(), schibsted (+45 more)

### Community 39 - "lista-noticias.tsx"
Cohesion: 0.27
Nodes (10): assinar(), categorias, Estado, gravarEstado(), INICIAL, lerEstado(), ListaNoticias(), ouvintes (+2 more)

### Community 40 - "contatoDe"
Cohesion: 0.40
Nodes (6): Contato(), FaixaFotos(), FaixaPausavel(), Apresentacao(), contatoDe(), Imagem

### Community 41 - "metodo.tsx"
Cohesion: 0.38
Nodes (6): Metodo(), Palco(), Parceiro, Pratica, praticasDe(), Item

### Community 42 - "vitest"
Cohesion: 0.33
Nodes (4): vite-tsconfig-paths, vitest, vite-tsconfig-paths@^5.1.4, vitest@^3.2.4

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `pagina-inicial.tsx`, `ensino.tsx`, `site-header.tsx`, `encaixe-secoes.tsx`, `hero-cinematico.tsx`, `package.json`, `next`, `documento.ts`, `next`, `lista-noticias.tsx`, `contatoDe`, `metodo.tsx`, `editor.tsx`, `dependencies`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1076923076923077 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `pagina-inicial.tsx`, `ensino.tsx`, `site-header.tsx`, `package.json`, `react`, `documento.ts`, `next`, `lista-noticias.tsx`, `admin/acoes.ts`, `contatoDe`, `utils.ts`, `metodo.tsx`, `editor.tsx`, `dependencies`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `ensino.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08283730158730158 - nodes in this community are weakly interconnected._
- **Why does `CLAUDE.md — Colégio Dask` connect `CLAUDE.md — Colégio Dask` to `README.md`, `react`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `conteudo/config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10144927536231885 - nodes in this community are weakly interconnected._
- **Should `hero-cinematico.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06866002214839424 - nodes in this community are weakly interconnected._