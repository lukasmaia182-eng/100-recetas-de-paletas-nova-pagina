export type Pv9ImageSource = {
  src: string
  srcSet: string
  width: number
  height: number
}

export const imageSource = (src: string, width: number, height: number): Pv9ImageSource => ({
  src,
  srcSet: `${src.replace(/\.webp$/, "-480.webp")} 480w, ${src} ${width}w`,
  width,
  height,
})

export type ProductShowcase = {
  label: string
  title: string
  description: string
  image: Pv9ImageSource
  alt: string
}

export const PRODUCT_SHOWCASE: ProductShowcase[] = [
  {
    label: "Gourmet Viral · Camada Crocante",
    title: "Bolo Sorvete Dubai de Pistache",
    description:
      "Massa úmida de chocolate, sorvete de pistache, recheio crocante de kataifi e ganache meio amarga.",
    image: imageSource("/images/opt/pv9-prod-fatia-dubai.webp", 900, 672),
    alt: "Duas fatias de bolo sorvete Dubai de pistache com massa de chocolate, creme de pistache, kataifi crocante e ganache brilhante",
  },
  {
    label: "Presentes · Caixa de Acetato",
    title: "Bolo Inteiro com Laço de Cetim",
    description:
      "Apresentação transparente e sofisticada para aniversários, datas especiais e encomendas de alto valor.",
    image: imageSource("/images/opt/pv9-prod-caixa-acetato.webp", 900, 672),
    alt: "Bolo sorvete artesanal inteiro de pistache com morangos e ganache embalado em caixa de acetato transparente com laço vermelho",
  },
  {
    label: "Delivery · Caixa Kraft com Visor",
    title: "Kit Degustação com 4 Fatias",
    description:
      "Monte caixas sortidas de pistache, morango, chocolate e maracujá para aumentar o valor médio por pedido.",
    image: imageSource("/images/opt/pv9-prod-caixa-kraft.webp", 900, 672),
    alt: "Caixa kraft aberta com visor exibindo quatro fatias de bolo sorvete artesanal: pistache, morango, chocolate com doce de leite e maracujá",
  },
  {
    label: "Pronta-entrega · Individual",
    title: "Fatias em Estojo Acrílico",
    description:
      "Embalagem individual firme que preserva o corte perfeito e destaca cada camada na geladeira ou vitrine.",
    image: imageSource("/images/opt/pv9-prod-pote-individual.webp", 900, 672),
    alt: "Três fatias de bolo sorvete embaladas individualmente em caixas rígidas de acrílico transparente amarradas com barbante rústico",
  },
  {
    label: "Vitrine e Cafeterias · Exposição",
    title: "Coleção de Bolos de Vitrine",
    description:
      "Acabamentos de confeitaria que chamam atenção de longe: red velvet, pistache, limão maçaricado e frutas.",
    image: imageSource("/images/opt/pv9-prod-vitrine-festa.webp", 900, 672),
    alt: "Vitrine de confeitaria exibindo quatro bolos sorvetes inteiros artesanais de pistache, red velvet, limão com merengue e morango",
  },
  {
    label: "Produção Caseira · Corte Firme",
    title: "Camadas Perfeitas em Casa",
    description:
      "Feito em forma comum de fundo removível, com textura cremosa que fatia bonito sem esfarelar.",
    image: imageSource("/images/opt/pv9-prod-forma-caseira.webp", 900, 672),
    alt: "Mãos servindo uma fatia perfeita de bolo sorvete caseiro em camadas ao lado da forma de fundo removível",
  },
]

export type SheetSample = {
  title: string
  image: Pv9ImageSource
}

export const SHEET_SAMPLES_A: SheetSample[] = [
  {
    title: "Receita 091: Bolo Sorvete Dubai de Pistache",
    image: imageSource("/images/opt/pv9-ficha-dubai-pistache.webp", 900, 1272),
  },
  {
    title: "Receita 001: Bolo Sorvete Morango com Ninho",
    image: imageSource("/images/opt/pv9-ficha-morango-ninho.webp", 896, 1200),
  },
  {
    title: "Receita 015: Bolo Sorvete Chocolate com Doce de Leite",
    image: imageSource("/images/opt/pv9-ficha-choc-doce-leite.webp", 896, 1200),
  },
]

export const SHEET_SAMPLES_B: SheetSample[] = [
  {
    title: "Receita 032: Bolo Sorvete Maracujá Trufado",
    image: imageSource("/images/opt/pv9-ficha-maracuja-trufado.webp", 896, 1200),
  },
  {
    title: "Receita 058: Bolo Sorvete Red Velvet Framboesa",
    image: imageSource("/images/opt/pv9-ficha-red-velvet.webp", 896, 1200),
  },
  {
    title: "Receita 074: Bolo Sorvete Limão com Suspiro",
    image: imageSource("/images/opt/pv9-ficha-limao-suspiro.webp", 896, 1200),
  },
]

export const FAQ_ITEMS = [
  {
    question: "Preciso ter sorveteira ou máquina profissional?",
    answer:
      "Não. Todas as receitas foram pensadas para produção doméstica e pequenas cozinhas, usando batedeira comum ou liquidificador e formas de fundo removível.",
  },
  {
    question: "O bolo fica duro igual pedra depois de congelar?",
    answer:
      "Não. As fichas trazem proporções equilibradas entre massa macia, sorvete cremoso e recheios compatíveis com −18 °C, além de dicas de corte para fatiar com facilidade.",
  },
  {
    question: "O material serve para quem está começando do zero?",
    answer:
      "Sim. Cada receita apresenta ingredientes separados por camada (massa, sorvete, recheio e cobertura), passo a passo numerado de 1 a 6 e dica prática de apresentação.",
  },
  {
    question: "Como recebo o material após a compra?",
    answer:
      "O produto é 100% digital. Assim que o pagamento for confirmado, você recebe o acesso para ler o PDF no celular, tablet ou computador.",
  },
  {
    question: "Posso imprimir as fichas de receita?",
    answer:
      "Sim. As páginas foram diagramadas em formato A4 vertical, com uma receita ilustrada por folha. Você pode imprimir tudo ou apenas os sabores que vai produzir.",
  },
  {
    question: "O guia garante lucro ou vendas?",
    answer:
      "Não existe garantia de faturamento. Os resultados dependem da sua produção, ingredientes locais, precificação e divulgação. O material entrega as receitas, técnicas e ferramentas de apoio.",
  },
  {
    question: "Como funciona a garantia de 30 dias?",
    answer:
      "Você pode avaliar o material com tranquilidade. Se não fizer sentido para você, basta solicitar o reembolso em até 30 dias pelos canais informados na compra.",
  },
]
