# Histórico, decisões e pendências

## Pedido original

Reformar o site do **Colégio Dask** (Dracena-SP) para **oferecer à escola** um
site novo, com cara nova. Foram dados como material o arquivo do site principal
do colégio e o do SAS Educação (parceiro de material didático). Depois o cliente
pediu para ler **todo** o conteúdo dos sites ao vivo e usar as fotos do Dask e do
SAS, **sem criar foto nova**.

## Decisões do cliente (por ordem)

1. Escola em **Dracena-SP**.
2. **Não** quer seção ou aba própria do SAS: ele deve estar **integrado** ao site. A Geekie One do site antigo deve ser **esquecida** ("agora é uma escola SAS").
3. Quer um site **100% profissional**, com animações, usando todas as skills de construção de site/UI.
4. Recomendações aceitas no questionário inicial (resumo): objetivo principal é captar matrículas; proposta/protótipo; público é família de futuros alunos; Next.js + Tailwind + shadcn/ui; manter logo e paleta com cara nova; tom moderno e acolhedor com toque tecnológico; manter logo e conteúdo do site atual; CTA "Agende uma visita" com WhatsApp e botão flutuante; usar só números reais; **Central do aluno** com acessos, documentos e coordenações; rodar local e publicar na Vercel; cor dominante teal do logo com azul-marinho.
5. Primeira revisão: página "muito vazia, muito branco". Pediu mais cheia e viva. Trocar a foto da robótica (sem foco no zoom) pela da bandeira; trocar a foto de "Acontece no Dask"; a frase "Nossos alunos estiveram…" passou a mudar **conforme o scroll**; adicionar o **logo do SAS** e fazer o mesmo com a plataforma **Árvore**; "lembre de sempre usar logos"; publicar na Vercel; garantir animações boas no celular, removendo alguma **somente** no celular e **só se necessário**.
6. Segunda revisão: abertura em **vídeo cinematográfico controlado pelo scroll**, usando o vídeo do drone enviado por ele (`Aerial_view_of_school_building…mp4`) e um roteiro técnico detalhado.
7. Colocar tudo no GitHub (`ninhoslk/dask`) com CLAUDE.md e documentação completa para um amigo colaborar.
8. O repositório foi **apagado e recriado** no GitHub (mesmo endereço) para que o nome de uma conta antiga não aparecesse na lista de contribuidores; a Vercel foi reconectada ao novo repositório.
9. Instalar o **Graphify**, gerar o grafo do código (`graphify-out/`) e deixar explícito no repositório que ele deve ser consultado antes de ler arquivos, para economizar tokens ([GRAFO.md](GRAFO.md)).
10. **Toda mudança vira commit e push**, porque a Vercel publica a partir do GitHub.
11. Terceira revisão (30/out/2026): botão flutuante do WhatsApp sempre no canto inferior direito, com Instagram e "voltar ao topo"; mapa do Google com a foto aérea da fachada (enviada pelo cliente); página própria de notícias com **todas** as 265 do blog e compartilhamento no Facebook, LinkedIn, Pinterest e WhatsApp (o site oficial só tem perfis no Instagram e no Facebook; não há LinkedIn nem Pinterest da escola); menos vazio na seção SAS/Árvore, com logo e "Ver mais" levando ao site de cada parceiro; legenda da robótica removida e "com pódio." afastado da foto; fotos de "Vida no Dask" afastadas do título; Diário do Aluno e Prof. Web estavam invertidos (eduxego é o app do aluno; Eduxe Class é o do professor); ícone do WhatsApp nos telefones das coordenações; frase de conquistas com o efeito de leitura e a rolagem suave (Lenis, lerp 0,085) da onform.studio; **painel administrativo** com Supabase (ver [PAINEL.md](PAINEL.md)) e aba reservada para o tour 360°.
12. Quarta revisão (nov/2026): seção **"Vida no Dask" removida** (e o item do menu); "Nossa história" volta à lista estática da `main` (a versão animada com GSAP foi descartada e o pacote `gsap` removido); no Método, o texto "O professor orienta…" fica logo abaixo do título; a dica "Role para chegar à escola" subiu para não ficar atrás dos botões flutuantes. Depois: na Escola, "Agendar visita" e o link do Tour 360° ocupam o espaço sob Onde/Desde/Secretaria; o texto do Método cabe em duas linhas a partir do tablet; o título "Do primeiro ano ao vestibular." perdeu o recuo da primeira linha. Por fim, a Escola virou "revista aberta" (texto em duas colunas em cima, fotos numa faixa embaixo), porque a coluna de fotos crescia com a tela e deixava um vazio grande à esquerda. No computador (a partir de 1024 px), a Apresentação e cada parceiro do Método (SAS e Árvore) ocupam uma tela inteira (`min-h-svh`), sem mostrar o começo da parte seguinte. A pedido do cliente, o Ensino virou uma faixa de cartões (um por segmento) com "Selecionar série": o cartão do segmento escolhido vai ao centro e os outros ficam apagados; a foto do laboratório saiu da seção.
13. Quinta revisão (6/nov/2026): painel como **CMS do site inteiro**, feito sobre a estrutura do colaborador (repositório com a costura das lojas, operações puras e conteúdo tipado). Nova aba "Informações do site" (identidade, contatos, horário de atendimento, redes, menu do topo, segmentos e coordenação, Central do aluno, rodapé, textos das páginas e do Google, cores e cantos); listas de cartões com adicionar, duplicar, ligar/desligar, arrastar e remover; seções novas na home ("Texto e imagem", "Chamada com botão") que se repetem, e remover/acrescentar as originais. Sincronização em tempo real entre o painel e o banco, com proteção contra uma pessoa sobrescrever a outra. Editor utilizável no celular (Editar / Prévia). **"Trabalhe conosco" saiu da Central do aluno e virou aba do menu do topo** (mesmo formulário do Google; continua também no rodapé). Ficaram fora, por decisão de design: trocar a fonte e os espaçamentos e mudar o layout interno das seções originais.
14. Sexta revisão (11/nov/2026): sem encaixe automático de rolagem no celular, no Método e na página de notícias (lá também sem rolagem suave); ao **voltar** de uma notícia a página volta ao ponto exato (`components/memoria-da-rolagem.tsx`, com filtros e "Carregar mais" guardados na sessão). Setas nos tópicos clicáveis do Método. No **celular, a abertura é uma imagem parada** com "Evoluir para transformar." e a linha de Dracena (sem o vídeo por scroll). Texto corrido justificado com hifenização; espaço menor entre os parágrafos da Escola no celular. O bloco "Como prefere falar com a gente?" saiu do Contato (ficou um botão de WhatsApp e o e-mail). Rodapé: número grande abre o WhatsApp e o crédito das fotos saiu. Central do aluno: materiais e coordenação por segmento editáveis no painel. Ensino: linhas de cada cartão editáveis e cartões que se arrastam/deslizam (celular e computador). Nova aba **Montagem visual** com seções livres e elementos arrastáveis. Auditoria de segurança: cadastro público bloqueado no banco, login mais lento a erros, checagem do tour contra SSRF, dependências atualizadas.
15. Sétima revisão (30/nov/2026): a seção **A escola** parecia desorganizada (dois parágrafos grandes competindo, sem título visível, informações e botão soltos, fotos cortadas). Virou o "modelo B": título visível em toda a largura, em duas linhas ("Uma escola feita de / professores para alunos.", menor no celular para continuar em duas) e, embaixo, um parágrafo só e as informações numa coluna (5/12) e as três fotos num mosaico ao lado (7/12), as duas partes alinhadas em cima e embaixo. A partir de 1024 px a seção ocupa exatamente uma tela (`min-h-svh`; o mosaico cresce com a altura da janela), sem mostrar as seções vizinhas. Textos iguais aos do esboço aprovado: "Onde" mostra só o bairro e o link diz "Tour 360°". Saíram o retrato pequeno no início do texto, o segundo parágrafo e o "Desde 1996", que repetia os números da Apresentação; no painel, os campos da seção ficaram Título, Texto, rótulos, botão, link do tour e fotos.

