"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  Snowflake,
  Sparkles,
  Sun,
} from "lucide-react"

const LINKS = {
  basicoCheckout: "https://pay.cakto.com.br/34av938_1575778",
  completoCheckout: "https://pay.cakto.com.br/36gxo5i_1592354",
  email: "contato@bolossorvetesartesanais.com.br",
}

const TRACKED_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "fbclid",
  "src",
  "sck",
]

function appendSearchParams(url: string): string {
  if (typeof window === "undefined") return url
  const currentSearch = window.location.search
  if (!currentSearch) return url
  try {
    const incoming = new URLSearchParams(currentSearch)
    const target = new URL(url)
    incoming.forEach((value, key) => {
      if (value && !target.searchParams.has(key)) {
        target.searchParams.set(key, value)
      }
    })
    // Ensure explicitly tracked parameters are checked even if casing differs
    for (const key of TRACKED_PARAMS) {
      const value = incoming.get(key)
      if (value && !target.searchParams.has(key)) {
        target.searchParams.set(key, value)
      }
    }
    return target.toString()
  } catch {
    return url.includes("?") ? `${url}&${currentSearch.substring(1)}` : `${url}${currentSearch}`
  }
}

const IMAGES = {
  painSlice: "/assets/br/pv9-prod-forma-caseira.webp",
  creatorPhoto: "/assets/br/pv9-plano-completo-v2.webp",
  offerBasicoMockup: "/assets/br/pv9-plano-basico.webp",
  offerCompletoMockup: "/assets/br/pv9-plano-completo-v2.webp",
}

const WA_TESTIMONIALS = [
  {
    initials: "CM",
    name: "Camila M.",
    status: "aluna • Edição Verão 2027",
    photo: "/assets/br/pv9-prova-fatia-casa.webp",
    photoAlt: "Fatia de bolo sorvete artesanal feito em casa",
    message:
      "Gente, fiz o primeiro bolo sorvete ontem seguindo a ficha em gramas. A fatia saiu lisinha, super cremosa e não ficou dura igual pedra!",
    time: "14:22",
    reply: "Que resultado lindo, Camila! O segredo da base equilibrada faz toda diferença.",
    replyTime: "14:24",
  },
  {
    initials: "PR",
    name: "Patrícia R.",
    status: "aluna • Edição Verão 2027",
    photo: "/assets/br/pv9-prova-encomendas.webp",
    photoAlt: "Caixas de bolos sorvetes artesanais prontos para entrega",
    message:
      "Usei o guia de embalagens pra montar minhas caixas e postei no status. Em um fim de semana já fechei encomendas pra família toda!",
    time: "16:08",
    reply: "Apresentação de vitrine conquista na hora! Parabéns pelo capricho.",
    replyTime: "16:11",
  },
  {
    initials: "JS",
    name: "Juliana S.",
    status: "aluna • Edição Verão 2027",
    photo: "/assets/br/pv11-bolo-morango-ninho.webp",
    photoAlt: "Fatia de bolo sorvete de morango com Ninho",
    message:
      "O de Morango com Ninho virou o favorito aqui em casa. Nunca imaginei acertar essa cremosidade sem sorveteira.",
    time: "11:45",
    reply: "Esse é sucesso garantido nos dias quentes!",
    replyTime: "11:47",
  },
  {
    initials: "FA",
    name: "Fernanda A.",
    status: "aluna • Edição Verão 2027",
    photo: "/assets/br/pv9-prova-festa.webp",
    photoAlt: "Mesa de festa com bolo sorvete artesanal decorado",
    message:
      "Levei no almoço de domingo e ninguém acreditou que fiz na minha cozinha. Todo mundo pediu a receita na hora!",
    time: "18:30",
    reply: "Nada melhor do que ouvir esses elogios na mesa!",
    replyTime: "18:33",
  },
  {
    initials: "RC",
    name: "Renata C.",
    status: "aluna • Edição Verão 2027",
    photo: "/assets/br/pv11-bolo-chocolate-doce-leite.webp",
    photoAlt: "Fatia de bolo sorvete de chocolate com doce de leite",
    message:
      "O passo a passo com fotos deixa impossível errar. Segui a dica de corte e cada fatia saiu perfeita!",
    time: "19:14",
    reply: "Esse acabamento faz parecer doce de confeitaria fina.",
    replyTime: "19:16",
  },
  {
    initials: "LB",
    name: "Larissa B.",
    status: "aluna • Edição Verão 2027",
    photo: "/assets/br/pv11-bolo-limao-suspiro.webp",
    photoAlt: "Fatia de bolo sorvete de limão com suspiro",
    message:
      "O de Limão com Suspiro ficou leve, refrescante e lindo demais! Já imprimi minhas fichas favoritas.",
    time: "20:05",
    reply: "Perfeito para o verão! Ótimos preparos, Larissa.",
    replyTime: "20:08",
  },
]

const FICHA_CARDS = [
  {
    src: "/assets/br/pv9-ficha-dubai-pistache-480.webp",
    width: 480,
    height: 678,
    alt: "Ficha ilustrada do Bolo Sorvete Dubai de Pistache",
    title: "Dubai de Pistache",
    subtitle: "camada crocante + creme nobre",
  },
  {
    src: "/assets/br/pv9-ficha-red-velvet-v2-480.webp",
    width: 480,
    height: 643,
    alt: "Ficha ilustrada do Bolo Sorvete Red Velvet Framboesa",
    title: "Red Velvet Framboesa",
    subtitle: "massa macia + calda rubi",
  },
  {
    src: "/assets/br/pv9-ficha-morango-ninho-480.webp",
    width: 480,
    height: 643,
    alt: "Ficha ilustrada do Bolo Sorvete de Morango com Ninho",
    title: "Morango com Ninho",
    subtitle: "o campeão das encomendas",
  },
  {
    src: "/assets/br/pv9-ficha-choc-doce-leite-480.webp",
    width: 480,
    height: 643,
    alt: "Ficha ilustrada do Bolo Sorvete de Chocolate com Doce de Leite",
    title: "Chocolate e Doce de Leite",
    subtitle: "cremoso e intenso",
  },
  {
    src: "/assets/br/pv9-ficha-maracuja-trufado-480.webp",
    width: 480,
    height: 643,
    alt: "Ficha ilustrada do Bolo Sorvete de Maracujá Trufado",
    title: "Maracujá Trufado",
    subtitle: "azedinho com ganache",
  },
  {
    src: "/assets/br/pv9-ficha-limao-suspiro-480.webp",
    width: 480,
    height: 643,
    alt: "Ficha ilustrada do Bolo Sorvete de Limão com Suspiro",
    title: "Limão com Suspiro",
    subtitle: "refrescante de verão",
  },
]

type CategoryIcon = "sparkles" | "heart" | "sun" | "gift"

