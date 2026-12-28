/* Generate per-page Open Graph share images (1200x630) so profiles, categories and
   blog posts get individual link previews instead of one generic card.
   Run: node scripts/gen-og.mjs
   Output: public/brand/og-<slug>.png (suppliers), og-cat-<key>.png (categories),
           og-blog-<slug>.png (articles). Language-neutral, EN text (Latin/Cyrillic
           safe for the bundled fonts). og-default.png stays as the fallback. */
import sharp from 'sharp';
import esbuild from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, '../public/brand');

/* blog.json alone misses posts added via the per-supplier blog-*.ts extension
   files (cellaheal, dr-pelo, arming, veo-biotech, …) merged in by blog.ts —
   those posts rendered with a 404 og:image. Bundle blog.ts with esbuild so
   every post, from either source, gets a card. */
async function loadAllPosts() {
  const result = await esbuild.build({
    entryPoints: [resolve(__dirname, '../src/data/blog.ts')],
    bundle: true, format: 'esm', platform: 'node', write: false,
  });
  const tmp = resolve(os.tmpdir(), `blog-bundle-${Date.now()}-${process.pid}.mjs`);
  fs.writeFileSync(tmp, result.outputFiles[0].text);
  try {
    return (await import(tmp)).posts;
  } finally {
    fs.unlinkSync(tmp);
  }
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* naive word-wrap to N lines by max chars per line */
function wrap(text, max, maxLines) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; }
    else cur = (cur + ' ' + w).trim();
    if (lines.length === maxLines - 1) { // last line: dump remaining
      const rest = words.slice(words.indexOf(w)).join(' ');
      cur = rest.length > max ? rest.slice(0, max - 1) + '…' : rest;
      lines.push(cur); return lines;
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, maxLines);
}

