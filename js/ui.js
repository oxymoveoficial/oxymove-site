/**
 * OXY MOVE — Componentes de interface reutilizáveis
 * Todos os textos dinâmicos passam por esc() antes de virar HTML.
 */
import { STORE } from './config.js';
import { unitPrices, firstImage, findCategory } from './products.js';
import { brl } from './whatsapp.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- ícones (SVG inline, sem dependências) ---------- */
const I = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
export const icon = {
  search: I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  bag: I('<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
  menu: I('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: I('<path d="M6 6l12 12M18 6 6 18"/>'),
  left: I('<path d="m15 6-6 6 6 6"/>'),
  right: I('<path d="m9 6 6 6-6 6"/>'),
  arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  filter: I('<path d="M4 6h16M7 12h10M10 18h4"/>'),
  truck: I('<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>'),
  pix: I('<path d="m12 3 9 9-9 9-9-9z"/><path d="m8 12 4-4 4 4-4 4z"/>'),
  card: I('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>'),
  chat: I('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>'),
  ruler: I('<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>'),
  star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg>',
};

/* ---------- imagens responsivas (WebP em 2 tamanhos) ---------- */
export function productImg(base, alt, { sizes = '(max-width:760px) 50vw, 25vw', cls = '', eager = false } = {}) {
  const b = `img/produtos/${esc(base)}`;
  return `<img class="${cls}" src="${b}-600.webp" srcset="${b}-600.webp 600w, ${b}-1200.webp 1200w" sizes="${sizes}" alt="${esc(alt)}" width="600" height="800" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
export function campaignImg(base, alt, { sizes = '100vw', eager = false, w = 800, h = 1000 } = {}) {
  const b = `img/campanha/${esc(base)}`;
  return `<img src="${b}-800.webp" srcset="${b}-800.webp 800w, ${b}-1600.webp 1600w" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
export const markImg = (cls = '') => `<img class="${cls}" src="img/marca/logo-azul.svg" alt="" width="120" height="66">`;

/* ---------- preço ---------- */
export function priceBlock(p) {
  const pr = unitPrices(p);
  const same = pr.pix === pr.card;
  return `<div class="price">
    <span class="price__pix">${pr.original ? `<span class="price__old">${brl(p.pixPrice)}</span>` : ''}${brl(pr.pix)} ${same ? '' : '<small>no PIX</small>'}</span>
    ${p.black ? `<span class="price__card">ou ${brl(pr.card)} no cartão em 1x</span>` : same ? '<span class="price__card">à vista ou no cartão</span>' : `<span class="price__card">ou ${brl(pr.card)} em até ${STORE.installments}x no cartão</span>`}
  </div>`;
}

export function tags(p) {
  const t = [];
  if (p.onOrder) t.push('<span class="tag tag--order">Sob encomenda</span>');
  else if (p.isNew) t.push('<span class="tag tag--new">Lançamento</span>');
  if (p.black) {
    const off = p.promo ? Math.round((1 - p.promo.pixPrice / p.pixPrice) * 100) : 0;
    t.push(`<span class="tag tag--black">Black${off ? ` -${off}%` : ''}</span>`);
  } else if (p.promo) t.push('<span class="tag tag--promo">Promoção</span>');
  return t.length ? `<div class="tags">${t.join('')}</div>` : '';
}

export const placeholder = (p) => `<div class="ph">${markImg()}<small>Fotos em breve</small></div>`;

/* ---------- card de produto ---------- */
export function productCard(p, { eager = false } = {}) {
  const img = firstImage(p);
  const alt2 = p.colors[0]?.images[1];
  const cat = findCategory(p.category);
  return `<article class="card">
    <a class="card__media" href="#p-${esc(p.id)}" aria-label="${esc(p.name)}">
      ${img ? productImg(img, `${p.name} ${p.colors[0].name}`, { eager }) : placeholder(p)}
      ${alt2 ? productImg(alt2, '', { cls: 'alt' }) : ''}
      ${tags(p)}
    </a>
    <div>
      <a class="card__name" href="#p-${esc(p.id)}">${esc(p.name)}</a>
      <div class="muted" style="font-size:13px">${esc(cat?.name || '')}</div>
    </div>
    ${priceBlock(p)}
    ${p.colors.length ? `<div class="dots" aria-label="${p.colors.length} cores">${p.colors.map((c) => `<i style="background:${esc(c.hex)}" title="${esc(c.name)}"></i>`).join('')}</div>` : '<div class="dots"><small>Cores sob consulta</small></div>'}
  </article>`;
}

/** Campo pendente: mostra o valor ou uma etiqueta "a definir" */
export const pending = (v, label = 'a definir pela loja') => (v ? esc(v) : `<span class="pending">${esc(label)}</span>`);

/** Validação simples de formulário — retorna true se ok */
export function validate(form, rules) {
  let ok = true; let first = null;
  for (const [name, test] of Object.entries(rules)) {
    const el = form.elements[name];
    const msg = test((el.value || '').trim());
    const err = form.querySelector(`[data-err="${name}"]`);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
    if (msg) { ok = false; first = first || el; }
  }
  first?.focus();
  return ok;
}
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/** Abre um link externo de forma confiável (funciona em celular e desktop) */
export function openExternal(url) {
  const a = document.createElement('a');
  a.href = url; a.target = '_blank'; a.rel = 'noopener';
  document.body.appendChild(a); a.click(); a.remove();
}
