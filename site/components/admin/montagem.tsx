"use client"

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CopyIcon,
  EyeIcon,
  EyeOffIcon,
  GripVerticalIcon,
  LayoutTemplateIcon,
  LockIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"

import { EditorSubcampo } from "@/components/admin/campos"
import { Button } from "@/components/ui/button"
import { campo, type Documento, type SecaoDoc } from "@/lib/conteudo/documento"
import { subcamposElemento, tipoDaSecao, tiposDeElemento, type Registro } from "@/lib/conteudo/esquema"
import {
  acrescentarElemento,
  acrescentarSecao,
  elementosDa,
  moverElemento,
  reordenarSecao,
} from "@/lib/conteudo/operacoes"
import { cn } from "@/lib/utils"

// Montagem visual (Elementor): a página como uma árvore. As seções se arrastam
// inteiras; dentro de cada Seção livre, os elementos (título, texto, imagem,
// botão, destaque, espaço) se arrastam, inclusive de uma seção para outra, e
// novos entram pela paleta. Tudo vira operação pura (lib/conteudo/operacoes.ts)
// sobre o mesmo rascunho da home: salvar, histórico e publicar continuam iguais.

type Op = (d: Documento) => Documento
const idSecao = (id: string) => `s:${id}`
const idElemento = (secao: string, el: string) => `e:${secao}:${el}`
const idFundo = (secao: string) => `f:${secao}`

const nomeDoTipo = Object.fromEntries(tiposDeElemento.map((t) => [t.valor, t.rotulo]))

/** Resumo de um elemento para a lista (o texto, ou o tipo). */
export function rotuloDoElemento(el: Registro) {
  const tipo = nomeDoTipo[campo(el, "tipo")] ?? "Elemento"
  const texto = campo(el, "texto").split("\n")[0].trim()
  return texto && campo(el, "tipo") !== "espaco" ? `${tipo}: ${texto}` : tipo
}

