import type { ReactNode } from "react"
import localFont from "next/font/local"
import "./pv11.css"

// Fontes hospedadas no próprio projeto: next/font/google quebra o build do Turbopack na Vercel
// ao resolver as URLs variáveis do Google Fonts ("next/font/google queries have exactly one entry").
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-800.woff2", weight: "800", style: "normal" },
    { path: "./fonts/poppins-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
})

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
  return (
    <div className={`${poppins.variable} ${montserrat.variable} ${roboto.variable}`}>{children}</div>
  )
}
