export const CHECKOUT = {
  basico: "https://pay.cakto.com.br/34av938_1575778",
  completo: "https://pay.cakto.com.br/36gxo5i_1592354",
  email: "contato@bolossorvetesartesanais.com.br",
} as const

export const IMAGES = {
  painSlice: "/assets/br/images/opt/pv9-prod-forma-caseira.webp",
  creatorPhoto: "/assets/br/images/opt/pv9-plano-completo-v2.webp",
  offerBasicoMockup: "/assets/br/images/opt/pv9-plano-basico.webp",
  offerCompletoMockup: "/assets/br/images/opt/pv9-plano-completo-v2.webp",
} as const

export type HeroSlide = {
  id: string
  indexLabel: string
  seriesLabel: string
  giantWord: string
  headline: string
  description: string
  meta: string
  ctaLabel: string
  image: string
  imageAlt: string
  cropClass: string
  bgStyle: string
  glowColor: string
  ringColor: string
  accentText: string
  ctaBg: string
  ctaText: string
  notes: { label: string; value: string }[]
}

export const HERO_SLIDES: HeroSlide[] = [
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
    image: "/assets/br/images/pv11-hero-dubai-plate.webp",
    imageAlt:
      "Bolo sorvete artesanal Dubai de pistache com camadas de cacau, crocante kataifi e ganache em prato preto fosco",
    cropClass: "object-[50%_52%] scale-[1.09]",
    bgStyle:
      "radial-gradient(ellipse 78% 72% at 50% 44%, #1f8a50 0%, #0d4b2b 48%, #052113 100%)",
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
    image: "/assets/br/images/pv11-hero-morango-plate.webp",
    imageAlt:
      "Bolo sorvete artesanal de morango com Ninho fatiado em camadas com calda brilhante em prato preto fosco",
    cropClass: "object-[50%_53%] scale-[1.08]",
    bgStyle:
      "radial-gradient(ellipse 78% 72% at 50% 44%, #a81c36 0%, #610d1e 48%, #28060e 100%)",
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
    image: "/assets/br/images/pv11-hero-maracuja-plate.webp",
    imageAlt:
      "Bolo sorvete artesanal de maracujá trufado com ganache e calda com sementes em prato preto fosco",
    cropClass: "object-[50%_52%] scale-[1.09]",
    bgStyle:
      "radial-gradient(ellipse 78% 72% at 50% 44%, #c9800c 0%, #6e4105 48%, #2e1902 100%)",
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
    image: "/assets/br/images/pv11-hero-redvelvet-plate.webp",
    imageAlt:
      "Bolo sorvete artesanal Red Velvet com framboesa em camadas sobre prato preto fosco",
    cropClass: "object-[50%_52%] scale-[1.08]",
    bgStyle:
      "radial-gradient(ellipse 78% 72% at 50% 44%, #8e1543 0%, #4d0a24 48%, #220410 100%)",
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

export type WppTestimonial = {
  initials: string
  name: string
  status: string
  photo: string
  photoAlt: string
  message: string
  time: string
  reply: string
  replyTime: string
}

export const WPP_TESTIMONIALS: WppTestimonial[] = [
  {
    initials: "CM",
    name: "Camila M.",
    status: "aluna • Edição Verão 2027",
    photo: "/assets/br/images/opt/pv9-prova-fatia-casa.webp",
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
    photo: "/assets/br/images/opt/pv9-prova-encomendas.webp",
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
    photo: "/assets/br/images/opt/pv11-bolo-morango-ninho.webp",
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
    photo: "/assets/br/images/opt/pv9-prova-festa.webp",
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
    photo: "/assets/br/images/opt/pv11-bolo-chocolate-doce-leite.webp",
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
    photo: "/assets/br/images/opt/pv11-bolo-limao-suspiro.webp",
    photoAlt: "Fatia de bolo sorvete de limão com suspiro",
    message:
      "O de Limão com Suspiro ficou leve, refrescante e lindo demais! Já imprimi minhas fichas favoritas.",
    time: "20:05",
    reply: "Perfeito para o verão! Ótimos preparos, Larissa.",
    replyTime: "20:08",
  },
]

export const RECIPE_CARDS = [
  {
    src: "/assets/br/images/opt/pv9-ficha-dubai-pistache-480.webp",
    alt: "Ficha ilustrada do Bolo Sorvete Dubai de Pistache",
    title: "Dubai de Pistache",
    subtitle: "camada crocante + creme nobre",
  },
  {
    src: "/assets/br/images/opt/pv9-ficha-red-velvet-v2-480.webp",
    alt: "Ficha ilustrada do Bolo Sorvete Red Velvet Framboesa",
    title: "Red Velvet Framboesa",
    subtitle: "massa macia + calda rubi",
  },
  {
    src: "/assets/br/images/opt/pv9-ficha-morango-ninho-480.webp",
    alt: "Ficha ilustrada do Bolo Sorvete de Morango com Ninho",
    title: "Morango com Ninho",
    subtitle: "o campeão das encomendas",
  },
  {
    src: "/assets/br/images/opt/pv9-ficha-choc-doce-leite-480.webp",
    alt: "Ficha ilustrada do Bolo Sorvete de Chocolate com Doce de Leite",
    title: "Chocolate e Doce de Leite",
    subtitle: "cremoso e intenso",
  },
  {
    src: "/assets/br/images/opt/pv9-ficha-maracuja-trufado-480.webp",
    alt: "Ficha ilustrada do Bolo Sorvete de Maracujá Trufado",
    title: "Maracujá Trufado",
    subtitle: "azedinho com ganache",
  },
  {
    src: "/assets/br/images/opt/pv9-ficha-limao-suspiro-480.webp",
    alt: "Ficha ilustrada do Bolo Sorvete de Limão com Suspiro",
    title: "Limão com Suspiro",
    subtitle: "refrescante de verão",
  },
]

export type RecipeCategory = {
  icon: "sparkles" | "heart" | "sun" | "gift"
  title: string
  recipes: { image: string; alt: string; name: string; yield: string; temp: string }[]
}

export const RECIPE_CATEGORIES: RecipeCategory[] = [
  {
    icon: "sparkles",
    title: "Linha Dubai e Crocantes",
    recipes: [
      {
        image: "/assets/br/images/opt/pv9-prod-fatia-dubai.webp",
        alt: "Fatia de Bolo Sorvete Dubai de Pistache",
        name: "Bolo Sorvete Dubai de Pistache",
        yield: "12–14 fatias",
        temp: "−18 °C",
      },
      {
        image: "/assets/br/images/opt/pv9-prod-caixa-kraft.webp",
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
        image: "/assets/br/images/opt/pv11-bolo-morango-ninho.webp",
        alt: "Fatia de Bolo Sorvete de Morango com Ninho",
        name: "Morango com Ninho Cremoso",
        yield: "12–14 fatias",
        temp: "−18 °C",
      },
      {
        image: "/assets/br/images/opt/pv11-bolo-chocolate-doce-leite.webp",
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
        image: "/assets/br/images/opt/pv11-bolo-maracuja-trufado.webp",
        alt: "Fatia de Bolo Sorvete de Maracujá Trufado",
        name: "Maracujá Trufado Gourmet",
        yield: "12–14 fatias",
        temp: "−18 °C",
      },
      {
        image: "/assets/br/images/opt/pv11-bolo-limao-suspiro.webp",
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
        image: "/assets/br/images/opt/pv9-prod-vitrine-festa.webp",
        alt: "Bolo sorvete artesanal inteiro para festa",
        name: "Bolo Sorvete de Festa",
        yield: "14–16 fatias",
        temp: "−18 °C",
      },
      {
        image: "/assets/br/images/opt/pv9-prod-caixa-acetato.webp",
        alt: "Bolo sorvete embalado em caixa de acetato transparente",
        name: "Edição Vitrine em Acetato",
        yield: "12 fatias",
        temp: "−18 °C",
      },
    ],
  },
]

export const BONUSES = [
  {
    image: "/assets/br/images/opt/pv9-bonus-recheios.webp",
    name: "50 Recheios e Crocantes Gelados™",
    fromPrice: "R$ 27",
  },
  {
    image: "/assets/br/images/opt/pv9-bonus-coberturas.webp",
    name: "30 Coberturas e Caldas Artesanais™",
    fromPrice: "R$ 27",
  },
  {
    image: "/assets/br/images/opt/pv9-bonus-precificacao.webp",
    name: "Kit de Precificação e Vendas™",
    fromPrice: "R$ 19",
  },
  {
    image: "/assets/br/images/opt/pv11-bonus-embalagens.webp",
    name: "Guia de Embalagens e Delivery™",
    fromPrice: "R$ 17",
  },
  {
    image: "/assets/br/images/opt/pv11-bonus-conservacao.webp",
    name: "Manual de Conservação e Corte Perfeito™",
    fromPrice: "R$ 10",
  },
]

export const FB_POSTS = [
  {
    initials: "MS",
    name: "Mariana Souza",
    time: "há 2 dias",
    text: "As fichas ilustradas são lindas! Testei o Dubai de Pistache e o Red Velvet no mesmo sábado, ficaram super firmes e cremosos.",
    photo: "/assets/br/images/opt/pv9-prova-fatia-casa.webp",
    photoAlt: "Fatia de bolo sorvete feita por Mariana",
    likes: "48 curtidas",
  },
  {
    initials: "CL",
    name: "Carla Lima",
    time: "há 4 dias",
    text: "O guia de embalagens salvou minhas entregas no calor. Tudo chegou intacto e com cara de vitrine de confeitaria!",
    photo: "/assets/br/images/opt/pv9-prova-encomendas.webp",
    photoAlt: "Encomendas de bolos sorvetes embaladas",
    likes: "63 curtidas",
  },
  {
    initials: "AG",
    name: "Aline Gomes",
    time: "há 5 dias",
    text: "Fiz para o aniversário da minha mãe e foi o centro da mesa. Seguindo a temperatura certa não cristalizou nada.",
    photo: "/assets/br/images/opt/pv9-prova-festa.webp",
    photoAlt: "Bolo sorvete artesanal em mesa de festa",
    likes: "51 curtidas",
  },
  {
    initials: "BF",
    name: "Beatriz Ferreira",
    time: "há 1 semana",
    text: "Amei a opção de fazer potes individuais também! Muito prático para quem está começando aos poucos na cozinha.",
    photo: "/assets/br/images/opt/pv9-prod-pote-individual.webp",
    photoAlt: "Bolo sorvete no pote individual",
    likes: "39 curtidas",
  },
  {
    initials: "DT",
    name: "Daniela Torres",
    time: "há 1 semana",
    text: "Não precisei comprar forma cara nem sorveteira. Usei a forma que já tinha em casa e o resultado ficou impecável!",
    photo: "/assets/br/images/opt/pv9-prod-forma-caseira.webp",
    photoAlt: "Bolo sorvete feito em forma caseira",
    likes: "44 curtidas",
  },
]

export type Plan = {
  id: string
  featured?: boolean
  badge?: string
  eyebrow: string
  name: string
  subtitle: string
  image: string
  imageAlt: string
  items: string[]
  price: string
  priceNote: string
  ctaLabel: string
  checkoutUrl: string
}

export const PLANS: Plan[] = [
  {
    id: "basico",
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
    checkoutUrl: CHECKOUT.basico,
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
    checkoutUrl: CHECKOUT.completo,
  },
]

export const FAQ_ITEMS = [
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

export const BUYER_NAMES =
  "Ana.Maria.Carla.Juliana.Fernanda.Camila.Patrícia.Mariana.Roberta.Beatriz.Larissa.Aline.Vanessa.Sandra.Cláudia.Daniela.Renata.Letícia.Adriana.Simone.Tatiane.Priscila.Débora.rafaela.Bruno.Lucas.Thiago.Rodrigo"
    .split(".")
    .map((name) => name.charAt(0).toUpperCase() + name.slice(1))

export const BUYER_INITIALS = [
  "S.",
  "M.",
  "O.",
  "L.",
  "C.",
  "A.",
  "R.",
  "P.",
  "F.",
  "G.",
  "B.",
  "T.",
  "N.",
  "D.",
]

export const HERO_ROTATION_MS = 2000
