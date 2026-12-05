/**
 * OXY MOVE — Sacola de compras
 * ------------------------------------------------------------
 * Funções puras de cálculo + um "store" que persiste no navegador
 * (localStorage) e avisa a interface quando algo muda.
 * Nenhuma função aqui apaga a sacola sozinha: só o cliente esvazia.
 */
import { findProduct, unitPrices, isAvailable } from './products.js';

export const MAX_QTY = 20;
const KEY = 'oxymove:sacola:v1';

export const lineKey = (i) => `${i.id}|${i.color || ''}|${i.size || ''}`;
const clampQty = (n) => Math.max(1, Math.min(MAX_QTY, Math.floor(Number(n)) || 1));
export const round2 = (n) => Math.round(n * 100) / 100;

/** Valida e normaliza um item vindo da tela ou do armazenamento */
export function normalizeItem(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const p = findProduct(String(raw.id || ''));
  if (!p) return null;
  const size = String(raw.size || '');
  if (!p.sizes.includes(size)) return null;
  let color = String(raw.color || '').slice(0, 60);
  if (p.colors.length && !p.colors.some((c) => c.name === color)) return null;
  return { id: p.id, size, color, qty: clampQty(raw.qty) };
}

/** Totais. payment: 'pix' | 'card'. Desconto = diferença do preço PIX. */
export function totals(items, payment = 'pix') {
  const lines = items.map((i) => {
    const p = findProduct(i.id);
    const pr = unitPrices(p);
    const unit = pr.card;
    const unitFinal = payment === 'pix' ? pr.pix : pr.card;
    return { ...i, product: p, unit, subtotal: round2(unit * i.qty), discount: round2((unit - unitFinal) * i.qty) };
  });
  const subtotal = round2(lines.reduce((a, l) => a + l.subtotal, 0));
  const discount = round2(lines.reduce((a, l) => a + l.discount, 0));
  return { lines, subtotal, discount, total: round2(subtotal - discount), count: lines.reduce((a, l) => a + l.qty, 0) };
}

/** Store com persistência */
export function createCart(storage = safeStorage()) {
  let payment = 'pix';
  const subs = new Set();
  let items = load();

  function load() {
    try {
      const data = JSON.parse(storage.getItem(KEY) || 'null');
      if (!data || !Array.isArray(data.items)) return [];
      if (data.payment === 'card' || data.payment === 'pix') payment = data.payment;
      return data.items.map(normalizeItem).filter(Boolean);
    } catch { return []; }
  }
  function save() {
    try { storage.setItem(KEY, JSON.stringify({ items, payment, savedAt: Date.now() })); } catch { /* navegador sem armazenamento */ }
  }
  function emit() { save(); subs.forEach((fn) => fn(api)); }

  const api = {
    get items() { return items.slice(); },
    get payment() { return payment; },
    totals() { return totals(items, payment); },
    subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
    /** Retorna { ok, error } — erros de validação em português */
    add(raw) {
      const p = findProduct(raw?.id);
      if (!p) return { ok: false, error: 'Produto não encontrado.' };
      if (p.colors.length && !raw.color) return { ok: false, error: 'Escolha uma cor.' };
      if (!raw.size) return { ok: false, error: 'Escolha um tamanho.' };
      const it = normalizeItem(raw);
      if (!it) return { ok: false, error: 'Não foi possível adicionar esta opção.' };
      if (!isAvailable(p, it.color, it.size)) return { ok: false, error: 'Esta opção está esgotada.' };
      const ex = items.find((x) => lineKey(x) === lineKey(it));
      if (ex) ex.qty = clampQty(ex.qty + it.qty); else items.push(it);
      emit();
      return { ok: true };
    },
    setQty(key, qty) {
      const it = items.find((x) => lineKey(x) === key);
      if (!it) return;
      it.qty = clampQty(qty); emit();
    },
    remove(key) { items = items.filter((x) => lineKey(x) !== key); emit(); },
    clear() { items = []; emit(); },
    setPayment(v) { if (v === 'pix' || v === 'card') { payment = v; emit(); } },
    /** recarrega de outra aba */
    reload() { items = load(); subs.forEach((fn) => fn(api)); },
  };
  return api;
}

function safeStorage() {
  try { const t = '__oxy'; localStorage.setItem(t, t); localStorage.removeItem(t); return localStorage; }
  catch { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) }; }
}
export const STORAGE_KEY = KEY;
