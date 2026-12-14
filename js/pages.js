/**
 * OXY MOVE — Páginas
 * Cada página devolve { title, description, html, mount(root, ctx) }.
 */
import { STORE, POLICIES, SIZES, SIZE_GUIDE, FABRIC_FALLBACK, REVIEWS } from './config.js';
import { PRODUCTS, CATEGORIES, findProduct, findCategory, unitPrices, isAvailable, firstImage } from './products.js';
import { brl, waUrl, buildOrderUrl, buildReviewMessage, buildContactMessage, buildNewsletterMessage, buildProductQuestion } from './whatsapp.js';
import { esc, $, $$, icon, productImg, campaignImg, markImg, priceBlock, tags, productCard, placeholder, pending, validate, isEmail, openExternal } from './ui.js';
import { lineKey, MAX_QTY } from './cart.js';

const igUrl = `https://instagram.com/${STORE.instagram}`;
const byNew = (a, b) => b.addedAt.localeCompare(a.addedAt);
const crumbs = (items) => `<nav class="crumbs" aria-label="Você está em"><a href="#inicio">Início</a>${items.map(([t, h]) => `<span aria-hidden="true">/</span>${h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}`).join('')}</nav>`;

/* =====================================================================
   HOME
   ===================================================================== */
export function home() {
  const REG = PRODUCTS.filter((p) => !p.black);
  const launches = [...REG].sort(byNew).slice(0, 8);
  const hasSales = REG.some((p) => p.sold > 0);
  const best = hasSales
    ? [...REG].sort((a, b) => b.sold - a.sold).slice(0, 4)
    : [...REG].sort((a, b) => (firstImage(b) ? 1 : 0) - (firstImage(a) ? 1 : 0) || b.pixPrice - a.pixPrice).slice(0, 4);
  const catTile = (c, i) => {
    const tone = ['', 'cat--sand', 'cat--mist', ''][i % 4];
    return c.image
      ? `<a class="cat" href="#c-${c.id}">${productImg(c.image.replace('produtos/', ''), c.name, { sizes: '(max-width:760px) 50vw, 33vw' })}<span>${esc(c.name)} ${icon.arrow.replace('<svg', '<svg width="22" height="22"')}</span></a>`
      : `<a class="cat cat--plain ${tone}" href="#c-${c.id}"><div class="cat__mark">${markImg()}</div><span>${esc(c.name)} ${icon.arrow.replace('<svg', '<svg width="22" height="22"')}</span></a>`;
  };
  return {
    title: 'OXY MOVE | Moda fitness feminina',
    description: 'Moda fitness feminina OXY MOVE: conjuntos, vestidos, macacões e mais. Escolha no site e finalize pelo WhatsApp. PIX com desconto e cartão em até 3x.',
    html: `${storiesSection()}
<section class="hero" aria-label="Campanha OXY MOVE">
  <div class="hero__content fade-in">
    <h1>Força e elegância em cada movimento</h1>
    <p>Moda fitness feminina escolhida por duas irmãs, para você treinar, viver e se sentir bem.</p>
    <div class="actions"><a class="btn btn--light" href="#loja">COMPRE AGORA</a><a class="btn btn--ghost-light" href="#sobre">Nossa história</a></div>
  </div>
  <figure class="hero__media">${campaignImg('socias', 'As irmãs fundadoras e sócias-proprietárias da OXY MOVE', { eager: true, sizes: '(max-width:860px) 100vw, 55vw', w: 1024, h: 1280 })}<figcaption>As irmãs fundadoras da OXY MOVE</figcaption></figure>
</section>

<section class="section" aria-labelledby="t-cats"><div class="wrap">
  <div class="shead"><div><h2 id="t-cats">Categorias</h2><p class="lead">Encontre a peça certa para o seu treino e para o seu dia.</p></div><a class="link" href="#loja">Ver tudo</a></div>
  <div class="cats">${CATEGORIES.map(catTile).join('')}</div>
</div></section>

<section class="section" style="padding-top:0" aria-labelledby="t-new"><div class="wrap">
  <div class="shead"><div><h2 id="t-new">Lançamentos</h2><p class="lead">As novidades mais recentes da OXY MOVE.</p></div>
    <div class="rail-nav"><button data-rail="-1" aria-label="Anteriores">${icon.left}</button><button data-rail="1" aria-label="Próximos">${icon.right}</button></div></div>
  <div class="rail" id="rail-new" tabindex="0" aria-label="Lançamentos">${launches.map((p) => productCard(p)).join('')}</div>
</div></section>

<section class="section" style="padding-top:0" aria-label="Condições especiais"><div class="wrap">
  <div class="promos">
    <div class="promo promo--night"><div><h3>Pague no PIX e economize</h3><p>As peças têm preço especial à vista no PIX. O desconto aparece na sua sacola.</p></div><a class="btn btn--light" href="#loja" style="align-self:flex-start">Ver preços</a></div>
    <div class="promo promo--sand"><div><h3>Em até ${STORE.installments}x no cartão</h3><p>Prefere parcelar? Escolha cartão de crédito na sacola e combinamos tudo pelo WhatsApp.</p></div><a class="btn btn--ghost" href="#loja" style="align-self:flex-start">Escolher peças</a></div>
  </div>
  <div class="campaign">
    ${campaignImg('grupo-cubos', 'Modelos OXY MOVE com conjuntos vermelho, branco, bege e preto', { sizes: '(max-width:760px) 100vw, 55vw' })}
    <div class="campaign__txt"><p class="eyebrow">Para todos os corpos</p><h2>Feita para mulheres reais</h2><p class="lead">Fotografamos nossas peças em mulheres com corpos, idades e estilos diferentes, porque é assim que elas são usadas.</p><a class="btn" href="#loja" style="align-self:flex-start">Conheça a coleção</a></div>
  </div>
</div></section>

<section class="section" style="padding-top:0" aria-labelledby="t-best"><div class="wrap">
  <div class="shead"><div><h2 id="t-best">${hasSales ? 'Mais vendidos' : 'Destaques da coleção'}</h2><p class="lead">${hasSales ? 'As peças preferidas das nossas clientes.' : 'Peças escolhidas pela equipe OXY MOVE.'}</p></div><a class="link" href="#loja">Ver tudo</a></div>
  <div class="grid">${best.map((p) => productCard(p)).join('')}</div>
</div></section>

<section class="section dark" aria-labelledby="t-brand"><div class="wrap brand">
  <div>
    <p class="eyebrow">Sobre nós</p>
    <h2 id="t-brand">Duas irmãs, um propósito: OXY MOVE.</h2>
    <p class="lead" style="margin-top:20px">A OXY MOVE nasceu da união de duas irmãs que compartilhavam muito mais do que o sobrenome: o gosto pela moda fitness e o desejo de levar às mulheres peças que as fizessem se sentir ainda mais bonitas, confiantes e confortáveis.</p>
    <p class="lead">Somos duas estudantes, uma de Medicina e outra de Direito, e a nossa mãe caminha com a gente nessa história.</p>
    <p class="sign">Feita por nós, pensada para você.</p>
    <a class="btn btn--ghost-light" href="#sobre" style="margin-top:8px">Conheça nossa história</a>
  </div>
  <div class="brand__pics">
    <figure>${campaignImg('socias', 'As duas irmãs, sócias-proprietárias da OXY MOVE', { sizes: '(max-width:860px) 50vw, 28vw' })}<figcaption>As sócias</figcaption></figure>
    <figure>${campaignImg('socias-mae', 'As sócias da OXY MOVE com a mãe', { sizes: '(max-width:860px) 50vw, 28vw' })}<figcaption>Com a nossa mãe</figcaption></figure>
  </div>
</div></section>

${reviewsSection()}

<section class="section" style="padding-top:0" aria-labelledby="t-ig"><div class="wrap">
  <div class="shead"><div><h2 id="t-ig">@${esc(STORE.instagram)}</h2><p class="lead">Acompanhe lançamentos, provadores e bastidores no Instagram.</p></div><a class="btn btn--ghost" href="${igUrl}" target="_blank" rel="noopener">Seguir no Instagram</a></div>
  <div class="insta">${[['grupo-sentadas', 'Coleção OXY MOVE'], ['produtos:vestido-verde-2', 'Vestido verde'], ['trio-macacao', 'Modelos OXY MOVE'], ['produtos:vestido-vermelho-1', 'Vestido vermelho'], ['trio-sorrindo', 'Modelos sorrindo'], ['produtos:vestido-lilas-1', 'Vestido lilás']]
    .map(([b, a]) => `<a href="${igUrl}" target="_blank" rel="noopener" aria-label="${esc(a)} — abrir Instagram">${b.startsWith('produtos:') ? productImg(b.slice(9), a, { sizes: '(max-width:760px) 33vw, 16vw' }) : campaignImg(b, a, { sizes: '(max-width:760px) 33vw, 16vw' })}</a>`).join('')}</div>
</div></section>

<section class="section" style="padding-top:0" aria-labelledby="t-news"><div class="wrap">
  <div class="news">
    <div><p class="eyebrow" style="color:#C9D1E4">Grupo no WhatsApp</p><h2 id="t-news">Entre no OXY CLUB</h2><p class="lead" style="margin-top:12px">Lançamentos e promoções chegam primeiro no nosso grupo, antes de irem para o Instagram.</p>
      <a class="btn btn--light" href="${esc(STORE.club)}" target="_blank" rel="noopener" style="margin-top:8px">${icon.wa.replace('<svg', '<svg width="20" height="20"')} ENTRAR NO OXY CLUB</a></div>
    <div><p style="margin:0 0 12px;color:#C9D1E4">Prefere receber por e-mail? Deixe seus dados e envie pelo WhatsApp.</p>
    <form id="news-form" novalidate>
      <div class="field"><label for="n-name" class="sr-only">Nome</label><input id="n-name" name="name" placeholder="Seu nome" autocomplete="given-name" maxlength="60"><p class="err" data-err="name"></p></div>
      <div class="field"><label for="n-email" class="sr-only">E-mail</label><input id="n-email" name="email" type="email" placeholder="Seu e-mail" autocomplete="email" maxlength="120"><p class="err" data-err="email"></p></div>
      <button class="btn btn--ghost-light" type="submit">Enviar</button>
    </form></div>
  </div>
</div></section>`,
    mount(root) {
      const rail = $('#rail-new', root);
      $$('[data-rail]', root).forEach((b) => b.addEventListener('click', () => rail.scrollBy({ left: rail.clientWidth * 0.9 * Number(b.dataset.rail), behavior: 'smooth' })));
      rail.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') rail.scrollBy({ left: 300 }); if (e.key === 'ArrowLeft') rail.scrollBy({ left: -300 }); });
      mountReviews(root);
      mountStories(root);
      const f = $('#news-form', root);
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validate(f, { name: (v) => (v.length < 2 ? 'Informe seu nome.' : ''), email: (v) => (!isEmail(v) ? 'Informe um e-mail válido.' : '') })) return;
        openExternal(waUrl(buildNewsletterMessage({ name: f.name.value.trim(), email: f.email.value.trim() })));
      });
    },
  };
}

