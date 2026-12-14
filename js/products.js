/**
 * OXY MOVE — Catálogo
 * ------------------------------------------------------------
 * Estrutura de cada produto (pronta para futura integração com
 * estoque / painel administrativo — basta trocar este arquivo por
 * uma chamada de API que devolva o mesmo formato):
 *
 *  id          identificador único (usado na URL: #p-<id>)
 *  name        nome
 *  category    id da categoria (ver CATEGORIES)
 *  description texto curto
 *  fabric      tecido/composição ('' = ainda não informado)
 *  price       preço cheio (cartão)
 *  pixPrice    preço à vista / PIX
 *  promo       opcional { price, pixPrice } — preço promocional
 *  sizes       lista de tamanhos; ['Único'] para tamanho único
 *  colors      [{ name, hex, images: [nome-base] }] — vazio = cores sob consulta
 *  isNew       etiqueta "Lançamento"
 *  sold        vendas (para "Mais vendidos"; 0 = sem dado ainda)
 *  addedAt     data de entrada (ordenação "Novidades")
 *  stock       null = estoque não controlado; ou { 'Cor|Tam': qtd }
 */
export const CATEGORIES = [
  { id: 'black', name: 'Black', image: 'produtos/black-short-duplo-preto' },
  { id: 'conjuntos', name: 'Conjuntos', image: 'produtos/conjunto-legging-cinza-1' },
  { id: 'vestidos', name: 'Vestidos', image: 'produtos/vestido-gola-1' },
  { id: 'macacoes', name: 'Macacões e macaquinhos', image: null },
  { id: 'flare', name: 'Flare', image: 'produtos/macacao-flare-nude-1' },
  { id: 'blusas', name: 'Blusas e regatas', image: 'produtos/regata-decote-quadrado-1' },
  { id: 'bodies', name: 'Bodies', image: 'produtos/body-vinho-1' },
  { id: 'casacos', name: 'Casacos', image: null },
];

const SZ = ['P', 'M', 'G', 'GG'];

/* ---------- REGATAS (reposição Elleve, 29/11/2026) ----------
 * Tamanhos: P (32-36), M (36-40), G (42-46).
 * stock: só as combinações listadas existem; o resto fica indisponível.
 * Para dar baixa numa venda, diminua o número da cor/tamanho.
 */
const RSZ = ['P', 'M', 'G'];
const COR = {
  'Vermelho Pimenta': '#A8232B', 'Vermelho': '#C8202E', 'Preto': '#1D1F24', 'Lilás': '#B9A6D6',
  'Azul claro': '#A9CBEA', 'Azul Marinho': '#1F2A4D', 'Azul Ciano': '#3FB6D3', 'Marrom Melaço': '#5A3328',
  'Capuccino': '#A88068', 'Coral': '#F07467', 'Marfim': '#F1EAD3', 'Rosa Candy': '#F4B6C8',
  'Verde Militar': '#5B6B4A', 'Cinza Chumbo': '#4A4D52', 'Amarelo manteiga': '#F3E7A6', 'Amarelo': '#F2C94C',
  'Nude': '#D9B79A',
};
/** Monta cores e estoque a partir da lista { 'Cor|Tam': qtd } */
function regata(base, nFotos, qtd) {
  const ordem = Array.isArray(nFotos) ? nFotos : Array.from({ length: nFotos }, (_, i) => i + 1);
  const fotos = ordem.map((n) => `${base}-${n}`);
  const nomes = [...new Set(Object.keys(qtd).map((k) => k.split('|')[0]))];
  const stock = {};
  nomes.forEach((c) => RSZ.forEach((t) => { stock[`${c}|${t}`] = qtd[`${c}|${t}`] || 0; }));
  return { colors: nomes.map((name) => ({ name, hex: COR[name], images: fotos })), stock };
}
const RG = { category: 'blusas', fabric: '', sizes: RSZ, isNew: true, sold: 0, addedAt: '2026-11-29' };
const MEDIDAS = ' Tamanhos: P (32-36), M (36-40) e G (42-46).';

/* ---------- VESTIDOS (lote nov/2026) — tamanho único ----------
 * stock: quantidade de cada cor. Para dar baixa numa venda, diminua o número.
 */
