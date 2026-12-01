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
      <div className="frame py-[clamp(36px,4.2vw,72px)] min-[960px]:flex min-[960px]:min-h-svh min-[960px]:flex-col min-[960px]:justify-center" data-encaixe>
        <div className="grid gap-4 min-[960px]:min-h-[min(78svh,54vw)] min-[960px]:grid-cols-2 min-[960px]:gap-[clamp(15px,2vw,28px)]">
          <div className="flex min-w-0 flex-col gap-4 rounded-[var(--radius)] bg-tint p-[18px] sm:p-7 min-[960px]:col-start-2 min-[960px]:row-start-1 min-[960px]:justify-center min-[960px]:p-[clamp(20px,3vw,42px)]">
            <h2 id="escola-title" className="head titulo-escola" data-reveal>
              <Linhas texto={c.titulo} />
            </h2>

            <div className="intro-secao-home flex flex-col gap-3.5">
              <p data-reveal style={{ "--d": "60ms" } as React.CSSProperties}>
                <strong className="font-semibold">{c.destaque}</strong> {juntarCurtas(c.paragrafo1)}
              </p>
              <p data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="text-muted-foreground">
                {juntarCurtas(c.paragrafo2)}
              </p>
            </div>

            <div className="flex flex-col gap-4" data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
              <dl className="grid grid-cols-2 gap-2.5 sm:gap-4">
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
          <div className="grid min-w-0 grid-cols-2 gap-3 min-[960px]:col-start-1 min-[960px]:row-start-1 min-[960px]:min-h-[400px] min-[960px]:grid-cols-[1.45fr_1fr] min-[960px]:grid-rows-[repeat(2,minmax(0,1fr))]">
            <figure className="media col-span-2 min-h-0 aspect-[4/3] min-[960px]:col-span-1 min-[960px]:row-span-2 min-[960px]:aspect-auto [&_img]:object-[50%_52%]" data-reveal>
              <Image
                src={grande.src}
                alt={grande.alt}
                width={1920}
                height={1440}
                sizes="(max-width: 959px) 100vw, 28vw"
              />
            </figure>
            <figure className="media min-h-0 aspect-square min-[960px]:aspect-auto" data-reveal style={{ "--d": "90ms" } as React.CSSProperties}>
              <Image
                src={foto2.src}
                alt={foto2.alt}
                width={1920}
                height={1440}
                sizes="(max-width: 959px) 50vw, 20vw"
              />
            </figure>
            <figure className="media min-h-0 aspect-square min-[960px]:aspect-auto" data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
              <Image
                src={foto3.src}
                alt={foto3.alt}
                width={1920}
                height={1440}
                sizes="(max-width: 959px) 50vw, 20vw"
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
