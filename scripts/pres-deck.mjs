/* Дизайнерская презентация поставщика — единый эталон для всех.

   Раньше «красивые» деки собирались внешним инструментом, которого больше нет:
   отсюда разнобой (у одних 14 нарядных страниц, у других 2 текстовых) и враньё
   в шаблоне («355 позиций», «FDA») у тех, кому эти цифры не принадлежат. Здесь
   всё строится ТОЛЬКО из данных профиля, поэтому чужие факты попасть не могут.

   Вёрстка A4 без полей: обложка идёт навылет, внутренние страницы держат поля
   сами. Заглавные буквы к названиям брендов не применяем — турецкая локаль
   ломает на них i → İ (LICORNE → LİCORNE). */

import { pdfOwnerNote } from './supplier-pdf-disclosure.mjs';

export const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* Chrome's own bidi algorithm reorders a Latin/digit run by WORD when it sits
   inside an RTL (he, ar) paragraph with no Hebrew/Arabic letter to anchor it —
   "150 ml" prints as "ml 150", "SPF50+ PA++++" scrambles against the product
   name next to it. Isolating each non-RTL-script run in its own
   <bdi dir="ltr"> keeps it in its typed order regardless of the surrounding
   paragraph's direction.
   Same fix as scripts/gen-supplier-pdfs.mjs bidiSafe(); kept local here since
   this file has its own esc() and its own RTL_LANGS set ('he', 'ar'). */
const RTL_LANGS = new Set(['he', 'ar']);
export const bidiSafe = (s, lang) => {
  const str = String(s ?? '');
  if (!RTL_LANGS.has(lang)) return esc(str);
  return str.split(/([^֐-׿؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]+)/).map((run) => (
    run && /[A-Za-z0-9]/.test(run) ? `<bdi dir="ltr">${esc(run)}</bdi>` : esc(run)
  )).join('');
};

/* Затемнить/осветлить фирменный цвет — из него строим фон обложки. */
function shade(hex, f) {
  const n = parseInt(String(hex).replace('#', ''), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((x) => Math.max(0, Math.min(255, Math.round(x * f))));
  return '#' + c.map((x) => x.toString(16).padStart(2, '0')).join('');
}

export const chips = (arr, cls = 'chip') =>
  (arr || []).map((t) => `<span class="${cls}">${esc(t)}</span>`).join('');

/* R-087 (T-20261201-078): who owns the brand is one small line on the deck's
   last page, below the CTA — the cover (h1 below) stays brand-only. */
function brandNote(cfg, lang) {
  const note = pdfOwnerNote(lang, cfg.brand, cfg.supplier);
  return note ? `<div class="brand-note">${bidiSafe(note, lang)}</div>` : '';
}

/* Позиция каталога без фотографии — не пустая рамка, а плашка с монограммой,
   как на сайте (SupplierProfile.astro monogram()). Нужна там, где товар ещё
   не сфотографирован или физически не фотогеничен. */
export function monogram(name) {
  const words = String(name ?? '')
    .replace(/[®™]/g, ' ')
    .split(/[\s/,()–—-]+/)
    .filter((w) => w && !/^[\d.,%]+$/.test(w));
  if (!words.length) return '·';
  const first = words[0].replace(/[^A-Za-zÀ-ɏЀ-ӿ]/g, '');
  if (first.length >= 3 && first === first.toUpperCase()) return first.slice(0, 4);
  if (words.length === 1) return first.slice(0, 3).toUpperCase();
  return words.slice(0, 3).map((w) => w.charAt(0).toUpperCase()).join('');
}

/* Мотив обложки в манере самого бренда — тот же язык форм, что и на его странице
   сайта (см. voice в src/data/suppliers.ts и BrandField.astro). Рисуется поверх
   фирменного градиента, поэтому дек узнаётся как принадлежащий этому бренду. */
export function coverArt(voice, sky, accent) {
  const g = (inner) =>
    `<svg class="cover__art" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  switch (voice) {
    case 'natural':
      return g(
        `<path d="M600 -40c90-20 180 40 190 120 10 80-60 150-145 155-85 5-155-50-163-120-8-70 28-135 118-155Z" fill="${sky}" opacity=".22"/>` +
          `<path d="M40 430c60-46 130-28 146 20 16 48-28 96-89 92-61-4-91-44-57-112Z" fill="${sky}" opacity=".12"/>`,
      );
    case 'soft':
      return g(
        `<circle cx="640" cy="70" r="170" fill="${sky}" opacity=".2"/><circle cx="740" cy="250" r="105" fill="${accent}" opacity=".16"/>`,
      );
    case 'playful':
      return g(
        `<circle cx="660" cy="80" r="140" fill="${sky}" opacity=".24"/><circle cx="540" cy="240" r="38" fill="${accent}" opacity=".5"/>` +
          `<circle cx="742" cy="300" r="22" fill="${accent}" opacity=".35"/>`,
      );
    case 'premium':
      return g(
        `<g fill="none" stroke="${accent}" stroke-opacity=".38"><circle cx="660" cy="70" r="180" stroke-width="1.4"/>` +
          `<circle cx="660" cy="70" r="126" stroke-width="1" stroke-opacity=".26"/></g>`,
      );
    case 'pop':
      return g(
        `<rect x="600" y="0" width="200" height="150" fill="${sky}" opacity=".4"/><circle cx="560" cy="210" r="70" fill="${accent}" opacity=".3"/>`,
      );
    case 'minimal':
      return g(
        `<circle cx="660" cy="86" r="76" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.4"/>` +
          `<path d="M622 86h76M660 48v76" stroke="#fff" stroke-opacity=".2" stroke-width="1"/>`,
      );
    default: // clinical — сетка и крест
      return g(
        `<defs><pattern id="pg" width="40" height="40" patternUnits="userSpaceOnUse">` +
          `<path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity=".10" stroke-width="1"/></pattern></defs>` +
          `<rect width="800" height="520" fill="url(#pg)"/>` +
          `<g stroke="#fff" stroke-opacity=".22" fill="none" stroke-width="1.6"><path d="M636 74h44M658 52v44"/>` +
          `<circle cx="658" cy="74" r="38" stroke-opacity=".14"/></g>`,
      );
  }
}