export function Montagem({
  doc,
  aoMudar,
  aoSelecionarSecao,
  aoSelecionarElemento,
  aoAlternar,
  aoRemoverSecao,
  aoDuplicarSecao,
  elementoSelecionado,
}: {
  doc: Documento
  aoMudar: (op: Op) => void
  aoSelecionarSecao: (id: string) => void
  aoSelecionarElemento: (secao: string, id: string) => void
  aoAlternar: (id: string) => void
  aoRemoverSecao: (id: string) => void
  aoDuplicarSecao: (id: string) => void
  elementoSelecionado: { secao: string; id: string } | null
}) {
  const sensores = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )
  const fixas = doc.secoes.filter((s) => tipoDaSecao[s.tipo].fixa)
  const moveis = doc.secoes.filter((s) => !tipoDaSecao[s.tipo].fixa)

  // onde o elemento arrastado caiu: em cima de outro elemento (fica no lugar
  // dele) ou no fundo vazio de uma seção livre (vai para o fim)
  const destinoDe = (alvo: string): { secao: string; indice: number } | null => {
    if (alvo.startsWith("e:")) {
      const [, secao, el] = alvo.split(":")
      return { secao, indice: elementosDa(doc, secao).findIndex((e) => e._id === el) }
    }
    if (alvo.startsWith("f:")) {
      const secao = alvo.slice(2)
      return { secao, indice: elementosDa(doc, secao).length }
    }
    if (alvo.startsWith("s:")) {
      const secao = alvo.slice(2)
      if (doc.secoes.find((s) => s.id === secao)?.tipo === "livre") return { secao, indice: elementosDa(doc, secao).length }
    }
    return null
  }

  const aoSoltar = ({ active, over }: DragEndEvent) => {
    if (!over) return
    const de = String(active.id)
    const para = String(over.id)
    if (de === para) return
    if (de.startsWith("s:") && para.startsWith("s:")) {
      aoMudar((d) => reordenarSecao(d, de.slice(2), para.slice(2)))
      return
    }
    if (de.startsWith("e:")) {
      const [, origem, el] = de.split(":")
      const destino = destinoDe(para)
      if (destino) aoMudar((d) => moverElemento(d, origem, el, destino.secao, destino.indice))
    }
  }

  const novaSecaoLivre = () => {
    const { id } = acrescentarSecao(doc, "livre")
    aoMudar((d) => acrescentarSecao(d, "livre").doc)
    if (id) aoSelecionarSecao(id)
  }

  return (
    <div className="flex flex-col gap-3">
      <div>
        <h2 className="text-lg font-extrabold tracking-[-0.02em]">Montagem visual</h2>
        <p className="text-sm text-muted-foreground">
          Arraste seções e elementos para reposicionar. Os elementos das seções livres passam de uma seção para outra.
          Clique num elemento (aqui ou na prévia) para editar.
        </p>
      </div>

      <ul className="flex flex-col gap-2">
        {fixas.map((s) => (
          <li key={s.id} className="flex items-center gap-2 rounded-md p-2 ring-1 ring-border">
            <LockIcon aria-hidden className="size-4 text-muted-foreground" />
            <button type="button" className="flex-1 text-left font-semibold" onClick={() => aoSelecionarSecao(s.id)}>
              {tipoDaSecao[s.tipo].nome}
            </button>
          </li>
        ))}
      </ul>

      <DndContext id="montagem" sensors={sensores} collisionDetection={closestCenter} onDragEnd={aoSoltar}>
        <SortableContext items={moveis.map((s) => idSecao(s.id))} strategy={verticalListSortingStrategy}>
          <ul className="flex flex-col gap-2">
            {moveis.map((s) => (
              <SecaoNaArvore
                key={s.id}
                secao={s}
                doc={doc}
                aoMudar={aoMudar}
                aoSelecionarSecao={aoSelecionarSecao}
                aoSelecionarElemento={aoSelecionarElemento}
                aoAlternar={aoAlternar}
                aoRemoverSecao={aoRemoverSecao}
                aoDuplicarSecao={aoDuplicarSecao}
                elementoSelecionado={elementoSelecionado}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>

      <Button variant="outline" className="self-start" onClick={novaSecaoLivre}>
        <LayoutTemplateIcon data-icon="inline-start" />
        Nova seção livre
      </Button>
    </div>
  )
}

function SecaoNaArvore({
  secao,
  doc,
  aoMudar,
  aoSelecionarSecao,
  aoSelecionarElemento,
  aoAlternar,
  aoRemoverSecao,
  aoDuplicarSecao,
  elementoSelecionado,
}: {
  secao: SecaoDoc
  doc: Documento
  aoMudar: (op: Op) => void
  aoSelecionarSecao: (id: string) => void
  aoSelecionarElemento: (secao: string, id: string) => void
  aoAlternar: (id: string) => void
  aoRemoverSecao: (id: string) => void
  aoDuplicarSecao: (id: string) => void
  elementoSelecionado: { secao: string; id: string } | null
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: idSecao(secao.id) })
  const tipo = tipoDaSecao[secao.tipo]
  const livre = secao.tipo === "livre"
  const elementos = livre ? elementosDa(doc, secao.id) : []

  const acrescentar = (t: string) => {
    const { id } = acrescentarElemento(doc, secao.id, t)
    aoMudar((d) => acrescentarElemento(d, secao.id, t).doc)
    if (id) aoSelecionarElemento(secao.id, id)
  }

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn("rounded-md bg-background ring-1 ring-border", isDragging && "z-10 ring-2 ring-sky", !secao.visivel && "opacity-60")}
    >
      <div className="flex items-center gap-1.5 p-2">
        <button
          type="button"
          className="cursor-grab touch-none text-muted-foreground active:cursor-grabbing"
          aria-label={`Arrastar a seção ${tipo.nome}`}
          {...attributes}
          {...listeners}
        >
          <GripVerticalIcon aria-hidden className="size-4" />
        </button>
        <button type="button" className="min-w-0 flex-1 truncate text-left font-semibold" onClick={() => aoSelecionarSecao(secao.id)}>
          {tipo.nome}
        </button>
        {!tipo.unica && (
          <Button variant="ghost" size="icon" onClick={() => aoDuplicarSecao(secao.id)} aria-label={`Duplicar ${tipo.nome}`} title="Duplicar seção">
            <CopyIcon />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => aoAlternar(secao.id)}
          aria-label={secao.visivel ? `Ocultar ${tipo.nome}` : `Mostrar ${tipo.nome}`}
          title={secao.visivel ? "Ocultar do site" : "Mostrar no site"}
        >
          {secao.visivel ? <EyeIcon /> : <EyeOffIcon />}
        </Button>
        <Button variant="ghost" size="icon" onClick={() => aoRemoverSecao(secao.id)} aria-label={`Remover ${tipo.nome}`} title="Remover da página">
          <Trash2Icon />
        </Button>
      </div>

      {livre && (
        <div className="flex flex-col gap-2 border-t p-2">
          <ListaDeElementos
            secao={secao.id}
            elementos={elementos}
            aoSelecionar={(id) => aoSelecionarElemento(secao.id, id)}
            selecionado={elementoSelecionado?.secao === secao.id ? elementoSelecionado.id : null}
          />
          <div className="flex flex-wrap gap-1" role="group" aria-label="Acrescentar elemento">
            {tiposDeElemento.map((t) => (
              <Button key={t.valor} variant="outline" size="sm" onClick={() => acrescentar(t.valor)}>
                <PlusIcon data-icon="inline-start" />
                {t.rotulo.split(" (")[0]}
              </Button>
            ))}
          </div>
        </div>
      )}
    </li>
  )
}