const VCOR = { 'Preto': '#1D1F24', 'Vermelho': '#B3202B', 'Marrom': '#5A3328', 'Azul marinho': '#1F2A4D',
  'Off': '#F2EEE4', 'Rosa bebê': '#EFC7CC', 'Chocolate': '#3D2219',
  'Azul': '#5B93A8', 'Rosa': '#E8A5B8', 'Chumbo': '#4A4D52', 'Terra cota': '#C0603F',
  'Capuccino': '#A88068', 'Lilás': '#B9A6D6', 'Coral': '#F07467' };
function vestido(fotos, qtd) {
  const stock = {};
  Object.entries(qtd).forEach(([c, n]) => { stock[`${c}|Único`] = n; });
  return { colors: Object.keys(qtd).map((name) => ({ name, hex: VCOR[name], images: fotos })), stock };
}
const VS = { category: 'vestidos', fabric: '', sizes: ['Único'], price: 145, pixPrice: 132, isNew: true, sold: 0, addedAt: '2026-11-29' };
const VESTIDOS = [
  {
    ...VS, id: 'vestido-alca', name: 'Vestido de Alça',
    description: 'Vestido longo de alças largas, corpo ajustado e saia ampla com recorte em V na cintura. Tamanho único.',
    ...vestido(['vestido-alca-1', 'vestido-alca-2'], { 'Vermelho': 2, 'Marrom': 2, 'Preto': 1, 'Off': 1 }),
    video: 'story-vestido-alca',
  },
  {
    ...VS, id: 'vestido-gola', name: 'Vestido de Gola',
    description: 'Vestido longo de gola alta com cava americana, corpo ajustado e saia franzida. Tamanho único.',
    ...vestido(['vestido-gola-1'], { 'Marrom': 3, 'Capuccino': 3, 'Vermelho': 2, 'Preto': 1, 'Off': 1 }),
  },
  {
    ...VS, id: 'vestido-decote-costas', name: 'Vestido Decote nas Costas',
    description: 'Vestido longo de gola alta com abertura vazada nas costas e saia franzida. Tamanho único.',
    ...vestido(['vestido-decote-costas-1'], { 'Preto': 2, 'Vermelho': 2, 'Off': 1, 'Rosa bebê': 1, 'Capuccino': 1 }),
  },
  {
    ...VS, id: 'vestido-regata', name: 'Vestido Regata',
    description: 'Vestido longo de alças largas tipo regata, corpo ajustado e saia franzida com recorte em V na cintura. Tamanho único.',
    addedAt: '2026-12-11',
    colors: [
      { name: 'Azul', hex: VCOR['Azul'], images: ['vestido-azul-1', 'vestido-azul-2', 'vestido-azul-3'] },
      { name: 'Coral', hex: VCOR['Coral'], images: ['vestido-azul-1', 'vestido-azul-2', 'vestido-azul-3'] },
      { name: 'Vermelho', hex: VCOR['Vermelho'], images: ['vestido-vermelho-1', 'vestido-vermelho-2', 'vestido-vermelho-3'] },
      { name: 'Lilás', hex: VCOR['Lilás'], images: ['vestido-lilas-1', 'vestido-lilas-2'] },
      { name: 'Chumbo', hex: VCOR['Chumbo'], images: ['vestido-azul-1', 'vestido-azul-2', 'vestido-azul-3'] },
    ],
    stock: { 'Azul|Único': 1, 'Coral|Único': 2, 'Vermelho|Único': 1, 'Lilás|Único': 1, 'Chumbo|Único': 1 },
  },
  {
    ...VS, id: 'vestido-sem-alca', name: 'Vestido Sem Alça',
    description: 'Vestido longo tomara que caia, corpo ajustado e saia franzida. Tamanho único.',
    addedAt: '2026-12-13',
    ...vestido(['vestido-sem-alca-1', 'vestido-sem-alca-2', 'vestido-sem-alca-3'], { 'Azul marinho': 2, 'Vermelho': 1 }),
  },
];

