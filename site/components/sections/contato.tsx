"use client"

import Image from "next/image"
import { MapPinIcon } from "lucide-react"

import { FaixaFotos } from "@/components/sections/faixa-fotos"
import type { ConteudoDe } from "@/lib/conteudo/esquema"
import { useConfig } from "@/components/config-site"
import { contatoDe } from "@/lib/conteudo/dados"

export function Contato({ c }: { c: ConteudoDe<"contato"> }) {
  const contato = contatoDe(useConfig())
  const fachada = c.fachada
  return (
    <section
      data-encaixe
      id="contato"
      aria-labelledby="localizacao-title"
      className="frame bg-tint"
      style={{ paddingBlock: "var(--section-gap)" }}
    >
      <div className="-mx-[var(--margin)] mb-16 md:mb-24">
        <FaixaFotos reverso />
      </div>

      {/* where we are: the façade from the drone beside the live map */}
      <section className="grid12 gap-y-5" aria-labelledby="localizacao-title">
        <h3
          id="localizacao-title"
          className="col-span-12 text-[clamp(26px,2.6vw,40px)] font-extrabold leading-[1.02] tracking-[-0.04em]"
          data-reveal
        >
          {c.tituloLocal}
        </h3>
        <figure className="media col-span-12 aspect-[16/10] lg:col-span-7 lg:aspect-auto" data-reveal>
          <Image
            src={fachada.src}
            alt={fachada.alt}
            width={2000}
            height={1126}
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </figure>
        <div
          className="col-span-12 flex flex-col gap-4 lg:col-span-5"
          data-reveal
          style={{ "--d": "90ms" } as React.CSSProperties}
        >
          {contato.mapaEmbed && (
            <div className="media aspect-[4/3] w-full">
              <iframe
                src={contato.mapaEmbed}
                title={`Mapa com a localização do ${contato.nome} em ${contato.cidade}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full border-0"
                data-lenis-prevent
              />
            </div>
          )}
          {contato.mapa && (
            <a href={contato.mapa} target="_blank" rel="noopener noreferrer" className="btn-action self-start">
              <MapPinIcon aria-hidden className="size-4" />
              {c.botaoMapa}
            </a>
          )}
        </div>
      </section>
    </section>
  )
}
