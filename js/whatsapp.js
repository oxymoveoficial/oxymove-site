/**
 * OXY MOVE — Mensagens para o WhatsApp
 * Gera o texto do pedido no modelo combinado e o link wa.me codificado.
 */
import { STORE } from './config.js';
import { totals } from './cart.js';

export const brl = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v).replace(/ /g, ' ');

export const waUrl = (text) => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;

/** Mensagem do pedido — segue exatamente o modelo da loja */
export function buildOrderMessage(items, payment = 'pix') {
  if (!items.length) throw new Error('Sacola vazia');
  const t = totals(items, payment);
  const blocks = t.lines.map((l, i) => [
    `*Produto ${i + 1}:*`,
    `Nome: ${l.product.name}`,
    `Tamanho: ${l.size}`,
    `Cor: ${l.color || 'a combinar'}`,
    `Quantidade: ${l.qty}`,
    `Valor unitário: ${brl(l.unit)}`,
    `Subtotal: ${brl(l.subtotal)}`,
  ].join('\n'));
  return [
    'Olá! Vim pelo site da OXY MOVE e gostaria de finalizar meu pedido.',
    '',
    '*MEU PEDIDO OXY MOVE*',
    '',
    blocks.join('\n\n'),
    '',
    '*RESUMO DO PEDIDO*',
    '',
    `Forma de pagamento: ${payment === 'pix' ? 'PIX / à vista' : t.lines.some((l) => l.product.black) ? (t.lines.every((l) => l.product.black) ? 'Cartão de crédito em 1x (Black)' : `Cartão de crédito (peças da Black em 1x; demais em até ${STORE.installments}x)`) : `Cartão de crédito (até ${STORE.installments}x)`}`,
    `Subtotal: ${brl(t.subtotal)}`,
    `Desconto: ${brl(t.discount)}`,
    `TOTAL: ${brl(t.total)}`,
    '',
    'Gostaria de confirmar a disponibilidade dos produtos e receber as informações para pagamento e entrega.',
    '',
    'Obrigada!',
  ].join('\n');
}

export const buildOrderUrl = (items, payment) => waUrl(buildOrderMessage(items, payment));

export function buildReviewMessage({ rating, name, text }) {
  const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
  return `Avaliação da OXY MOVE\n\nNota: ${stars} (${rating}/5)\nNome: ${name || '—'}\nComentário: ${text || '—'}`;
}

export function buildContactMessage({ name, subject, message }) {
  return `Olá! Vim pelo site da OXY MOVE.\n\nNome: ${name}\nAssunto: ${subject}\n\n${message}`;
}

export function buildNewsletterMessage({ name, email }) {
  return `Olá! Quero receber as novidades e lançamentos da OXY MOVE.\n\nNome: ${name}${email ? `\nE-mail: ${email}` : ''}`;
}

export function buildProductQuestion(p) {
  return `Olá! Vim pelo site da OXY MOVE e quero saber mais sobre: ${p.name}.`;
}
