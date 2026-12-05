/**
 * OXY MOVE — Configuração da loja
 * ------------------------------------------------------------
 * Tudo o que é informação comercial fica aqui, num só lugar.
 * Campos com valor vazio ('') ainda NÃO foram informados pela loja:
 * o site mostra "a definir" nas páginas institucionais e um texto
 * neutro (fale com a gente no WhatsApp) nas páginas de produto.
 * Para preencher, basta trocar '' pelo texto definitivo.
 */
export const STORE = {
  name: 'OXY MOVE',
  tagline: 'Moda fitness feminina',
  whatsapp: '5563991023632',          // só números: 55 + DDD + número
  whatsappLabel: '(63) 99102-3632',
  instagram: 'useoxymove',
  club: 'https://chat.whatsapp.com/FglljChUnkR1Ufte4GzSZF',     // grupo OXY CLUB no WhatsApp (lançamentos e promoções)
  email: '',                           // ex.: contato@oxymove.com.br
  city: '',                            // cidade / estado de onde enviam
  hours: '',                           // horário de atendimento
  cnpj: '',                            // CNPJ / razão social, se houver
  installments: 3,                     // parcelas no cartão
};

/* Políticas — preencher com o texto definitivo da loja */
export const POLICIES = {
  exchangeDays: '',        // prazo para pedir troca (ex.: 7 dias)
  exchangeConditions: '',  // condições (etiqueta, sem uso, etc.)
  returnRules: '',         // devolução e reembolso
  exchangeShipping: '',    // quem paga o frete da troca
  shippingRegions: '',     // para onde entregam
  shippingMethods: '',     // Correios, motoboy, retirada...
  shippingDeadline: '',    // prazos de envio / postagem
  shippingCost: '',        // como o frete é calculado / frete grátis
};

/* Tamanhos padrão da loja (ordem de exibição) */
export const SIZES = ['P', 'M', 'G', 'GG'];

/**
 * Guia de medidas em centímetros. Vazio = ainda não informado.
 * Ex.: { P: { busto: '84-88', cintura: '64-68', quadril: '92-96' }, ... }
 */
export const SIZE_GUIDE = {
  measures: [
    { key: 'busto', label: 'Busto' },
    { key: 'cintura', label: 'Cintura' },
    { key: 'quadril', label: 'Quadril' },
  ],
  table: { P: {}, M: {}, G: {}, GG: {} },
};

/* Texto padrão de tecido quando a peça ainda não tem a informação */
export const FABRIC_FALLBACK =
  'Informações de tecido e composição em breve. Quer saber agora? Fale com a gente no WhatsApp.';

/* Avaliações publicadas (cole aqui as que as clientes enviarem pelo WhatsApp) */
export const REVIEWS = [
  // { name: 'Ana', rating: 5, text: 'Amei o conjunto!' },
];

/* Paleta da marca (também usada no CSS) */
export const PALETTE = [
  { name: 'Azul Oxy', hex: '#001F62', use: 'Cor da logo, destaques' },
  { name: 'Azul Noite', hex: '#0B1A3A', use: 'Fundo principal, textos fortes' },
  { name: 'Branco', hex: '#FFFFFF', use: 'Fundo, respiro' },
  { name: 'Porcelana', hex: '#F6F4F0', use: 'Fundos de seção' },
  { name: 'Areia', hex: '#E7D9CB', use: 'Acento suave, etiquetas' },
  { name: 'Névoa', hex: '#DCE3F0', use: 'Detalhes, estados selecionados' },
  { name: 'Grafite', hex: '#16171B', use: 'Faixas escuras, texto' },
];