function ListaDeElementos({
  secao,
  elementos,
  aoSelecionar,
  selecionado,
}: {
  secao: string
  elementos: Registro[]
  aoSelecionar: (id: string) => void
  selecionado: string | null
}) {
  // fundo da lista: alvo para soltar elementos numa seção vazia
  const { setNodeRef, isOver } = useDroppable({ id: idFundo(secao) })
  return (
    <SortableContext items={elementos.map((e) => idElemento(secao, e._id))} strategy={verticalListSortingStrategy}>
      <ul ref={setNodeRef} className={cn("flex min-h-10 flex-col gap-1 rounded-md p-1", isOver && "bg-tint")}>
        {elementos.length === 0 && <li className="p-2 text-xs text-muted-foreground">Solte um elemento aqui ou use os botões abaixo.</li>}
        {elementos.map((e) => (
          <ElementoNaArvore key={e._id} secao={secao} el={e} ativo={selecionado === e._id} aoSelecionar={() => aoSelecionar(e._id)} />
        ))}
      </ul>
    </SortableContext>
  )
}

function ElementoNaArvore({ secao, el, ativo, aoSelecionar }: { secao: string; el: Registro; ativo: boolean; aoSelecionar: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: idElemento(secao, el._id) })
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "flex items-center gap-1.5 rounded bg-muted/60 px-1.5 py-1 text-sm",
        ativo && "ring-2 ring-sky",
        isDragging && "z-10 ring-2 ring-sky",
        !el.ativo && "opacity-50"
      )}
    >
      <button
        type="button"
        className="cursor-grab touch-none text-muted-foreground active:cursor-grabbing"
        aria-label={`Arrastar ${rotuloDoElemento(el)}`}
        {...attributes}
        {...listeners}
      >
        <GripVerticalIcon aria-hidden className="size-4" />
      </button>
      <button type="button" className="min-w-0 flex-1 truncate text-left" onClick={aoSelecionar}>
        {rotuloDoElemento(el)}
      </button>
    </li>
  )
}

/** Os campos que fazem sentido para cada tipo de elemento. */
const camposDoTipo: Record<string, string[]> = {
  titulo: ["tipo", "texto", "largura", "alinhamento"],
  destaque: ["tipo", "texto", "largura", "alinhamento"],
  texto: ["tipo", "texto", "largura", "alinhamento"],
  imagem: ["tipo", "imagem", "largura"],
  botao: ["tipo", "texto", "acao", "link", "largura", "alinhamento"],
  espaco: ["tipo", "largura"],
}

/** Editor do elemento escolhido, com subir/descer, duplicar, ocultar e remover. */
export function EditorDeElemento({
  el,
  aoMudar,
  aoMover,
  aoDuplicar,
  aoRemover,
}: {
  el: Registro
  aoMudar: (novo: Registro) => void
  aoMover: (direcao: -1 | 1) => void
  aoDuplicar: () => void
  aoRemover: () => void
}) {
  const visiveis = camposDoTipo[campo(el, "tipo")] ?? ["tipo"]
  const acaoWhatsapp = campo(el, "acao") === "whatsapp"
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-1">
        <Button variant="outline" size="sm" onClick={() => aoMover(-1)}>
          <ArrowUpIcon data-icon="inline-start" />
          Subir
        </Button>
        <Button variant="outline" size="sm" onClick={() => aoMover(1)}>
          <ArrowDownIcon data-icon="inline-start" />
          Descer
        </Button>
        <Button variant="outline" size="sm" onClick={aoDuplicar}>
          <CopyIcon data-icon="inline-start" />
          Duplicar
        </Button>
        <Button variant="outline" size="sm" onClick={() => aoMudar({ ...el, ativo: !el.ativo })}>
          {el.ativo ? <EyeOffIcon data-icon="inline-start" /> : <EyeIcon data-icon="inline-start" />}
          {el.ativo ? "Ocultar" : "Mostrar"}
        </Button>
        <Button variant="outline" size="sm" onClick={aoRemover}>
          <Trash2Icon data-icon="inline-start" />
          Remover
        </Button>
      </div>
      {subcamposElemento
        .filter((s) => visiveis.includes(s.chave) && !(s.chave === "link" && acaoWhatsapp))
        .map((s) => (
          <EditorSubcampo key={s.chave} sub={s} registro={el} aoMudar={aoMudar} />
        ))}
    </div>
  )
}
