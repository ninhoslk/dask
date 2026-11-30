"use client"

import Image from "next/image"
import Link from "next/link"

import type { ConteudoDe } from "@/lib/conteudo/esquema"
import { useConfig } from "@/components/config-site"
import { Linhas } from "@/components/linhas"
import { contatoDe } from "@/lib/conteudo/dados"
import { juntarCurtas } from "@/lib/utils"

export function Escola({ c }: { c: ConteudoDe<"escola"> }) {
  const contato = contatoDe(useConfig())
  const [grande, foto2, foto3] = c.fotos
  const historia = c.historia
  return (
    <section id="escola" aria-labelledby="escola-title">
      {/* título em toda a largura (assim cabe em até duas linhas) e, embaixo,
          o texto numa coluna e as três fotos num mosaico ao lado, as duas
          partes com a mesma altura: começam e terminam na mesma linha. */}
      <div className="frame" data-encaixe style={{ paddingBlock: "var(--section-gap)" }}>
        <h2 id="escola-title" className="head titulo-escola" data-reveal>
          <Linhas texto={c.titulo} />
        </h2>

        <div className="grid12 mt-8 gap-y-10 md:mt-12">
          <div className="col-span-12 flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="lead flex flex-col gap-5 text-pretty">
              <p data-reveal style={{ "--d": "60ms" } as React.CSSProperties}>
                <strong className="font-semibold">{c.destaque}</strong> {juntarCurtas(c.paragrafo1)}
              </p>
              <p data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="text-muted-foreground">
                {juntarCurtas(c.paragrafo2)}
              </p>
            </div>

            <div className="flex flex-col gap-8" data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
              <dl className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="small text-muted-foreground">{c.rotuloOnde}</dt>
                  <dd className="font-semibold">
                    {contato.bairro && `${contato.bairro}, `}
                    <span className="whitespace-nowrap">{contato.cidade}</span>
                  </dd>
                </div>
                <div>
                  <dt className="small text-muted-foreground">{c.rotuloSecretaria}</dt>
                  <dd className="font-semibold">
                    <a href={contato.telefoneHref} className="link whitespace-nowrap">
                      {contato.telefone}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {c.botao && contato.whatsappVisita && (
                  <a href={contato.whatsappVisita} target="_blank" rel="noopener noreferrer" className="btn-action">
                    {c.botao}
                  </a>
                )}
                {c.linkTour && (
                  <Link href="/tour-360" className="link font-semibold">
                    {c.linkTour}
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* mosaico: a foto alta à esquerda, as duas menores empilhadas */}
          <div className="col-span-12 grid grid-cols-2 gap-4 lg:col-span-7 lg:h-[clamp(400px,32vw,520px)] lg:grid-cols-[3fr_2fr] lg:grid-rows-2 lg:gap-5">
            <figure className="media col-span-2 aspect-[4/3] lg:col-span-1 lg:row-span-2 lg:aspect-auto" data-reveal>
              <Image
                src={grande.src}
                alt={grande.alt}
                width={1920}
                height={1440}
                sizes="(max-width: 1024px) 100vw, 35vw"
              />
            </figure>
            <figure className="media aspect-square lg:aspect-auto" data-reveal style={{ "--d": "90ms" } as React.CSSProperties}>
              <Image
                src={foto2.src}
                alt={foto2.alt}
                width={1920}
                height={1440}
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </figure>
            <figure className="media aspect-square lg:aspect-auto" data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
              <Image
                src={foto3.src}
                alt={foto3.alt}
                width={1920}
                height={1440}
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </figure>
          </div>
        </div>
      </div>

      <div className="bg-field text-field-foreground" data-sem-encaixe>
        <div className="frame grid12 gap-y-8" style={{ paddingBlock: "clamp(64px, 7vw, 112px)" }}>
          <h3 className="col-span-12 text-[clamp(32px,3.6vw,56px)] font-extrabold leading-none tracking-[-0.045em] lg:col-span-3" data-reveal>
            {c.tituloHistoria}
          </h3>
          <ol className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-9 lg:grid-cols-7">
            {historia.map((item, i) => (
              <li
                key={i}
                data-reveal
                style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
              >
                <span className="block text-4xl font-extrabold tracking-[-0.05em] text-brand tabular-nums">
                  {item.titulo}
                </span>
                <span className="small mt-2 block opacity-90">{item.texto}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
