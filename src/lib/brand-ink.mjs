/* Читаемый «цвет чернил» марки (T-20261201-132, Антон 01.12.2026).

   Фирменный светлый цвет марки (brandColors.sky) на странице профиля служит
   и цветом текста: слоган, надпись над названием, подписи разделов, ссылки
   «подробнее», цена, значки. У многих марок он на белом даёт меньше 4,5:1
   (WCAG AA) — текст бледный. Здесь из цветов марки подбирается ближайший
   к sky оттенок, который читается и на белом, и на фоне марки (brandColors.bg):
   sky постепенно смешивается с deep (тёмным цветом марки), пока контраст не
   станет ≥ 4.5. Если sky и так читается — он и возвращается, страница не
   меняется. Plain ESM: используется и шаблоном, и проверкой в сборке
   (scripts/check-brand-contrast.mjs). */

export const MIN_TEXT_CONTRAST = 4.5;

/* oklch(L% C H) → sRGB 0..255 (формулы Björn Ottosson, OKLab). */
function parseOklch(str) {
  const m = String(str).match(/oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)/i);
  if (!m) return null;
  const L = m[2] ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
  const C = parseFloat(m[3]); const h = (parseFloat(m[4]) * Math.PI) / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;
  const [l, mm, s] = [l_ ** 3, m_ ** 3, s_ ** 3];
  const lin = [
    4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * mm + 1.7076147010 * s,
  ];
  return lin.map((v) => {
    const c = Math.min(1, Math.max(0, v));
    return 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
  });
}

function parseHex(hex) {
  const ok = parseOklch(hex);
  if (ok) return ok;
  const h = String(hex).trim().replace(/^#/, '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6);
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`brand-ink: not a hex colour: ${hex}`);
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}
const toHex = (rgb) => '#' + rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('').toUpperCase();

function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const la = luminance(typeof a === 'string' ? parseHex(a) : a);
  const lb = luminance(typeof b === 'string' ? parseHex(b) : b);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

/** Худший контраст цвета на светлых фонах страницы профиля: белый и фон марки. */
export function worstContrast(color, bg = '#FFFFFF') {
  return Math.min(contrast(color, '#FFFFFF'), contrast(color, bg || '#FFFFFF'));
}

/** Читаемый цвет текста из цветов марки. */
export function brandInk({ sky, deep, bg }) {
  const s = parseHex(sky);
  const surfaces = ['#FFFFFF', bg || '#FFFFFF'];
  const ok = (rgb) => surfaces.every((f) => contrast(rgb, f) >= MIN_TEXT_CONTRAST);
  if (ok(s)) return String(sky).trim();
  const d = parseHex(deep);
  for (let t = 0.05; t <= 1.0001; t += 0.05) {
    const c = mix(s, d, t);
    if (ok(c)) return toHex(c);
  }
  // deep сам не читается (почти не бывает) — темним до чёрного.
  for (let t = 0.05; t <= 1.0001; t += 0.05) {
    const c = mix(d, [0, 0, 0], t);
    if (ok(c)) return toHex(c);
  }
  return '#000000';
}