const CATEGORIES: {
  icon: CategoryIcon
  title: string
  recipes: { image: string; alt: string; name: string; yield: string; temp: string }[]
}[] = [
  {
    icon: "sparkles",
    title: "Linha Dubai e Crocantes",
    recipes: [
      {
        image: "/assets/br/pv9-prod-fatia-dubai.webp",
        alt: "Fatia de Bolo Sorvete Dubai de Pistache",
        name: "Bolo Sorvete Dubai de Pistache",
        yield: "12–14 fatias",
        temp: "−18 °C",
      },
      {
        image: "/assets/br/pv9-prod-caixa-kraft.webp",
        alt: "Bolo sorvete crocante em caixa kraft para presente",
        name: "Crocante na Caixa Kraft",
        yield: "10–12 fatias",
        temp: "−18 °C",
      },
    ],
  },
  {
    icon: "heart",
    title: "Clássicos que Vendem Todo Dia",
    recipes: [
      {
        image: "/assets/br/pv11-bolo-morango-ninho.webp",
        alt: "Fatia de Bolo Sorvete de Morango com Ninho",
        name: "Morango com Ninho Cremoso",
        yield: "12–14 fatias",
        temp: "−18 °C",
      },
      {
        image: "/assets/br/pv11-bolo-chocolate-doce-leite.webp",
        alt: "Fatia de Bolo Sorvete de Chocolate com Doce de Leite",
        name: "Chocolate com Doce de Leite",
        yield: "12–14 fatias",
        temp: "−18 °C",
      },
    ],
  },
  {
    icon: "sun",
    title: "Frutas Tropicais e Cítricas",
    recipes: [
      {
        image: "/assets/br/pv11-bolo-maracuja-trufado.webp",
        alt: "Fatia de Bolo Sorvete de Maracujá Trufado",
        name: "Maracujá Trufado Gourmet",
        yield: "12–14 fatias",
        temp: "−18 °C",
      },
      {
        image: "/assets/br/pv11-bolo-limao-suspiro.webp",
        alt: "Fatia de Bolo Sorvete de Limão com Suspiro",
        name: "Limão com Suspiro",
        yield: "12–14 fatias",
        temp: "−18 °C",
      },
    ],
  },
  {
    icon: "gift",
    title: "Vitrine, Festas e Encomendas",
    recipes: [
      {
        image: "/assets/br/pv9-prod-vitrine-festa.webp",
        alt: "Bolo sorvete artesanal inteiro para festa",
        name: "Bolo Sorvete de Festa",
        yield: "14–16 fatias",
        temp: "−18 °C",
      },
      {
        image: "/assets/br/pv9-prod-caixa-acetato.webp",
        alt: "Bolo sorvete embalado em caixa de acetato transparente",
        name: "Edição Vitrine em Acetato",
        yield: "12 fatias",
        temp: "−18 °C",
      },
    ],
  },
]

const BONUSES = [
  {
    image: "/assets/br/pv9-bonus-recheios.webp",
    name: "50 Recheios e Crocantes Gelados™",
    fromPrice: "R$ 27",
  },
  {
    image: "/assets/br/pv9-bonus-coberturas.webp",
    name: "30 Coberturas e Caldas Artesanais™",
    fromPrice: "R$ 27",
  },
  {
    image: "/assets/br/pv9-bonus-precificacao.webp",
    name: "Kit de Precificação e Vendas™",
    fromPrice: "R$ 19",
  },
  {
    image: "/assets/br/pv11-bonus-embalagens.webp",
    name: "Guia de Embalagens e Delivery™",
    fromPrice: "R$ 17",
  },
  {
    image: "/assets/br/pv11-bonus-conservacao.webp",
    name: "Manual de Conservação e Corte Perfeito™",
    fromPrice: "R$ 10",
  },
]

const FB_POSTS = [
  {
    initials: "MS",
    name: "Mariana Souza",
    time: "há 2 dias",
    text: "As fichas ilustradas são lindas! Testei o Dubai de Pistache e o Red Velvet no mesmo sábado, ficaram super firmes e cremosos.",
    photo: "/assets/br/pv9-prova-fatia-casa.webp",
    photoAlt: "Fatia de bolo sorvete feita por Mariana",
    likes: "48 curtidas",
  },
  {
    initials: "CL",
    name: "Carla Lima",
    time: "há 4 dias",
    text: "O guia de embalagens salvou minhas entregas no calor. Tudo chegou intacto e com cara de vitrine de confeitaria!",
    photo: "/assets/br/pv9-prova-encomendas.webp",
    photoAlt: "Encomendas de bolos sorvetes embaladas",
    likes: "63 curtidas",
  },
  {
    initials: "AG",
    name: "Aline Gomes",
    time: "há 5 dias",
    text: "Fiz para o aniversário da minha mãe e foi o centro da mesa. Seguindo a temperatura certa não cristalizou nada.",
    photo: "/assets/br/pv9-prova-festa.webp",
    photoAlt: "Bolo sorvete artesanal em mesa de festa",
    likes: "51 curtidas",
  },
  {
    initials: "BF",
    name: "Beatriz Ferreira",
    time: "há 1 semana",
    text: "Amei a opção de fazer potes individuais também! Muito prático para quem está começando aos poucos na cozinha.",
    photo: "/assets/br/pv9-prod-pote-individual.webp",
    photoAlt: "Bolo sorvete no pote individual",
    likes: "39 curtidas",
  },
  {
    initials: "DT",
    name: "Daniela Torres",
    time: "há 1 semana",
    text: "Não precisei comprar forma cara nem sorveteira. Usei a forma que já tinha em casa e o resultado ficou impecável!",
    photo: "/assets/br/pv9-prod-forma-caseira.webp",
    photoAlt: "Bolo sorvete feito em forma caseira",
    likes: "44 curtidas",
  },
]

const PLANS = [
  {
    id: "basico",
    featured: false,
    badge: undefined as string | undefined,
    eyebrow: "1 PDF digital • Edição Verão 2027",
    name: "Plano Básico",
    subtitle: "100 receitas ilustradas de bolos sorvetes artesanais",
    image: IMAGES.offerBasicoMockup,
    imageAlt:
      "Mockup do Plano Básico com o livro 100 Bolos Sorvetes Artesanais e fatia de bolo sorvete Dubai de pistache",
    items: [
      "100 fichas ilustradas de bolos sorvetes artesanais",
      "10 módulos temáticos organizados por sabor e estilo",
      "Formato digital em PDF A4 vertical pronto para imprimir",
      "Massa, sorvete, recheio e cobertura em gramas e mL",
      "Preparo ilustrado em 6 etapas com dica de corte e textura",
      "Orientações de forma, rendimento, conservação e alergênicos",
    ],
    price: "R$ 10,00",
    priceNote: "pagamento único • acesso imediato",
    ctaLabel: "QUERO O PLANO BÁSICO →",
    checkoutUrl: LINKS.basicoCheckout,
  },
  {
    id: "completo",
    featured: true,
    badge: "MAIS ESCOLHIDO",
    eyebrow: "Coleção completa + 3 bônus • Edição Verão 2027",
    name: "Plano Completo",
    subtitle: "200 receitas, fichas e ferramentas em 21 módulos",
    image: IMAGES.offerCompletoMockup,
    imageAlt:
      "Mockup do Plano Completo com o livro 100 Bolos Sorvetes Artesanais e os 3 bônus exclusivos",
    items: [
      "Tudo do Plano Básico (100 receitas ilustradas)",
      "Bônus 01: 50 Recheios e Crocantes Gelados™",
      "Bônus 02: 30 Coberturas e Caldas Artesanais™",
      "Bônus 03: Kit de Precificação e Vendas™",
      "200 receitas, fichas e ferramentas em 21 módulos",
      "Acesso imediato pelo celular, tablet ou computador",
    ],
    price: "R$ 29,90",
    priceNote: "pagamento único • acesso imediato",
    ctaLabel: "QUERO O PLANO COMPLETO →",
    checkoutUrl: LINKS.completoCheckout,
  },
]

