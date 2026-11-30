# Graph Report - dask  (2026-11-30)

## Corpus Check
- 151 files · ~110,972 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 10, .css 1)

## Summary
- 930 nodes · 2558 edges · 46 communities (38 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `615f8133`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- devDependencies
- documento.ts
- esquema.ts
- hero-cinematico.tsx
- components.json
- campos.tsx
- compilerOptions
- package.json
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
- txt
- Colégio Dask — novo site
- eslint
- Conteúdo: de onde vem e onde editar
- [slug]/page.tsx
- Ajudando no projeto
- site-header.tsx
- Arquitetura
- botoes-flutuantes.tsx
- esquema.ts
- app/layout.tsx
- previa-ao-vivo.tsx
- next
- SiteFooter
- vitest
- documento.ts
- app/tour-360/page.tsx
- repositorio.test.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 50 edges
2. `next` - 45 edges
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
- `Tipos e dados` --references--> `ConfigSite()`  [INFERRED]
  docs/ARQUITETURA.md → site/components/config-site.tsx

## Import Cycles
- None detected.

## Communities (46 total, 8 thin omitted)

### Community 0 - "devDependencies"
Cohesion: 0.13
Nodes (15): prettier, prettier-plugin-tailwindcss, shadcn, tailwindcss, @types/node, @types/react, typescript, devDependencies (+7 more)

### Community 1 - "documento.ts"
Cohesion: 0.07
Nodes (68): Tipos e dados, CampoEscolha(), Acesso(), CentralDoAluno(), useConfig(), Linhas(), PaginaInicial(), Bloco() (+60 more)

### Community 2 - "esquema.ts"
Cohesion: 0.10
Nodes (22): docsPadrao, Grupo, grupoPorId, grupos, icones, IdGrupo, link, Opcao (+14 more)

### Community 3 - "hero-cinematico.tsx"
Cohesion: 0.07
Nodes (36): 1. Abertura cinematográfica (scroll controla o vídeo), 2. Robótica: zoom pelo scroll (`showcase.tsx`), 3. Conquistas pelo scroll (`conquistas.tsx`), 4. Entradas ao rolar (`motion.tsx` + `[data-reveal]`), 5. Outras animações, Animações, Carregamento, Como a sincronização funciona (+28 more)

### Community 4 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 5 - "campos.tsx"
Cohesion: 0.05
Nodes (84): class-variance-authority, cn, radix-ui, react, sonner, ErroPainel(), FormularioLogin(), avisos (+76 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "package.json"
Cohesion: 0.15
Nodes (12): @tailwindcss/postcss, tw-animate-css, @types/react-dom, @types/sanitize-html, tw-animate-css@^1.4.0, @tailwindcss/postcss@^4, @types/react-dom@^19, @types/sanitize-html@^2.16.2 (+4 more)

### Community 8 - "sessao.ts"
Cohesion: 0.08
Nodes (29): Banco (Supabase), Criar uma pessoa da equipe, Economia de espaço, O que continua fixo (diferenças honestas em relação ao Elementor), O que dá para fazer, Painel administrativo (backend com Supabase), Segurança, Sincronização e trabalho em equipe (+21 more)

### Community 9 - "cine-test.mjs"
Cohesion: 0.08
Nodes (21): sanitize-html, chrome, errors, evalJs(), pending, report, send(), categorias (+13 more)

### Community 10 - "admin/acoes.ts"
Cohesion: 0.06
Nodes (64): server-only, apagarMidia(), apagarNoticia(), DocDaPagina, enderecoDoTour(), EstadoDoc, lerRascunho(), lerVersao() (+56 more)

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
Cohesion: 0.10
Nodes (57): @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, EditorPaginaInicial(), Editor(), Estado, Estrutura(), igual() (+49 more)

### Community 24 - "Publicação (Vercel)"
Cohesion: 0.25
Nodes (8): Cuidados, Domínio, Estado atual, Fluxo normal: commit + push = deploy, Publicar manualmente (CLI, sem Git), Publicação (Vercel), Quem colabora e quer ver a própria versão, Se o deploy por Git falhar

### Community 25 - "dependencies"
Cohesion: 0.11
Nodes (19): next-themes, react-dom, @supabase/supabase-js, dependencies, class-variance-authority@^0.7.1, cn@^0.5.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0 (+11 more)

### Community 26 - "Ferramentas, skills e servidores MCP"
Cohesion: 0.29
Nodes (7): Atalhos do shadcn, Ferramentas, skills e servidores MCP, Graphify (grafo de conhecimento do código), Navegador de teste, Programas instalados na máquina (via `winget`), Servidores MCP configurados (em `~/.claude.json`, nível do usuário), Skills do Claude Code usadas (instaladas em `~/.claude/skills/`)

### Community 27 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, format, lint, start, test, typecheck

### Community 28 - "txt"
Cohesion: 0.20
Nodes (19): generateMetadata(), generateMetadata(), generateViewport(), generateMetadata(), PaginaNoticias(), generateMetadata(), generateStaticParams(), PaginaNoticia() (+11 more)

### Community 29 - "Colégio Dask — novo site"
Cohesion: 0.33
Nodes (6): Antes de publicar de verdade, Colégio Dask — novo site, Começando, Documentação, Estrutura do repositório, Regras de trabalho (resumo; detalhes no [CLAUDE.md](CLAUDE.md))

### Community 30 - "eslint"
Cohesion: 0.33
Nodes (5): eslint, eslint-config-next, eslintConfig, eslint@^9, eslint-config-next@^16.4.6

### Community 31 - "Conteúdo: de onde vem e onde editar"
Cohesion: 0.40
Nodes (5): Contatos usados (do site da escola), Conteúdo: de onde vem e onde editar, Fotos, Notícias: como atualizar, Onde editar cada coisa

### Community 32 - "[slug]/page.tsx"
Cohesion: 0.16
Nodes (16): assinar(), categorias, Estado, gravarEstado(), INICIAL, lerEstado(), ListaNoticias(), ouvintes (+8 more)

### Community 33 - "Ajudando no projeto"
Cohesion: 0.22
Nodes (9): Acessos (quem convida é o dono do projeto), Achar as coisas sem ler tudo, Ajudando no projeto, Como enviar uma mudança, O que está em aberto, O que nunca vai para o Git, Regras que valem sempre, Rodar no seu computador (+1 more)

### Community 34 - "site-header.tsx"
Cohesion: 0.13
Nodes (17): lucide-react, atual(), SiteHeader(), DropdownMenu(), DropdownMenuContent(), DropdownMenuGroup(), DropdownMenuItem(), DropdownMenuTrigger() (+9 more)

### Community 35 - "Arquitetura"
Cohesion: 0.25
Nodes (8): Arquitetura, Cabeçalho (`site-header.tsx`), Central do aluno (`app/central-do-aluno/page.tsx`), Como a home é montada (`app/page.tsx`), Fonte, tema e acessibilidade global, Mapa de arquivos de `site/`, Seletor de série (`ensino.tsx`), Testes

### Community 36 - "botoes-flutuantes.tsx"
Cohesion: 0.26
Nodes (15): BotoesFlutuantes(), Compartilhar(), icones, Icone(), IconeFacebook(), IconeInstagram(), IconeLinkedIn(), IconePinterest() (+7 more)

### Community 37 - "esquema.ts"
Cohesion: 0.10
Nodes (19): conteudoPadrao(), acoesDoBotao, Campo, CampoDecl, Definicao, definicoes, elementosPadrao, Faltando (+11 more)

### Community 38 - "app/layout.tsx"
Cohesion: 0.13
Nodes (22): lenis, EncaixeSecoes(), faixas(), chave(), guardar(), lerGuardada(), MemoriaDaRolagem(), RolagemSuave() (+14 more)

### Community 39 - "previa-ao-vivo.tsx"
Cohesion: 0.19
Nodes (18): Como funciona, normalizarDa(), AcaoDoElemento, BotaoBarra(), Caixa, caixaDa(), caixaDoElemento(), CaixaElemento (+10 more)

### Community 40 - "next"
Cohesion: 0.22
Nodes (9): next, RootLayout(), schibsted, CabecalhoFixo(), Clarity(), Motion(), temaCss(), csp (+1 more)

### Community 41 - "SiteFooter"
Cohesion: 0.27
Nodes (9): PaginaCentralDoAluno(), caminhos, metadata, PaginaNaoEncontrada(), Home(), LinkDoSite(), SiteFooter(), linksRodapeDe() (+1 more)

### Community 42 - "vitest"
Cohesion: 0.33
Nodes (4): vite-tsconfig-paths, vitest, vite-tsconfig-paths@^5.1.4, vitest@^5.1.2

### Community 43 - "documento.ts"
Cohesion: 0.31
Nodes (11): Contexto, camposValidos(), Config, configDocPadrao(), imagem(), imagemPermitida(), linkSeguro(), registrosDe() (+3 more)

### Community 44 - "app/tour-360/page.tsx"
Cohesion: 0.33
Nodes (7): metadata, padrao, Tour360(), TourAoClicar(), links(), menuDe(), clientePublico()

### Community 45 - "repositorio.test.ts"
Cohesion: 0.33
Nodes (5): ConfigDoc, Documento, documentoPadrao(), ErroLeitura, comTitulo()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `campos.tsx` to `[slug]/page.tsx`, `documento.ts`, `site-header.tsx`, `hero-cinematico.tsx`, `botoes-flutuantes.tsx`, `app/layout.tsx`, `previa-ao-vivo.tsx`, `sessao.ts`, `next`, `admin/acoes.ts`, `documento.ts`, `app/tour-360/page.tsx`, `package.json`, `editor.tsx`, `dependencies`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `useConfig()` connect `documento.ts` to `Ajudando no projeto`, `site-header.tsx`, `hero-cinematico.tsx`, `botoes-flutuantes.tsx`, `previa-ao-vivo.tsx`, `SiteFooter`, `documento.ts`, `CLAUDE.md — Colégio Dask`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `documento.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0686641697877653 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `[slug]/page.tsx`, `documento.ts`, `site-header.tsx`, `botoes-flutuantes.tsx`, `campos.tsx`, `app/layout.tsx`, `package.json`, `sessao.ts`, `SiteFooter`, `admin/acoes.ts`, `app/tour-360/page.tsx`, `dependencies`, `txt`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `esquema.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10144927536231885 - nodes in this community are weakly interconnected._
- **Should `hero-cinematico.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06620209059233449 - nodes in this community are weakly interconnected._