/* ---------- stories (vídeos curtos das peças) ----------
 * Para adicionar um story: coloque o vídeo e a capa em img/stories/<nome>.mp4 / .jpg
 * e informe video: '<nome>' no produto (products.js).
 */
const STORIES = () => PRODUCTS.filter((p) => p.video && !p.black);
function storiesSection() {
  const list = STORIES();
  if (!list.length) return '';
  return `<section class="section stories-sec" aria-labelledby="t-stories"><div class="wrap">
  <h2 id="t-stories" class="sr-only">Stories</h2>
  <div class="stories">${list.map((p) => `<button class="story-bubble" data-story="${esc(p.id)}" aria-label="Ver story: ${esc(p.name)}"><span class="story-bubble__ring"><img src="img/stories/${esc(p.video)}.jpg" alt="" width="88" height="88" loading="lazy"></span><span class="story-bubble__name">${esc(p.name)}</span></button>`).join('')}</div>
</div></section>
<dialog class="story-dlg" id="story-dlg" aria-label="Story">
  <div class="story-player">
    <div class="story-player__bar"><i></i></div>
    <div class="story-player__top"><span class="story-player__brand">${markImg('story-player__logo')}<b id="story-title"></b></span>
      <span><button class="story-player__btn" id="story-sound" aria-label="Ativar som">🔇</button><button class="story-player__btn" id="story-close" aria-label="Fechar">✕</button></span></div>
    <video id="story-video" playsinline muted preload="none"></video>
    <a class="btn btn--light story-player__cta" id="story-cta" href="#">VER PEÇA</a>
  </div>
</dialog>`;
}
function mountStories(root) {
  const dlg = $('#story-dlg', root); if (!dlg) return;
  const v = $('#story-video', dlg), bar = $('.story-player__bar i', dlg), snd = $('#story-sound', dlg);
  const list = STORIES(); let i = 0;
  const show = (k) => {
    i = k; const p = list[i];
    v.poster = `img/stories/${p.video}.jpg`; v.src = `img/stories/${p.video}.mp4`;
    $('#story-title', dlg).textContent = p.name;
    $('#story-cta', dlg).href = `#p-${p.id}`;
    v.play().catch(() => {});
  };
  const close = () => { v.pause(); v.removeAttribute('src'); v.load(); if (dlg.open) dlg.close(); };
  $$('[data-story]', root).forEach((b) => b.addEventListener('click', () => { dlg.showModal(); show(list.findIndex((p) => p.id === b.dataset.story)); }));
  v.addEventListener('timeupdate', () => { bar.style.width = `${(v.currentTime / (v.duration || 1)) * 100}%`; });
  v.addEventListener('ended', () => (i < list.length - 1 ? show(i + 1) : close()));
  v.addEventListener('click', () => (v.paused ? v.play() : v.pause()));
  snd.addEventListener('click', () => { v.muted = !v.muted; snd.textContent = v.muted ? '🔇' : '🔊'; snd.setAttribute('aria-label', v.muted ? 'Ativar som' : 'Desativar som'); });
  $('#story-close', dlg).addEventListener('click', close);
  $('#story-cta', dlg).addEventListener('click', close);
  dlg.addEventListener('cancel', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  return close;
}

/* ---------- avaliações (reutilizada) ---------- */
function reviewsSection() {
  const n = REVIEWS.length;
  const avg = n ? REVIEWS.reduce((a, r) => a + r.rating, 0) / n : 0;
  const st = (k) => '★'.repeat(k) + '☆'.repeat(5 - k);
  return `<section class="section" id="avaliacoes" aria-labelledby="t-rev"><div class="wrap reviews">
  <div>
    <p class="eyebrow">Avaliações</p>
    <h2 id="t-rev">O que as clientes dizem</h2>
    ${n ? `<div class="score"><b>${avg.toFixed(1).replace('.', ',')}</b><div><div class="stars-txt" aria-label="Média ${avg.toFixed(1)} de 5">${st(Math.round(avg))}</div><small class="muted">${n} ${n > 1 ? 'avaliações' : 'avaliação'}</small></div></div>
      ${REVIEWS.map((r) => `<div class="rcard"><div class="stars-txt">${st(Math.max(1, Math.min(5, r.rating | 0)))}</div><p>“${esc(r.text)}”</p><p class="muted" style="font-size:14px">${esc(r.name)}</p></div>`).join('')}`
      : '<p class="lead" style="margin-top:16px">Estamos reunindo as primeiras avaliações. Comprou com a gente? Sua opinião ajuda outras clientes a escolher.</p>'}
  </div>
  <form class="form-card" id="rev-form" novalidate>
    <h3>Avalie a OXY MOVE</h3>
    <div><span class="opt-label" id="rv-lbl">Sua nota</span><div class="star-pick" role="radiogroup" aria-labelledby="rv-lbl">${[1, 2, 3, 4, 5].map((k) => `<button type="button" role="radio" aria-checked="false" aria-label="${k} estrela${k > 1 ? 's' : ''}" data-star="${k}">${icon.star}</button>`).join('')}</div><p class="err" id="rv-err"></p></div>
    <div class="field"><label for="rv-name">Seu nome</label><input id="rv-name" name="name" maxlength="40" autocomplete="given-name"></div>
    <div class="field"><label for="rv-text">Conte como foi sua compra</label><textarea id="rv-text" name="text" maxlength="400"></textarea></div>
    <button class="btn" type="submit">Enviar avaliação pelo WhatsApp</button>
    <p class="note">Sua avaliação chega para a equipe pelo WhatsApp e é publicada aqui depois.</p>
  </form></div></section>`;
}
function mountReviews(root) {
  const f = $('#rev-form', root); if (!f) return;
  let rating = 0;
  const btns = $$('[data-star]', f);
  const paint = (v) => btns.forEach((b) => b.classList.toggle('on', Number(b.dataset.star) <= v));
  btns.forEach((b) => {
    b.addEventListener('click', () => { rating = Number(b.dataset.star); paint(rating); btns.forEach((x) => x.setAttribute('aria-checked', String(x === b))); $('#rv-err', f).textContent = ''; });
    b.addEventListener('mouseenter', () => paint(Number(b.dataset.star)));
  });
  $('.star-pick', f).addEventListener('mouseleave', () => paint(rating));
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!rating) { $('#rv-err', f).textContent = 'Escolha de 1 a 5 estrelas.'; btns[0].focus(); return; }
    openExternal(waUrl(buildReviewMessage({ rating, name: f.name.value.trim(), text: f.text.value.trim() })));
  });
}

