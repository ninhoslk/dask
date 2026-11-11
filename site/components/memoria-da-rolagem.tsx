"use client"

import { useEffect, useLayoutEffect } from "react"
import { usePathname } from "next/navigation"

import { rolarImediato } from "@/lib/rolagem"

// Ao voltar (botão "voltar" do navegador ou do celular), a página volta ao
// ponto exato em que a pessoa estava, e não ao topo. O Next guarda a posição,
// mas listas que crescem com "Carregar mais" ou filtros (notícias) ainda não
// têm a altura certa quando ele tenta restaurar. Aqui a posição de cada
// endereço fica guardada na sessão do navegador e é reaplicada quando a página
// já tem altura para isso (até um segundo e meio de espera).
const chave = () => `rolagem:${location.pathname}${location.search}`
// posição guardada do endereço para onde se está voltando (lida no próprio
// evento de voltar, antes que qualquer rolagem da troca de página a sobrescreva)
let alvoDaVolta: number | null = null
// entre o clique num link e a página nova aparecer, a rolagem que o Next faz
// (para o topo da página nova) não é da página antiga: não pode ser guardada
let trocando = false

function guardar() {
  if (trocando) return
  try {
    sessionStorage.setItem(chave(), String(Math.round(window.scrollY)))
  } catch {}
}

function lerGuardada(): number | null {
  try {
    const v = sessionStorage.getItem(chave())
    return v === null ? null : Number(v)
  } catch {
    return null
  }
}

export function MemoriaDaRolagem() {
  const caminho = usePathname()

  // guarda a posição enquanto a pessoa rola (no máximo uma vez por quadro)
  useEffect(() => {
    let frame = 0
    const aoRolar = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0
          guardar()
        })
    }
    const aoVoltar = () => {
      trocando = true
      alvoDaVolta = lerGuardada()
    }
    // clique num link do próprio site: guarda a posição exata agora e congela
    // até a página nova montar
    const aoClicar = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!a || a.target === "_blank" || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
      const destino = new URL(a.href, location.href)
      if (destino.origin !== location.origin || destino.pathname === location.pathname) return
      guardar()
      trocando = true
    }
    window.addEventListener("scroll", aoRolar, { passive: true })
    window.addEventListener("popstate", aoVoltar)
    window.addEventListener("pagehide", guardar)
    document.addEventListener("click", aoClicar, true)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", aoRolar)
      window.removeEventListener("popstate", aoVoltar)
      window.removeEventListener("pagehide", guardar)
      document.removeEventListener("click", aoClicar, true)
    }
  }, [])

  // ao chegar numa página pelo "voltar", reaplica a posição guardada
  useLayoutEffect(() => {
    const alvo = alvoDaVolta
    alvoDaVolta = null
    let frame = 0
    // volta a guardar depois que a rolagem da troca de página assentou
    let solta = 0
    const soltar = (ms: number) => {
      solta = window.setTimeout(() => {
        trocando = false
      }, ms)
    }
    if (alvo === null || location.hash) {
      soltar(400)
    } else {
      const inicio = performance.now()
      const tentar = () => {
        const maximo = document.documentElement.scrollHeight - window.innerHeight
        if (maximo >= alvo - 2 || performance.now() - inicio > 1500) {
          rolarImediato(Math.min(alvo, Math.max(0, maximo)))
          soltar(150)
          return
        }
        frame = requestAnimationFrame(tentar)
      }
      tentar()
    }
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(solta)
    }
  }, [caminho])

  return null
}
