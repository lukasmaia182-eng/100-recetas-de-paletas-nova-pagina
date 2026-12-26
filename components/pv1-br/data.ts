export const CHECKOUT_LINKS = {
  basico: "https://pay.cakto.com.br/m4f7cwc_1034537",
  completo: "https://pay.cakto.com.br/waoe895",
} as const

export type ProductCard = {
  image: string
  srcSet: string
  alt: string
  label: string
  title: string
  description: string
}

export const PRODUCT_CAROUSEL: ProductCard[] = [
  {
    "image": "/images/opt/pv1-prod-caixa-preta.webp",
    "srcSet": "/images/opt/pv1-prod-caixa-preta-480.webp 480w, /images/opt/pv1-prod-caixa-preta.webp 900w",
    "alt": "Picolés gourmet banhados no chocolate com pistache, morango, doce de leite e confeitos organizados em caixas pretas presenteáveis com laço",
    "label": "Presentes · Caixa preta de luxo",
    "title": "Kit Presenteável com Laço",
    "description": "Picolés gourmet banhados no chocolate em caixas pretas rígidas com fita de cetim para datas especiais."
  },
  {
    "image": "/images/opt/pv1-prod-paleta-cortada.webp",
    "srcSet": "/images/opt/pv1-prod-paleta-cortada-480.webp 480w, /images/opt/pv1-prod-paleta-cortada.webp 900w",
    "alt": "Três picolés recheados artesanais abertos mostrando recheios cremosos de doce de leite, cream cheese e leite",
    "label": "Recheio cremoso · Modelo em corte",
    "title": "Paletas Recheadas Artesanais",
    "description": "Chocolate com doce de leite, morango com cream cheese e maracujá cremoso com visual irresistível."
  },
  {
    "image": "/images/opt/pv1-prod-saquinho-individual.webp",
    "srcSet": "/images/opt/pv1-prod-saquinho-individual-480.webp 480w, /images/opt/pv1-prod-saquinho-individual.webp 900w",
    "alt": "Cinco picolés recheados embalados individualmente em saquinhos transparentes com laço de barbante e tag kraft",
    "label": "Pronta-entrega · Individual",
    "title": "Saquinho Transparente com Tag",
    "description": "Embalagem econômica e charmosa com celofane, barbante rústico e tag kraft para vender por unidade."
  },
  {
    "image": "/images/opt/pv1-prod-caixa-kraft-delivery.webp",
    "srcSet": "/images/opt/pv1-prod-caixa-kraft-delivery-480.webp 480w, /images/opt/pv1-prod-caixa-kraft-delivery.webp 900w",
    "alt": "Caixa kraft com visor transparente aberta exibindo quatro picolés gourmet de chocolate, morango, maracujá e pistache",
    "label": "Delivery · Caixa kraft com visor",
    "title": "Combo Kraft para Encomendas",
    "description": "Caixa de 4 unidades com janela transparente para encantar no delivery e aumentar o pedido médio."
  },
  {
    "image": "/images/opt/pv1-prod-acrilico-gourmet.webp",
    "srcSet": "/images/opt/pv1-prod-acrilico-gourmet-480.webp 480w, /images/opt/pv1-prod-acrilico-gourmet.webp 900w",
    "alt": "Quatro picolés gourmet banhados em chocolate, chocolate branco com morango, pistache e frutas vermelhas dentro de estojos transparentes de acrílico",
    "label": "Vitrine premium · Estojo acrílico",
    "title": "Linha Gourmet em Acrílico",
    "description": "Apresentação individual rígida que protege a casquinha e destaca o acabamento em vitrines."
  },
  {
    "image": "/images/opt/pv1-prod-vitrine-eventos.webp",
    "srcSet": "/images/opt/pv1-prod-vitrine-eventos-480.webp 480w, /images/opt/pv1-prod-vitrine-eventos.webp 900w",
    "alt": "Caixa térmica branca aberta com gelo e fileiras coloridas de picolés artesanais em evento ao ar livre",
    "label": "Eventos e feiras · Exposição",
    "title": "Caixa Térmica de Vitrine",
    "description": "Cores e texturas variadas sobre gelo triturado prontas para atrair olhares em festas, feiras e praia."
  }
]

export type RecipeCard = {
  image: string
  srcSet: string
  caption: string
}