## O que foi feito

### Levantamento
- Crawl de colegiodask.com.br: 60 páginas e, via API do WordPress, 5 páginas + 265 posts (dez/2022 → out/2026) e catálogo de 521 mídias.
- Crawl de saseducacao.com.br: 45 páginas.
- Leitura da home da Árvore e do post do Dask sobre o uso da plataforma.
- Download de 704 fotos do Dask e 231 do SAS; curadoria visual por folhas de contato numeradas; escolha de 26 + 9 fotos para o site.
- Resultado resumido em [referencia/RESUMO.md](../referencia/RESUMO.md).

### Site
- Projeto criado com `npx shadcn@latest init --template next --base radix --preset nova`.
- Direção de arte e regras de design com a taste-skill (ver [DESIGN.md](DESIGN.md)).
- Home com 9 seções + rodapé e a página Central do aluno (ver [ARQUITETURA.md](ARQUITETURA.md)).
- Animações (ver [ANIMACOES.md](ANIMACOES.md)): abertura cinematográfica, robótica, conquistas, entradas, faixas de fotos.
- SAS Educação e Árvore integrados à seção Método, cada um com logo oficial, texto e fotos.
- Publicado na Vercel (ver [PUBLICACAO.md](PUBLICACAO.md)).

### Auditorias
- `web-design-guidelines` (Vercel): aplicadas correções de toque (`touch-action`), `overflow-x`, `transition` só de propriedades nomeadas, reticências em placeholders.
- Rodadas do inspetor da taste-skill na primeira versão: 6 falhas → 2 → 1 → **0** no build de produção. Depois da versão "mais cheia e colorida" a medição voltou a apontar 1 falha (trechos vazios); veja o estado abaixo.

