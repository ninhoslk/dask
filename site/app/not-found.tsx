import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export const metadata: Metadata = {
  title: "Página não encontrada",
}

// Página 404 do site: mesmo cabeçalho e rodapé das outras páginas, com um
// caminho claro de volta (início, notícias e Central do aluno).
const caminhos = [
  { href: "/noticias", titulo: "Notícias", texto: "Tudo o que acontece no colégio." },
  { href: "/central-do-aluno", titulo: "Central do aluno", texto: "Acessos, documentos e coordenação." },
  { href: "/tour-360", titulo: "Tour 360°", texto: "Conheça a escola por dentro." },
]

export default function PaginaNaoEncontrada() {
  return (
    <>
      <div className="frame pt-5">
        <SiteHeader />
      </div>
      <main id="conteudo" className="frame pb-32">
        <div className="grid12 mt-20 gap-y-10 md:mt-28">
          <div className="col-span-12 lg:col-span-9">
            <h1 className="head text-[clamp(40px,8vw,120px)]">
              Não encontramos
              <br />
              esta página.
            </h1>
            <p className="lead mt-6 max-w-[46ch] text-muted-foreground">
              Erro 404: o endereço pode ter mudado ou não existe mais. Volte ao início ou escolha um dos caminhos abaixo.
            </p>
            <Link href="/" className="btn-action mt-8 text-lg">
              Voltar ao início
            </Link>
          </div>

          <ul className="col-span-12 grid gap-4 md:grid-cols-3">
            {caminhos.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  className="group flex h-full flex-col gap-2 rounded-[var(--radius)] bg-card p-6 transition-colors hover:bg-accent"
                >
                  <span className="flex items-center justify-between text-2xl font-extrabold tracking-[-0.04em]">
                    {c.titulo}
                    <ArrowRightIcon
                      aria-hidden
                      className="size-6 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                  <span className="text-muted-foreground">{c.texto}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
