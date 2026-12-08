import { HeroSection } from "@/components/august-2026/hero-section"
import { PracticeSection } from "@/components/august-2026/practice-section"
import { IdealSection } from "@/components/august-2026/ideal-section"
import { ScarcitySection } from "@/components/august-2026/scarcity-section"
import { SocialProof } from "@/components/august-2026/social-proof"
import { OfferCard } from "@/components/august-2026/offer-card"
import { GuaranteeSection } from "@/components/august-2026/guarantee-section"
import { FaqSection } from "@/components/august-2026/faq-section"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection
        headline={
          <span className="text-verde-cta">Ahora puedes preparar paletas cremosas para vender todos los días</span>
        }
        subheadline={
          <>
            <span className="block font-display text-xl font-extrabold text-chocolate sm:text-2xl">
              + de 100 Recetas de Paletas Rellenas, Cremosas y Fáciles de Vender.
            </span>
            <span className="mt-2 block">
              Las recetas que me ayudaron a vender más de 300 paletas heladas este mes y a convertir mi cocina en una
              fuente de ingresos.
            </span>
          </>
        }
        imageSrc="/images/hero-paletas-kit.png"
        imageAlt="Kit Paletas Rellenas Rentables: recetario impreso y digital con 100 recetas, tarjetas de recetas y paletas rellenas de varios sabores"
      />
      <PracticeSection
        mainImageSrc="/images/pv10-practica-1.png"
        mainImageAlt="Mujer con delantal decorando una paleta de pistacho con topping, sobre una mesa de mármol con el libro 'Paletas Rellenas Rentables', variedad de paletas rellenas gourmet, bowls de pistachos, fresas y frutos rojos, y cajas de regalo con paletas empacadas."
        products={[
          {
            src: "/images/pv10-practica-2.png",
            alt: "Caja de regalo kraft con lazo dorado y etiqueta 'Hecho con amor para ti', con una paleta de chocolate y avellanas envuelta en papel decorado, junto al libro 'Paletas Rellenas Rentables' y variedad de paletas gourmet.",
          },
          {
            src: "/images/pv10-practica-3.png",
            alt: "Caja de regalo kraft abierta con una paleta de chocolate y avellanas, junto a un cajón de madera con paletas gourmet de varios sabores sobre una mesa rústica.",
          },
          {
            src: "/images/pv10-practica-4.png",
            alt: "Dos cajas de regalo kraft con lazos dorados y una paleta de pistacho, rodeadas de bowls con toppings y una tabla de mármol con paletas gourmet terminadas.",
          },
        ]}
      />
      <IdealSection />
      <ScarcitySection />
      <SocialProof
        slides={[
          {
            src: "/images/pv10-social-1.png",
            alt: "Mujer con delantal empacando paletas rellenas gourmet en una caja de regalo kraft, lista para vender desde casa",
            text: "Lista para vender desde casa.",
          },
          {
            src: "/images/pv10-social-2.png",
            alt: "Mujer consultando las recetas de paletas en su celular, con paletas gourmet sobre una tabla de mármol",
            text: "Ya tengo mis recetas.",
          },
          {
            src: "/images/pv10-social-3.png",
            alt: "Mujer sonriente mostrando una tabla con sus primeras paletas rellenas gourmet de varios sabores",
            text: "Mis primeras paletas.",
          },
          {
            src: "/images/pv10-social-4.png",
            alt: "Manos decorando una paleta de chocolate con avellanas, siguiendo el paso a paso con bowls de toppings",
            text: "Seguí el paso a paso.",
          },
          {
            src: "/images/pv10-social-5.png",
            alt: "Producción en casa con varias cajas de regalo kraft llenas de paletas gourmet con lazos y etiquetas 'Hecho con amor'",
            text: "Mi producción en casa.",
          },
          {
            src: "/images/pv10-social-6.png",
            alt: "Mujer añadiendo un nuevo producto de paletas gourmet a su menú, sosteniendo una paleta de pistacho",
            text: "Nuevo producto para mi menú.",
          },
        ]}
      />
      <OfferCard
        imageSrc="/images/pv10-oferta.png"
        imageAlt="Libro 'Paletas Rellenas Rentables - 100 recetas para preparar y vender' junto a un tablet con una receta y variedad de paletas rellenas gourmet: pistacho con pistachos triturados, chocolate con drizzle y frutos rojos."
      />
      <GuaranteeSection />
      <FaqSection />

      <footer className="bg-chocolate px-5 py-8 text-center">
        <p className="mx-auto max-w-md text-xs leading-relaxed text-creme/70">
          Este es un producto digital. El resultado depende de la aplicación de las recetas. 100 Paletas Rellenas y
          Cremosas. Todos los derechos reservados.
        </p>
      </footer>
    </main>
  )
}
