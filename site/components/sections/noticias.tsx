import Image from "next/image"
import Link from "next/link"

import type { ConteudoDe } from "@/lib/conteudo/esquema"
import { formatoData, resumoInteiro, type NoticiaCartao } from "@/lib/noticias-tipos"

// Foto alternativa da mesma notícia para a manchete da página inicial.
const outraFoto: Record<string, string> = {
  "dia-de-celebrar-conquistas-que-vao-muito-alem-dos-conteudos-didaticos":
    "/fotos/robotica-bandeira-2.jpg",
}

function Data({ n }: { n: NoticiaCartao }) {
  return (
    <p className="small mt-1 text-muted-foreground">
      <time dateTime={n.data}>{formatoData.format(new Date(n.data))}</time>
    </p>
  )
}

export function Noticias({ c, noticias }: { c: ConteudoDe<"noticias">; noticias: NoticiaCartao[] }) {
  const [destaque, ...resto] = noticias
  if (!destaque) return null
  const capa = outraFoto[destaque.slug] ?? destaque.imagem

  return (
    <section
      data-encaixe
      id="noticias"
      aria-labelledby="noticias-title"
      className="frame py-[clamp(36px,4.2vw,72px)] min-[960px]:flex min-[960px]:min-h-svh min-[960px]:flex-col min-[960px]:justify-center"
    >
      <div className="grid12 items-baseline gap-y-3.5">
        <h2 id="noticias-title" className="head titulo-secao-home col-span-12 md:col-span-8" data-reveal>
          {c.titulo}
        </h2>
        <Link href="/noticias" className="link col-span-12 font-semibold md:col-span-4 md:justify-self-end">
          {c.link}
        </Link>
      </div>

      <div className="mt-[clamp(24px,3vw,42px)] grid gap-4 min-[960px]:has-[li]:grid-cols-2">
        <article className="min-w-0" data-reveal>
          <Link href={`/noticias/${destaque.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[var(--radius)] bg-tint">
            {capa && (
              <div className="media aspect-video rounded-none!">
                <Image
                  src={capa}
                  alt=""
                  width={1024}
                  height={768}
                  sizes="(max-width: 959px) 100vw, 48vw"
                  unoptimized={capa.startsWith("http")}
                  className="object-[50%_39%] transition-transform duration-700 ease-out motion-reduce:transition-none motion-safe:group-hover:scale-[1.03]"
                />
              </div>
            )}
            <div className="px-4 pt-3.5 pb-[18px]">
              <h3 className="text-[clamp(21px,2.2vw,32px)] font-extrabold leading-[1.14] tracking-[-0.04em] text-balance group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                {destaque.titulo}
              </h3>
              <Data n={destaque} />
              <p className="mt-3 max-w-[60ch] text-[clamp(16px,1.25vw,18px)]">{resumoInteiro(destaque.resumo)}</p>
            </div>
          </Link>
        </article>

        <ul className="grid min-w-0 gap-4 sm:grid-cols-2">
          {resto.slice(0, 4).map((n, i) => (
            <li
              key={n.slug}
              className="min-w-0"
              data-reveal
              style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
            >
              <Link
                href={`/noticias/${n.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius)] bg-tint"
              >
                <div className="media aspect-video rounded-none!">
                  {n.miniatura && (
                    <Image src={n.miniatura} alt="" width={240} height={240} sizes="(max-width: 639px) 100vw, (max-width: 959px) 50vw, 24vw" unoptimized={n.miniatura.startsWith("http")} />
                  )}
                </div>
                <div className="px-4 pt-3.5 pb-[18px]">
                  <h3 className="text-[clamp(16px,1.36vw,20px)] font-semibold leading-tight text-pretty group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                    {n.titulo}
                  </h3>
                  <Data n={n} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
