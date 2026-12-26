import type { Metadata } from "next"
import { Pv1Landing } from "@/components/pv1-br/pv1-landing"

const title = "100 Receitas de Picolés Recheados Lucrativos | Frozen Gourmet"
const description =
  "Aprenda a produzir e vender 100 sabores de picolés recheados artesanais com receitas ilustradas, medidas em gramas e mL e passo a passo. Planos a partir de R$ 10,00."
const shareDescription =
  "Receitas ilustradas com base, recheio, montagem em 5 etapas e dica de textura para produzir em casa e vender."

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: "100 Receitas de Picolés Recheados Lucrativos",
    description: shareDescription,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "100 Receitas de Picolés Recheados Lucrativos",
    description: shareDescription,
  },
}

export default function BrPage() {
  return <Pv1Landing />
}