/* =====================================================================
   LOJA / CATÁLOGO
   ===================================================================== */
export const shopState = { cat: '', sizes: new Set(), colors: new Set(), price: '', sort: 'new', q: '' };
const PRICE_RANGES = [
  { id: 'ate100', label: 'Até R$ 100', test: (v) => v <= 100 },
  { id: '100a180', label: 'R$ 100 a R$ 180', test: (v) => v > 100 && v <= 180 },
  { id: 'acima180', label: 'Acima de R$ 180', test: (v) => v > 180 },
];
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export function searchProducts(q) {
  const t = norm(q.trim()); if (!t) return [];
  return PRODUCTS.filter((p) => norm(`${p.name} ${findCategory(p.category)?.name} ${p.colors.map((c) => c.name).join(' ')} ${p.description}`).includes(t));
}
export function filterProducts(s = shopState) {
  let list = s.q ? searchProducts(s.q) : PRODUCTS.slice();
  if (s.cat) list = list.filter((p) => p.category === s.cat);
  if (s.sizes.size) list = list.filter((p) => p.sizes.some((z) => s.sizes.has(z)));
  if (s.colors.size) list = list.filter((p) => p.colors.some((c) => s.colors.has(c.name)));
  if (s.price) { const r = PRICE_RANGES.find((x) => x.id === s.price); if (r) list = list.filter((p) => r.test(unitPrices(p).pix)); }
  const sorters = {
    new: byNew,
    low: (a, b) => unitPrices(a).pix - unitPrices(b).pix,
    high: (a, b) => unitPrices(b).pix - unitPrices(a).pix,
    best: (a, b) => b.sold - a.sold || byNew(a, b),
  };
  return list.sort(sorters[s.sort] || byNew);
}