export function deckCSS(C, voice) {
  const deep = C.deep || '#12306e';
  const sky = C.sky || '#4ca6fc';
  const bg = C.bg || '#f4f7fb';
  const line = C.line || '#e6ebf3';
  const accent = C.accent || sky;
  /* Та же логика, что на сайте: минимализм и премиум идут с засечным заголовком
     и почти прямым углом, органика и «поп» — с крупным скруглением. */
  const serif = voice === 'minimal' || voice === 'premium';
  const headFont = serif ? `Georgia, "Times New Roman", serif` : 'inherit';
  const radius = voice === 'minimal' ? '0.6mm' : voice === 'premium' ? '1mm' : voice === 'soft' || voice === 'natural' ? '5mm' : '3mm';
  return `
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: -apple-system, "Helvetica Neue", "Arial Unicode MS", Arial, sans-serif;
    color: #1c2430; -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .page { width: 210mm; height: 297mm; position: relative; overflow: hidden; page-break-after: always; background: #fff; }
  .page:last-child { page-break-after: auto; }
  .pad { padding: 20mm 18mm 16mm; height: 100%; display: flex; flex-direction: column; }

  /* ── обложка: текст сверху, фото широкой полосой снизу.
     Фото у поставщиков горизонтальные — вертикальная колонка резала их неудачно. ── */
  .cover { background: linear-gradient(165deg, ${shade(deep, 1.0)}, ${shade(deep, 0.66)}); color: #fff;
           display: flex; flex-direction: column; }
  .cover__t { padding: 26mm 18mm 0; flex: 1; }
  .cover__ph { height: 42%; background: ${bg}; }
  .cover__ph img { width: 100%; height: 100%; object-fit: cover; object-position: center 62%; display: block; }
  /* Без text-transform: в турецкой локали заглавные превращают i в İ и коверкают
     названия брендов (LICORNE -> LİCORNE). Разрядки и размера достаточно. */
  .eyebrow { font-size: 8.5pt; letter-spacing: .22em; opacity: .72; font-weight: 700; }
  .cover__logo { display: inline-block; background: #fff; border-radius: 2mm; padding: 3mm 6mm; margin-bottom: 6mm; }
  .cover__logo img { height: 10mm; display: block; }
  .cover h1 { font-size: 38pt; line-height: 1.02; margin: 9mm 0 0; font-weight: 800; letter-spacing: -.025em; }
  .cover .tag { font-size: 13pt; font-style: italic; opacity: .88; margin-top: 5mm; max-width: 150mm; }
  .cover .desc { font-size: 10.5pt; line-height: 1.6; opacity: .9; margin-top: 6mm; max-width: 150mm; }

  /* ── внутренние страницы ── */
  .lbl { font-size: 8pt; letter-spacing: .2em; color: ${sky}; font-weight: 800; }
  h2 { color: ${deep}; font-size: 21pt; font-weight: 800; margin: 3mm 0 0; letter-spacing: -.015em; line-height: 1.15; }
  .rule { width: 18mm; height: 3px; background: ${sky}; border-radius: 2px; margin: 4mm 0 6mm; }
  p { font-size: 10.5pt; line-height: 1.6; color: #2c3542; margin: 0 0 3.5mm; }
  .chips { display: flex; flex-wrap: wrap; gap: 2mm; margin-top: 2mm; }
  .chip { background: ${bg}; color: ${deep}; font-size: 8.5pt; font-weight: 700;
          padding: 1.8mm 3.6mm; border-radius: 20px; border: 1px solid ${line}; }

  .cards { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; margin-top: 2mm; }
  .card { border: 1px solid ${line}; border-left: 3px solid ${deep}; border-radius: 3mm;
          padding: 4mm 4.5mm; break-inside: avoid; background: #fff; }
  .card__ph { height: 22mm; background: ${bg}; border: 1px solid ${line}; border-radius: 2mm;
              margin-bottom: 3mm; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .card__ph img { max-width: 80%; max-height: 85%; object-fit: contain; }
  .card .n { font-weight: 800; color: ${deep}; font-size: 11pt; margin-bottom: 1.5mm; }
  .card .d { font-size: 9pt; line-height: 1.5; color: #48525f; }

  .rows { margin-top: 1mm; }
  .row { padding: 3.5mm 0; border-bottom: 1px solid ${line}; break-inside: avoid; }
  .row .n { font-weight: 800; color: ${deep}; font-size: 10.5pt; }
  .row .d { font-size: 9.5pt; line-height: 1.5; color: #48525f; margin-top: 1mm; }

  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-top: 2mm; }
  .prod { break-inside: avoid; }
  .prod__ph { height: 34mm; background: ${bg}; border: 1px solid ${line}; border-radius: 3mm;
              display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .prod__ph img { max-width: 88%; max-height: 88%; object-fit: contain; }
  .prod__mono { font-size: 13pt; font-weight: 800; letter-spacing: .06em; color: ${deep}; opacity: .42; }
  .prod .n { font-size: 8.5pt; font-weight: 700; color: #1c2430; margin-top: 2mm; line-height: 1.35; }
  .prod .v { font-size: 8pt; color: #7b8593; margin-top: .8mm; }
  .grid--few { margin-top: 5mm; }
  .grid--few .prod__ph { height: 78mm; }
  .grid--few .prod .n { font-size: 10.5pt; }
  .grid--few .prod .d { font-size: 8.5pt; line-height: 1.5; color: #48525f; margin-top: 2mm; }

  .terms .lab { font-weight: 800; color: ${deep}; font-size: 10pt; }
  .terms .val { font-size: 9.5pt; color: #48525f; line-height: 1.5; margin-top: 1mm; }
  .disc { color: #98a1ad; font-size: 8.5pt; line-height: 1.5; margin-top: 5mm; }
  .cta { margin-top: auto; background: ${bg}; border: 1px solid ${line}; border-radius: 4mm; padding: 6mm; }
  .cta .h { font-weight: 800; color: ${deep}; font-size: 13pt; }
  .cta .d { font-size: 9.5pt; color: #48525f; margin-top: 2mm; line-height: 1.55; }
  .foot { margin-top: auto; padding-top: 5mm; display: flex; justify-content: space-between;
          font-size: 7.5pt; color: #98a1ad; border-top: 1px solid ${line}; }
  .brand-note { color: #98a1ad; font-size: 7.5pt; line-height: 1.5; margin-top: 3mm; }

  /* ── страница одного продукта (cfg.productPages) ── */
  .pp { display: grid; grid-template-columns: 72mm 1fr; gap: 8mm; }
  .pp__ph { height: 84mm; background: ${bg}; border: 1px solid ${line}; border-radius: ${radius}; overflow: hidden; }
  .pp__ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .pp__spec { border-top: 1px solid ${line}; }
  .pp__spec > div { display: grid; grid-template-columns: 30mm 1fr; gap: 3mm; padding: 2.2mm 0; border-bottom: 1px solid ${line}; font-size: 9.5pt; line-height: 1.4; }
  .pp__spec dt { color: #7b8593; }
  .pp__spec dd { margin: 0; font-weight: 700; color: ${deep}; }
  .pp__sub { font-size: 11.5pt; color: ${deep}; font-weight: 700; margin: 0 0 4mm; line-height: 1.4; }
  .pp__h { font-weight: 800; color: ${deep}; font-size: 10.5pt; margin: 4mm 0 1.2mm; }
  .pp p, .pp__full p, .pp__full li { font-size: 9.5pt; line-height: 1.5; margin: 0 0 1.5mm; color: #2c3542; }
  .pp .chip { font-size: 7.6pt; padding: 1.2mm 2.6mm; }
  .pp .chips { gap: 1.4mm; }
  .pp + .pp__full { margin-top: 1mm; }
  .pp__full ol { margin: 0; padding-inline-start: 5mm; }
  .pp__full .pp__inci { font-size: 7.8pt; line-height: 1.5; color: #48525f; }

  /* ── манера бренда: идёт последней, поэтому перекрывает базовые правила ── */
  .cover__art { position: absolute; inset: 0; width: 100%; height: 100%; }
  .cover__t, .cover__ph { position: relative; z-index: 1; }
  .cover h1, h2 { font-family: ${headFont}; }
  .card, .prod__ph { border-radius: ${radius}; }
  .rule { background: ${accent}; }
`;
}

