export const BUSINESS = {
  slug: 'cantinho-do-acai-suzano',
  storageKey: 'cantinho_acai_cart_v1',
  name: 'Cantinho do Açaí',
  shortName: 'Cantinho do Açaí',
  neighborhood: 'Badra · Suzano - SP',
  tagline: 'Nota 5,0 no Google: açaí cremoso montado do seu jeito, tigelas caprichadas, sorvetes e adicionais fresquinhos.',
  heroImage: '/images/hero-cantinho.webp',
  heroAlt: 'Tigela de açaí cremoso com banana e granola do Cantinho do Açaí em Suzano',
  heroOverlay:
    'linear-gradient(100deg,rgba(20,12,26,0.93)_0%,rgba(20,12,26,0.74)_52%,rgba(20,12,26,0.42)_100%)',
  address: 'R. Benedito Salomé da Anunciação, 767 — Badra, Suzano - SP (CEP 08690-070)',
  mapsUrl:
    'https://www.google.com/maps/place/Cantinho+do+A%C3%A7a%C3%AD/@-23.4965853,-46.3296189,14z/data=!4m11!1m2!2m1!1sa%C3%A7a%C3%AD+lanchonete+Suzano+SP!3m7!1s0x94ce7bf0949eeb43:0x1b19bfb72242c8fa!8m2!3d-23.4965853!4d-46.3121094',
  hoursText: 'Terça a Domingo · 13h às 21h',
  openLabel: 'Aberto agora',
  closedLabel: 'Ter a Dom · 13h às 21h',
  rating: '5,0',
  ratingLabel: '5,0 no Google · Badra',
  // WhatsApp de demonstração (substituir por 5511945963622 na ativação oficial do Cantinho do Açaí)
  whatsapp: '5511977044976',
  primaryCta: { label: 'Monte seu Açaí', categoryId: 'acai' },
  secondaryCta: { label: 'Sorvetes & Bebidas', categoryId: 'sorvetes' },
  searchPlaceholder: 'Buscar açaí, tigela, barca, ninho, nutella, sorvete...',
  emptySearchHint: 'Tente buscar por açaí, tigela, copo, sorvete ou leite ninho.',
  footerSubtext: 'Terça a domingo das 13h às 21h no Badra — retirada e entrega em Suzano.',
  paymentSummary: 'Pix, Crédito, Débito e Dinheiro',
  orderTypes: [
    { id: 'retirada', label: 'Retirada' },
    { id: 'delivery', label: 'Entrega' },
    { id: 'mesa', label: 'No local' },
  ],
  payments: ['Pix', 'Crédito', 'Débito', 'Dinheiro'],
  highlights: [
    'Açaí no copo (300ml, 500ml, 700ml) e na tigela com cálculo automático de adicionais',
    'Sorvetes e sobremesas geladas de terça a domingo das 13h às 21h',
    'Pedido direto no WhatsApp com 0% de comissão para aplicativos',
  ],
  upgradeOffer: null,
  tutorialTitle: 'Como este cardápio faz o Cantinho do Açaí vender mais',
  tutorialSteps: [
    {
      id: 'maps',
      iconName: 'smartphone',
      badge: '1 · Link oficial no Google Maps (nota 5,0 ★)',
      title: 'Cliente escolhe tamanho e adicionais em 2 segundos',
      desc: 'Quem busca açaí no Badra já vê todas as opções de copo, tigela, frutas e adicionais sem precisar perguntar no WhatsApp.',
      tip: 'Funciona no Google Maps, Instagram e QR Code no balcão.',
    },
    {
      id: 'ticket',
      iconName: 'trending',
      badge: '2 · Adicionais que aumentam o valor de cada copo',
      title: 'Leite Ninho, Nutella, Morango e Paçoca somam sozinhos',
      desc: 'O cliente marca quantos extras quiser e já vê o valor atualizado na hora.',
      tip: 'Mais faturamento sem esforço no atendimento.',
    },
    {
      id: 'whatsapp',
      iconName: 'message',
      badge: '3 · Pedido mastigado direto no WhatsApp',
      title: 'Zero erro de montagem',
      desc: 'Chega pronto com tamanho, adicionais, retirada/entrega e pagamento.',
      sample: [
        '*NOVO PEDIDO - CANTINHO DO AÇAÍ*',
        '*Cliente:* Lucas · *Modalidade:* Entrega',
        '- 1x Açaí no Copo 500ml (R$ 22,00)',
        '   > Banana + Granola + Leite Ninho (+R$ 3,00)',
        '*Total:* R$ 25,00 · *Pagamento:* Pix',
      ].join('\n'),
    },
    {
      id: 'lucro',
      iconName: 'zap',
      badge: '4 · Zero comissão + atualização rápida',
      title: '100% do lucro fica com o Cantinho do Açaí',
      desc: 'Sem pagar taxas de aplicativo e com manutenção mensal inclusa.',
      tip: 'Teste agora montar um copo de açaí!',
    },
  ],
}

