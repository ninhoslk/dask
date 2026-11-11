"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { supabaseConfigurado } from "@/lib/supabase/config"
import { clienteServidor } from "@/lib/supabase/servidor"

export type EstadoLogin = { erro?: string }

// Freios contra tentativa e erro de senha:
//  - por IP (o de verdade, do cabeçalho x-real-ip que a Vercel preenche):
//    depois de 5 erros em 10 minutos, espera. Fica na memória de cada
//    instância do servidor;
//  - toda tentativa errada demora ATRASO ms a responder, em qualquer instância,
//    o que torna adivinhar senhas lento demais para valer a pena;
//  - o próprio Supabase Auth ainda tem o limite dele.
const tentativas = new Map<string, { n: number; desde: number }>()
const JANELA = 10 * 60 * 1000

const GENERICO = "E-mail ou senha incorretos."
const ATRASO = 1200
const esperar = () => new Promise((r) => setTimeout(r, ATRASO))

/** IP de quem pediu: x-real-ip (Vercel, não falsificável) ou o primeiro do x-forwarded-for. */
function ipDe(h: Headers) {
  return h.get("x-real-ip")?.trim() || h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
}

export async function entrar(_: EstadoLogin, form: FormData): Promise<EstadoLogin> {
  if (!supabaseConfigurado) return { erro: "O painel ainda não está ligado ao banco." }

  const ip = ipDe(await headers())
  const agora = Date.now()
  const t = tentativas.get(ip)
  if (t && agora - t.desde < JANELA && t.n >= 5) {
    return { erro: "Muitas tentativas. Aguarde alguns minutos e tente de novo." }
  }

  const email = String(form.get("email") ?? "").trim().toLowerCase()
  const senha = String(form.get("senha") ?? "")
  if (!/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(email) || senha.length < 8 || senha.length > 200) {
    await esperar()
    return { erro: GENERICO }
  }

  const sb = await clienteServidor()
  const { data, error } = await sb.auth.signInWithPassword({ email, password: senha })
  if (error || !data.user) {
    const atual = t && agora - t.desde < JANELA ? t : { n: 0, desde: agora }
    tentativas.set(ip, { n: atual.n + 1, desde: atual.desde })
    await esperar()
    // mesma mensagem para "não existe" e "senha errada": não revela contas
    return { erro: error?.status === 429 ? "Muitas tentativas. Aguarde alguns minutos." : GENERICO }
  }

  const { data: membro } = await sb.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle()
  if (!membro) {
    // conta que existe mas não é da equipe: a mesma resposta da senha errada,
    // para não confirmar que o e-mail e a senha são válidos
    await sb.auth.signOut()
    await esperar()
    return { erro: GENERICO }
  }

  tentativas.delete(ip)
  await sb.from("auditoria").insert({ acao: "login", alvo: email, user_id: data.user.id })
  redirect("/admin")
}

export async function sair() {
  const sb = await clienteServidor()
  await sb.auth.signOut()
  redirect("/admin/login")
}