/** Одна внутренняя страница. */
/* Разбиение длинного раздела на несколько страниц.
   Страница дека имеет фиксированный размер 210×297 мм и `overflow: hidden`,
   а `.cta` и `.foot` оба стоят на `margin-top: auto`. Когда содержимого больше,
   чем помещается, эти блоки просто выдавливаются за нижний край и обрезаются —
   так у sunpure на третьей странице пропадала строка «Essential and cold pressed
   oils», а у licorne на последней уезжал подвал. Считаем не количество, а объём
   текста: длинное описание занимает столько же места, сколько три коротких. */
const chunkBy = (items, budget, maxCount, weigh) => {
  const out = []; let cur = []; let w = 0;
  for (const it of items) {
    const iw = weigh(it);
    if (cur.length && (w + iw > budget || cur.length >= maxCount)) { out.push(cur); cur = []; w = 0; }
    cur.push(it); w += iw;
  }
  if (cur.length) out.push(cur);
  return out;
};

const page = (cfg, lbl, title, body, extra = '') => `
  <div class="page"><div class="pad">
    <div class="lbl">${esc(lbl)}</div>
    <h2>${esc(title)}</h2>
    <div class="rule"></div>
    ${body}
    ${extra}
    <div class="foot"><span>${esc(cfg.brand)}</span><span>Teranova Group</span></div>
  </div></div>`;