const FAQS = [
  {
    question: "Preciso de sorveteira profissional para fazer as receitas?",
    answer:
      "Não. Todas as 100 receitas foram desenvolvidas para preparo caseiro com batedeira comum ou fouet e congelamento no freezer doméstico.",
  },
  {
    question: "O bolo não fica duro demais ou cheio de cristais de gelo?",
    answer:
      "As fichas trazem as proporções exatas em gramas e mL, além da temperatura ideal de armazenamento (−18 °C) e do tempo de descanso para obter massa macia e corte limpo.",
  },
  {
    question: "Sou iniciante na confeitaria, consigo acompanhar?",
    answer:
      "Sim. Cada receita tem ficha visual organizada por massa, sorvete, recheio e cobertura, com passo a passo numerado e ilustrado do início ao fim.",
  },
  {
    question: "Como recebo meu acesso após a compra?",
    answer:
      "O acesso é 100% digital. Assim que o pagamento é confirmado, você recebe as instruções no seu e-mail para acessar pelo celular, tablet ou computador.",
  },
  {
    question: "Posso imprimir as fichas em casa?",
    answer:
      "Sim. Além do acesso digital, o material inclui versão diagramada em PDF pronto para imprimir em folha A4 e consultar na bancada.",
  },
  {
    question: "Posso usar as receitas para fazer e vender?",
    answer:
      "Sim! Você recebe o Kit de Precificação e o Guia de Embalagens para ajudar a calcular custos e apresentar seus bolos com cuidado. Os resultados dependem da dedicação e do mercado de cada região.",
  },
  {
    question: "Quanto tempo os bolos sorvetes duram no freezer?",
    answer:
      "O Manual de Conservação e Corte Perfeito™ detalha prazos sugeridos, vedação correta, transporte gelado e cuidados para manter sabor e textura.",
  },
  {
    question: "Como funciona a garantia de 7 dias?",
    answer:
      "Você tem 7 dias corridos após a compra para explorar todo o material. Se não ficar satisfeito, basta solicitar o reembolso dentro do prazo.",
  },
]

const TOAST_NAMES =
  "Ana.Maria.Carla.Juliana.Fernanda.Camila.Patrícia.Mariana.Roberta.Beatriz.Larissa.Aline.Vanessa.Sandra.Cláudia.Daniela.Renata.Letícia.Adriana.Simone.Tatiane.Priscila.Débora.rafaela.Bruno.Lucas.Thiago.Rodrigo"
    .split(".")
    .map((n) => n.charAt(0).toUpperCase() + n.slice(1))

const TOAST_INITIALS = ["S.", "M.", "O.", "L.", "C.", "A.", "R.", "P.", "F.", "G.", "B.", "T.", "N.", "D."]

const HERO_AUTOPLAY_MS = 2000

const HERO_SLIDES = [
  {
    id: "pistache",
    indexLabel: "01",
    seriesLabel: "Linha Dubai · 12–14 fatias",
    giantWord: "PISTACHE",
    headline: "Camadas de vitrine no freezer.",
    description:
      "Bolo macio de cacau, sorvete aveludado de pistache, crocante de kataifi e ganache brilhante. Parte das 100 receitas ilustradas em gramas e mL.",
    meta: "100 bolos sorvetes em PDF A4 · APP + acesso vitalício",
    ctaLabel: "Quero as 100 receitas",
    image: "/assets/br/pv11-hero-dubai-plate.jpg",
    imageAlt:
      "Bolo sorvete artesanal Dubai de pistache com camadas de cacau, crocante kataifi e ganache em prato preto fosco",
    cropClass: "object-[50%_52%] scale-[1.09]",
    bgStyle: "radial-gradient(ellipse 78% 72% at 50% 44%, #1f8a50 0%, #0d4b2b 48%, #052113 100%)",
    glowColor: "rgba(130, 235, 148, 0.30)",
    ringColor: "rgba(205, 248, 214, 0.24)",
    accentText: "#c9f5d0",
    ctaBg: "#f3fff5",
    ctaText: "#0a3b22",
    notes: [
      { label: "Camada", value: "Sorvete de pistache" },
      { label: "Crocante", value: "Kataifi dourado" },
      { label: "Freezer", value: "Corte limpo a −18 °C" },
    ],
  },
  {
    id: "morango",
    indexLabel: "02",
    seriesLabel: "Clássico Campeão · 12–14 fatias",
    giantWord: "MORANGO",
    headline: "Cremosidade que vende todo dia.",
    description:
      "Massa clara super fofinha com sorvete cremoso de Ninho, mescla rubi de morango e calda brilhante. Receita testada sem sorveteira.",
    meta: "100 bolos sorvetes em PDF A4 · APP + acesso vitalício",
    ctaLabel: "Quero as 100 receitas",
    image: "/assets/br/pv11-hero-morango-plate.jpg",
    imageAlt:
      "Bolo sorvete artesanal de morango com Ninho fatiado em camadas com calda brilhante em prato preto fosco",
    cropClass: "object-[50%_53%] scale-[1.08]",
    bgStyle: "radial-gradient(ellipse 78% 72% at 50% 44%, #a81c36 0%, #610d1e 48%, #28060e 100%)",
    glowColor: "rgba(255, 108, 128, 0.34)",
    ringColor: "rgba(255, 210, 216, 0.24)",
    accentText: "#ffccd4",
    ctaBg: "#fff6f7",
    ctaText: "#4f0b19",
    notes: [
      { label: "Camada", value: "Ninho + morango" },
      { label: "Cobertura", value: "Calda rubi fresca" },
      { label: "Freezer", value: "Zero cristais de gelo" },
    ],
  },
  {
    id: "maracuja",
    indexLabel: "03",
    seriesLabel: "Frutas Tropicais · 12–14 fatias",
    giantWord: "MARACUJÁ",
    headline: "Azedinho trufado e irresistível.",
    description:
      "Equilíbrio perfeito entre chocolate trufado intenso, sorvete aerado de maracujá e calda com sementes frescas. Pronto para festas e delivery.",
    meta: "100 bolos sorvetes em PDF A4 · APP + acesso vitalício",
    ctaLabel: "Quero as 100 receitas",
    image: "/assets/br/pv11-hero-maracuja-plate.jpg",
    imageAlt:
      "Bolo sorvete artesanal de maracujá trufado com ganache e calda com sementes em prato preto fosco",
    cropClass: "object-[50%_52%] scale-[1.09]",
    bgStyle: "radial-gradient(ellipse 78% 72% at 50% 44%, #c9800c 0%, #6e4105 48%, #2e1902 100%)",
    glowColor: "rgba(255, 206, 92, 0.32)",
    ringColor: "rgba(255, 236, 179, 0.25)",
    accentText: "#ffe8ad",
    ctaBg: "#fffaf0",
    ctaText: "#4d2d04",
    notes: [
      { label: "Base", value: "Cacau + ganache" },
      { label: "Sorvete", value: "Mousse tropical" },
      { label: "Cobertura", value: "Calda com sementes" },
    ],
  },
  {
    id: "redvelvet",
    indexLabel: "04",
    seriesLabel: "Linha Especial · 12–14 fatias",
    giantWord: "VELVET",
    headline: "Acabamento de confeitaria fina.",
    description:
      "Camadas marcantes de Red Velvet intercaladas com sorvete de cream cheese e mescla de framboesa. Fichas visuais passo a passo.",
    meta: "100 bolos sorvetes em PDF A4 · APP + acesso vitalício",
    ctaLabel: "Quero as 100 receitas",
    image: "/assets/br/pv11-hero-redvelvet-plate.jpg",
    imageAlt:
      "Bolo sorvete artesanal Red Velvet com framboesa em camadas sobre prato preto fosco",
    cropClass: "object-[50%_52%] scale-[1.08]",
    bgStyle: "radial-gradient(ellipse 78% 72% at 50% 44%, #8e1543 0%, #4d0a24 48%, #220410 100%)",
    glowColor: "rgba(244, 114, 162, 0.30)",
    ringColor: "rgba(255, 204, 224, 0.24)",
    accentText: "#ffc8de",
    ctaBg: "#fff5f9",
    ctaText: "#460921",
    notes: [
      { label: "Massa", value: "Red Velvet macia" },
      { label: "Recheio", value: "Cream cheese gelado" },
      { label: "Calda", value: "Framboesa fresca" },
    ],
  },
]