export function shop({ cat = '', sort = null, title = null } = {}) {
  shopState.cat = cat; if (sort) shopState.sort = sort;
  const c = findCategory(cat);
  const heading = title || c?.name || 'Loja';
  const allSizes = [...new Set([...SIZES, ...PRODUCTS.flatMap((p) => p.sizes)])];
  const allColors = [...new Map(PRODUCTS.flatMap((p) => p.colors).map((x) => [x.name, x])).values()];
  return {
    title: `${heading} | OXY MOVE`,
    description: `${heading} OXY MOVE — moda fitness feminina. Escolha cor e tamanho e finalize pelo WhatsApp.`,
    html: `<div class="wrap">
  ${crumbs(c ? [['Loja', '#loja'], [c.name]] : [[heading]])}
  <div class="page-head"><h1 style="font-size:clamp(32px,4vw,48px)">${esc(heading)}</h1></div>
  <div class="chips chips-scroll" style="margin-bottom:28px" aria-label="Categorias">
    <a class="chip" href="#loja" ${!cat ? 'aria-current="page"' : ''}>Todas</a>
    ${CATEGORIES.map((x) => `<a class="chip" href="#c-${x.id}" ${x.id === cat ? 'aria-current="page"' : ''}>${esc(x.name)}</a>`).join('')}
  </div>
  <div class="shop">
    <aside class="filters" id="filters" aria-label="Filtros">
      <div class="filters__head"><h2 style="font-size:22px">Filtrar</h2><button class="icon-btn" data-close-filters aria-label="Fechar filtros">${icon.close}</button></div>
      <fieldset style="border:0;padding:0;margin:0"><legend><h3>Tamanho</h3></legend>
        <div class="chips">${allSizes.map((z) => `<button type="button" class="chip" data-fsize="${esc(z)}" aria-pressed="${shopState.sizes.has(z)}">${esc(z)}</button>`).join('')}</div></fieldset>
      <fieldset style="border:0;padding:0;margin:0"><legend><h3>Cor</h3></legend>
        <div class="swatch-opt">${allColors.map((x) => `<label><input type="checkbox" data-fcolor="${esc(x.name)}" ${shopState.colors.has(x.name) ? 'checked' : ''}><i style="background:${esc(x.hex)}"></i>${esc(x.name)}</label>`).join('')}</div></fieldset>
      <fieldset style="border:0;padding:0;margin:0"><legend><h3>Preço (PIX)</h3></legend>
        <label class="fopt"><input type="radio" name="fprice" value="" ${!shopState.price ? 'checked' : ''}>Todos</label>
        ${PRICE_RANGES.map((r) => `<label class="fopt"><input type="radio" name="fprice" value="${r.id}" ${shopState.price === r.id ? 'checked' : ''}>${r.label}</label>`).join('')}</fieldset>
      <button class="btn btn--ghost" type="button" data-clear-filters>Limpar filtros</button>
      <button class="btn filter-btn" type="button" data-close-filters>Ver resultados</button>
    </aside>
    <div>
      <div class="toolbar">
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <button class="chip filter-btn" type="button" data-open-filters>${icon.filter.replace('<svg', '<svg width="18" height="18"')} Filtrar</button>
          <span class="muted" id="result-count" aria-live="polite"></span>
          <span id="q-chip"></span>
        </div>
        <label><span class="sr-only">Ordenar por</span>
          <select id="sort">${[['new', 'Novidades'], ['best', 'Mais vendidos'], ['low', 'Menor preço'], ['high', 'Maior preço']].map(([v, l]) => `<option value="${v}" ${shopState.sort === v ? 'selected' : ''}>Ordenar: ${l}</option>`).join('')}</select></label>
      </div>
      <div class="grid" id="shop-grid" style="grid-template-columns:repeat(auto-fill,minmax(min(220px,44vw),1fr))"></div>
    </div>
  </div>
</div>`,
    mount(root, ctx) {
      const grid = $('#shop-grid', root);
      const draw = () => {
        const list = filterProducts();
        $('#result-count', root).textContent = `${list.length} ${list.length === 1 ? 'produto' : 'produtos'}`;
        $('#q-chip', root).innerHTML = shopState.q ? `<button class="chip" aria-pressed="true" data-clear-q>Busca: “${esc(shopState.q)}” ${icon.close.replace('<svg', '<svg width="14" height="14"')}</button>` : '';
        grid.innerHTML = list.length ? list.map((p) => productCard(p)).join('')
          : `<div class="empty" style="grid-column:1/-1"><h3>Nenhuma peça encontrada</h3><p>Tente remover alguns filtros ou fale com a gente no WhatsApp.</p><button class="btn btn--ghost" data-clear-filters>Limpar filtros</button></div>`;
      };
      const panel = $('#filters', root);
      root.addEventListener('click', (e) => {
        const t = e.target.closest('button,a'); if (!t) return;
        if (t.dataset.fsize) { const z = t.dataset.fsize; shopState.sizes.has(z) ? shopState.sizes.delete(z) : shopState.sizes.add(z); t.setAttribute('aria-pressed', String(shopState.sizes.has(z))); draw(); }
        if (t.hasAttribute('data-clear-filters')) { shopState.sizes.clear(); shopState.colors.clear(); shopState.price = ''; shopState.q = ''; ctx.rerender(); }
        if (t.hasAttribute('data-clear-q')) { shopState.q = ''; draw(); }
        if (t.hasAttribute('data-open-filters')) { panel.classList.add('is-open'); ctx.scrim(true, () => panel.classList.remove('is-open')); }
        if (t.hasAttribute('data-close-filters')) { panel.classList.remove('is-open'); ctx.scrim(false); }
      });
      root.addEventListener('change', (e) => {
        const t = e.target;
        if (t.dataset.fcolor) { t.checked ? shopState.colors.add(t.dataset.fcolor) : shopState.colors.delete(t.dataset.fcolor); draw(); }
        if (t.name === 'fprice') { shopState.price = t.value; draw(); }
        if (t.id === 'sort') { shopState.sort = t.value; draw(); }
      });
      draw();
    },
  };
}

/* =====================================================================
   PÁGINA DE PRODUTO
   ===================================================================== */
