import type { Metadata } from "next"
import Script from "next/script"
import { Pv9Landing } from "@/components/pv9-br/pv9-landing"

const title = "100 Bolos Sorvetes Artesanais™ | Edição Verão 2027"
const description =
  "Aprenda a produzir e vender 100 Bolos Sorvetes Artesanais™, incluindo o Dubai de Pistache, com receitas ilustradas em gramas e mL e preparo em 6 etapas. Planos a partir de R$ 10,00."
const shareDescription =
  "Receitas ilustradas com massa, sorvete, recheio, cobertura e passo a passo em 6 etapas para fazer em casa e vender."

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
      <Script id="cakto-checkout-tracker" src="https://api.cakto.com.br/api/product/checkout/tracker.js" strategy="afterInteractive" />
      <Pv9Landing />
    </>
  )
}