const REGATAS = [
  {
    ...RG, id: 'regata-decote-v', name: 'Regata Decote em V',
    description: 'Regata frente única com decote em V transpassado e amarração no pescoço com ponteiras metálicas.' + MEDIDAS,
    price: 55, pixPrice: 50,
    ...regata('regata-decote-v', 5, {
      'Preto|P': 1, 'Marrom Melaço|P': 1, 'Coral|M': 1, 'Azul Marinho|M': 1,
      'Coral|G': 1, 'Vermelho Pimenta|G': 2, 'Azul Marinho|G': 1, 'Cinza Chumbo|G': 1,
    }),
  },
  {
    ...RG, id: 'regata-halter', name: 'Regata Halter',
    description: 'Regata com alça única em volta do pescoço e costas livres. Caimento ajustado.' + MEDIDAS,
    price: 55, pixPrice: 50,
    ...regata('regata-halter', 2, {
      'Azul claro|P': 2, 'Marfim|P': 2, 'Rosa Candy|P': 1, 'Verde Militar|P': 1,
      'Azul claro|M': 2, 'Lilás|M': 1, 'Azul Ciano|M': 1, 'Rosa Candy|M': 1, 'Amarelo|M': 1,
      'Marfim|G': 1, 'Azul Marinho|G': 1,
    }),
  },
  {
    ...RG, id: 'regata-alcinha-dupla', name: 'Regata Alcinha Dupla',
    description: 'Regata de alças finas duplas que se cruzam nas costas, com franzido lateral. Peça sob encomenda: chame no WhatsApp para combinar cor, tamanho e prazo.' + MEDIDAS,
    price: 55, pixPrice: 50,
    ...regata('regata-alcinha-dupla', 3, { 'Marrom Melaço|M': 0, 'Azul claro|M': 0 }),
    stock: null, onOrder: true,
  },
  {
    ...RG, id: 'regata-basica', name: 'Regata Básica',
    description: 'Regata básica de gola alta e cava americana. Coringa para o treino e para o dia a dia.' + MEDIDAS,
    price: 65, pixPrice: 60,
    ...regata('regata-basica', 4, {
      'Rosa Candy|M': 2, 'Preto|M': 1, 'Cinza Chumbo|M': 2, 'Lilás|M': 2,
      'Azul Marinho|G': 2, 'Nude|G': 2,
    }),
  },
  {
    ...RG, id: 'regata-alca-larga', name: 'Regata Decote Alça Larga',
    description: 'Regata de alças largas com decote quadrado. Ajustada ao corpo.' + MEDIDAS,
    price: 55, pixPrice: 50,
    ...regata('regata-alca-larga', 2, {
      'Nude|M': 3, 'Marrom Melaço|M': 3, 'Rosa Candy|M': 2, 'Verde Militar|M': 1,
      'Nude|G': 2, 'Marrom Melaço|G': 1,
    }),
  },
  {
    ...RG, id: 'regata-decote-quadrado', name: 'Regata Decote Quadrado Alça Fina',
    description: 'Regata de alças finas com decote quadrado. Ajustada ao corpo.' + MEDIDAS,
    price: 55, pixPrice: 50,
    ...regata('regata-decote-quadrado', [1, 4, 6, 5, 3, 7, 2], {
      'Preto|P': 1, 'Verde Militar|M': 2, 'Rosa Candy|M': 3, 'Preto|M': 1, 'Rosa Candy|G': 1,
    }),
  },
];

/* ---------- BODIES e BLUSA PILATES (13/12/2026) ---------- */
const UN = (qtd) => { const st = {}; Object.entries(qtd).forEach(([c, n]) => { st[`${c}|Único`] = n; }); return st; };
const NOVAS = [
  {
    id: 'body', name: 'Body', category: 'bodies', fabric: '', sizes: ['Único'],
    description: 'Body de alças largas com decote reto e abertura vazada nas costas. Toque macio e caimento ajustado. Tamanho único.',
    price: 65, pixPrice: 60, isNew: true, sold: 0, addedAt: '2026-12-13',
    colors: [
      { name: 'Vinho', hex: '#7A1F2E', images: ['body-vinho-1', 'body-vinho-2'] },
      { name: 'Preto', hex: '#1D1F24', images: ['body-preto-1'] },
      { name: 'Marrom', hex: '#5A3328', images: ['body-marrom-1', 'body-marrom-2'] },
    ],
    stock: UN({ 'Vinho': 1, 'Preto': 1, 'Marrom': 1 }),
  },
  {
    id: 'body-corselet', name: 'Body Corselet', category: 'bodies', fabric: '', sizes: ['Único'],
    description: 'Body tomara que caia com recortes de corselet que modelam a cintura e detalhe de coração na frente. Tamanho único.',
    price: 65, pixPrice: 60, isNew: true, sold: 0, addedAt: '2026-12-13',
    colors: [{ name: 'Marrom', hex: '#6B4229', images: ['body-corselet-1', 'body-corselet-2', 'body-corselet-3'] }],
    stock: UN({ 'Marrom': 1 }),
  },
  {
    id: 'blusa-pilates', name: 'Blusa Pilates', category: 'blusas', fabric: '', sizes: ['Único'],
    description: 'Blusa de manga longa com amarração na frente. Ideal para o pilates e para o dia a dia. Tamanho único.',
    price: 110, pixPrice: 99.9, isNew: true, sold: 0, addedAt: '2026-11-28', // data antes das regatas: fica por último em Blusas e regatas
    colors: [
      { name: 'Preta', hex: '#1D1F24', images: ['black-blusa-pilates-preta'] },
      { name: 'Branca', hex: '#F4F4F2', images: ['black-blusa-pilates-branca'] },
    ],
    stock: UN({ 'Preta': 1, 'Branca': 1 }),
  },
];