export const CATEGORIES = [
  { id: 'acai', name: 'Açaí & Tigelas', subtitle: 'Açaí cremoso montado na hora do jeito que você gosta' },
  { id: 'sorvetes', name: 'Sorvetes & Bebidas', subtitle: 'Taças geladas e bebidas para acompanhar' },
]

export const FEATURED_IDS = ['acai-copo-c', 'acai-tigela-c', 'acai-banana-c', 'sorvete-taca']
export const CROSS_SELL_DRINK_IDS = ['agua-cantinho']

const ACAI_GRATIS = {
  id: 'gratis',
  label: 'Acompanhamentos inclusos',
  hint: 'Grátis · Até 3',
  type: 'multi',
  defaults: [0, 1, 2],
  choices: ['Banana', 'Granola', 'Leite condensado', 'Paçoca'],
}

const ACAI_EXTRAS = {
  id: 'extras',
  label: 'Adicionais especiais',
  hint: 'Opcional · Pago',
  type: 'multi',
  defaults: [],
  choices: [
    { label: 'Leite Ninho', delta: 3 },
    { label: 'Morango fresco', delta: 4 },
    { label: 'Creme de Avelã (Nutella)', delta: 5 },
    { label: 'Ovomaltine', delta: 3.5 },
  ],
}

export const ITEMS = [
  {
    id: 'acai-copo-c',
    category: 'acai',
    name: 'Açaí no Copo (300ml, 500ml ou 700ml)',
    price: 16.0,
    tag: 'Mais pedido',
    image: '/images/acai-copo.webp',
    desc: 'Açaí cremoso servido no copo com até 3 acompanhamentos grátis.',
    options: [
      { id: 'tam', label: 'Tamanho', hint: 'Escolha 1', type: 'single', defaults: [1], choices: [{ label: '300ml', delta: 0 }, { label: '500ml', delta: 6 }, { label: '700ml', delta: 12 }] },
      ACAI_GRATIS,
      ACAI_EXTRAS,
    ],
  },
  {
    id: 'acai-tigela-c',
    category: 'acai',
    name: 'Açaí na Tigela Tradicional',
    price: 24.0,
    tag: 'Caprichado',
    image: '/images/acai-tigela.webp',
    desc: 'Tigela bem servida de açaí puro com banana, granola e complementos.',
    options: [ACAI_GRATIS, ACAI_EXTRAS],
  },
  {
    id: 'acai-banana-c',
    category: 'acai',
    name: 'Açaí Especial c/ Banana e Coco',
    price: 25.0,
    image: '/images/acai-banana.webp',
    desc: 'Tigela generosa com camadas de banana, granola crocante e coco ralado.',
    options: [ACAI_EXTRAS],
  },
  {
    id: 'sorvete-taca',
    category: 'sorvetes',
    name: 'Sorvete & Brownie Gelado',
    price: 18.0,
    image: '/images/brownie.webp',
    desc: 'Sorvete cremoso acompanhado de brownie e calda de chocolate.',
  },
  {
    id: 'agua-cantinho',
    category: 'sorvetes',
    name: 'Água Mineral 500ml',
    price: 4.0,
    image: '/images/agua.webp',
    desc: 'Geladinha com ou sem gás.',
  },
]

export function formatBRL(value) {
  return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function isOpenNow() {
  const now = new Date()
  if (now.getDay() === 1) return false
  const h = now.getHours()
  return h >= 13 && h < 21
}
