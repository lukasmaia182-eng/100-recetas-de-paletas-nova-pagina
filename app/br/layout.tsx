import type { ReactNode } from "react"
import localFont from "next/font/local"
import "./pv9.css"

// Fontes hospedadas no próprio projeto: next/font/google quebra o build do Turbopack na Vercel
// ao resolver as URLs variáveis do Google Fonts ("next/font/google queries have exactly one entry").
const montserrat = localFont({
  src: "./fonts/montserrat-variable.woff2",
  weight: "700 900",
  variable: "--font-montserrat",
  display: "swap",
})

const roboto = localFont({
  src: "./fonts/roboto-variable.woff2",
  weight: "400 700",
  variable: "--font-roboto",
  display: "swap",
})

export default function BrLayout({ children }: { children: ReactNode }) {
  return <div className={`${montserrat.variable} ${roboto.variable}`}>{children}</div>
}