## Estado dos testes (honesto)

| Verificação | Resultado |
| --- | --- |
| `tsc --noEmit` | passa |
| `eslint` (app, components, lib) | passa |
| `npm run build` | passa; 2 rotas estáticas |
| `scripts/cine-test.mjs` desktop, celular e movimento reduzido, local **e** no site publicado | passa: textos nos intervalos certos, vai e volta, página segue normal depois, sem erro de console, sem rolagem horizontal |
| Seletor de série (7º ano) no navegador | passa: mostra Fundamental II, Marcia Fonte, botão do WhatsApp com a série na mensagem |
| Inspetor taste-skill **completo** | **não foi repetido** depois da abertura cinematográfica e dos últimos ajustes. A última execução completa (antes da abertura) tinha **1 FAIL** (trechos vazios em 3 pontos) e 3 avisos (18 tamanhos de fonte; uma "declaração" de 5 linhas; sem vídeo, hoje resolvido pela abertura). Depois disso foram encurtadas as seções fixas e o bloco de notícias, mas sem nova medição |
| Dispositivos reais (iPhone/Android) | **não testado** |

## Pendências e confirmações com a escola

**Conteúdo**
1. **Endereço:** o site atual mostra "R. Aristides Zanoni, s/n" e "R. Venezuela, 220", com CEPs diferentes. O novo usa Aristides Zanoni, CEP 17911-262.
2. **"Mais de 700 alunos":** no site da escola é um marco de **2021**; o novo site o apresenta como número de hoje (Apresentação, Escola). Confirmar o número atual.
3. **Documentos "Em breve"** (calendário 2026, horários, datas de provas…) ainda não têm link, igual ao site atual.
4. **Uso de imagens e marcas do SAS e da Árvore:** confirmar com cada empresa. As fotos do SAS vêm do site deles; os logos são os oficiais.
5. Fotos de alunos vêm do blog da própria escola; a escola deve confirmar autorização de uso de imagem.
6. **Sem depoimentos de famílias**: não foram encontrados reais do Dask e nada foi inventado.

**Itens aceitos no questionário inicial e ainda não construídos**
7. Página dedicada de **Matrícula / Agende uma visita** (hoje o CTA é WhatsApp).
8. **Galeria** de fotos.
9. **Depoimentos** (dependem de depoimentos reais).
10. ~~Blog "Acontece no Dask" com **filtros** Ensino/Eventos~~ feito: `/noticias` tem filtros por categoria e busca.

