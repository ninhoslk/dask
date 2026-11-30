import type { Metadata } from "next"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { TourAoClicar } from "@/components/tour-ao-clicar"
import { clientePublico } from "@/lib/supabase/publico"
import { permiteIncorporar } from "@/lib/tour"
import { contato } from "@/lib/site"
import { configPublicada } from "@/lib/conteudo/obter"
import { contatoDe, menuDe } from "@/lib/conteudo/dados"

export const metadata: Metadata = {
  title: "Tour 360° · Colégio Dask",
  description: "Explore os espaços do Colégio Dask em uma visita virtual e saiba como agendar uma visita presencial.",
}

const padrao = {
  titulo: "Tour 360° pelo Colégio Dask",
  descricao: "Explore os espaços do Colégio Dask em uma visita virtual.",
}

export default async function Tour360() {
  const sb = clientePublico()
  const { data } = sb
    ? await sb.from("tour360").select("ativo,titulo,descricao,url_embed").eq("id", 1).maybeSingle()
    : { data: null }
  // sem resposta do banco vale o tour padrão; se o painel desligou o tour, nada aparece
  const url = data
    ? data.ativo && data.url_embed?.startsWith("https://")
      ? data.url_embed
      : null
    : contato.tour360
  // Se o site do tour proíbe ser incorporado, um quadro em branco seria pior
  // que um botão: o visitante abre o tour direto, em outra aba.
  const [incorporavel, cfg] = await Promise.all([
    url ? permiteIncorporar(url, { revalidate: 3600 }) : false,
    configPublicada(),
  ])
  const { whatsappVisita } = contatoDe(cfg)
  const { botao } = menuDe(cfg)

  return (
    <>
      <div className="frame pt-5">
        <SiteHeader />
      </div>
      <main id="conteudo" className="frame pb-32">
        <h1 className="head mt-20 md:mt-28">{data?.titulo || padrao.titulo}</h1>
        <p className="lead mt-6 max-w-[46ch] text-muted-foreground">{data?.descricao || (url ? padrao.descricao : "A visita virtual está indisponível no momento.")}</p>
        {url ? (
          incorporavel ? (
            <TourAoClicar url={url} titulo={data?.titulo || padrao.titulo} />
          ) : (
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn-action mt-12 inline-flex">
              Abrir tour em outra aba
            </a>
          )
        ) : null}
        {whatsappVisita && botao && (
          <div className="mt-12">
            <p className="mb-4 text-muted-foreground">Quer conhecer a escola pessoalmente?</p>
            <a href={whatsappVisita} target="_blank" rel="noopener noreferrer" className="btn-action inline-flex">
              {botao}
            </a>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
