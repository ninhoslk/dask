"use client"

import Image from "next/image"
import { MapPinIcon } from "lucide-react"

import { IconeWhatsApp } from "@/components/icones-redes"
import { FaixaFotos } from "@/components/sections/faixa-fotos"
import type { ConteudoDe } from "@/lib/conteudo/esquema"
import { useConfig } from "@/components/config-site"
import { contatoDe } from "@/lib/conteudo/dados"

export function Contato({ c }: { c: ConteudoDe<"contato"> }) {
  const contato = contatoDe(useConfig())
  const [usuario, dominio] = contato.email.split("@")
  const foto = c.foto
  const fachada = c.fachada
  return (
    <section
      data-encaixe
      id="contato"
      aria-labelledby="contato-title"
      className="frame bg-tint"
      style={{ paddingBlock: "var(--section-gap)" }}
    >
      <div className="-mx-[var(--margin)] mb-16 md:mb-24">
        <FaixaFotos reverso />
      </div>

      <div className="grid12 items-start gap-y-10">
        <div className="col-span-12 flex flex-col md:col-span-6" data-reveal>
          <h2 id="contato-title" className="head">
            {c.titulo}
          </h2>
          <p className="mt-6 text-[22px] leading-[1.25] tracking-[-0.02em] md:text-[clamp(24px,2.4vw,34px)]">
            {c.texto}
          </p>
          {/* um caminho principal (WhatsApp) e o e-mail como alternativa; o endereço
              fica logo abaixo, em "Onde estamos" */}
          <div className="mt-8 flex flex-col items-start gap-4">
            {contato.whatsappVisita && c.botao && (
              <a href={contato.whatsappVisita} target="_blank" rel="noopener noreferrer" className="btn-action text-lg">
                <IconeWhatsApp className="size-5" />
                {c.botao}
              </a>
            )}
            {contato.email && (
              <p className="text-lg">
                {c.emailTexto}{" "}
                {/* se não couber, quebra só depois do @ ("secretaria@" / "colegiodask.com.br") */}
                <a href={`mailto:${contato.email}`} className="link font-semibold">
                  {usuario}
                  {dominio && (
                    <>
                      @<wbr />
                      {dominio}
                    </>
                  )}
                </a>
              </p>
            )}
            {contato.horario && <p className="small whitespace-pre-line text-muted-foreground">{contato.horario}</p>}
          </div>
        </div>

        <div className="media drift col-span-12 aspect-[4/3] md:col-span-5 md:col-start-8" data-reveal style={{ "--d": "90ms" } as React.CSSProperties}>
          <Image src={foto.src} alt={foto.alt} width={1920} height={1440} sizes="(max-width: 768px) 100vw, 40vw" />
        </div>
      </div>

      {/* where we are: the façade from the drone beside the live map */}
      <section className="grid12 mt-16 gap-y-5 md:mt-24" aria-labelledby="localizacao-title">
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