export function product(id) {
  const p = findProduct(id);
  if (!p) return notFound();
  const c = findCategory(p.category);
  const st = { color: '', size: p.sizes.length === 1 ? p.sizes[0] : '', qty: 1 };
  const galleryHTML = (colorName) => {
    const col = p.colors.find((x) => x.name === colorName) || p.colors[0];
    if (!col) return `<div class="gallery" style="grid-template-columns:1fr"><div class="gallery__main"><div class="gallery__track" style="position:relative">${placeholder(p)}</div></div></div>`;
    const imgs = col.images;
    return `<div class="gallery" ${imgs.length < 2 ? 'style="grid-template-columns:1fr"' : ''}>
      ${imgs.length > 1 ? `<div class="gallery__thumbs">${imgs.map((b, i) => `<button type="button" data-thumb="${i}" aria-label="Foto ${i + 1}" aria-current="${i === 0}">${productImg(b, '', { sizes: '84px' })}</button>`).join('')}</div>` : ''}
      <div class="gallery__main">
        <div class="gallery__track" id="g-track" tabindex="0" aria-label="Fotos de ${esc(p.name)} ${esc(col.name)}">${imgs.map((b, i) => productImg(b, `${p.name} ${col.name}, foto ${i + 1}`, { sizes: '(max-width:860px) 100vw, 50vw', eager: i === 0 })).join('')}</div>
        ${imgs.length > 1 ? `<span class="gallery__count" id="g-count">1 / ${imgs.length}</span><div class="gallery__arrows"><button type="button" data-g="-1" aria-label="Foto anterior">${icon.left}</button><button type="button" data-g="1" aria-label="Próxima foto">${icon.right}</button></div>` : ''}
      </div></div>`;
  };
  const related = [...PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category), ...PRODUCTS.filter((x) => x.id !== p.id && x.category !== p.category && firstImage(x)), ...PRODUCTS.filter((x) => x.id !== p.id && x.category !== p.category && !firstImage(x))].slice(0, 4);
  const pr = unitPrices(p);
  return {
    title: `${p.name} | OXY MOVE`,
    description: `${p.name} OXY MOVE por ${brl(pr.pix)} no PIX ou ${brl(pr.card)} ${p.black ? 'no cartão em 1x' : `em até ${STORE.installments}x`}. ${p.description}`.slice(0, 158),
    jsonld: {
      '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description, brand: { '@type': 'Brand', name: 'OXY MOVE' }, category: c?.name,
      image: firstImage(p) ? [`img/produtos/${firstImage(p)}-1200.webp`] : undefined,
      offers: { '@type': 'Offer', priceCurrency: 'BRL', price: pr.pix.toFixed(2), availability: 'https://schema.org/InStock' },
    },
    html: `<div class="wrap">
  ${crumbs([['Loja', '#loja'], [c?.name || '', `#c-${p.category}`], [p.name]])}
  <div class="pdp">
    <div id="gallery-slot">${galleryHTML('')}</div>
    <div class="info">
      <div>${tags(p)}<h1 style="margin-top:10px">${esc(p.name)}</h1><p class="muted" style="margin:8px 0 0">${esc(c?.name || '')}</p></div>
      ${priceBlock(p)}
      <p style="margin:0">${esc(p.description)}</p>
      <form id="buy" novalidate>
        ${p.colors.length ? `<div class="opt-group" id="g-color" style="margin-bottom:22px"><div class="opt-label">Cor <span id="color-name">Selecione uma cor</span></div>
          <div class="colors" role="group" aria-label="Cores">${p.colors.map((x) => `<button type="button" data-color="${esc(x.name)}" aria-pressed="false" aria-label="${esc(x.name)}" title="${esc(x.name)}" style="background:${esc(x.hex)}"></button>`).join('')}</div>
          <p class="err" id="err-color" role="alert"></p></div>`
        : `<div class="field" style="margin-bottom:22px"><label for="color-free">Cor ou modelo desejado <span class="muted" style="font-weight:400">(opcional)</span></label><input id="color-free" maxlength="60" placeholder="Ex.: preta, ou quero ver as opções"><p class="note">As cores desta peça são combinadas com a equipe pelo WhatsApp.</p></div>`}
        <div class="opt-group" id="g-size" style="margin-bottom:22px"><div class="opt-label">Tamanho <button type="button" class="link" data-size-guide style="font-size:14px;font-weight:400;min-height:0">${icon.ruler.replace('<svg', '<svg width="16" height="16" style="vertical-align:-3px;margin-right:4px"')}Guia de medidas</button></div>
          <div class="sizes" role="group" aria-label="Tamanhos">${p.sizes.map((z) => `<button type="button" data-size="${esc(z)}" aria-pressed="${st.size === z}">${esc(z)}</button>`).join('')}</div>
          <p class="err" id="err-size" role="alert"></p></div>
        <div class="opt-label">Quantidade</div>
        <div class="buy-row">
          <div class="qty"><button type="button" data-q="-1" aria-label="Diminuir quantidade">−</button><input id="qty" type="number" inputmode="numeric" min="1" max="${MAX_QTY}" value="1" aria-label="Quantidade"><button type="button" data-q="1" aria-label="Aumentar quantidade">+</button></div>
          <button class="btn" type="submit">ADICIONAR À SACOLA</button>
        </div>
      </form>
      <a class="link" href="${esc(waUrl(buildProductQuestion(p)))}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;align-self:flex-start">${icon.chat.replace('<svg', '<svg width="18" height="18"')}Tirar dúvidas sobre esta peça no WhatsApp</a>
      <div class="perks">
        <div>${icon.pix}<span>${pr.pix < pr.card ? `${brl(pr.pix)} à vista no PIX` : 'Mesmo preço no PIX ou no cartão'}</span></div>
        <div>${icon.card}<span>${p.black ? 'Cartão de crédito em 1x (peça da Black)' : `Até ${STORE.installments}x no cartão de crédito`}</span></div>
        <div>${icon.truck}<span>Pagamento e entrega combinados pelo WhatsApp</span></div>
      </div>
      <div class="acc">
        <details><summary>Tecido e composição</summary><div class="acc__body">${esc(p.fabric || FABRIC_FALLBACK)}</div></details>
        <details><summary>Guia de medidas</summary><div class="acc__body">${sizeGuideTable()}</div></details>
        <details><summary>Entrega e trocas</summary><div class="acc__body"><p>Depois de enviar seu pedido pelo WhatsApp, nossa equipe confirma a disponibilidade e combina com você o pagamento e a entrega.</p><p><a href="#entrega">Informações de entrega</a> · <a href="#trocas">Trocas e devoluções</a></p></div></details>
      </div>
    </div>
  </div>
  <section class="section" style="padding-top:0" aria-labelledby="t-rel"><h2 id="t-rel" style="margin-bottom:28px">Você também pode gostar</h2><div class="grid">${related.map((x) => productCard(x)).join('')}</div></section>
</div>`,
    mount(root, ctx) {
      const form = $('#buy', root);
      const slot = $('#gallery-slot', root);
      const bindGallery = () => {
        const tr = $('#g-track', slot); if (!tr) return;
        const n = tr.children.length;
        const go = (i) => tr.scrollTo({ left: tr.clientWidth * Math.max(0, Math.min(n - 1, i)), behavior: 'smooth' });
        const cur = () => Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
        $$('[data-g]', slot).forEach((b) => b.addEventListener('click', () => go(cur() + Number(b.dataset.g))));
        $$('[data-thumb]', slot).forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.thumb))));
        tr.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(cur() + 1); if (e.key === 'ArrowLeft') go(cur() - 1); });
        tr.addEventListener('scroll', () => { const i = cur(); const c2 = $('#g-count', slot); if (c2) c2.textContent = `${i + 1} / ${n}`; $$('[data-thumb]', slot).forEach((b) => b.setAttribute('aria-current', String(Number(b.dataset.thumb) === i))); }, { passive: true });
      };
      bindGallery();
      const refreshSizes = () => $$('[data-size]', form).forEach((b) => { b.disabled = !isAvailable(p, st.color, b.dataset.size); });
      form.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.color) {
          st.color = b.dataset.color;
          $$('[data-color]', form).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          $('#color-name', form).textContent = st.color; $('#err-color', form).textContent = ''; $('#g-color', form).classList.remove('group-invalid');
          slot.innerHTML = galleryHTML(st.color); bindGallery(); refreshSizes();
        }
        if (b.dataset.size) {
          st.size = b.dataset.size;
          $$('[data-size]', form).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          $('#err-size', form).textContent = ''; $('#g-size', form).classList.remove('group-invalid');
        }
        if (b.dataset.q) { const q = $('#qty', form); q.value = Math.max(1, Math.min(MAX_QTY, (Number(q.value) || 1) + Number(b.dataset.q))); }
        if (b.hasAttribute('data-size-guide')) ctx.sizeGuide();
      });
      $('#qty', form).addEventListener('change', (e) => { e.target.value = Math.max(1, Math.min(MAX_QTY, Math.floor(Number(e.target.value)) || 1)); });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let ok = true;
        if (p.colors.length && !st.color) { $('#err-color', form).textContent = 'Escolha uma cor para continuar.'; $('#g-color', form).classList.add('group-invalid'); ok = false; }
        if (!st.size) { $('#err-size', form).textContent = 'Escolha um tamanho para continuar.'; $('#g-size', form).classList.add('group-invalid'); ok = false; }
        if (!ok) { (form.querySelector('.group-invalid button') || form).focus(); return; }
        const color = p.colors.length ? st.color : ($('#color-free', form)?.value.trim() || '');
        const res = ctx.cart.add({ id: p.id, color, size: st.size, qty: Number($('#qty', form).value) || 1 });
        if (!res.ok) { $('#err-size', form).textContent = res.error; return; }
        ctx.added(p, color, st.size);
      });
    },
  };
}

export function sizeGuideTable() {
  const t = SIZE_GUIDE.table;
  const filled = Object.values(t).some((r) => Object.keys(r).length);
  return `<table><thead><tr><th>Tamanho</th>${SIZE_GUIDE.measures.map((m) => `<th class="num">${esc(m.label)} (cm)</th>`).join('')}</tr></thead>
  <tbody>${Object.keys(t).map((z) => `<tr><td><b>${esc(z)}</b></td>${SIZE_GUIDE.measures.map((m) => `<td class="num">${esc(t[z][m.key] || '—')}</td>`).join('')}</tr>`).join('')}</tbody></table>
  <p class="note" style="margin-top:14px">${filled ? 'Medidas do corpo, em centímetros. Em dúvida entre dois tamanhos, fale com a gente no WhatsApp.' : 'As medidas de cada tamanho serão publicadas em breve. Enquanto isso, envie suas medidas pelo WhatsApp que ajudamos você a escolher.'}</p>`;
}

/* =====================================================================
   SACOLA (página completa) + blocos reutilizados na gaveta
   ===================================================================== */
export function cartLines(cart) {
  const t = cart.totals();
  if (!t.lines.length) return `<div class="empty"><h3>Sua sacola está vazia</h3><p>Escolha suas peças favoritas e elas aparecem aqui.</p><a class="btn" href="#loja" data-close-cart>Continuar comprando</a></div>`;
  return t.lines.map((l) => {
    const k = esc(lineKey(l)); const img = (l.product.colors.find((c) => c.name === l.color) || l.product.colors[0])?.images[0];
    return `<div class="line">
      <a class="line__img" href="#p-${esc(l.id)}" data-close-cart>${img ? productImg(img, '', { sizes: '76px' }) : markImg('mk')}</a>
      <div>
        <div class="line__top"><a class="line__name" href="#p-${esc(l.id)}" data-close-cart>${esc(l.product.name)}</a><span class="line__price">${brl(l.subtotal)}</span></div>
        <div class="line__meta">Cor: ${esc(l.color || 'a combinar')} · Tamanho: ${esc(l.size)}<br>${brl(l.unit)} cada</div>
        <div class="line__bottom">
          <div class="qty qty--sm"><button type="button" data-act="dec" data-k="${k}" aria-label="Diminuir quantidade de ${esc(l.product.name)}">−</button><input type="number" inputmode="numeric" min="1" max="${MAX_QTY}" value="${l.qty}" data-act="set" data-k="${k}" aria-label="Quantidade de ${esc(l.product.name)}"><button type="button" data-act="inc" data-k="${k}" aria-label="Aumentar quantidade de ${esc(l.product.name)}">+</button></div>
          <button type="button" class="link remove" data-act="remove" data-k="${k}">Remover</button>
        </div>
      </div></div>`;
  }).join('');
}

export function cartSummary(cart, { withClear = false } = {}) {
  const t = cart.totals();
  const empty = !t.lines.length;
  const url = empty ? '#sacola' : buildOrderUrl(cart.items, cart.payment);
  return `
  <fieldset style="border:0;padding:0;margin:0"><legend class="opt-label" style="margin-bottom:8px">Forma de pagamento</legend>
    <div class="pay-opts">
      <label><input type="radio" name="pay-${withClear ? 'pg' : 'dr'}" value="pix" data-act="pay" ${cart.payment === 'pix' ? 'checked' : ''}><b>PIX / à vista</b><small>com desconto</small></label>
      <label><input type="radio" name="pay-${withClear ? 'pg' : 'dr'}" value="card" data-act="pay" ${cart.payment === 'card' ? 'checked' : ''}><b>Cartão</b><small>em até ${STORE.installments}x</small></label>
    </div></fieldset>
  <div class="sum" aria-live="polite">
    <div><span>Subtotal (${t.count} ${t.count === 1 ? 'item' : 'itens'})</span><span>${brl(t.subtotal)}</span></div>
    <div class="${t.discount > 0 ? 'disc' : ''}"><span>Desconto${cart.payment === 'pix' ? ' PIX' : ''}</span><span>${t.discount > 0 ? '− ' : ''}${brl(t.discount)}</span></div>
    <div class="total"><span>Total</span><span>${brl(t.total)}</span></div>
    ${cart.payment === 'card' && !empty ? (t.lines.some((l) => l.product.black) ? '<small class="muted">Peças da Black: cartão em 1x. Demais peças em até ' + STORE.installments + 'x, combinado pela equipe.</small>' : `<small class="muted">Até ${STORE.installments}x de ${brl(t.total / STORE.installments)} — parcelamento confirmado pela equipe.</small>`) : ''}
  </div>
  <a class="btn btn--wa btn--block" href="${esc(url)}" ${empty ? 'aria-disabled="true"' : 'target="_blank" rel="noopener"'} data-act="finalize">${icon.wa.replace('<svg', '<svg width="22" height="22"')} FINALIZAR PEDIDO PELO WHATSAPP</a>
  <p class="err" data-finalize-err role="alert"></p>
  <p class="wa-note">Finalize sua compra pelo WhatsApp. Nossa equipe ajudará você com o pagamento e a entrega.</p>
  ${withClear && !empty ? `<div id="clear-slot" style="text-align:center"><button type="button" class="link" data-act="ask-clear" style="font-size:14px;color:var(--muted)">Esvaziar sacola</button></div>` : ''}`;
}

export function cartPage() {
  return {
    title: 'Sacola | OXY MOVE',
    description: 'Confira seu pedido OXY MOVE e finalize pelo WhatsApp.',
    html: `<div class="wrap">${crumbs([['Sacola']])}<div class="page-head"><h1 style="font-size:clamp(32px,4vw,48px)">Sua sacola</h1></div>
      <div class="cart-page"><div id="cart-lines"></div><aside id="cart-summary" aria-label="Resumo do pedido"></aside></div>
      <p><a class="link" href="#loja">← Continuar comprando</a></p></div>`,
    mount(root, ctx) {
      const draw = () => { const l = $('#cart-lines', root); if (!l) return; l.innerHTML = cartLines(ctx.cart); $('#cart-summary', root).innerHTML = `<h2 style="font-size:24px">Resumo do pedido</h2>${cartSummary(ctx.cart, { withClear: true })}`; };
      draw();
      return ctx.cart.subscribe(draw);
    },
  };
}

/* =====================================================================
   INSTITUCIONAIS
   ===================================================================== */
const docPage = (title, desc, body) => ({ title: `${title} | OXY MOVE`, description: desc, html: `<div class="wrap">${crumbs([[title]])}<article class="doc"><div class="page-head"><h1 style="font-size:clamp(32px,4vw,48px)">${esc(title)}</h1></div>${body}</article></div>` });

export function about() {
  return {
    title: 'Sobre nós | OXY MOVE',
    description: 'Duas irmãs, um propósito: a história da OXY MOVE, marca de moda fitness feminina criada por duas estudantes, uma de Medicina e outra de Direito.',
    html: `<div class="wrap">${crumbs([['Sobre nós']])}
    <header class="story-head">
      <p class="eyebrow">Sobre nós</p>
      <h1>Duas irmãs, um propósito: OXY MOVE.</h1>
    </header>
    <div class="story">
      <figure class="story__photo">${campaignImg('socias', 'As duas irmãs, fundadoras e sócias-proprietárias da OXY MOVE', { sizes: '(max-width:860px) 100vw, 45vw', w: 1024, h: 1280 })}<figcaption>As irmãs fundadoras da OXY MOVE</figcaption></figure>
      <div class="story__text">
        <p class="story__lead">A OXY MOVE nasceu da união de duas irmãs que compartilhavam muito mais do que o sobrenome: o gosto pela moda fitness e o desejo de levar às mulheres peças que as fizessem se sentir ainda mais bonitas, confiantes e confortáveis.</p>
        <p>Somos duas estudantes, <strong>uma de Medicina e outra de Direito</strong>, que dividem uma rotina intensa entre a vida acadêmica e o empreendedorismo. Em meio a tantos compromissos, encontramos na OXY MOVE uma forma de transformar nossa paixão em algo nosso.</p>
        <blockquote class="story__quote">Acreditamos que vestir-se bem também é uma forma de autocuidado.</blockquote>
        <p>Por isso, nosso propósito é oferecer aquilo que nós mesmas gostaríamos de usar.</p>
        <p>Cada peça é escolhida com atenção aos detalhes: observamos <strong>os tecidos, os acabamentos, o caimento no corpo</strong> e, acima de tudo, <strong>o conforto</strong>. Queremos que cada mulher encontre roupas que acompanhem seus movimentos e sua rotina, sem abrir mão de se sentir bonita e confiante.</p>
      </div>
    </div>
    <ul class="care" aria-label="O que observamos em cada peça">
      <li><b>Tecidos</b><span>Escolhidos com atenção, para vestir bem e acompanhar a rotina.</span></li>
      <li><b>Acabamentos</b><span>Cuidado com cada detalhe da peça.</span></li>
      <li><b>Caimento</b><span>Peças que valorizam o corpo e dão segurança.</span></li>
      <li><b>Conforto</b><span>Liberdade de movimento, acima de tudo.</span></li>
    </ul>
    <div class="story story--rev">
      <figure class="story__photo">${campaignImg('socias-mae', 'As sócias da OXY MOVE com a mãe', { sizes: '(max-width:860px) 100vw, 45vw', w: 1024, h: 1280 })}<figcaption>Com a nossa mãe</figcaption></figure>
      <div class="story__text">
        <p class="eyebrow">Um negócio de família</p>
        <h2>E a nossa mãe está com a gente</h2>
        <p>A OXY MOVE é das duas irmãs, mas não é feita só por nós. Nossa mãe também faz parte desta marca e do nosso dia a dia: está ao nosso lado nas escolhas, no cuidado com cada pedido e em cada passo que damos.</p>
        <p>A OXY MOVE carrega um pouco de nós em cada escolha. É uma marca construída com dedicação, cuidado e o desejo de fazer outras mulheres se sentirem tão bem quanto nós queremos nos sentir.</p>
        <p class="story__sign">OXY MOVE. Feita por nós, pensada para você.</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px"><a class="btn" href="#loja">COMPRE AGORA</a><a class="btn btn--ghost" href="${esc(STORE.club)}" target="_blank" rel="noopener">Entrar no OXY CLUB</a></div>
      </div>
    </div></div>
    <section class="section dark"><div class="wrap"><div class="shead"><div><h2>Todos os corpos cabem aqui</h2><p class="lead">Nossas peças vestidas por mulheres de corpos, idades e estilos diferentes.</p></div></div>
      <div class="models">${[['grupo-sentadas', 'Grupo de modelos vestindo peças da OXY MOVE'], ['trio-macacao', 'Três modelos vestindo peças da OXY MOVE'], ['trio-sorrindo', 'Modelos sorrindo com peças da OXY MOVE']].map(([b, a]) => `<figure>${campaignImg(b, a, { sizes: '(max-width:760px) 100vw, 33vw', w: 1024, h: 1280 })}</figure>`).join('')}</div>
    </div></section>`,
  };
}

export function contact() {
  return {
    title: 'Contato | OXY MOVE',
    description: 'Fale com a OXY MOVE pelo WhatsApp ou Instagram.',
    html: `<div class="wrap">${crumbs([['Contato']])}<div class="page-head"><h1 style="font-size:clamp(32px,4vw,48px)">Contato</h1><p class="lead" style="margin-top:12px">Nosso atendimento é feito pelo WhatsApp: tire dúvidas, peça ajuda com tamanhos e finalize seus pedidos.</p></div>
    <div class="contact">
      <div class="contact__list">
        <div><b>WhatsApp</b><a href="${esc(waUrl('Olá! Vim pelo site da OXY MOVE.'))}" target="_blank" rel="noopener">${esc(STORE.whatsappLabel)}</a></div>
        <div><b>Instagram</b><a href="${igUrl}" target="_blank" rel="noopener">@${esc(STORE.instagram)}</a></div>
        <div><b>OXY CLUB</b><a href="${esc(STORE.club)}" target="_blank" rel="noopener">Entrar no grupo de lançamentos e promoções</a></div>
        <div><b>E-mail</b>${STORE.email ? `<span>${esc(STORE.email)}</span>` : pending('')}</div>
        <div><b>Horário de atendimento</b>${pending(STORE.hours)}</div>
        <div><b>Localização</b>${pending(STORE.city)}</div>
      </div>
      <form class="form-card" id="contact-form" novalidate>
        <h2 style="font-size:24px">Envie uma mensagem</h2>
        <div class="field"><label for="c-name">Nome</label><input id="c-name" name="name" autocomplete="name" maxlength="60" required><p class="err" data-err="name"></p></div>
        <div class="field"><label for="c-subject">Assunto</label><select id="c-subject" name="subject"><option value="">Selecione</option><option>Dúvida sobre produto</option><option>Ajuda com tamanho</option><option>Pedido</option><option>Trocas e devoluções</option><option>Outro assunto</option></select><p class="err" data-err="subject"></p></div>
        <div class="field"><label for="c-msg">Mensagem</label><textarea id="c-msg" name="message" maxlength="800" required></textarea><p class="err" data-err="message"></p></div>
        <button class="btn" type="submit">Enviar pelo WhatsApp</button>
        <p class="note">A mensagem abre no WhatsApp para você revisar e enviar.</p>
      </form>
    </div></div>`,
    mount(root) {
      const f = $('#contact-form', root);
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validate(f, { name: (v) => (v.length < 2 ? 'Informe seu nome.' : ''), subject: (v) => (!v ? 'Escolha um assunto.' : ''), message: (v) => (v.length < 10 ? 'Escreva sua mensagem (mínimo 10 caracteres).' : '') })) return;
        openExternal(waUrl(buildContactMessage({ name: f.name.value.trim(), subject: f.subject.value, message: f.message.value.trim() })));
      });
    },
  };
}

export function faq() {
  const qa = [
    ['Como faço uma compra?', 'Escolha a peça, selecione cor e tamanho e adicione à sacola. Na sacola, confira o pedido e toque em “Finalizar pedido pelo WhatsApp”. A mensagem com o seu pedido abre pronta para enviar à nossa equipe.'],
    ['O pagamento é feito pelo site?', 'Não. O site não recebe pagamentos. Depois que você envia o pedido pelo WhatsApp, nossa equipe confirma a disponibilidade e passa as informações de pagamento e entrega.'],
    ['Quais formas de pagamento vocês aceitam?', `PIX (à vista, com preço especial) e cartão de crédito em até ${STORE.installments}x.`],
    ['Meu pedido já está confirmado quando envio a mensagem?', 'O pedido é confirmado pela nossa equipe no WhatsApp, depois de verificar a disponibilidade das peças.'],
    ['Como escolho meu tamanho?', 'Consulte o guia de medidas na página de cada produto. Se ficar em dúvida, envie suas medidas pelo WhatsApp que ajudamos você.'],
    ['Qual o prazo de entrega?', pending(POLICIES.shippingDeadline)],
    ['Para quais regiões vocês entregam?', pending(POLICIES.shippingRegions)],
    ['Como funciona a troca?', `Prazo para solicitar: ${pending(POLICIES.exchangeDays)}. Veja todos os detalhes em <a href="#trocas">Trocas e devoluções</a>.`],
    ['Como fico sabendo dos lançamentos e promoções?', `Entre no nosso grupo do WhatsApp, o <a href="${esc(STORE.club)}" target="_blank" rel="noopener">OXY CLUB</a>: as novidades chegam lá antes do Instagram.`],
    ['As peças que não têm foto no site estão disponíveis?', 'Sim, elas fazem parte da nossa tabela. Adicione à sacola ou fale com a gente no WhatsApp para ver fotos, cores e modelos disponíveis.'],
  ];
  return {
    title: 'Perguntas frequentes | OXY MOVE', description: 'Dúvidas sobre compras, pagamento, tamanhos, entrega e trocas na OXY MOVE.',
    html: `<div class="wrap">${crumbs([['Perguntas frequentes']])}<div class="page-head"><h1 style="font-size:clamp(32px,4vw,48px)">Perguntas frequentes</h1></div>
      <div class="faq acc">${qa.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="acc__body"><p>${a.includes('<') ? a : esc(a)}</p></div></details>`).join('')}</div></div>`,
  };
}

