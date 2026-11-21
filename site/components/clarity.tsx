"use client"

import Script from "next/script"
import { usePathname } from "next/navigation"

// Microsoft Clarity: mede cliques e rolagem do site público. Não desenha nada
// na página. Não carrega no painel (/admin), para não gravar a equipe editando,
// nem em desenvolvimento, para não misturar testes nas estatísticas.
const ID_DO_PROJETO = "zhbu6g3nae"

export function Clarity() {
  const caminho = usePathname()
  if (process.env.NODE_ENV !== "production" || caminho?.startsWith("/admin")) return null
  return (
    <Script id="clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${ID_DO_PROJETO}");`}
    </Script>
  )
}
