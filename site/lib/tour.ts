import "server-only"

import { lookup } from "node:dns/promises"
import { isIP } from "node:net"

// frame-ancestors aceita "*", "https:" ou origens (com curinga no início do
// host). Vale se alguma delas cobre o endereço deste site.
function ancestraisPermitem(lista: string) {
  const site = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://colegio-dask.vercel.app")
  return lista.split(/\s+/).some((fonte) => {
    if (fonte === "*" || fonte === "https:") return true
    const m = /^(https?):\/\/(\*\.)?([^/:]+)/i.exec(fonte)
    if (!m || `${m[1]}:` !== site.protocol) return false
    return m[2] ? site.hostname.endsWith(`.${m[3]}`) : site.hostname === m[3]
  })
}

/** Endereço da rede interna, da própria máquina ou de metadados da nuvem. */
export function ipInterno(ip: string): boolean {
  if (isIP(ip) === 6) {
    const v = ip.toLowerCase()
    if (v === "::1" || v === "::" || v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80")) return true
    const m = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(v)
    return m ? ipInterno(m[1]) : false
  }
  const [a, b] = ip.split(".").map(Number)
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    a >= 224
  )
}

// O site do tour pode proibir que a página apareça dentro de outro site
// (X-Frame-Options ou CSP frame-ancestors); nesse caso o quadro fica em branco.
// Sem resposta do site, assume que pode (o navegador decide).
//
// Segurança (SSRF): o servidor só consulta endereços https públicos. Nome que
// aponta para a rede interna, IP escrito direto e redirecionamentos não são
// seguidos (um redirecionamento poderia levar para dentro da rede).
export async function permiteIncorporar(url: string, cache: RequestCache | { revalidate: number } = "no-store") {
  let alvo: URL
  try {
    alvo = new URL(url)
  } catch {
    return false
  }
  const host = alvo.hostname
  if (alvo.protocol !== "https:" || host === "localhost" || isIP(host.replace(/^\[|\]$/g, "")) || alvo.port) return false
  try {
    const enderecos = await lookup(host, { all: true })
    if (!enderecos.length || enderecos.some((e) => ipInterno(e.address))) return false
  } catch {
    return false
  }
  try {
    const r = await fetch(alvo, {
      redirect: "manual",
      signal: AbortSignal.timeout(6000),
      ...(typeof cache === "string" ? { cache } : { next: cache }),
    })
    r.body?.cancel()
    const xfo = r.headers.get("x-frame-options")?.toLowerCase() ?? ""
    if (xfo.includes("deny") || xfo.includes("sameorigin")) return false
    const ancestrais = /frame-ancestors([^;]*)/i.exec(r.headers.get("content-security-policy") ?? "")?.[1].trim()
    return !ancestrais || ancestraisPermitem(ancestrais)
  } catch {
    return true
  }
}
