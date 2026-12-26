import type { ReactNode } from "react"
import { Montserrat, Roboto } from "next/font/google"
import "./pv1.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
})

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
})

export default function BrLayout({ children }: { children: ReactNode }) {
  return <div className={`${montserrat.variable} ${roboto.variable}`}>{children}</div>
}