export const RECIPE_CAROUSELS: { label: string; direction: "left" | "right"; items: RecipeCard[] }[] = [
  {
    label: "Receitas ilustradas de chocolate, banana, abacaxi com coco, goiaba e morango com avelã",
    direction: "right",
    items: [
      {
        "image": "/images/opt/picol-s-de-chocolate-com-doce-de-leite-bed76677.webp",
        "srcSet": "/images/opt/picol-s-de-chocolate-com-doce-de-leite-bed76677-480.webp 480w, /images/opt/picol-s-de-chocolate-com-doce-de-leite-bed76677.webp 900w",
        "caption": "Receita 001: Chocolate com doce de leite"
      },
      {
        "image": "/images/opt/picol-s-de-banana-com-doce-de-leite-2-c79c673e.webp",
        "srcSet": "/images/opt/picol-s-de-banana-com-doce-de-leite-2-c79c673e-480.webp 480w, /images/opt/picol-s-de-banana-com-doce-de-leite-2-c79c673e.webp 900w",
        "caption": "Receita 011: Banana com doce de leite"
      },
      {
        "image": "/images/opt/picol-s-recheados-de-abacaxi-e-coco-5-099e35ce.webp",
        "srcSet": "/images/opt/picol-s-recheados-de-abacaxi-e-coco-5-099e35ce-480.webp 480w, /images/opt/picol-s-recheados-de-abacaxi-e-coco-5-099e35ce.webp 900w",
        "caption": "Receita 013: Abacaxi com coco cremoso"
      },
      {
        "image": "/images/opt/picol-s-de-goiaba-recheados-com-cream-cheese-1-7641d911.webp",
        "srcSet": "/images/opt/picol-s-de-goiaba-recheados-com-cream-cheese-1-7641d911-480.webp 480w, /images/opt/picol-s-de-goiaba-recheados-com-cream-cheese-1-7641d911.webp 900w",
        "caption": "Receita 014: Goiaba com creme de queijo"
      },
      {
        "image": "/images/opt/picol-s-de-morango-recheados-com-avel-6-053c3a1a.webp",
        "srcSet": "/images/opt/picol-s-de-morango-recheados-com-avel-6-053c3a1a-480.webp 480w, /images/opt/picol-s-de-morango-recheados-com-avel-6-053c3a1a.webp 900w",
        "caption": "Receita 015: Morango com creme de avelã"
      }
    ],
  },
  {
    label: "Receitas ilustradas de uva, limão, framboesa, pêssego e maracujá",
    direction: "left",
    items: [
      {
        "image": "/images/opt/picol-s-de-chocolate-com-doce-de-leite-bed76677.webp",
        "srcSet": "/images/opt/picol-s-de-chocolate-com-doce-de-leite-bed76677-480.webp 480w, /images/opt/picol-s-de-chocolate-com-doce-de-leite-bed76677.webp 900w",
        "caption": "Receita 001: Chocolate com doce de leite"
      },
      {
        "image": "/images/opt/picol-s-de-banana-com-doce-de-leite-2-c79c673e.webp",
        "srcSet": "/images/opt/picol-s-de-banana-com-doce-de-leite-2-c79c673e-480.webp 480w, /images/opt/picol-s-de-banana-com-doce-de-leite-2-c79c673e.webp 900w",
        "caption": "Receita 011: Banana com doce de leite"
      },
      {
        "image": "/images/opt/picol-s-recheados-de-abacaxi-e-coco-5-099e35ce.webp",
        "srcSet": "/images/opt/picol-s-recheados-de-abacaxi-e-coco-5-099e35ce-480.webp 480w, /images/opt/picol-s-recheados-de-abacaxi-e-coco-5-099e35ce.webp 900w",
        "caption": "Receita 013: Abacaxi com coco cremoso"
      },
      {
        "image": "/images/opt/picol-s-de-goiaba-recheados-com-cream-cheese-1-7641d911.webp",
        "srcSet": "/images/opt/picol-s-de-goiaba-recheados-com-cream-cheese-1-7641d911-480.webp 480w, /images/opt/picol-s-de-goiaba-recheados-com-cream-cheese-1-7641d911.webp 900w",
        "caption": "Receita 014: Goiaba com creme de queijo"
      },
      {
        "image": "/images/opt/picol-s-de-morango-recheados-com-avel-6-053c3a1a.webp",
        "srcSet": "/images/opt/picol-s-de-morango-recheados-com-avel-6-053c3a1a-480.webp 480w, /images/opt/picol-s-de-morango-recheados-com-avel-6-053c3a1a.webp 900w",
        "caption": "Receita 015: Morango com creme de avelã"
      }
    ],
  },
]

export type FaqItem = {
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    "question": "Preciso ter máquina profissional para produzir?",
    "answer": "Não. As receitas foram organizadas para produção doméstica e pequenas cozinhas, usando formas comuns e etapas claras de congelamento."
  },
  {
    "question": "O material serve para iniciantes?",
    "answer": "Sim. Cada ficha mostra os ingredientes da base e do recheio, o passo a passo numerado de 1 a 5, dica de textura e apresentação final."
  },
  {
    "question": "Como recebo o material após a compra?",
    "answer": "O produto é 100% digital. Assim que o pagamento for confirmado, você recebe o acesso para ler o PDF no celular, tablet ou computador."
  },
  {
    "question": "Posso imprimir as receitas?",
    "answer": "Sim. As pranchas foram planejadas em formato A4 vertical, uma receita por página. Você pode imprimir tudo ou apenas os sabores que vai produzir."
  },
  {
    "question": "Os recheios ficam duros depois de congelar?",
    "answer": "As fichas trazem combinações de recheios pensadas para o congelamento e orientações práticas para manter a textura cremosa no centro do picolé."
  },
  {
    "question": "O guia garante lucro ou vendas?",
    "answer": "Não existe garantia de faturamento. Os resultados dependem da sua produção, ingredientes locais, precificação e divulgação. O material entrega as receitas e orientações."
  },
  {
    "question": "Como funciona a garantia de 30 dias?",
    "answer": "Você pode avaliar o material com tranquilidade. Se não fizer sentido para você, basta solicitar o reembolso em até 30 dias pelos canais informados na compra."
  }
]