**Técnico**
11. **Memória na abertura em vídeo:** ~~todos os frames ficavam decodificados~~. Desde nov/2026 só fica uma janela ao redor do frame atual (`janelaFrames` em `lib/hero-cinematico.ts`; ver [ANIMACOES.md](ANIMACOES.md#carregamento)), o que corta o pior caso pela metade no celular. **Ainda falta medir em aparelho real** (principalmente Safari do iOS) se a rolagem rápida continua sem quadros vazios; se pesar, os próximos passos são `ImageBitmap` ou frames menores.
12. ~~O título da abertura quebra em 3 linhas no celular~~ corrigido em nov/2026: abaixo de 640 px o tamanho é `clamp(34px, 11vw, 52px)` e "Evoluir / para transformar." cabe em duas linhas de 320 a 640 px. Se o texto for trocado no painel por um mais longo, pode voltar a quebrar.
13. Notícias novas são cadastradas pelo painel; as do blog antigo foram importadas uma vez. Se a escola continuar publicando no WordPress, é preciso rodar `scripts/importar-noticias.mjs` e `semear-noticias.mjs` de novo (não há sincronização automática).
14. SEO básico apenas (título e descrição). Falta imagem Open Graph, sitemap, dados estruturados.
15. Sem analytics, sem domínio próprio, sem testes E2E. Desde nov/2026 há testes de lógica pura com Vitest (`npm test`, 64 testes); animação e layout ainda são conferidos à mão num Chrome real.
16. Componentes shadcn importam `cn` do pacote npm `cn` (veja CLAUDE.md, "Armadilhas").
17. O 21st.dev (Magic) e o Chrome DevTools MCP foram instalados mas **não usados**.
18. O freio de tentativas de login do painel (`app/admin/login/acoes.ts`) fica na memória de cada instância do servidor; na Vercel cada instância conta separado. O limite por IP do próprio Supabase Auth continua valendo por trás. Para um freio único, seria preciso guardar as tentativas no banco (tabela + função), o que pede uma migração nova.

## Seção Método refeita (nov/2026)

Escolhida pelo cliente entre quatro maquetes (índice, mosaico, "uma aula", manchete): a
"uma aula", com botões em vez de troca pela rolagem. Fundo claro (antes era azul, como
Conquistas logo abaixo). No computador, uma foto grande com os 7 tópicos do SAS e da
Árvore como botões no canto e um cartão azul com o tópico escolhido; no celular, um
bloco para cada parceiro, com foto, botões e cartão próprios. Cada tópico usa a foto da
mesma posição (o SAS ganhou a 4ª vaga, com a coleção de ciências como padrão). Sem
JavaScript, o cartão mostra os 7 tópicos.

## Possíveis melhorias de design (auditoria de nov/2026)

Medido no build de produção, em Chrome headless, nas larguras 1440, 768 e 390 px,
nas páginas `/`, `/central-do-aluno`, `/noticias`, uma notícia e `/tour-360`, com
capturas de tela olhadas uma a uma. Sem rolagem horizontal e sem erro de console
em nenhuma delas. Em ordem de prioridade:

**Quebram regra do projeto ou atrapalham o uso**
1. ~~Título "Do 1º ano ao vestibular, em Dracena." em 3 linhas~~ corrigido: a coluna do título passou a 7/12 no desktop e o tamanho segue a largura (`.titulo-apresentacao`); 2 linhas de 320 a 1920 px.
2. ~~Subtítulo da abertura por baixo dos botões flutuantes no celular~~ corrigido: abaixo de 640 px os textos da abertura param 66 px antes da borda direita.
3. ~~Abas da Central do aluno com 25 a 32 px de altura~~ corrigido: 44 px. A lista das abas tinha altura fixa de 32 px (seletor do shadcn) e, no celular, as abas quebradas em duas linhas vazavam dela; agora a altura acompanha.
4. ~~Foto da robótica borrada no desktop~~ corrigido: o `sizes` agora conta o zoom de 1,55x; no desktop chega a versão de 1080 px.

**Ritmo e composição**
5. ~~Dois títulos quase iguais em sequência~~ corrigido: o título padrão do Ensino passou a "Séries, horários / e coordenação." (o que os cartões mostram). Se o título estiver salvo no painel, o salvo continua valendo.
6. ~~Rodapé com um vazio de ~415 px~~ corrigido: o rodapé não ocupa mais 90% da tela; o telefone vem logo depois do endereço.
7. ~~Método com vazio entre SAS e Árvore~~ corrigido: cada parceiro deixou de ocupar uma tela inteira no desktop; os blocos ficam a um espaço fixo um do outro.
8. ~~"aluno." sozinha na última linha~~ corrigido com `text-wrap: pretty` nos dois parágrafos da Escola, só abaixo de 768 px (no computador fica como era, a pedido).
9. **Conquistas:** o parágrafo de leitura tem 18 linhas no celular (9 no desktop). Testada uma letra menor no celular (12 linhas), mas a pedido ficou como era.

**Tipografia**
10. **Escala com muitos tamanhos:** a home no desktop usa 16 tamanhos de fonte diferentes (14, 15, 16, 18, 19, 26, 34, 35, 36, 37, 49, 52, 58, 72, 107, 130 px). Dá para juntar os vizinhos (34–37, 49–52, 18–19) em uma escala de 7 ou 8 degraus.
11. **Texto de 13 a 14 px demais no celular:** linha do tempo de "Nossa história", rótulos dos números (1996, +700, SAS; o do SAS ocupa 4 linhas) e a nota "Normas, listas de material…" do Ensino.
12. ~~E-mail quebra no meio~~ corrigido: sem `break-all`; se não couber, quebra só depois do @ ("secretaria@" / "colegiodask.com.br").

**Imagens**
13. ~~Foto da notícia ampliada~~ corrigido: a capa usa a largura do próprio arquivo como limite (`w-auto max-w-full`), sem esticar além do original.

Não deu para medir aqui: o mapa do Google (sem rede no ambiente de teste) e o
contraste exato sobre fotos e sobre o vídeo da abertura.

## Como foram gerados os dados

Os scripts de levantamento estão em [../scripts/](../scripts/README.md). Resumo do
que cada dado precisou:

- **Páginas, posts e mídia do WordPress:** `GET https://colegiodask.com.br/wp-json/wp/v2/pages|posts|media?per_page=100&page=N`. Salvos em `referencia/dask/wp_content.json` e `media_catalog.json`.
- **`site/lib/noticias-todas.json`:** `scripts/importar-noticias.mjs` lê todos os posts de `wp/v2/posts` (com `_embed` para a imagem) e grava `slug`, `title`, `date`, `category` (1=Geral, 7=Eventos, 8=Ensino), `excerpt`, `content`, `image`, `thumb` e `url`. O antigo `lib/noticias.json` (9 notícias com capa em `public/noticias/`) foi removido em nov/2026 por não ser mais usado; as capas continuam em `public/noticias/`.
- **Cores e fontes da marca:** variáveis `--e-global-color-*` do CSS do Elementor do site antigo (`#196CA0`, `#54D4BF`, `#61CE70`, `#6EC1E4`, `#54595F`).
- **Logo do SAS:** `https://www.saseducacao.com.br/themes/custom/sas_edu_theme/quark-storybook/packages/core/src/images/logo-md.png`.
- **Logo da Árvore:** `https://assets-global.website-files.com/61155c49f7b752684a9f0584/6139298b482f344a8b3236be_logo-arvore-verde-completo.svg`.
- **Frames do vídeo:** `site/public/hero/README.md`.
- **Fotos extras** (bandeira da robótica e Árvore) foram baixadas à mão da API de mídia do post de origem (`wp/v2/media?parent=<id>`) e redimensionadas para ≤ 2200 px (JPEG 84); não fazem parte de `scripts/pick.ps1`, que registra apenas o primeiro lote.
