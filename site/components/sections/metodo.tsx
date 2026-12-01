"use client"

import { useId, useState } from "react"
import Image from "next/image"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import type { ConteudoDe, Imagem, Item } from "@/lib/conteudo/esquema"

// Método: a foto grande é o palco e cada tópico do SAS e da Árvore é um botão.
// Ao clicar, a foto e o cartão azul trocam para aquele tópico.
//   - Computador: um palco só, com os 7 botões no canto da foto.
//   - Celular e tablet: um palco para o SAS e outro para a Árvore, cada um com
//     a própria foto, os próprios botões e o próprio cartão.
// Cada tópico usa a foto da mesma posição (sasFotos / arvoreFotos).
// Só opacity e transform animam; com movimento reduzido, a troca é instantânea.
// Sem JavaScript os botões não funcionam: então nada fica escondido e o cartão
// mostra todos os tópicos (o "um por vez" só vale sob html.js-motion).

type Parceiro = {
  id: "sas" | "arvore"
  nome: string
  logo: React.ReactNode
  site: string
  botao: string
}

type Pratica = Item & { foto: Imagem; parceiro: Parceiro }

const logoSas = <Image src="/logos/sas.png" alt="SAS Educação" width={201} height={88} className="h-8 w-auto" />
const logoArvore = <Image src="/logos/arvore.svg" alt="Árvore" width={130} height={29} className="h-7 w-auto" />

function praticasDe(itens: Item[], fotos: Imagem[], parceiro: Parceiro): Pratica[] {
  return itens.map((it, i) => ({ ...it, foto: fotos[i % fotos.length], parceiro }))
}

function Palco({
  praticas,
  grupos,
  className,
  tamanhoFoto,
}: {
  praticas: Pratica[]
  /** botões separados por parceiro (no computador, os dois grupos juntos) */
  grupos: { parceiro: Parceiro; inicio: number; fim: number }[]
  className?: string
  tamanhoFoto: string
}) {
  const [ativa, setAtiva] = useState(0)
  const painel = useId()
  const atual = praticas[ativa]

  return (
    <div className={cn("metodo-palco", className)}>
      <div className="metodo-fotos">
        {praticas.map((p, i) => (
          <figure key={i} className="metodo-foto" data-ativa={i === ativa || undefined} aria-hidden={i !== ativa}>
            <Image src={p.foto.src} alt={i === ativa ? p.foto.alt : ""} fill sizes={tamanhoFoto} />
          </figure>
        ))}
      </div>

      <div className="metodo-botoes">
        {grupos.map((g) => (
          <div key={g.parceiro.id} role="group" aria-label={g.parceiro.nome} className="metodo-grupo">
            {praticas.slice(g.inicio, g.fim).map((p, k) => {
              const i = g.inicio + k
              return (
                <button
                  key={i}
                  type="button"
                  className="metodo-botao"
                  aria-pressed={i === ativa}
                  aria-controls={painel}
                  onClick={() => setAtiva(i)}
                >
                  <span>{p.titulo}</span>
                  {/* seta: deixa claro que o tópico é clicável */}
                  <ArrowRightIcon aria-hidden className="metodo-seta size-4 shrink-0" />
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <div id={painel} className="metodo-painel" aria-live="polite">
        {praticas.map((p, i) => (
          <div key={i} className="metodo-pratica" data-ativa={i === ativa || undefined}>
            {p.parceiro.site ? (
              <a
                href={p.parceiro.site}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir site oficial (${p.parceiro.nome}) em outra aba`}
                className="logo-chip self-start px-3.5! py-2.5! hover:ring-2 hover:ring-brand"
              >
                {p.parceiro.logo}
              </a>
            ) : (
              <span className="logo-chip self-start px-3.5! py-2.5!">{p.parceiro.logo}</span>
            )}
            <h4 className="titulo-cartao-home">{p.titulo}</h4>
            <p className="texto-corrido opacity-90">{p.texto}</p>
          </div>
        ))}
        {atual.parceiro.site && atual.parceiro.botao && (
          <a
            href={atual.parceiro.site}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex items-center gap-1.5 self-start font-semibold"
          >
            {atual.parceiro.botao}
            <ArrowUpRightIcon aria-hidden className="size-4" />
          </a>
        )}
      </div>
    </div>
  )
}

export function Metodo({ c }: { c: ConteudoDe<"metodo"> }) {
  const sas: Parceiro = { id: "sas", nome: "SAS Educação", logo: logoSas, site: c.sasLink, botao: c.sasBotao }
  const arvore: Parceiro = { id: "arvore", nome: "Árvore", logo: logoArvore, site: c.arvoreLink, botao: c.arvoreBotao }
  const doSas = praticasDe(c.sasItens, c.sasFotos, sas)
  const daArvore = praticasDe(c.arvoreItens, c.arvoreFotos, arvore)
  const todas = [...doSas, ...daArvore]

  return (
    <section
      id="metodo"
      aria-labelledby="metodo-title"
      className="frame"
      style={{ paddingBlock: "var(--section-gap)" }}
    >
      <div className="flex flex-col items-start gap-4 md:gap-5">
        <h2 id="metodo-title" className="head titulo-secao-home" data-reveal>
          {c.titulo}
        </h2>
        <p
          className="intro-secao-home text-muted-foreground"
          data-reveal
          style={{ "--d": "80ms" } as React.CSSProperties}
        >
          {c.texto}
        </p>
      </div>

      {/* computador: um palco com os 7 tópicos. O "hidden" fica num invólucro
          porque .metodo-palco (globals.css, fora das camadas) define display */}
      <div className="mt-8 hidden md:mt-12 lg:block">
        <Palco
          className="metodo-palco--unico"
          praticas={todas}
          grupos={[
            { parceiro: sas, inicio: 0, fim: doSas.length },
            { parceiro: arvore, inicio: doSas.length, fim: todas.length },
          ]}
          tamanhoFoto="(max-width: 1023px) 1px, 96vw"
        />
      </div>

      {/* celular e tablet: um palco para cada parceiro */}
      <div className="mt-8 flex flex-col gap-16 md:mt-12 lg:hidden">
        <div className="flex flex-col gap-5" data-reveal>
          <h3 className="text-[clamp(26px,5vw,36px)] font-extrabold leading-[1.05] tracking-[-0.04em]">{c.sasTitulo}</h3>
          <Palco praticas={doSas} grupos={[{ parceiro: sas, inicio: 0, fim: doSas.length }]} tamanhoFoto="(min-width: 1024px) 1px, 100vw" />
        </div>
        <div className="flex flex-col gap-5" data-reveal>
          <h3 className="text-[clamp(26px,5vw,36px)] font-extrabold leading-[1.05] tracking-[-0.04em]">{c.arvoreTitulo}</h3>
          <p className="text-muted-foreground">{c.arvoreTexto}</p>
          <Palco
            praticas={daArvore}
            grupos={[{ parceiro: arvore, inicio: 0, fim: daArvore.length }]}
            tamanhoFoto="(min-width: 1024px) 1px, 100vw"
          />
        </div>
      </div>
    </section>
  )
}
