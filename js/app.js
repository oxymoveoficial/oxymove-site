/**
 * OXY MOVE — Aplicação (roteador, cabeçalho, sacola, busca, avisos)
 * Rotas por hash simples: #inicio, #loja, #lancamentos, #c-<categoria>,
 * #p-<produto>, #sacola, #sobre, #contato, #faq, #privacidade, #trocas, #entrega
 */
import { STORE } from './config.js';
import { CATEGORIES, PRODUCTS, firstImage, unitPrices, findCategory, BLACK_ON } from './products.js';
import { createCart } from './cart.js';
import { brl } from './whatsapp.js';
import { $, $$, esc, icon, productImg, markImg } from './ui.js';
import * as P from './pages.js';

const cart = createCart();
const main = $('#main');
let unmount = null;

/* ---------------- rotas ---------------- */
function resolve(route) {
  if (!route || route === 'inicio') return P.home();
  if (route === 'loja') return P.shop();
  if (route === 'lancamentos') return P.shop({ sort: 'new', title: 'Lançamentos' });
  if (route === 'mais-vendidos') return P.shop({ sort: 'best', title: 'Mais vendidos' });
  if (route.startsWith('c-')) return findCategory(route.slice(2)) ? P.shop({ cat: route.slice(2) }) : P.notFound();
  if (route.startsWith('p-')) return P.product(route.slice(2));
  const map = { sacola: P.cartPage, sobre: P.about, contato: P.contact, faq: P.faq, privacidade: P.privacy, trocas: P.exchanges, entrega: P.shipping };
  if (map[route]) return map[route]();
  if (route === 'avaliacoes') return { ...P.home(), scrollTo: 'avaliacoes' };
  return P.notFound();
}

const ctx = {
  cart,
  rerender: () => render(false),
  added: (p, color, size) => { openCart(); announce(`${p.name}${color ? ` ${color}` : ''}, tamanho ${size}, adicionado à sacola.`); },
  sizeGuide: () => { $('#size-body').innerHTML = P.sizeGuideTable(); $('#size-dlg').showModal(); },
  scrim: (on, onClose) => setScrim(on, onClose),
};

function render(scroll = true) {
  const route = decodeURIComponent(location.hash.slice(1));
  let page;
  try { page = resolve(route); } catch (err) { console.error(err); page = P.notFound(); }
  if (typeof unmount === 'function') unmount();
  unmount = null;
  main.innerHTML = page.html;
  try { const r = page.mount?.(main, ctx); if (typeof r === 'function') unmount = r; } catch (err) { console.error(err); }
  document.body.dataset.route = route.split('-')[0] || 'inicio';
  document.title = page.title;
  $('meta[name="description"]').setAttribute('content', page.description || '');
  setJsonLd(page.jsonld);
  $$('.header__nav a').forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === `#${route}` || (!route && a.getAttribute('href') === '#inicio')));
  a11yH1(); // foco no título para leitores de tela
  if (page.scrollTo) requestAnimationFrame(() => document.getElementById(page.scrollTo)?.scrollIntoView());
  else if (scroll) window.scrollTo(0, 0);
  closeMenu(); closeCart(); setScrim(false);
}
function a11yH1() {
  const h = main.querySelector('h1'); if (!h) return false;
  h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); return true;
}
function setJsonLd(data) {
  $('#ld-page')?.remove();
  if (!data) return;
  const s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ld-page';
  s.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  document.head.appendChild(s);
}
window.addEventListener('hashchange', () => render());

/* ---------------- camada escura / gavetas ---------------- */
const scrim = $('#scrim');
let scrimClose = null;
function setScrim(on, onClose) { scrim.classList.toggle('is-open', on); document.body.classList.toggle('no-float', on); scrimClose = on ? onClose : null; document.body.style.overflow = on ? 'hidden' : ''; }
scrim.addEventListener('click', () => { const f = scrimClose; setScrim(false); f?.(); closeCart(); closeMenu(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeCart(); closeMenu(); $('#filters')?.classList.remove('is-open'); setScrim(false); } });