function card({ eyebrow, title, accent = '#3F7AE0', footer = 'Verified Korean suppliers · full deal support' }) {
  const lines = wrap(title, 26, 3);
  const fs0 = lines.length >= 3 ? 60 : 68;
  const startY = 300 - (lines.length - 1) * (fs0 * 0.58);
  const titleSvg = lines
    .map((l, i) => `<text x="96" y="${Math.round(startY + i * fs0 * 1.12)}" font-family="Manrope, 'DejaVu Sans', sans-serif" font-size="${fs0}" font-weight="800" letter-spacing="-1" fill="#F4F7FB">${esc(l)}</text>`)
    .join('');
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bg" cx="78%" cy="-10%" r="120%">
        <stop offset="0%" stop-color="#102a52"/><stop offset="48%" stop-color="#0b1b35"/><stop offset="100%" stop-color="#081325"/>
      </radialGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.40"/><stop offset="70%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="tile" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3F7AE0"/><stop offset="1" stop-color="#0B1B35"/></linearGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="60%" stop-color="#CBD4E0"/><stop offset="100%" stop-color="#EDF1F6"/></linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <circle cx="980" cy="40" r="460" fill="url(#glow)"/>
    <g stroke="#ffffff" stroke-opacity="0.05" stroke-width="1">
      ${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 96}" y1="0" x2="${i * 96}" y2="630"/>`).join('')}
      ${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${i * 96}" x2="1200" y2="${i * 96}"/>`).join('')}
    </g>
    <rect x="96" y="86" width="12" height="34" rx="3" fill="${accent}"/>
    <text x="120" y="112" font-family="Manrope, 'DejaVu Sans', sans-serif" font-size="24" font-weight="700" letter-spacing="3" fill="#9FB3CE">${esc(eyebrow.toUpperCase())}</text>
    ${titleSvg}
    <g transform="translate(96 520)">
      <rect x="0" y="0" width="52" height="52" rx="14" fill="url(#tile)"/>
      <rect x="12" y="14" width="28" height="5.2" rx="2.6" fill="#EDF1F6"/>
      <rect x="23.3" y="14" width="5.2" height="25" rx="2.6" fill="#EDF1F6"/>
      <text x="70" y="26" font-family="Manrope, 'DejaVu Sans', sans-serif" font-size="27" font-weight="800" letter-spacing="-0.5" fill="url(#metal)">Teranova <tspan fill="${accent}">Group</tspan></text>
      <text x="70" y="48" font-family="Manrope, 'DejaVu Sans', sans-serif" font-size="17" font-weight="500" fill="#8598B4">${esc(footer)}</text>
    </g>
  </svg>`;
}

async function render(name, opts) {
  await sharp(Buffer.from(card(opts))).png().toFile(resolve(OUT, name));
  process.stdout.write(` ${name.replace('og-', '').replace('.png', '')}`);
}

/* Data (EN, language-neutral). */
const CATS = {
  marine: 'Marine supply', cosmetics: 'Cosmetics & care (OEM/ODM)', medical: 'Medical & aesthetics',
  industrial: 'Industrial equipment', transport: 'Commercial & special vehicles', adjacent: 'Adjacent sectors', chemical: 'Chemicals & materials',
  research: 'Research institutes & R&D',
  /* Не категория каталога, а подборка внутри косметики — карточка ей нужна такая же. */
  'hair-scalp': 'Hair & scalp care',
};
const SUPPLIERS = {
  sante: { eyebrow: 'Supplier profile', title: 'SANTE COSMETICS · Dr.SANTE — Korean aesthetic skincare' },
  dreamcos: { eyebrow: 'Supplier profile', title: 'DREAMCOS — Korean K-beauty group (OEM/ODM & brands)', accent: '#c9a15f' },
  dongdonggurimoo: { eyebrow: 'Supplier profile', title: 'LEBELAGE & HEEYUL — Korean cosmetics by DONGDONGGURIMOO', accent: '#4e9c7f' },
  'ck-regeon': { eyebrow: 'Supplier profile', title: 'CK REGEON — Korean scalp & hair care science', accent: '#4fbfae' },
  jetsglobal: { eyebrow: 'Supplier profile', title: 'TOM-TIT-TOT by JETSGLOBAL — Korean aesthetic skincare', accent: '#c19a5b' },
  pineworld: { eyebrow: 'Supplier profile', title: 'RAVIEL by PINE WORLD — Korean skincare (brightening, firmness, hydration)', accent: '#c68aa6' },
  cayclly: { eyebrow: 'Supplier profile', title: 'CAYCLLY — Korean clean beauty · beer-yeast hair care', accent: '#a8394a' },
  kift: { eyebrow: 'Supplier profile', title: 'KIFT — Korean all-in-one high-efficiency skincare', accent: '#2f6fb0' },
  icelmedi: { eyebrow: 'Supplier profile', title: 'iCELmedi — cellmedics cosmeceuticals & KERASON devices', accent: '#17788f' },
  'three-days-love': { eyebrow: 'Supplier profile', title: 'THREE DAYS LOVE — K-beauty cosmeceuticals · SPICUS® & EXOMERE', accent: '#e0562e' },
  licorne: { eyebrow: 'Supplier profile', title: 'LICORNE by Limetree — Korean vegan skincare for sensitive skin', accent: '#4e9c6b' },
  cubecap: { eyebrow: 'Supplier profile', title: 'COCAPS by CUBE CAP — Korean single-dose cosmetic capsules', accent: '#1f7ec4' },
  doobom: { eyebrow: 'Supplier profile', title: 'DOOBOM — Korean professional aesthetic skincare & device programs', accent: '#2f9c8a' },
  cocospack: { eyebrow: 'Supplier profile', title: 'COCOSPACK — Korean cosmetic packaging (full in-house cycle)', accent: '#2d2da8' },
  multifit: { eyebrow: 'Supplier profile', title: 'MULTIFIT — solar panel cleaning robots & brushes', accent: '#f2b21c' },
  sunpure: { eyebrow: 'Supplier profile', title: 'Sunpure Extracts — standardised botanical actives from India', accent: '#4e9a5f' },
  biopt: { eyebrow: 'Supplier profile', title: 'VENDERMA by BIOPT — Korean exosome derma skincare', accent: '#c0392b' },
  loobee: { eyebrow: 'Supplier profile', title: 'LOOBEE — Korean skincare for sensitive skin', accent: '#3e9b72' },
  'slow-lounge': { eyebrow: 'Supplier profile', title: 'SLOW LOUNGE by TeamPass — Korean hand, body and lip care', accent: '#B8823C' },
  aberede: { eyebrow: 'Supplier profile', title: 'ABEREDE by Lubedecacorn Global — Korean vegan derma-cosmetics', accent: '#CE3A32' },
  aoi: { eyebrow: 'Supplier profile', title: 'aoi by Red Purple Blue — Korean skincare with concentrations shown openly', accent: '#D96A93' },
  fau: { eyebrow: 'Supplier profile', title: 'FAU — Korean professional aesthetic skincare, ten lines for the treatment room', accent: '#EE6C1F' },
  sprx: { eyebrow: 'Supplier profile', title: 'SPRX — Korean health functional foods for weight control', accent: '#B9616D' },
  'glow-pumpkin': { eyebrow: 'Supplier profile', title: 'Glow Pumpkin by FAU — the Korean retail line: peel, cushions and SPF 50+', accent: '#F97316' },
  hanscos: { eyebrow: 'Supplier profile', title: 'HANSCOS — Korean OEM/ODM cosmetics plant with in-house packaging', accent: '#4E8299' },
  joycos: { eyebrow: 'Supplier profile', title: 'Joycos — black ginseng, honey and make-up from Seoul', accent: '#A9793A' },
  maoom: { eyebrow: 'Supplier profile', title: 'MAOOM — Korean NAD skincare with a result in one use', accent: '#E2231A' },
  skinroom: { eyebrow: 'Supplier profile', title: 'SkinRoom — Korean OBM studio: your own brand in 90 days', accent: '#C9A227' },
  'rnh-bio': { eyebrow: 'Supplier profile', title: 'RNH BIO · EXOLUNA — Korean exosomes made in-house, for scalp care and clinics', accent: '#67BE45' },
  agerin: { eyebrow: 'Supplier profile', title: 'AGERIN by AGERA BioTech — Korean derma-cosmetics on a patented Ageratum extract', accent: '#2E7D5B' },
  btf: { eyebrow: 'Supplier profile', title: 'BTF — Ultrasonic Duo, a Korean home HIFU + SDM beauty device', accent: '#E2691F' },
  // Use the official logo unchanged: no country or deal claims on this profile.
  'desert-free': { officialAsset: '../src/assets/suppliers/desert-free/logo.png' },
  'dr-pelo': { eyebrow: 'Supplier profile', title: 'Dr.Pelo — Korean functional scalp care for hair loss, MFDS-registered', accent: '#7A2E6E' },
  whamisa: { eyebrow: 'Supplier profile', title: 'WHAMISA by ENS Korea — organic fermented skincare, hair and body care', accent: '#5E7C3D' },
  'veo-biotech': { eyebrow: 'Supplier profile', title: 'VEO Biotech — Helio PDRN, natural-source Sodium DNA raw material', accent: '#2F7D99' },
  arming: { eyebrow: 'Supplier profile', title: 'Enveco Cosmetic / ARMING — MFDS functional skincare, hair care, OEM/ODM', accent: '#2F4F8A' },
  themaqueen: { eyebrow: 'Supplier profile', title: 'THEMAQUEEN — Korean cooling, cleansing and scalp-care accessories', accent: '#7A919B' },
  'vegan-nature': { eyebrow: 'Supplier profile', title: 'Vegan Nature — Korean solid shampoo and treatment bars', accent: '#7AC7A6' },
  chaewun: { eyebrow: 'Supplier profile', title: 'CHAEWUN — Korean Pudding Mist Ampoules by Twelve Global', accent: '#CE6F93' },
  acfit: { eyebrow: 'Supplier profile', title: 'ACFIT — Korean professional skincare, V-SANG BETA-G line', accent: '#275F92' },
  'plk-lift': { eyebrow: 'Supplier profile', title: 'PLK Lift — Chinese spider cranes, boom lifts and vacuum lifters', accent: '#2E8B57' },
  oavo: { eyebrow: 'Supplier profile', title: 'OAVO — Korean skincare inspired by Korean tradition', accent: '#9C7A4E' },
  aromaflavum: { eyebrow: 'Supplier profile', title: 'A’ROMAFLAVUM — Korean fragrance developer and OEM/ODM manufacturer', accent: '#076AA3' },
  koy: { eyebrow: 'Supplier profile', title: 'KOY by Brandholder — Korean premium skincare brand', accent: '#8D7D75' },
  'du-cosmetic': { eyebrow: 'Supplier profile', title: 'DU Cosmetic — Korean colour cosmetics in spout packaging', accent: '#B5605A' },
  ooznary: { eyebrow: 'Supplier profile', title: 'Ooznary — Korean skincare by DOTS CORPORATION', accent: '#7C8A3E' },
  hiyo: { eyebrow: 'Supplier profile', title: 'HIYO — brand open to Latin America and North America', accent: '#6B7480',
    /* Country and verification are not confirmed for HIYO, so not the default line. */
    footer: 'B2B introductions · full deal support' },
  dachen: { eyebrow: 'Supplier profile', title: 'Guangzhou Dachen Intelligent Equipment — Guangzhou, China', accent: '#5E6F7C' },
  toptrend: { eyebrow: 'Supplier profile', title: 'Toptrend Packaging — company profile', accent: '#5E6F7C' },
  'moz-science': { eyebrow: 'Supplier profile', title: 'Moz Science — Korean distributor of laboratory equipment', accent: '#4F6E8C' },
  cheon365: { eyebrow: 'Supplier profile', title: 'Scott Hamish (Cheon365) — Korean men’s grooming care brand', accent: '#2B4C7E' },
  'dr-mossea': { officialAsset: '../src/assets/suppliers/dr-mossea/og.png' },
  'ugly-lab': { eyebrow: 'Supplier profile', title: 'Ugly Lab — Korean flower-foam hand wash and vegan hand care', accent: '#d8576a' },
  'doctors-secret': { eyebrow: 'Supplier profile', title: 'Doctor’s Secret by Yuhwa Bio Cosmetic — Korean patented PGA scalp & hair care', accent: '#153650' },
};

const blog = await loadAllPosts();

console.log('OG:');
for (const [k, name] of Object.entries(CATS)) await render(`og-cat-${k}.png`, { eyebrow: 'Category', title: name });
for (const [slug, s] of Object.entries(SUPPLIERS)) {
  if (s.officialAsset) fs.copyFileSync(resolve(__dirname, s.officialAsset), resolve(OUT, `og-${slug}.png`));
  else await render(`og-${slug}.png`, s);
}
for (const p of blog) {
  const en = p.i18n.en?.title || p.i18n.ru.title;
  await render(`og-blog-${p.slug}.png`, { eyebrow: p.category === 'overview' ? 'Insight' : 'Guide', title: en, accent: p.supplier === 'dreamcos' ? '#c9a15f' : '#3F7AE0' });
}
console.log(`\nГотово: ${Object.keys(CATS).length + Object.keys(SUPPLIERS).length + blog.length} OG-карточек в public/brand/`);