function circularOffset(index: number, active: number, total: number): number {
  let diff = (index - active + total) % total
  if (diff > total / 2) diff -= total
  return diff
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n)
}

function CategoryBadgeIcon({ name }: { name: CategoryIcon }) {
  switch (name) {
    case "sparkles":
      return <Sparkles size={26} aria-hidden="true" />
    case "heart":
      return <Heart size={26} aria-hidden="true" />
    case "sun":
      return <Sun size={26} aria-hidden="true" />
    case "gift":
      return <Gift size={26} aria-hidden="true" />
  }
}

function HeroShowcase({ onOfferClick }: { onOfferClick: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [ringCycle, setRingCycle] = useState(0)
  const [paused, setPaused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const pointerStartX = useRef<number | null>(null)

  const total = HERO_SLIDES.length
  const current = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0]

  const goTo = useCallback(
    (idx: number) => {
      const next = ((idx % total) + total) % total
      setActiveIndex(next)
      setRingCycle((c) => c + 1)
    },
    [total]
  )

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo])
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo])

  useEffect(() => {
    if (paused || dragging) return
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
      setRingCycle((c) => c + 1)
    }, HERO_AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [paused, dragging, total])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return
    pointerStartX.current = e.clientX
    setDragging(true)
    setDragOffset(0)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return
    setDragOffset(e.clientX - pointerStartX.current)
  }

  const handlePointerUp = () => {
    if (pointerStartX.current === null) return
    const delta = dragOffset
    pointerStartX.current = null
    setDragging(false)
    setDragOffset(0)
    if (delta <= -55) goNext()
    else if (delta >= 55) goPrev()
  }

  return (
    <section
      className="pv5-cinematic-hero relative isolate flex min-h-[calc(100svh-42px)] w-full flex-col justify-between overflow-x-clip overflow-y-hidden text-white outline-none"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault()
          goNext()
        } else if (e.key === "ArrowLeft") {
          e.preventDefault()
          goPrev()
        }
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false)
        handlePointerUp()
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-label="Apresentação interativa dos 100 Bolos Sorvetes Artesanais™"
    >
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30 transition-opacity duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ background: slide.bgStyle, opacity: idx === activeIndex ? 1 : 0 }}
        />
      ))}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] -z-20 h-[min(78vw,640px)] w-[min(78vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ background: current.glowColor }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(circle at 50% 48%, transparent 38%, rgba(0,0,0,0.42) 100%)" }}
      />

      <header className="relative z-30 mx-auto flex w-full max-w-[1380px] items-center justify-between gap-4 px-5 py-4 sm:gap-8 sm:px-8 sm:py-5">
        <a
          href="#oferta"
          onClick={onOfferClick}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white ring-1 ring-white/25 sm:size-9">
            <Snowflake className="size-4 sm:size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-xs font-black uppercase tracking-[0.07em] sm:text-sm">
            Bolos Sorvetes
          </span>
        </a>
        <a
          href="#oferta"
          onClick={onOfferClick}
          className="shrink-0 whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/80"
        >
          Ver planos
        </a>
      </header>

      <div
        className="relative z-20 flex flex-1 cursor-grab touch-pan-y flex-col items-center justify-center px-4 pb-2 pt-1 select-none active:cursor-grabbing sm:px-8 sm:pt-0"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <h1 className="sr-only">
          100 receitas ilustradas de Bolos Sorvetes Artesanais™ para encantar e vender mesmo começando do zero
        </h1>
        <p
          className="relative z-30 mb-1 text-center font-body text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 sm:mb-2 sm:text-[11px]"
          style={{ color: current.accentText }}
        >
          100 Bolos Sorvetes Artesanais™ · Edição Verão 2027
        </p>

        <div className="relative flex h-[clamp(310px,78vw,500px)] w-full max-w-[1380px] items-center justify-center sm:h-[clamp(340px,46vw,500px)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[4%] z-10 flex items-center justify-center overflow-hidden sm:top-[2%]"
          >
            <span
              key={`word-${current.id}`}
              className="pv5-giant-word whitespace-nowrap text-center font-display text-[clamp(3.6rem,16vw,11.6rem)] font-black uppercase leading-[0.88] tracking-[-0.03em] text-white/95"
              style={{ textShadow: "0 18px 42px rgba(0, 0, 0, 0.34)" }}
            >
              {current.giantWord}
            </span>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 1200 420"
            className="pointer-events-none absolute left-1/2 top-[58%] z-10 w-[min(122%,1260px)] -translate-x-1/2 -translate-y-1/2 overflow-visible"
            fill="none"
          >
            <ellipse cx="600" cy="210" rx="540" ry="140" stroke={current.ringColor} strokeWidth="1.25" />
            <ellipse
              cx="600"
              cy="210"
              rx="420"
              ry="108"
              stroke={current.ringColor}
              strokeWidth="1"
              strokeDasharray="3 8"
              opacity="0.7"
            />
          </svg>

          <aside
            aria-label="Notas da receita em destaque"
            className="pointer-events-none absolute right-2 top-[56%] z-30 hidden -translate-y-1/2 flex-col gap-3 text-right lg:right-6 xl:flex"
          >
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: current.accentText }}>
              Em destaque
            </p>
            {current.notes.map((note) => (
              <div key={`${current.id}-${note.label}`} className="pv5-copy-fade">
                <p className="font-body text-[10px] uppercase tracking-[0.14em] text-white/55">{note.label}</p>
                <p className="font-display text-xs font-bold text-white/95">{note.value}</p>
              </div>
            ))}
          </aside>

          {HERO_SLIDES.map((slide, idx) => {
            const offset = circularOffset(idx, activeIndex, total)
            const isActive = offset === 0
            const isPrev = offset === -1
            const isNext = offset === 1
            const isVisible = isActive || isPrev || isNext
            const slot = isActive ? 0 : isPrev ? -1 : isNext ? 1 : offset < 0 ? -2 : 2

            return (
              <button
                key={slide.id}
                type="button"
                aria-label={isActive ? `${slide.giantWord} — receita em destaque` : `Ver sabor ${slide.giantWord}`}
                aria-pressed={isActive}
                onClick={() => {
                  if (!isActive) goTo(idx)
                }}
                tabIndex={isVisible ? 0 : -1}
                className={`pv5-plate-slot absolute top-[58%] left-1/2 rounded-full border-0 bg-transparent p-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90 sm:top-[57%] ${
                  isActive
                    ? "z-30 h-[clamp(250px,66vw,385px)] w-[clamp(250px,66vw,385px)] sm:h-[clamp(260px,36vw,395px)] sm:w-[clamp(260px,36vw,395px)]"
                    : "z-20 h-[clamp(155px,40vw,230px)] w-[clamp(155px,40vw,230px)] cursor-pointer sm:h-[clamp(160px,22vw,245px)] sm:w-[clamp(160px,22vw,245px)]"
                }`}
                style={{
                  transform: `translate(calc(-50% + ${slot} * var(--pv5-orbit-step, 340px) + ${
                    dragging ? dragOffset * 0.32 : 0
                  }px), calc(-50% + ${isActive ? "0px" : "18px"})) scale(${isActive ? 1 : isVisible ? 0.84 : 0.62})`,
                  opacity: isActive ? 1 : isVisible ? 0.88 : 0,
                  pointerEvents: isVisible ? "auto" : "none",
                  filter: isActive ? "brightness(1.03)" : "brightness(0.84) saturate(0.95)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[7%] left-1/2 h-[14%] w-[82%] -translate-x-1/2 rounded-full bg-black/65 blur-xl"
                />
                <span
                  className={`relative block h-full w-full overflow-hidden rounded-full bg-[#111214] shadow-[0_32px_68px_-14px_rgba(0,0,0,0.78)] ring-1 ${
                    isActive ? "ring-white/25" : "ring-white/15"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    width={1024}
                    height={1024}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : "low"}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out ${slide.cropClass} ${
                      isActive ? "" : "hover:scale-[1.14]"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      boxShadow: "inset 0 2px 10px rgba(255,255,255,0.16), inset 0 -10px 26px rgba(0,0,0,0.48)",
                    }}
                  />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative z-30 mx-auto grid w-full max-w-[1380px] gap-6 px-5 pb-6 pt-2 sm:px-8 sm:pb-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:pb-10">
        <div key={`copy-${current.id}`} className="pv5-copy-fade max-w-lg text-center lg:text-left">
          <div
            className="flex items-center justify-center gap-2.5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] lg:justify-start"
            style={{ color: current.accentText }}
          >
            <span className="tabular-nums">{current.indexLabel}</span>
            <span className="h-px w-8 bg-current opacity-55" aria-hidden="true" />
            <span>{current.seriesLabel}</span>
          </div>
          <h2
            className="mt-2 text-balance font-display text-[clamp(1.7rem,7vw,2.75rem)] font-black uppercase leading-[1.03] tracking-[-0.025em] text-white sm:text-[clamp(1.65rem,3.4vw,2.75rem)]"
            style={{ lineHeight: 1.04, fontWeight: 900 }}
          >
            {current.headline}
          </h2>
          <p className="mx-auto mt-2.5 max-w-md font-body text-sm leading-relaxed text-white/85 lg:mx-0">
            {current.description}
          </p>
          <div className="mt-4 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#oferta"
              onClick={onOfferClick}
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg px-6 py-3 font-display text-xs font-black uppercase tracking-[0.1em] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90 sm:w-auto"
              style={{ backgroundColor: current.ctaBg, color: current.ctaText }}
            >
              <span>{current.ctaLabel}</span>
              <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-2.5 font-body text-[11px] font-medium uppercase tracking-[0.12em] text-white/65">
            {current.meta}
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 lg:items-end">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Sabor anterior"
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90 sm:size-11"
            >
              <ChevronLeft className="size-4 sm:size-5" aria-hidden="true" />
            </button>
            <span className="font-display text-xs font-bold tracking-[0.14em] text-white tabular-nums">
              {current.indexLabel}
              <span className="mx-1 text-white/45">/</span>
              <span className="text-white/65">{String(total).padStart(2, "0")}</span>
            </span>
            <div className="flex items-center gap-2" role="tablist" aria-label="Escolha um sabor em destaque">
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Ver ${slide.giantWord}`}
                    onClick={() => goTo(idx)}
                    className="relative flex size-6 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90"
                  >
                    {isSelected && (
                      <svg
                        key={`ring-${ringCycle}`}
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="absolute inset-0 -rotate-90"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          fill="none"
                          stroke="rgba(255,255,255,0.28)"
                          strokeWidth="1.6"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeDasharray="62.83"
                          className={`pv5-progress-ring ${paused || dragging ? "is-paused" : ""}`}
                          style={{ animationDuration: `${HERO_AUTOPLAY_MS}ms` }}
                        />
                      </svg>
                    )}
                    <span
                      className={`block rounded-full transition-all ${
                        isSelected ? "size-2 bg-white" : "size-1.5 bg-white/45 hover:bg-white/80"
                      }`}
                    />
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo sabor"
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/90 sm:size-11"
            >
              <ChevronRight className="size-4 sm:size-5" aria-hidden="true" />
            </button>
          </div>
          <p className="font-body text-[10px] uppercase tracking-[0.18em] text-white/55">
            Arraste ou toque para trocar de sabor
          </p>
        </div>
      </div>
    </section>
  )
}

export function Pv11Landing() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [timer, setTimer] = useState({ h: "10", m: "25", s: "12" })
  const [todayDate, setTodayDate] = useState("01/01/2027")
  const [waIndex, setWaIndex] = useState(0)
  const waIntervalRef = useRef<number | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [spotsLeft, setSpotsLeft] = useState(32)
  const [toastName, setToastName] = useState("")
  const [toastVisible, setToastVisible] = useState(false)

  const handleOfferScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const target = document.getElementById("oferta")
    if (!target) return
    const calcTop = () => target.getBoundingClientRect().top + window.pageYOffset - 70
    window.scrollTo({ top: calcTop(), behavior: "smooth" })
    let checks = 0
    const id = window.setInterval(() => {
      checks += 1
      const top = calcTop()
      if (Math.abs(window.pageYOffset - top) > 4) {
        window.scrollTo({ top, behavior: "smooth" })
      }
      if (checks >= 5) window.clearInterval(id)
    }, 250)
  }, [])

  const handleCheckout = useCallback((url: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.location.href = appendSearchParams(url)
  }, [])

  const resetWaTimer = useCallback(() => {
    if (waIntervalRef.current !== null) window.clearInterval(waIntervalRef.current)
    waIntervalRef.current = window.setInterval(() => {
      setWaIndex((prev) => (prev + 1) % WA_TESTIMONIALS.length)
    }, 4200)
  }, [])

  useEffect(() => {
    resetWaTimer()
    return () => {
      if (waIntervalRef.current !== null) window.clearInterval(waIntervalRef.current)
    }
  }, [resetWaTimer])

  const goWa = (idx: number) => {
    const len = WA_TESTIMONIALS.length
    setWaIndex((idx + len) % len)
    resetWaTimer()
  }

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>(".reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger")
    )
    const revealEl = (el: HTMLElement) => {
      if (el.classList.contains("in")) return
      if (el.classList.contains("stagger")) {
        Array.from(el.children).forEach((child, i) => {
          ;(child as HTMLElement).style.transitionDelay = `${i * 0.09}s`
        })
      }
      el.classList.add("in")
    }
    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach(revealEl)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          revealEl(el)
          observer.unobserve(el)
        })
      },
      { threshold: 0.01, rootMargin: "0px 0px -20px 0px" }
    )
    const vh = window.innerHeight || document.documentElement.clientHeight
    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < vh) {
        revealEl(el)
      } else {
        observer.observe(el)
      }
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateDate = () => {
      const now = new Date()
      setTodayDate(`${pad2(now.getDate())}/${pad2(now.getMonth() + 1)}/${now.getFullYear()}`)
    }
    const updateTimer = () => {
      const now = new Date()
      const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59)
      const diffSec = Math.max(0, Math.floor((endOfDay.getTime() - now.getTime()) / 1000))
      setTimer({
        h: pad2(Math.floor(diffSec / 3600)),
        m: pad2(Math.floor((diffSec % 3600) / 60)),
        s: pad2(diffSec % 60),
      })
    }
    updateDate()
    updateTimer()
    const id = window.setInterval(updateTimer, 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => {
      setSpotsLeft((prev) => (prev > 5 ? prev - 1 : prev))
    }, 20000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    let mounted = true
    let hideTimer: number | undefined
    let nextTimer: number | undefined

    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]
    const randBetween = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min

    const showToast = () => {
      if (!mounted) return
      setToastName(`${pick(TOAST_NAMES)} ${pick(TOAST_INITIALS)}`)
      setToastVisible(true)
      hideTimer = window.setTimeout(() => {
        if (mounted) setToastVisible(false)
      }, 5000)
      nextTimer = window.setTimeout(showToast, randBetween(20000, 30000))
    }

    nextTimer = window.setTimeout(showToast, 4000)
    return () => {
      mounted = false
      if (hideTimer) window.clearTimeout(hideTimer)
      if (nextTimer) window.clearTimeout(nextTimer)
    }
  }, [])

  return (
    <div ref={rootRef} className="pv11-root">
      {/* Top sticky countdown bar */}
      <div className="urgency-bar">
        <span className="clock" aria-hidden="true">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
        </span>
        <span className="urgency-text">
          <span className="u-label">Edição Verão 2027 • Oferta expira em</span>
          <span className="u-timer">
            <span>{timer.h}</span>
            <span className="sep">:</span>
            <span>{timer.m}</span>
            <span className="sep">:</span>
            <span>{timer.s}</span>
          </span>
        </span>
      </div>

      {/* 1. Hero cinematic orbiting carousel */}
      <HeroShowcase onOfferClick={handleOfferScroll} />

      {/* 2. WhatsApp testimonials carousel */}
      <section className="section wpp">
        <div className="container">
          <div className="section-head reveal">
            <h2>Veja quem já testou os 100 Bolos Sorvetes Artesanais™ 👇</h2>
          </div>
          <div className="carousel reveal-scale">
            <div className="carousel-track" style={{ transform: `translateX(-${waIndex * 100}%)` }}>
              {WA_TESTIMONIALS.map((item) => (
                <div key={item.name} className="slide">
                  <div className="wa-card">
                    <div className="wa-header">
                      <span className="wa-avatar" aria-hidden="true">
                        {item.initials}
                      </span>
                      <div className="wa-meta">
                        <strong>{item.name}</strong>
                        <span>{item.status}</span>
                      </div>
                    </div>
                    <div className="wa-body">
                      <div className="wa-bubble">
                        <img
                          className="wa-photo"
                          src={item.photo}
                          alt={item.photoAlt}
                          width={900}
                          height={672}
                          loading="lazy"
                          decoding="async"
                        />
                        <div>{item.message}</div>
                        <span className="wa-time">{item.time}</span>
                      </div>
                      <div className="wa-bubble wa-reply">
                        <div>{item.reply}</div>
                        <span className="wa-time">{item.replyTime} ✓✓</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="car-arrow prev"
              aria-label="Depoimento anterior"
              onClick={() => goWa(waIndex - 1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="car-arrow next"
              aria-label="Próximo depoimento"
              onClick={() => goWa(waIndex + 1)}
            >
              ›
            </button>
            <div className="car-dots">
              {WA_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Item ${idx + 1}`}
                  className={idx === waIndex ? "active" : ""}
                  onClick={() => goWa(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Familiar pain section */}
      <section className="section familiar">
        <div className="container">
          <h2 className="reveal">Isso Te Parece Familiar?</h2>
          <div className="warn-ic reveal-scale" aria-hidden="true">
            <AlertTriangle size={46} />
          </div>
          <ul className="pains stagger">
            <li>
              <span className="xr">✕</span> Bolo que endurece igual pedra no freezer
            </li>
            <li>
              <span className="xr">✕</span> Sorvete com cristais de gelo e sem cremosidade
            </li>
            <li>
              <span className="xr">✕</span> Receitas que derretem rápido ou esfarelam no corte
            </li>
          </ul>
          <img
            className="fryer-ic reveal-scale"
            src={IMAGES.painSlice}
            alt="Bolo sorvete artesanal caseiro com camadas firmes e cremosas"
            width={900}
            height={672}
            loading="lazy"
            decoding="async"
          />
          <p className="close-txt reveal">
            Com a proporção certa em gramas e mL, seus bolos gelados ficam{" "}
            <strong>MACIOS, FIRMES E CREMOSOS</strong> direto do freezer para a mesa.
          </p>
        </div>
      </section>

      {/* 4. App / Ficha marquee */}
      <section className="section appdemo">
        <div className="container">
          <h2 className="reveal">💡 Cada receita em ficha visual passo a passo…</h2>
          <p className="ad-sub">
            São <span className="marca">100 fichas ilustradas e organizadas</span> com massa, sorvete, recheio,
            cobertura, rendimento e temperatura ideal — para abrir no celular, no computador ou imprimir em A4.
          </p>
        </div>
        <div className="ad-marquee">
          <div className="ad-track">
            {[0, 1].map((dup) =>
              FICHA_CARDS.map((card) => (
                <div key={`${dup}-${card.src}`} className="ad-slide" aria-hidden={dup === 1}>
                  <div className="ad-phone">
                    <img
                      src={card.src}
                      alt={dup === 0 ? card.alt : ""}
                      width={card.width}
                      height={card.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="ad-cap">
                    <b>{card.title}</b>
                    <span>{card.subtitle}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="container">
          <div className="ad-access">
            <span className="ad-ac">
              <b>📱</b> No celular
            </span>
            <span className="ad-ac">
              <b>💻</b> No computador
            </span>
            <span className="ad-ac">
              <b>📄</b> PDF em A4
            </span>
            <span className="ad-ac">
              <b>⚖️</b> Medidas em g e mL
            </span>
          </div>
        </div>
      </section>

      {/* 5. Authority card */}
      <section className="section autoridade">
        <div className="container">
          <div className="chef-card reveal-scale">
            <h3 className="chef-name">Método 100 Bolos Sorvetes Artesanais™</h3>
            <img
              className="chef-photo"
              src={IMAGES.creatorPhoto}
              alt="Coleção 100 Bolos Sorvetes Artesanais™ — Edição Verão 2027"
              width={900}
              height={900}
              loading="lazy"
              decoding="async"
            />
            <div className="chef-text">
              <p>
                Bolo sorvete artesanal não precisa de sorveteira cara nem de laboratório: precisa de equilíbrio entre
                massa, creme e temperatura de freezer.
              </p>
              <p>
                Por isso reunimos as <b>100 melhores combinações</b> em fichas limpas e fáceis de seguir — dos
                clássicos que agradam toda a família até a linha Dubai de vitrine.
              </p>
              <p>
                Cada ficha separa massa, sorvete, recheio e cobertura com passo a passo ilustrado para você acertar de
                primeira.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. What you will prepare */}
      <section className="section preparar">
        <div className="container">
          <h2 className="reveal">🍧 O Que Você Vai Preparar:</h2>
          <p className="sub reveal">
            Da vitrine gourmet às festas em família — <strong>100 receitas completas</strong>
          </p>
          <div className="cat-list">
            {CATEGORIES.map((cat) => (
              <div key={cat.title} className="cat-card reveal-scale">
                <div className="cat-ic">
                  <CategoryBadgeIcon name={cat.icon} />
                </div>
                <h3 className="cat-title">{cat.title}</h3>
                <div className="recipes">
                  {cat.recipes.map((recipe) => (
                    <div key={recipe.name} className="recipe">
                      <img
                        className="r-img"
                        src={recipe.image}
                        alt={recipe.alt}
                        width={900}
                        height={672}
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="r-body">
                        <div className="r-name">{recipe.name}</div>
                        <div className="r-meta">
                          <span>
                            <Snowflake size={11} aria-hidden="true" />
                            {recipe.temp}
                          </span>
                          <span>
                            <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true">
                              <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.2l1-5.8L3.5 9.2l5.9-.9z" />
                            </svg>
                            {recipe.yield}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="preparar-more reveal">
            <h3>E Muito Mais! 🎉</h3>
            <p>
              Essas são apenas 8 das <strong>100 receitas</strong> da Edição Verão 2027. Sabores nobres, frutados,
              trufados, crocantes e versões para pote individual.
            </p>
            <a href="#oferta" onClick={handleOfferScroll} className="btn btn-green btn-pulse-green">
              Ver todas as 100 receitas →
            </a>
          </div>
        </div>
      </section>

      {/* 7. Benefits */}
      <section className="section beneficios">
        <div className="container">
          <h2 className="reveal">
            Principais <span className="hl-amber">Benefícios</span> da Edição Verão 2027:
          </h2>
          <div className="ben-grid stagger">
            <div className="ben">
              <div className="ben-badge" aria-hidden="true">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="#ffd200"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 4v24M4 16h24M8 8l16 16M24 8 8 24" />
                </svg>
              </div>
              <div className="ben-title">
                Massa macia <span className="hl-amber">gelada</span>
              </div>
              <div className="ben-desc">
                Receitas pensadas para manter a leveza e cortar fatias limpas mesmo a −18 °C.
              </div>
            </div>
            <div className="ben">
              <div className="ben-badge" aria-hidden="true">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="#ffd200"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="6" y="7" width="20" height="19" rx="3" />
                  <path d="M11 14h10M11 19h6" />
                </svg>
              </div>
              <div className="ben-title">Medidas em gramas e mL</div>
              <div className="ben-desc">
                Fichas visuais claras com rendimento estimado e dicas práticas em cada página.
              </div>
            </div>
            <div className="ben">
              <div className="ben-badge" aria-hidden="true">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="#ffd200"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="16" cy="12.5" r="6.5" />
                  <path
                    d="M16 9.6l1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z"
                    fill="#ffd200"
                    stroke="none"
                  />
                  <path d="M12.5 18.5 9.5 28l4-2.4 2 2.9 2-2.9 4 2.4-3-9.5" />
                </svg>
              </div>
              <div className="ben-title">Prontos para encantar e vender</div>
              <div className="ben-desc">
                Acompanha guias de precificação, embalagens, delivery e conservação no freezer.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Bonuses */}
      <section className="section leque">
        <div className="container">
          <h2 className="reveal">
            🎁 Bônus que você leva <span className="hl-amber">ainda hoje</span>
          </h2>
          <p className="leque-sub reveal">
            Recheios crocantes, coberturas, precificação, embalagens e corte perfeito: 5 guias exclusivos inclusos
            gratuitamente no seu acesso.
          </p>
          <div className="leque-grid stagger">
            {BONUSES.map((bonus) => (
              <div key={bonus.name} className="lcard">
                <div className="limg">
                  <img src={bonus.image} alt={bonus.name} width={900} height={900} loading="lazy" decoding="async" />
                </div>
                <div className="lbody">
                  <span className="lname">{bonus.name}</span>
                  <span className="lprice">
                    <s>De {bonus.fromPrice}</s> por <b>GRÁTIS</b>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="leque-cta reveal">
            <a href="#oferta" onClick={handleOfferScroll} className="btn btn-green btn-pulse-green">
              Quero tudo isso agora →
            </a>
          </div>
        </div>
      </section>

      {/* 9. Facebook community marquee */}
      <section className="section fbprova">
        <div className="container">
          <div className="fb-head reveal">
            <div className="fb-kicker">⭐ Comunidade Edição Verão 2027</div>
            <h2>Veja os resultados compartilhados por quem já está preparando em casa</h2>
            <p>
              Bolos sorvetes montados em forma caseira, potes individuais e caixas prontas para encomendas e festas.
            </p>
          </div>
        </div>
        <div className="fb-marquee-wrap">
          <div className="fb-marquee">
            {[0, 1].map((dup) =>
              FB_POSTS.map((post) => (
                <div key={`${dup}-${post.name}`} className="fb-card" aria-hidden={dup === 1}>
                  <div className="fb-post">
                    <div className="fb-user">
                      <span className="fb-avatar" aria-hidden="true">
                        {post.initials}
                      </span>
                      <div className="fb-meta">
                        <strong>{post.name}</strong>
                        <span>{post.time}</span>
                      </div>
                    </div>
                    <p className="fb-text">{post.text}</p>
                    <img
                      className="fb-photo"
                      src={post.photo}
                      alt={dup === 0 ? post.photoAlt : ""}
                      width={900}
                      height={672}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="fb-actions">
                      <span>👍 {post.likes}</span>
                      <span>Comentar</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* 10. Offer plans */}
      <section className="section offer" id="oferta">
        <div className="container">
          <div className="plans-head reveal">
            <h2>Escolha o seu plano — Edição Verão 2027</h2>
            <p>Acesso digital imediato pelo celular, tablet ou computador com garantia de 7 dias.</p>
          </div>
          <div className="plans-grid stagger">
            {PLANS.map((plan) => (
              <div key={plan.id} className={`oferta-card${plan.featured ? " featured" : ""}`}>
                {plan.badge && <div className="plan-badge">{plan.badge}</div>}
                <span className="plan-eyebrow">{plan.eyebrow}</span>
                <h3>{plan.name}</h3>
                <p className="plan-subtitle">{plan.subtitle}</p>
                <img
                  className="oferta-mockup"
                  src={plan.image}
                  alt={plan.imageAlt}
                  width={900}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
                <ul className="plan-list">
                  {plan.items.map((item) => (
                    <li key={item}>
                      <span className="vs-ck" aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="plan-footer">
                  <hr className="oferta-divider" />
                  <div className="oferta-de">Por apenas</div>
                  <div className="oferta-price">{plan.price}</div>
                  <div className="oferta-avista">{plan.priceNote}</div>
                  <a
                    href={plan.checkoutUrl}
                    rel="noopener"
                    className={plan.featured ? "btn btn-ambar btn-pulse" : "btn btn-green btn-pulse-green"}
                    onClick={(e) => handleCheckout(plan.checkoutUrl, e)}
                  >
                    {plan.ctaLabel}
                  </a>
                  <div className="oferta-validade">
                    PROMOÇÃO VÁLIDA ATÉ <span>{todayDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="oferta-email">📧 RECEBA SEU ACESSO NO E-MAIL</div>
        </div>
      </section>

      {/* 11. 7-day Guarantee */}
      <section className="section guarantee">
        <div className="container">
          <svg className="seal reveal-scale" viewBox="0 0 220 220" role="img" aria-label="Selo Risco Zero - Garantia de 7 dias">
            <defs>
              <linearGradient id="pv11SealGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#005e6b" />
                <stop offset="100%" stopColor="#003e47" />
              </linearGradient>
              <linearGradient id="pv11GoldRing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffe566" />
                <stop offset="50%" stopColor="#ffd200" />
                <stop offset="100%" stopColor="#d9a300" />
              </linearGradient>
            </defs>
            <circle cx="110" cy="110" r="104" fill="url(#pv11GoldRing)" />
            <circle cx="110" cy="110" r="93" fill="url(#pv11SealGrad)" />
            <circle cx="110" cy="110" r="83" fill="none" stroke="#ffd200" strokeWidth="2" strokeDasharray="6 4" />
            <text
              x="110"
              y="62"
              textAnchor="middle"
              fill="#ffd200"
              fontFamily="Poppins, sans-serif"
              fontSize="14"
              fontWeight="800"
              letterSpacing="2"
            >
              GARANTIA
            </text>
            <text
              x="110"
              y="124"
              textAnchor="middle"
              fill="#ffffff"
              fontFamily="Poppins, sans-serif"
              fontSize="68"
              fontWeight="900"
            >
              7
            </text>
            <text
              x="110"
              y="150"
              textAnchor="middle"
              fill="#ffd200"
              fontFamily="Poppins, sans-serif"
              fontSize="18"
              fontWeight="800"
              letterSpacing="2"
            >
              DIAS
            </text>
            <rect x="46" y="162" width="128" height="24" rx="12" fill="#20b254" />
            <text
              x="110"
              y="179"
              textAnchor="middle"
              fill="#ffffff"
              fontFamily="Poppins, sans-serif"
              fontSize="12"
              fontWeight="800"
              letterSpacing="1"
            >
              RISCO ZERO
            </text>
          </svg>
          <h3 className="reveal">SATISFAÇÃO GARANTIDA E RISCO ZERO!</h3>
          <p className="g-text reveal">
            Se você adquirir o material e por algum motivo não se sentir satisfeito, em até 7 dias corridos devolvemos
            100% do seu dinheiro.
          </p>
          <div className="g-pills stagger">
            <div className="g-pill">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>{" "}
              Compra 100% segura
            </div>
            <div className="g-pill">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M14.5 9.3c0-1-1-1.6-2.5-1.6s-2.5.6-2.5 1.8.9 1.5 2.5 1.8 2.5.8 2.5 1.9-1 1.7-2.5 1.7-2.5-.7-2.5-1.7M12 6.4v11.2" />
              </svg>{" "}
              Reembolso garantido
            </div>
            <div className="g-pill">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
              </svg>{" "}
              7 dias de garantia
            </div>
            <div className="g-pill">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.2l1-5.8L3.5 9.2l5.9-.9z" />
              </svg>{" "}
              Qualidade garantida
            </div>
          </div>
          <div className="g-contact reveal">
            Suporte por e-mail: <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          </div>
        </div>
      </section>

      {/* 12. FAQ + Footer */}
      <section className="section faq">
        <div className="container">
          <h2 className="reveal">Dúvidas Frequentes</h2>
          <div className="faq-wrap stagger">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.question} className={`faq-item${isOpen ? " open" : ""}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    {faq.question}
                    <span className="pm" aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                  <div className={`faq-a${isOpen ? " open" : ""}`}>
                    <div>{faq.answer}</div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="faq-cta reveal">
            <a href="#oferta" onClick={handleOfferScroll} className="btn btn-green btn-pulse-green">
              Quero minhas 100 receitas agora →
            </a>
            <div className="vagas">
              <span className="vagas-inner">
                Últimas <b>{spotsLeft}</b> vagas com desconto
              </span>
            </div>
          </div>
          <div className="site-footer">
            <p>© 2027 100 Bolos Sorvetes Artesanais™. Todos os direitos reservados.</p>
            <p className="footer-disclaimer">
              As imagens, fichas e relatos exibidos nesta página têm caráter ilustrativo. Os resultados variam conforme
              preparo, ingredientes, conservação e dedicação de cada pessoa.
            </p>
          </div>
        </div>
      </section>

      {/* Social-proof purchase toast */}
      <div className={`sp-toast${toastVisible ? " show" : ""}`} role="status" aria-live="polite">
        <span className="sp-ic">✓</span>
        <div className="sp-body">
          <span>
            <span className="sp-name">{toastName}</span> comprou o <strong>100 Bolos Sorvetes Artesanais™</strong>
          </span>
          <span className="sp-when">
            <span className="sp-dot" /> agora mesmo
          </span>
        </div>
      </div>
    </div>
  )
}