let lastFocus = null;
function openDrawer(el) { lastFocus = document.activeElement; el.classList.add('is-open'); el.removeAttribute('inert'); setScrim(true); requestAnimationFrame(() => el.querySelector('button,a')?.focus()); }
function closeDrawer(el) { if (!el.classList.contains('is-open')) return; el.classList.remove('is-open'); el.setAttribute('inert', ''); setScrim(false); lastFocus?.focus?.(); }

/* menu mobile */
const menu = $('#menu');
$('#menu-list').innerHTML = `
  <a href="#inicio">Início</a>${BLACK_ON ? '<a href="#c-black" class="nav-black">Black</a>' : ''}<a href="#loja">Loja</a><a href="#lancamentos">Lançamentos</a>
  <small>Categorias</small><div class="sub">${CATEGORIES.map((c) => `<a href="#c-${c.id}">${esc(c.name)}</a>`).join('')}</div>
  <small>OXY MOVE</small><div class="sub"><a href="${esc(STORE.club)}" target="_blank" rel="noopener">Entrar no OXY CLUB</a><a href="#sobre">Sobre</a><a href="#faq">Perguntas frequentes</a><a href="#contato">Contato</a><a href="#entrega">Entrega</a><a href="#trocas">Trocas e devoluções</a></div>`;
$('#menu-btn').addEventListener('click', () => openDrawer(menu));
$('#menu-close').addEventListener('click', () => closeDrawer(menu));
function closeMenu() { closeDrawer(menu); }

/* ---------------- sacola (gaveta) ---------------- */
const drawer = $('#cart');
function openCart() { drawCart(); openDrawer(drawer); }
function closeCart() { closeDrawer(drawer); }
$('#cart-btn').addEventListener('click', openCart);
$('#cart-close').addEventListener('click', closeCart);

function drawCart() {
  $('#cart-body').innerHTML = P.cartLines(cart);
  const has = cart.items.length > 0;
  $('#cart-foot').hidden = !has;
  if (has) $('#cart-foot').innerHTML = `${P.cartSummary(cart)}<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><button type="button" class="link" id="keep" style="font-size:14px">Continuar comprando</button><a class="link" href="#sacola" data-close-cart style="font-size:14px">Ver sacola completa</a></div>`;
  $('#cart-title-count').textContent = has ? `(${cart.totals().count})` : '';
}
function drawBadge(bump) {
  const n = cart.totals().count; const b = $('#cart-count');
  b.textContent = n; b.hidden = n === 0;
  $('#cart-btn').setAttribute('aria-label', `Abrir sacola, ${n} ${n === 1 ? 'item' : 'itens'}`);
  if (bump) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 300); }
}
cart.subscribe(() => { drawCart(); drawBadge(true); });
drawCart(); drawBadge(false);

/* ações da sacola (gaveta e página) */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act],[data-close-cart],#keep'); if (!t) return;
  if (t.id === 'keep') { closeCart(); return; }
  if (t.hasAttribute('data-close-cart')) closeCart();
  const k = t.dataset.k; const it = cart.items.find((x) => `${x.id}|${x.color || ''}|${x.size || ''}` === k);
  switch (t.dataset.act) {
    case 'inc': if (it) cart.setQty(k, it.qty + 1); break;
    case 'dec': if (it) { if (it.qty > 1) cart.setQty(k, it.qty - 1); } break;
    case 'remove': cart.remove(k); announce('Produto removido da sacola.'); break;
    case 'finalize':
      if (!cart.items.length) { e.preventDefault(); $$('[data-finalize-err]').forEach((x) => { x.textContent = 'Sua sacola está vazia. Adicione produtos para finalizar o pedido.'; }); }
      break; // com itens, o link abre o WhatsApp normalmente (nada é apagado)
    case 'ask-clear': $('#clear-slot').innerHTML = `<div class="confirm" role="alert"><span>Remover todos os produtos da sacola?</span><div><button type="button" class="btn" data-act="do-clear" style="min-height:40px">Sim, esvaziar</button><button type="button" class="btn btn--ghost" data-act="cancel-clear" style="min-height:40px">Cancelar</button></div></div>`; break;
    case 'do-clear': cart.clear(); announce('Sacola esvaziada.'); break;
    case 'cancel-clear': render(false); break;
    default:
  }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.act === 'set') cart.setQty(t.dataset.k, t.value);
  if (t.dataset.act === 'pay') cart.setPayment(t.value);
});
window.addEventListener('storage', (e) => { if (e.key && e.key.startsWith('oxymove:')) cart.reload(); });

