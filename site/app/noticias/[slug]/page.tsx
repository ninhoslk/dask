import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { Compartilhar } from "@/components/compartilhar"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { listarCartoes, obterNoticia, relacionadas as buscarRelacionadas } from "@/lib/noticias"
import { htmlParaMostrar } from "@/lib/noticias-html"
import { preencher, txt } from "@/lib/conteudo/documento"
import { configPublicada } from "@/lib/conteudo/obter"
import { formatoData, resumoInteiro } from "@/lib/noticias-tipos"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://colegio-dask.vercel.app"

export async function generateStaticParams() {
  return (await listarCartoes()).map((n) => ({ slug: n.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = await obterNoticia((await params).slug)
  if (!n) return {}
  return {
    title: `${n.titulo} · ${txt((await configPublicada()).identidade, "nome")}`,
    description: resumoInteiro(n.resumo),
    openGraph: { title: n.titulo, description: resumoInteiro(n.resumo), images: n.imagem ? [n.imagem] : undefined, type: "article" },
  }
}

export default async function PaginaNoticia({ params }: Props) {
  const { slug } = await params
  const [n, cfg] = await Promise.all([obterNoticia(slug), configPublicada()])
  if (!n) notFound()

  const relacionadas = await buscarRelacionadas(n)
  const url = `${siteUrl}/noticias/${n.slug}`

  return (
    <>
      <div className="frame pt-5">
        <SiteHeader />
      </div>
      <main id="conteudo" className="frame mx-auto max-w-[calc(840px+var(--margin)+var(--margin))] pb-32">
        <Link href="/noticias" className="link mt-8 inline-flex items-center gap-2 font-semibold md:mt-12">
          <ArrowLeftIcon aria-hidden className="size-4" />
          Voltar para Notícias
        </Link>

        <article className="mt-8">
          <header className="text-center">
            <p className="small font-semibold text-sky">{n.categoria}</p>
            <h1 className="mt-2 text-[clamp(32px,4.4vw,61px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-balance">
              {n.titulo}
            </h1>
            <p className="small mt-4 text-muted-foreground">
              <time dateTime={n.data}>{formatoData.format(new Date(n.data))}</time>
            </p>
          </header>

          {n.imagem && (
            // a capa nunca passa da largura do arquivo original (as do blog têm
            // 1024 px): ampliada, perderia nitidez
            <div className="mt-6 md:mt-8">
              <Image
                src={n.imagem}
                alt=""
                width={1600}
                height={1066}
                sizes="(min-width: 904px) 840px, 96vw"
                priority
                unoptimized={n.imagem.startsWith("http")}
                className="mx-auto block h-auto max-h-[78svh] w-auto max-w-full rounded-[var(--radius)]"
              />
            </div>
          )}

          <div className="mx-auto mt-6 max-w-[692px] md:mt-7">
            <div className="noticia-texto" dangerouslySetInnerHTML={{ __html: htmlParaMostrar(n.conteudo) }} />
            <div className="mt-8 border-t border-foreground/15 pt-5">
              <Compartilhar url={url} titulo={n.titulo} imagem={n.imagem ?? undefined} />
            </div>
          </div>
        </article>

        {relacionadas.length > 0 && (
          <section aria-labelledby="relacionadas" className="mt-12 border-t border-foreground/15 pt-6 md:mt-14">
            <h2 id="relacionadas" className="text-[clamp(26px,2.6vw,40px)] font-extrabold tracking-[-0.04em]">
              {preencher(txt(cfg.paginas, "relacionadas"), { categoria: n.categoria === "Geral" ? "o Dask" : n.categoria })}
            </h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-3 md:gap-5">
              {relacionadas.map((r) => (
                <li key={r.slug}>
                  <Link href={`/noticias/${r.slug}`} className="group grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3 md:block">
                    <div className="media aspect-[4/3]">
                      {r.miniatura && <Image src={r.miniatura} alt="" width={768} height={576} unoptimized sizes="33vw" />}
                    </div>
                    <h3 className="text-base font-semibold leading-snug text-balance group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 md:mt-3">
                      {r.titulo}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