export function privacy() {
  return docPage('Política de privacidade', 'Como a OXY MOVE trata seus dados.', `
    <p class="note" style="margin-bottom:20px">Recomendamos que este texto seja revisado por um profissional antes da publicação definitiva.</p>
    <h2>Quais dados o site guarda</h2>
    <p>Este site não tem cadastro, login ou pagamento. Os produtos que você coloca na sacola e a forma de pagamento escolhida ficam salvos apenas no seu navegador (armazenamento local), para que você não perca o pedido ao atualizar a página. Você pode apagar esses dados esvaziando a sacola ou limpando os dados do navegador.</p>
    <h2>Formulários e WhatsApp</h2>
    <p>Os formulários do site (pedido, contato, novidades e avaliações) não enviam dados para um servidor da loja: eles abrem o WhatsApp com a mensagem preenchida, e você decide se envia. As informações que você enviar pelo WhatsApp, como nome, endereço e telefone, são usadas apenas para atender você, processar o pedido e combinar a entrega.</p>
    <h2>Compartilhamento</h2>
    <p>Não vendemos seus dados. Eles podem ser compartilhados apenas quando necessário para a entrega do pedido, como com transportadoras.</p>
    <h2>Seus direitos</h2>
    <p>De acordo com a Lei Geral de Proteção de Dados (LGPD), você pode pedir acesso, correção ou exclusão dos seus dados pelo nosso WhatsApp ${esc(STORE.whatsappLabel)}.</p>
    <h2>Responsável</h2>
    <p>OXY MOVE · CNPJ / razão social: ${pending(STORE.cnpj)} · E-mail: ${pending(STORE.email)}</p>`);
}

