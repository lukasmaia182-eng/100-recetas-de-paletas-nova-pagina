import type { ReactNode } from "react"
import "./pv11-v2.css"

export default function BrLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Poppins:wght@400;500;600;700;800;900&family=Roboto:wght@400;500;700&display=swap"
      />
      <link rel="preload" as="image" href="/assets/br/pv11-hero-dubai-plate.jpg" fetchPriority="high" />
      {children}
    </>
  )
}
