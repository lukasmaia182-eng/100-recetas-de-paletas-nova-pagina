import type { Metadata } from "next"
import Script from "next/script"
import { Pv11Landing } from "@/components/pv11-br/pv11-landing"

const title = "100 Bolos Sorvetes Artesanais™ — Edição Verão 2027"
const description =
  "100 receitas ilustradas de Bolos Sorvetes Artesanais™ com medidas em gramas e mL, passo a passo visual, 5 bônus exclusivos e PDF pronto para imprimir."
const shareDescription =
  "Camadas cremosas, recheios crocantes e acabamento de vitrine feitos na sua cozinha. Acesso digital + PDF A4."

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Cultivo Vertical" }],
  openGraph: {
    title,
    description: shareDescription,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: shareDescription,
  },
}

export default function BrPage() {
  return (
    <>
      <Script
        id="cakto-checkout-tracker"
        src="https://api.cakto.com.br/api/product/checkout/tracker.js"
        strategy="afterInteractive"
      />
      <Pv11Landing />
    </>
  )
}
