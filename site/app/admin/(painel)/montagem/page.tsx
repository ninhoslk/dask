import type { Metadata } from "next"

import { Editor } from "@/components/admin/editor"
import { dadosDoEditor } from "@/lib/admin/editor-dados"

export const metadata: Metadata = { title: "Montagem visual · Painel" }

// Montagem visual (no estilo do Elementor): as seções e os elementos das seções
// livres se arrastam e mudam de lugar. É o mesmo rascunho da página inicial,
// com o mesmo salvar sozinho, histórico, publicar e aviso de conflito.
export default async function MontagemVisual() {
  const { inicial, publicado } = await dadosDoEditor("home")
  return <Editor pagina="home" modo="montagem" inicial={inicial} publicado={publicado} />
}