export const PRODUCTS = [
  {
    id: 'macacao-flare',
    name: 'Macacão Flare',
    category: 'flare',
    description: 'Macacão de alças finas, corpo ajustado e perna flare. Valoriza a silhueta do treino ao dia a dia. Disponível na cor preta, tamanho único. As fotos mostram o modelo em outras cores.',
    fabric: '',
    price: 210, pixPrice: 190,
    sizes: ['Único'],
    colors: [
      { name: 'Preto', hex: '#1D1F24', images: ['macacao-flare-nude-1', 'macacao-flare-marrom-1'] },
    ],
    isNew: false, sold: 0, addedAt: '2026-11-26', stock: null,
  },
  ...VESTIDOS,
  ...REGATAS,
  ...NOVAS,
];


/* ---------- BLACK OXY MOVE (aba Black) ----------
 * Para tirar a aba depois da Black: troque BLACK_ON = true por BLACK_ON = false.
 * price/pixPrice = preço de antes; promo = preço da Black (cartão 1x / PIX).
 */
export const BLACK_ON = true;
const BLACK = [
 {
  "id": "black-conjunto-move-regata",
  "name": "Conjunto Move com Regata",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Short + regata. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 200,
  "pixPrice": 200,
  "promo": {
   "price": 125,
   "pixPrice": 120
  },
  "sizes": [
   "P"
  ],
  "colors": [
   {
    "name": "Verde",
    "hex": "#3E5B45",
    "images": [
     "black-conjunto-move-regata"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-short-duplo-preto",
  "name": "Short Duplo Preto",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Tecido importado. Veste P/M. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 85,
  "pixPrice": 80,
  "sizes": [
   "P/M"
  ],
  "colors": [
   {
    "name": "Preto",
    "hex": "#2A2B30",
    "images": [
     "black-short-duplo-preto"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-conjunto-leg-top",
  "name": "Conjunto Leg + Top",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Tecido poliamida premium. Bolso no cós. Top alto sem decote. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 210,
  "pixPrice": 210,
  "promo": {
   "price": 110,
   "pixPrice": 105
  },
  "sizes": [
   "M"
  ],
  "colors": [
   {
    "name": "Rosa",
    "hex": "#E5C9C6",
    "images": [
     "black-conjunto-leg-top-rosa"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-conjunto-malha",
  "name": "Conjunto Malha Tecnológica",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Tecido transpirável. Top nadador. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 210,
  "pixPrice": 210,
  "promo": {
   "price": 110,
   "pixPrice": 105
  },
  "sizes": [
   "M"
  ],
  "colors": [
   {
    "name": "Cinza",
    "hex": "#9A9EA3",
    "images": [
     "black-conjunto-malha-cinza"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-short-avulso",
  "name": "Short Avulso",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Tecido poliamida. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 55,
  "pixPrice": 50,
  "sizes": [
   "M",
   "G"
  ],
  "colors": [
   {
    "name": "Rosa",
    "hex": "#F2A5BE",
    "images": [
     "black-short-avulso"
    ]
   },
   {
    "name": "Roxo",
    "hex": "#B5598B",
    "images": [
     "black-short-avulso"
    ]
   },
   {
    "name": "Preto",
    "hex": "#1D1F24",
    "images": [
     "black-short-avulso"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-conjunto-poliamida-marrom",
  "name": "Conjunto Poliamida Marrom",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Tecido poliamida. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 95,
  "pixPrice": 90,
  "sizes": [
   "M",
   "G"
  ],
  "colors": [
   {
    "name": "Marrom",
    "hex": "#7A5646",
    "images": [
     "black-conjunto-poliamida-marrom"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-macacao-verde",
  "name": "Macacão Verde",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 210,
  "pixPrice": 210,
  "promo": {
   "price": 131,
   "pixPrice": 126
  },
  "sizes": [
   "M"
  ],
  "colors": [
   {
    "name": "Verde",
    "hex": "#5B7A5E",
    "images": [
     "black-macacao-verde"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-macacao-pilates",
  "name": "Macacão Pilates",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 110,
  "pixPrice": 100,
  "sizes": [
   "PP",
   "P"
  ],
  "colors": [
   {
    "name": "Nude",
    "hex": "#B49C7C",
    "images": [
     "black-macacao-pilates-nude"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-conjunto-calca-preto",
  "name": "Conjunto de Calça",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 100,
  "pixPrice": 80,
  "sizes": [
   "GG"
  ],
  "colors": [
   {
    "name": "Preto",
    "hex": "#1D1F24",
    "images": [
     "black-conjunto-calca-preto"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-leg-branca",
  "name": "Legging Branca",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Tamanho único. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 25,
  "pixPrice": 20,
  "sizes": [
   "Único"
  ],
  "colors": [
   {
    "name": "Branca",
    "hex": "#ECEAF0",
    "images": [
     "black-leg-branca"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-macacao-rosa",
  "name": "Macacão Rosa",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 160,
  "pixPrice": 140,
  "sizes": [
   "P",
   "M"
  ],
  "colors": [
   {
    "name": "Rosa",
    "hex": "#E8A6C4",
    "images": [
     "black-macacao-rosa"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-shorts-duplo",
  "name": "Shorts Duplo",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 24.9,
  "pixPrice": 19.9,
  "sizes": [
   "P"
  ],
  "colors": [
   {
    "name": "Preto",
    "hex": "#1D1F24",
    "images": [
     "black-shorts-duplo"
    ]
   },
   {
    "name": "Azul",
    "hex": "#2E3A6E",
    "images": [
     "black-shorts-duplo"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-calca-cinza",
  "name": "Calça Cinza",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 70,
  "pixPrice": 60,
  "sizes": [
   "M",
   "G"
  ],
  "colors": [
   {
    "name": "Cinza",
    "hex": "#8E9196",
    "images": [
     "black-calca-cinza"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 },
 {
  "id": "black-calca-moletom-preta",
  "name": "Calça Moletom Preta",
  "category": "black",
  "description": "Peça da Black OXY MOVE. Moletom. Pagamento no PIX ou no cartão de crédito em 1x.",
  "fabric": "",
  "price": 70,
  "pixPrice": 60,
  "sizes": [
   "M",
   "G"
  ],
  "colors": [
   {
    "name": "Preta",
    "hex": "#1D1F24",
    "images": [
     "black-calca-moletom-preta"
    ]
   }
  ],
  "black": true,
  "isNew": false,
  "sold": 0,
  "addedAt": "2026-11-27",
  "stock": null
 }
];
if (BLACK_ON) PRODUCTS.push(...BLACK);

/* Categorias sem nenhuma peça somem do site sozinhas */
for (let i = CATEGORIES.length - 1; i >= 0; i--) {
  if (!PRODUCTS.some((p) => p.category === CATEGORIES[i].id)) CATEGORIES.splice(i, 1);
}

if (!BLACK_ON && CATEGORIES.some((c) => c.id === 'black')) CATEGORIES.splice(CATEGORIES.findIndex((c) => c.id === 'black'), 1);

/* ---------- utilidades de catálogo ---------- */
export const findProduct = (id) => PRODUCTS.find((p) => p.id === id) || null;
export const findCategory = (id) => CATEGORIES.find((c) => c.id === id) || null;

/** Preço efetivo (considera promoção) */
export function unitPrices(p) {
  return {
    card: p.promo?.price ?? p.price,
    pix: p.promo?.pixPrice ?? p.pixPrice,
    original: p.promo ? p.price : null,
  };
}

/** Disponibilidade de uma variação (pronto para estoque real) */
export function isAvailable(p, color, size) {
  if (!p.stock) return true;
  const qty = p.stock[`${color || '-'}|${size}`];
  return qty === undefined ? true : qty > 0;
}

export const firstImage = (p) => p.colors[0]?.images[0] || null;