/**
 * @param cfg   запись поставщика (supplier, brand, colors, certs)
 * @param lang  язык
 * @param d     данные презентации (presData): tagline/descriptor/about/facts/lines/tech/formats/exportNote/ui
 * @param t     данные условий (termsData): terms/terms_h/terms_disc
 * @param cat   каталог [{line, items:[{name, img, volume}]}] или null
 * @param hero  абсолютный путь к обложечному фото или null
 * @param logo  абсолютный путь к логотипу поставщика на обложке или null
 */
export function deckHTML(cfg, lang, d, t, cat, hero, logo) {
  const u = d.ui || {};
  const P = [];
  /* bidiSafe() isolates Latin/digit runs so they don't get word-reordered inside
     RTL (he) text. Applied ONLY to the catalog grid below (product name + volume,
     e.g. "150 ml", "SPF50+ PA++++") — the one spot proven broken (HQ review
     07.11). Flowing prose elsewhere (about/lines/tech/terms) reads correctly
     as plain Hebrew+embedded-Latin today; wrapping every run there was tried
     and it ate the spaces at each Hebrew/Latin boundary in Chrome's print
     renderer ("ABELTYהוא" instead of "ABELTY הוא") — a worse regression than
     the bug it would have pre-empted. Keep this narrow. */
  const T = (s) => bidiSafe(s, lang);

  /* 1. Обложка */
  P.push(`
  <div class="page cover">
    ${coverArt(cfg.voice, cfg.colors?.sky || '#4ca6fc', cfg.colors?.accent || '#ffffff')}
    <div class="cover__t">
      ${logo ? `<div class="cover__logo"><img src="file://${logo}"></div>` : ''}
      <div class="eyebrow">Teranova · ${esc(u.profile_sup || 'Supplier profile')}</div>
      <h1>${esc(cfg.brand)}</h1>
      ${d.tagline ? `<div class="tag">${esc(d.tagline)}</div>` : ''}
      <div class="desc">${esc(d.descriptor)}</div>
    </div>
    <div class="cover__ph">${hero ? `<img src="file://${hero}">` : ''}</div>
  </div>`);

  /* 2. О компании. cfg.compactTech folds a short Technology section into this
     page instead of giving it a near-empty page of its own (D-1000-class fix:
     a brand with 2-3 approach bullets left a ~30%-filled page). */
  const aboutBody = (d.about || []).map((p) => `<p>${esc(p)}</p>`).join('') +
    `<div class="chips">${chips(d.facts)}</div>`;
  const techRowsHTML = (items) => `<div class="rows">${items.map((x) => `<div class="row"><div class="n">${esc(x.name)}</div><div class="d">${esc(x.note)}</div></div>`).join('')}</div>`;
  if (cfg.compactTech && (d.tech || []).length) {
    P.push(page(cfg, u.profile_sup || 'Supplier profile', u.about_h || 'About the company',
      aboutBody + `<div class="lbl" style="margin-top:7mm">${esc(u.tech_h || 'Technology')}</div>` + techRowsHTML(d.tech)));
  } else {
    P.push(page(cfg, u.profile_sup || 'Supplier profile', u.about_h || 'About the company', aboutBody));
  }

  /* 3а. cfg.productPages: по странице на продукт вместо страниц линеек и каталога.
     Для марок с двумя-тремя продуктами, где те страницы оставались полупустыми. */
  const products = cfg.productPages ? (d.products || []) : [];
  products.forEach((x, i) => {
    const l = u.product || {};
    const spec = [['volume', x.volume], ['skin', x.skin], ['texture', x.texture], ['pack', x.pack]].filter(([, v]) => v);
    const sec = (h, body) => (body ? `<div class="pp__h">${esc(h)}</div>${body}` : '');
    P.push(page(cfg, `${l.step || ''} ${i + 1} / ${products.length}`.trim(), x.name, `
      <div class="pp">
        <div class="pp__ph">${x.abs ? `<img src="file://${x.abs}">` : ''}</div>
        <div>
          <div class="pp__sub">${esc(x.tagline)}</div>
          <dl class="pp__spec" style="margin:0">${spec.map(([k, v]) => `<div><dt>${esc(l[k])}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          ${sec(l.actives, `<div class="chips">${chips(x.actives)}</div>`)}
        </div>
      </div>
      <div class="pp__full">
        ${sec(l.purpose, (x.about || []).map((q) => `<p>${esc(q)}</p>`).join(''))}
        ${sec(l.howto, `<ol>${(x.howto || []).map((q) => `<li>${esc(q)}</li>`).join('')}</ol>`)}
        ${sec(l.caution, x.caution ? `<p>${esc(x.caution)}</p>` : '')}
        ${sec(l.inci, x.inci ? `<p class="pp__inci" dir="ltr">${esc(x.inci)}</p>` : '')}
      </div>`));
  });

  /* 3. Линейки — при большом объёме разносятся на несколько страниц.
     Карточка несёт фото товара линейки, когда каталог содержит позицию
     с тем же именем линейки (см. linesWithPhotos в gen-supplier-pdfs.mjs);
     без совпадения .abs просто нет, и карточка остаётся текстовой, как раньше. */
  if (!products.length && (d.lines || []).length) {
    const groups = chunkBy(d.lines, 1150, 7, (l) => (l.name || '').length + (l.note || '').length);
    groups.forEach((g, i) => P.push(page(cfg, cfg.brand,
      (u.lines_h || 'Product lines') + (groups.length > 1 ? ` (${i + 1}/${groups.length})` : ''),
      `<div class="cards">${g.map((l) => `<div class="card">${l.abs ? `<div class="card__ph"><img src="file://${l.abs}"></div>` : ''}<div class="n">${T(l.name)}</div><div class="d">${T(l.note)}</div></div>`).join('')}</div>`)));
  }

  /* 4. Подход и производство — то же разбиение по объёму; пропускается,
     когда раздел уже ушёл на страницу «О компании» (cfg.compactTech). */
  if (!cfg.compactTech && (d.tech || []).length) {
    const groups = chunkBy(d.tech, 1250, 5, (x) => (x.name || '').length + (x.note || '').length);
    groups.forEach((g, i) => P.push(page(cfg, cfg.brand,
      (u.tech_h || 'Approach and manufacturing') + (groups.length > 1 ? ` (${i + 1}/${groups.length})` : ''),
      `<div class="rows">${g.map((x) => `<div class="row"><div class="n">${esc(x.name)}</div><div class="d">${esc(x.note)}</div></div>`).join('')}</div>`)));
  }

  /* 5. Каталог — по 12 позиций с фото на страницу.
     Здесь стоял slice(0, 12): всё, что не помещалось на одну страницу,
     молча исчезало из презентации. У крупных поставщиков так терялось
     до трёх четвертей ассортимента. Теперь каталог разбивается на
     страницы, как разделы выше. Пояснение печатаем только на первой,
     иначе оно съедает место под товары на каждой. */
  if (!products.length && cat && cat.length) {
    /* Разбиение на страницы по 12 позиций максимум греди жадно — последняя
       страница часто получала 1 позицию на 11 пустых мест (DAILY COMMA:
       73 позиции → 6×12 + 1×1). Балансируем: считаем число страниц от
       максимума на страницу, затем делим поровну, чтобы последняя страница
       была полной настолько, насколько другие. */
    const flat = cat.flatMap((g) => g.items);
    const maxPerPage = 12;
    const numPages = Math.max(1, Math.ceil(flat.length / maxPerPage));
    const perPage = Math.ceil(flat.length / numPages);
    const pages = chunkBy(flat, Infinity, perPage, () => 1);
    /* Страница с меньше чем на полный грид (3 колонки × 4 ряда) рядов товара
       иначе оставляет пустой нижний блок перед подвалом — так на KO-деке
       Cheon365 (9 позиций = 3 ряда) страница 4 заполнялась едва на 56% и
       вернулась с проверки (T-20261106-096). flex:1 + space-evenly растягивает
       сами ряды на всю доступную высоту страницы вместо того, чтобы копить
       пустоту внизу; на полном гриде (4 ряда) инлайн-стиль не добавляется —
       вид не меняется. */
    const fullRows = Math.ceil(maxPerPage / 3);
    /* A catalogue of three or fewer products filled one short row and left
       the rest of the page empty (Dr.Pelo, T-20261114-091). Such a page shows
       each product large, with its catalogue note, instead of a stretched row. */
    if (flat.length <= 3 && pages.length === 1) {
      const notes = d.catalogNotes || [];
      P.push(page(cfg, cfg.brand, u.catalog_h || u.products_h || 'Product catalog',
        (u.products_note ? `<p>${esc(u.products_note)}</p>` : '') +
        `<div class="grid grid--few">${flat.map((it, k) => `
          <div class="prod">
            <div class="prod__ph">${it.abs ? `<img src="file://${it.abs}">` : `<span class="prod__mono">${T(monogram(it.name))}</span>`}</div>
            <div class="n">${T(it.name)}</div>
            ${it.volume ? `<div class="v">${T(it.volume)}</div>` : ''}
            ${notes[k] ? `<div class="d">${esc(notes[k])}</div>` : ''}
          </div>`).join('')}</div>`));
    } else
    pages.forEach((items, i) => {
      const rows = Math.ceil(items.length / 3);
      const gridStyle = rows < fullRows ? ' style="flex:1;align-content:space-evenly"' : '';
      P.push(page(cfg, cfg.brand,
        (u.catalog_h || u.products_h || 'Product catalog') + (pages.length > 1 ? ` (${i + 1}/${pages.length})` : ''),
        (i === 0 && u.products_note ? `<p>${esc(u.products_note)}</p>` : '') +
        `<div class="grid"${gridStyle}>${items.map((it) => `
          <div class="prod">
            <div class="prod__ph">${it.abs ? `<img src="file://${it.abs}">` : `<span class="prod__mono">${T(monogram(it.name))}</span>`}</div>
            <div class="n">${T(it.name)}</div>
            ${it.volume ? `<div class="v">${T(it.volume)}</div>` : ''}
          </div>`).join('')}</div>`));
    });
  }

  /* 6. Сертификаты, форматы, экспорт. cfg.compactExport folds this block into
     the top of the Terms page (7) instead of a standalone page — same fix as
     cfg.compactTech above, for suppliers whose export/certs/formats text is
     too short to carry a page alone. */
  const certsBlock = (cfg.certs || []).length
    ? `<div class="lbl" style="margin-top:2mm">${esc(u.certs_h || 'Certifications')}</div>
       <div class="chips">${chips(cfg.certs)}</div>
       ${u.certs_note ? `<div class="disc">${esc(u.certs_note)}</div>` : ''}` : '';
  const formatsBlock = (d.formats || []).length
    ? `<div class="lbl" style="margin-top:7mm">${esc(u.formats_h || 'Product formats')}</div>
       <div class="chips">${chips(d.formats)}</div>` : '';
  const exportBlock = `<p>${esc(d.exportNote)}</p>${certsBlock}${formatsBlock}`;
  if (!cfg.compactExport && !products.length) P.push(page(cfg, cfg.brand, u.export_h || 'Export and markets', exportBlock));

  /* 7. Условия и контакт */
  {
    /* noTerms: termsData() falls back to the product lines, which already have
       their own page — an identical second page is not "terms". */
    const rows = cfg.noTerms ? [] : (t.terms || []);
    const groups = chunkBy(rows, 1150, 7, (x) => (x.label || '').length + (x.value || '').length);
    groups.forEach((g, i) => {
      const first = i === 0;
      const last = i === groups.length - 1;
      P.push(page(cfg, cfg.brand,
        cfg.compactExport ? (u.export_h || 'Export and markets') : ((t.terms_h || 'Terms of cooperation') + (groups.length > 1 ? ` (${i + 1}/${groups.length})` : '')),
        (cfg.compactExport && first ? exportBlock : '') +
        (cfg.compactExport ? `<div class="lbl" style="margin-top:7mm">${esc(t.terms_h || 'Terms of cooperation')}</div>` : '') +
        `<div class="terms">${g.map((x) => `<div class="row"><div class="lab">${esc(x.label)}</div><div class="val">${esc(x.value)}</div></div>`).join('')}</div>` +
        (last ? `<div class="disc">${esc(t.terms_disc)}</div>` : '')));
    });
    /* The CTA and the brand-owner footnote (R-087) always get a page of
       their own now, instead of riding on the last terms-rows page: that
       page is a fixed-height .page with overflow:hidden, and appending the
       CTA/footnote there risked them being clipped below the bottom edge
       whenever the rows above were tall enough — char-count budgeting
       doesn't track the fixed per-row box height, so it judged the page as
       having room when it didn't (T-20261203-022, cellaheal: the footnote
       vanished from the output entirely). */
    P.push(page(cfg, cfg.brand, products.length ? (u.export_h || 'Export and markets') : (u.cta_h || 'Interested in this supplier?'),
      `${products.length ? exportBlock + `<div class="lbl" style="margin:9mm 0 3mm">${esc(u.cta_h || '')}</div>` : ''}<div class="cta"${products.length ? ' style="margin-top:0"' : ''}><div class="d">${esc(u.cta_d || '')}</div>
       <div class="d" style="font-weight:700">Teranova Group · info@teranovagroup.com · teranovagroup.com</div></div>`,
      brandNote(cfg, lang)));
  }

  const dir = RTL_LANGS.has(lang) ? 'rtl' : 'ltr';
  return `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8">
    <style>${deckCSS(cfg.colors || {}, cfg.voice)}${dir === 'rtl' ? 'body{direction:rtl;text-align:right}.foot{flex-direction:row-reverse}' : ''}</style></head><body>${P.join('')}</body></html>`;
}