/* ---------------- busca ---------------- */
const sdlg = $('#search-dlg'); const sin = $('#search-input'); const sres = $('#search-res');
const sThumb = (p) => (firstImage(p) ? productImg(firstImage(p), '', { sizes: '56px' }) : markImg('mk'));
function drawSearch() {
  const q = sin.value.trim();
  const list = q ? P.searchProducts(q) : PRODUCTS.slice(0, 5);
  sres.innerHTML = `${!q ? '<p class="muted" style="padding:6px 10px;margin:0;font-size:14px">Sugestões</p>' : ''}${list.length
    ? list.map((p) => `<a class="sres" href="#p-${esc(p.id)}"><span class="thumb">${sThumb(p)}</span><span><b style="font-weight:500">${esc(p.name)}</b><br><small class="muted">${esc(findCategory(p.category)?.name || '')}</small></span><span style="white-space:nowrap">${brl(unitPrices(p).pix)}</span></a>`).join('')
    : `<div class="empty" style="padding:28px"><p>Nada encontrado para “${esc(q)}”.</p></div>`}
    ${q && list.length ? `<p style="padding:8px 10px 0;margin:0"><a class="link" href="#loja" id="see-all">Ver todos os resultados (${list.length})</a></p>` : ''}`;
}
$('#search-btn').addEventListener('click', () => { sin.value = P.shopState.q || ''; drawSearch(); sdlg.showModal(); sin.focus(); });
$('#search-close').addEventListener('click', () => sdlg.close());
sin.addEventListener('input', drawSearch);
const newSearch = (q) => { Object.assign(P.shopState, { q, price: '' }); P.shopState.sizes.clear(); P.shopState.colors.clear(); };
$('#search-form').addEventListener('submit', (e) => { e.preventDefault(); newSearch(sin.value.trim()); sdlg.close(); if (location.hash === '#loja') render(); else location.hash = 'loja'; });
sres.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; if (a.id === 'see-all') { newSearch(sin.value.trim()); if (location.hash === '#loja') { e.preventDefault(); render(); } } sdlg.close(); });
sdlg.addEventListener('click', (e) => { if (e.target === sdlg) sdlg.close(); });

/* guia de medidas */
$('#size-close').addEventListener('click', () => $('#size-dlg').close());
$('#size-dlg').addEventListener('click', (e) => { if (e.target.id === 'size-dlg') e.target.close(); });

/* ---------------- aviso acessível ---------------- */
function announce(msg) { const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 30); }

if (!BLACK_ON) $$('.header__nav .nav-black').forEach((a) => a.remove());

/* links fixos */
$$('[data-wa]').forEach((a) => { a.href = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da OXY MOVE.')}`; });
$('#year').textContent = new Date().getFullYear();

/* JSON-LD da loja */
const ld = document.createElement('script'); ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ClothingStore', name: 'OXY MOVE', description: 'Moda fitness feminina', telephone: `+${STORE.whatsapp}`, sameAs: [`https://instagram.com/${STORE.instagram}`], paymentAccepted: 'PIX, Cartão de crédito', currenciesAccepted: 'BRL' }).replace(/</g, '\\u003c');
document.head.appendChild(ld);

render();
document.documentElement.classList.remove('no-js');
export { cart, icon };