export function exchanges() {
  return docPage('Trocas e devoluções', 'Política de trocas e devoluções da OXY MOVE.', `
    <p>Queremos que você ame suas peças. Se precisar trocar ou devolver, fale com a gente pelo WhatsApp ${esc(STORE.whatsappLabel)}.</p>
    <h2>Prazo</h2><p>${pending(POLICIES.exchangeDays)}</p>
    <h2>Condições para troca</h2><p>${pending(POLICIES.exchangeConditions)}</p>
    <h2>Devolução e reembolso</h2><p>${pending(POLICIES.returnRules)}</p>
    <h2>Frete da troca</h2><p>${pending(POLICIES.exchangeShipping)}</p>
    <h2>Direito de arrependimento</h2><p>Nas compras feitas fora da loja física, o Código de Defesa do Consumidor garante o direito de desistir da compra em até 7 dias após o recebimento.</p>`);
}

export function shipping() {
  return docPage('Informações de entrega', 'Como funciona a entrega dos pedidos OXY MOVE.', `
    <h2>Como funciona</h2><p>Depois que você envia o pedido pelo WhatsApp, nossa equipe confirma a disponibilidade das peças, informa o valor do frete e combina com você o pagamento e a entrega.</p>
    <h2>Regiões atendidas</h2><p>${pending(POLICIES.shippingRegions)}</p>
    <h2>Formas de envio</h2><p>${pending(POLICIES.shippingMethods)}</p>
    <h2>Prazos</h2><p>${pending(POLICIES.shippingDeadline)}</p>
    <h2>Valor do frete</h2><p>${pending(POLICIES.shippingCost)}</p>`);
}

export function notFound() {
  return { title: 'Página não encontrada | OXY MOVE', description: '', html: `<div class="wrap"><div class="empty" style="padding:120px 16px"><h1 style="font-size:40px;margin-bottom:12px">Página não encontrada</h1><p>O endereço pode ter mudado. Que tal ver as peças da loja?</p><a class="btn" href="#loja">Ir para a loja</a></div></div>` };
}
