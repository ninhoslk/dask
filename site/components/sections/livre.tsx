"use client"

import { useId } from "react"
import Image from "next/image"

import { useConfig } from "@/components/config-site"
import { Linhas } from "@/components/linhas"
import { classeDoFundo } from "@/components/sections/bloco"
import { contatoDe, externo } from "@/lib/conteudo/dados"
import { campo, regs } from "@/lib/conteudo/documento"
import type { ConteudoDe, Imagem, Registro } from "@/lib/conteudo/esquema"
import { cn } from "@/lib/utils"

// Seção livre: montada na aba Montagem visual do painel com elementos (título,
// texto, imagem, botão, destaque, espaço). Os elementos correm numa grade de
// 12 colunas; a largura de cada um (inteira, metade, um terço, dois terços)
// define o que fica lado a lado. No celular tudo empilha.
// Na prévia do painel, cada elemento leva data-elemento para ser achado,
// destacado e arrastado.

const larguras: Record<string, string> = {
  inteira: "lg:col-span-12",
  metade: "lg:col-span-6",
  terco: "lg:col-span-4",
  doisTercos: "lg:col-span-8",
}

function Elemento({ el, titulo, whatsapp }: { el: Registro; titulo: boolean; whatsapp: string }) {
  const texto = campo(el, "texto")
  const centro = campo(el, "alinhamento") === "centro"
  switch (campo(el, "tipo")) {
    case "titulo": {
      const Tag = titulo ? "h2" : "h3"
      return (
        <Tag className={cn("head", centro && "text-center")}>
          <Linhas texto={texto} />
        </Tag>
      )
    }
    case "destaque":
      return (
        <p className={cn("display text-[clamp(36px,5vw,84px)]", centro && "text-center")}>
          <Linhas texto={texto} />
        </p>
      )
    case "texto":
      return <p className={cn("lead texto-corrido whitespace-pre-line", centro && "text-center")}>{texto}</p>
    case "imagem": {
      const im = el.imagem as Imagem | undefined
      if (!im?.src) return null
      return (
        <figure className="media aspect-[4/3]">
          <Image src={im.src} alt={im.alt} width={1920} height={1440} sizes="(max-width: 1024px) 100vw, 50vw" />
        </figure>
      )
    }
    case "botao": {
      const href = campo(el, "acao") === "whatsapp" ? whatsapp : campo(el, "link")
      if (!texto.trim() || !href) return null
      return (
        <div className={cn("flex", centro && "justify-center")}>
          <a href={href} {...(externo(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn-action">
            {texto}
          </a>
        </div>
      )
    }
    case "espaco":
      return <div aria-hidden="true" className="h-[clamp(24px,4vw,64px)]" />
    default:
      return null
  }
}

export function SecaoLivre({ c, editavel = false }: { c: ConteudoDe<"livre">; editavel?: boolean }) {
  const id = useId()
  const { whatsappVisita } = contatoDe(useConfig())
  const elementos = regs({ elementos: c.elementos }, "elementos")
  // o primeiro título vira o título da seção (h2), para leitores de tela
  const primeiroTitulo = elementos.find((e) => campo(e, "tipo") === "titulo")?._id
  return (
    <section
      aria-labelledby={primeiroTitulo ? `${id}-${primeiroTitulo}` : undefined}
      className={cn("frame", classeDoFundo(c.fundo))}
      style={{ paddingBlock: "var(--section-gap)" }}
    >
      <div className="grid12 items-start gap-y-6 lg:gap-y-8">
        {elementos.map((el) => (
          <div
            key={el._id}
            id={el._id === primeiroTitulo ? `${id}-${el._id}` : undefined}
            data-elemento={editavel ? el._id : undefined}
            className={cn("col-span-12", larguras[campo(el, "largura")] ?? "lg:col-span-12")}
            data-reveal
          >
            <Elemento el={el} titulo={el._id === primeiroTitulo} whatsapp={whatsappVisita} />
          </div>
        ))}
      </div>
    </section>
  )
}
