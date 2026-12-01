// Профили без оговорок (правило Антона 01.12.2026,
// AI_COORDINATION/SPECS/PROFILI_BEZ_OGOVOROK_2026-12-01.md).
//
// Проходит по данным профилей поставщиков и блога на всех 14 языках и ищет:
//   hedge      — дистанцирующие ссылки на источник («по данным компании»,
//                «according to the brand», «설명에 따르면», …) и фразы о том,
//                чего марка не дала или не подтвердила;
//   regulator  — «регистрация … не является одобрением регулятора» (живёт
//                один раз в общих вопросах сайта, не в профилях);
//   territory  — жёсткие формулировки территорий («закрыто», «не осуществляются»);
//   channel    — прямые каналы заказа марки: почта, телефон, адрес магазина.
//
// Источник — данные (файл и поле), чтобы исполнитель сразу видел, что править.
// Поле consentNote пропускается: на странице его заменил общий ярлычок
// (src/i18n/profile-source-note.mjs) и в вёрстку оно не выводится.
//
// Ложные срабатывания — в scripts/profile-hedges-allow.json, по одной записи
// с причиной. С 01.12.2026 (чистка завершена) postbuild запускает --strict:
// любая новая оговорка роняет сборку. Режимы:
//   node scripts/check-profile-hedges.mjs            — отчёт, код 0 (предупреждение)
//   node scripts/check-profile-hedges.mjs --strict   — при находках код 1
//   node scripts/check-profile-hedges.mjs --json     — машинный отчёт в stdout
//   node scripts/check-profile-hedges.mjs --only=slug1,slug2
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, basename } from 'node:path';
import { build } from 'esbuild';

const root = process.cwd();
const args = process.argv.slice(2);
const STRICT = args.includes('--strict');
const VERBOSE_ONLY = args.some((a) => a.startsWith('--only='));
const JSON_OUT = args.includes('--json');
const onlyArg = args.find((a) => a.startsWith('--only='));
const ONLY = onlyArg ? new Set(onlyArg.slice(7).split(',').filter(Boolean)) : null;

/* ---------- patterns ---------- */
// Каждая строка: [категория, регулярное выражение]. Флаги iu добавляются ниже.
// Шаблоны намеренно широкие; ложные срабатывания гасит allow-файл.
const P = [
  // ru
  ['hedge', String.raw`по\s+(?:данным|словам|заявлени\p{L}*|описани\p{L}*|утверждени\p{L}*|сведениям|информации)\s+(?:сам\p{L}*\s+)?(?:компани|бренд|марк|производител|фирм|разработчик|владел)`],
  ['hedge', String.raw`(?:согласно|по)\s+(?:материалам|данным|информации|сведениям)\s+(?:сам\p{L}*\s+)?(?:компани|бренд|марк|производител)`],
  ['hedge', String.raw`со\s+слов`],
  ['hedge', String.raw`(?:заявлен|указан|описан|сообщ[её]н)\p{L}*\s+(?:сам\p{L}*\s+)?(?:компанией|брендом|маркой|производителем)`],
  ['hedge', String.raw`как\s+(?:сообщает|указывает|заявляет|утверждает|пишет|описывает)\s+(?:сама?\s+)?(?:компания|бренд|марка|производитель)`],
  ['hedge', String.raw`(?:компания|бренд|марка|производитель)\s+(?:заявляет|утверждает|сообщает|указывает|декларирует)`],
  ['hedge', String.raw`(?:формулировк|изложени|оценк)\p{L}*\s+(?:сам\p{L}*\s+)?(?:компании|бренда|марки|производителя)`],
  ['hedge', String.raw`(?:из|по)\s+материал\p{L}*,?\s+(?:переданн|предоставленн)\p{L}*\s+(?:в\s+)?Teranova`],
  ['hedge', String.raw`(?:переданн|предоставленн)\p{L}*\s+(?:компанией\s+)?(?:в\s+)?Teranova`],
  ['hedge', String.raw`не\s+(?:предоставил|представил|приложил|подтвердил)`],
  ['hedge', String.raw`несертифицир`],
  ['hedge', String.raw`(?:документально\s+)?не\s+подтвержд[её]н`],
  ['hedge', String.raw`сведений\s+нет|мы\s+не\s+проверял|не\s+проверял(?:и|ась|ось)`],
  ['hedge', String.raw`здесь\s+мы\s+их\s+не\s+приводим|профиль\s+обновится|обновим,?\s+когда\s+придёт`],
  ['hedge', String.raw`(?:профиль|страница|текст)\s+подготовлен\p{L}*\s+по\s+материалам`],
  ['hedge', String.raw`фото\s+из\s+материалов`],
  ['hedge', String.raw`компания\s+не\s+(?:проверяла|согласовывала|видела)\s+(?:эту\s+)?страниц`],
  // en
  ['hedge', String.raw`according\s+to\b`],
  ['hedge', String.raw`\bper\s+the\s+(?:company|brand|manufacturer|maker|developer|owner)`],
  ['hedge', String.raw`\bas\s+(?:stated|reported|described|declared|claimed|given|indicated|presented|supplied|provided)\s+(?:by|in)\b`],
  ['hedge', String.raw`\b(?:the\s+)?(?:company|brand|manufacturer|maker)\s+(?:states|says|reports|claims|describes|indicates|notes|declares|asserts)\b`],
  ['hedge', String.raw`\b(?:company|brand|manufacturer)['’]s\s+(?:own\s+)?(?:statement|claim|wording|description|data|words|assessment)s?\b`],
  ['hedge', String.raw`\bthe\s+(?:company|brand)['’]s\s+statements?\b`],
  ['hedge', String.raw`\b(?:self-reported|self-declared|unverified|uncertified|unconfirmed)\b`],
  ['hedge', String.raw`\bnot\s+(?:been\s+)?(?:independently\s+)?(?:verified|confirmed|certified|checked)\b`],
  ['hedge', String.raw`\b(?:has|have|had|did)\s+not\s+(?:provided|supplied|submitted|confirmed|reviewed|verified|shared)\b`],
  ['hedge', String.raw`\b(?:supplied|provided|shared|given|passed|submitted)\s+to\s+Teranova\b`],
  ['hedge', String.raw`\battributed\s+to\b`],
  ['hedge', String.raw`\bclaimed\s+by\b`],
  ['hedge', String.raw`we\s+do\s+not\s+(?:list|show|publish|reproduce)\s+them\s+here|will\s+be\s+updated\s+(?:when|once)`],
  ['hedge', String.raw`(?:profile|page|text)\s+(?:is\s+|was\s+)?(?:based\s+on|prepared\s+from)\s+(?:the\s+)?(?:company|brand)['’]?s?\s+(?:own\s+)?(?:materials|presentation|website|information)`],
  ['hedge', String.raw`photos?\s+(?:are\s+)?from\s+(?:the\s+)?(?:company|brand)['’]?s?\s+materials`],
  ['hedge', String.raw`has\s+not\s+reviewed\s+this\s+page`],
  // ko
  ['hedge', String.raw`에\s*따르면|에\s*의하면`],
  ['hedge', String.raw`(?:회사|기업|브랜드|제조사|업체)\s*(?:측|의)\s*(?:설명|주장|발표|자료|표현|입장)`],
  ['hedge', String.raw`(?:밝힌|밝혔|주장한|주장하|주장합|설명한\s*바)`],
  ['hedge', String.raw`(?:인증|확인|검증)(?:되지|받지)\s*않`],
  ['hedge', String.raw`(?:테라노바|Teranova)(?:에|에게)\s*(?:제공|전달)`],
  ['hedge', String.raw`제공한\s*자료를\s*(?:바탕|기반)|제공\s*자료\s*기준`],
  // ja
  ['hedge', String.raw`によると|によれば|の説明では|の発表では`],
  ['hedge', String.raw`(?:同社|企業|ブランド|メーカー|会社)(?:の|が)(?:説明|主張|発表|表現|申告|述べ)`],
  ['hedge', String.raw`(?:未認証|未確認|未検証|確認されていない|認証されていない|検証されていない)`],
  ['hedge', String.raw`Teranovaに(?:提供|共有)`],
  // zh
  ['hedge', String.raw`据(?:该|其)?(?:公司|品牌|企业|厂商|制造商|厂家)|根据(?:该|其)?(?:公司|品牌|企业|厂商|制造商|厂家)(?:提供|的|介绍|说明|资料|所述|称)`],
  ['hedge', String.raw`(?:公司|品牌|企业|厂商|厂家)(?:声称|自称|表示|称其|宣称)`],
  ['hedge', String.raw`未经(?:认证|证实|核实|验证|独立)`],
  ['hedge', String.raw`(?:提供给|向)\s*Teranova\s*(?:提供)?`],
  // it
  ['hedge', String.raw`secondo\s+(?:l['’]\s*azienda|il\s+marchio|il\s+brand|la\s+società|l['’]\s*impresa|il\s+produttore|quanto)`],
  ['hedge', String.raw`(?:dichiarat|riferit|indicat|comunicat|fornit)[oaie]\s+dall['’a]\s*(?:azienda|marchio|brand|società|produttore|impresa)`],
  ['hedge', String.raw`come\s+(?:dichiarato|riferito|indicato|descritto)\s+da`],
  ['hedge', String.raw`l['’]\s*azienda\s+(?:dichiara|afferma|riferisce|sostiene)`],
  ['hedge', String.raw`non\s+(?:verificat|certificat|confermat)[oaie]`],
  ['hedge', String.raw`fornit[oaie]\s+a\s+Teranova`],
  // de
  ['hedge', String.raw`nach\s+(?:eigenen\s+)?Angaben|Angaben\s+(?:des|der)\s+(?:Unternehmens|Firma|Marke|Herstellers)`],
  ['hedge', String.raw`\blaut\s+(?:dem\s+|der\s+|eigenen\s+)?(?:Unternehmen|Firma|Marke|Hersteller|Angaben)`],
  ['hedge', String.raw`wie\s+(?:vom|von\s+der)\s+(?:Unternehmen|Marke|Hersteller|Firma)\s+(?:angegeben|beschrieben|erklärt|mitgeteilt)`],
  ['hedge', String.raw`(?:das\s+Unternehmen|die\s+Marke|der\s+Hersteller)\s+(?:gibt\s+an|erklärt|behauptet|berichtet|beschreibt)`],
  ['hedge', String.raw`nicht\s+(?:zertifiziert|bestätigt|verifiziert|unabhängig\s+geprüft)`],
  ['hedge', String.raw`Teranova\s+(?:zur\s+Verfügung\s+)?(?:gestellt|übermittelt|überlassen)`],
  // fr
  ['hedge', String.raw`selon\s+(?:l['’]\s*entreprise|la\s+marque|le\s+fabricant|la\s+société|ses\s+propres)`],
  ['hedge', String.raw`d['’]\s*après\s+(?:l['’]\s*entreprise|la\s+marque|le\s+fabricant|la\s+société)`],
  ['hedge', String.raw`(?:déclaré|indiqué|communiqué|fourni|décrit)e?s?\s+par\s+(?:l['’]\s*entreprise|la\s+marque|la\s+société|le\s+fabricant)`],
  ['hedge', String.raw`l['’]\s*entreprise\s+(?:affirme|déclare|indique|précise)`],
  ['hedge', String.raw`non\s+(?:certifié|vérifié|confirmé)e?s?`],
  ['hedge', String.raw`fourni(?:e|es|s)?\s+à\s+Teranova`],
  // es
  ['hedge', String.raw`según\s+(?:la\s+empresa|la\s+marca|el\s+fabricante|la\s+compañía|sus\s+propios)`],
  ['hedge', String.raw`de\s+acuerdo\s+con\s+(?:la\s+empresa|la\s+marca|el\s+fabricante|la\s+compañía)`],
  ['hedge', String.raw`(?:declarad|indicad|informad|facilitad|proporcionad|descrit)[oa]s?\s+por\s+(?:la\s+empresa|la\s+marca|el\s+fabricante|la\s+compañía)`],
  ['hedge', String.raw`la\s+(?:empresa|marca|compañía)\s+(?:afirma|declara|indica|señala|asegura)`],
  ['hedge', String.raw`no\s+(?:certificad|verificad|confirmad)[oa]s?`],
  ['hedge', String.raw`(?:facilitad|proporcionad|entregad)[oa]s?\s+a\s+Teranova`],
  // pt
  ['hedge', String.raw`segundo\s+(?:a\s+empresa|a\s+marca|o\s+fabricante|a\s+companhia)`],
  ['hedge', String.raw`de\s+acordo\s+com\s+(?:a\s+empresa|a\s+marca|o\s+fabricante|a\s+companhia)`],
  ['hedge', String.raw`conforme\s+(?:informado|declarado|indicado|descrito)\s+pel`],
  ['hedge', String.raw`(?:declarad|informad|indicad|fornecid|descrit)[oa]s?\s+pel[oa]\s+(?:empresa|marca|fabricante|companhia)`],
  ['hedge', String.raw`a\s+(?:empresa|marca)\s+(?:afirma|declara|informa|indica)`],
  ['hedge', String.raw`não\s+(?:certificad|verificad|confirmad)[oa]s?`],
  ['hedge', String.raw`fornecid[oa]s?\s+à\s+Teranova`],
  // tr
  ['hedge', String.raw`(?:şirkete|markaya|üreticiye|firmaya)\s+göre`],
  ['hedge', String.raw`(?:beyan\p{L}*|açıklama\p{L}*|ifade\p{L}*|belirttiğ\p{L}*|bildirdiğ\p{L}*)\s+göre`],
  ['hedge', String.raw`(?:şirket|marka|üretici|firma)\p{L}*\s+(?:iddia|beyan)`],
  ['hedge', String.raw`sertifikasız|doğrulanmamış|teyit\s+edilmemiş`],
  ['hedge', String.raw`Teranova['’]?(?:ya|'ya)\s+(?:sağlanan|iletilen|verilen)`],
  // he
  ['hedge', String.raw`לפי\s+(?:ה?חברה|ה?מותג|ה?יצרן|הצהרת|דברי|נתוני)|לדברי|על\s+פי\s+(?:ה?חברה|ה?מותג|ה?יצרן|הצהרת)`],
  ['hedge', String.raw`כפי\s+ש(?:מסרה|ציינה|הצהירה|מתארת|טוענת)`],
  ['hedge', String.raw`(?:החברה|המותג|היצרן)\s+(?:מציינת|מציין|טוענת|טוען|מצהירה|מצהיר)`],
  ['hedge', String.raw`לא\s+(?:אומת|מאומת|אושר|מאושר|הוסמך)`],
  ['hedge', String.raw`שנמסר\p{L}*\s+ל-?\s*Teranova`],
  // hi
  ['hedge', String.raw`(?:कंपनी|ब्रांड|निर्माता)\s+(?:के|की)\s+(?:अनुसार|कथन|दावे|बयान)`],
  ['hedge', String.raw`(?:कंपनी|ब्रांड|निर्माता|उनके|उसके)\s+(?:के|की)\s+(?:\S+\s+){0,2}(?:के\s+)?अनुसार`],
  ['hedge', String.raw`दावा\s+(?:है|करती|करता|किया)`],
  ['hedge', String.raw`(?:प्रमाणित|सत्यापित|पुष्टि)\s+नहीं`],
  ['hedge', String.raw`Teranova\s+को\s+(?:दी|दिए|प्रदान)`],
  // ar
  ['hedge', String.raw`(?:وفق(?:اً|ًا|ا)?\s+ل|بحسب|حسب)\s*(?:ال)?(?:شركة|علامة|مصنع|بيانات\s+الشركة|مواد\s+الشركة|ما\s+(?:ذكرت|أفادت|تقول|تذكر))`],
  ['hedge', String.raw`على\s+حد\s+(?:قول|تعبير)|كما\s+(?:ذكرت|أفادت|صرحت|صرّحت|تصف|وصفت|أعلنت)`],
  ['hedge', String.raw`(?:تقول|تؤكد|تفيد|تذكر|تزعم)\s+(?:الشركة|العلامة)`],
  ['hedge', String.raw`غير\s+(?:معتمد|موثق|مؤكد|مُتحقق)|لم\s+يتم\s+التحقق`],
  ['hedge', String.raw`(?:المقدمة|المقدّمة|المرسلة)\s+إلى\s+Teranova`],

  // regulator note — all languages
  ['regulator', String.raw`не\s+(?:является|означает|равн\p{L}*)\s+(?:\p{L}+\s+){0,2}(?:одобрени|разрешени|сертификаци)`],
  ['regulator', String.raw`(?:is|are|does)\s+not\s+(?:\w+\s+){0,2}(?:an?\s+)?(?:regulatory\s+)?(?:approval|endorsement|certification)\b|does\s+not\s+(?:constitute|mean|imply)\s+(?:\w+\s+){0,2}approval|not\s+(?:a\s+)?(?:regulatory\s+)?approval`],
  ['regulator', String.raw`승인(?:을|이)?\s*(?:의미하지|뜻하지|아닙니다|아니며|아님)|허가(?:를|가)?\s*(?:의미하지|아닙니다)`],
  ['regulator', String.raw`承認(?:を意味|ではあり|ではな)|認可(?:を意味|ではあり|ではな)`],
  ['regulator', String.raw`(?:不|并不|并非)(?:意味|代表|等于|等同|构成)\p{L}{0,8}(?:批准|认可|审批)|不构成\p{L}{0,8}(?:批准|认可)`],
  ['regulator', String.raw`non\s+(?:costituisce|equivale\s+a|significa)\s+(?:un['’]?\s*)?(?:\p{L}+\s+){0,2}(?:approvazione|autorizzazione)`],
  ['regulator', String.raw`(?:keine|nicht\s+(?:als|um\s+eine))\s+(?:\p{L}+\s+){0,2}(?:Zulassung|Genehmigung)|stellt\s+keine\s+(?:\p{L}+\s+){0,2}(?:Zulassung|Genehmigung)`],
  ['regulator', String.raw`ne\s+(?:constitue|vaut|signifie)\s+pas\s+(?:\p{L}+\s+){0,3}(?:approbation|autorisation)`],
  ['regulator', String.raw`no\s+(?:constituye|equivale\s+a|implica|significa)\s+(?:una?\s+)?(?:\p{L}+\s+){0,2}(?:aprobación|autorización)`],
  ['regulator', String.raw`não\s+(?:constitui|equivale\s+a|implica|significa)\s+(?:uma?\s+)?(?:\p{L}+\s+){0,2}(?:aprovação|autorização)`],
  ['regulator', String.raw`onay(?:ı|i)?\s+(?:anlamına\s+gelmez|değildir)|onayı\s+niteliği`],
  ['regulator', String.raw`אינ(?:ו|ה|ם|ן)\s+(?:מהווה|מהווים|מהוות)\s+(?:\p{L}+\s+){0,2}אישור|אינ(?:ו|ה)\s+אישור`],
  ['regulator', String.raw`(?:अनुमोदन|स्वीकृति|मंजूरी)\s+नहीं`],
  ['regulator', String.raw`(?:لا\s+(?:يعد|يُعد|يعدّ|يُعدّ|تعد|تُعد|يعني|تعني|يمثل|تمثل|يشكل|يشكّل))\s+(?:\p{L}+\s+){0,2}(?:موافقة|اعتماد|ترخيص)|ليس(?:ت)?\s+(?:\p{L}+\s+){0,1}(?:موافقة|اعتماد)`],

  // hard territory wording
  ['territory', String.raw`закрыт\p{L}*\s+(?:для|территори|рынк|стран|направлени)|закрыт\p{L}*\s+(?:страны|территории|рынки)|не\s+осуществля\p{L}*|поставки\s+(?:\p{L}+\s+){0,3}невозможн`],
  ['territory', String.raw`\bclosed\s+(?:to|for|markets?|territor\w+|countr\w+)\b|\bexcluded\s+(?:territor\w+|countr\w+|markets?)\b|\b(?:no|not)\s+(?:sales|supplies|deliveries|shipments)\s+(?:to|in)\b|\bcannot\s+be\s+(?:sold|supplied|shipped)\b`],

  // direct order channels of the brand
  ['channel', String.raw`[A-Za-z0-9._%+-]+@(?!teranovagroup\.com)[A-Za-z0-9.-]+\.[A-Za-z]{2,}`],
  ['channel', String.raw`(?:https?:\/\/|www\.)(?!(?:www\.)?teranovagroup\.com)[^\s"'<>)]+|\b[a-z0-9-]+\.(?:co\.kr|com|kr|net|shop|store)\b(?<!teranovagroup\.com)`],
  ['channel', String.raw`(?:\+82|\b0\d{1,2})[\s.-]?\d{3,4}[\s.-]\d{4}\b`],
];
// Ссылка на источник по имени марки («по данным DREAMCOS», «selon NAAP») —
// с учётом регистра: имя марки начинается с заглавной.
P.push(
  ['hedge', String.raw`(?<![\p{L}\p{N}])(?:[Пп]о\s+(?:данным|словам|заявлени\p{L}*|описани\p{L}*|сведениям|информации)|[Ss]elon|[Dd]['’]après|[Ss]egún|[Ss]egundo|[Ss]econdo|[Ll]aut|[Aa]ccording\s+to)\s+(?!(?:ISO|GMP|CGMP|HACCP|EN|COSMOS|ECOCERT|KFDA|MFDS|FDA|EWG|INCI|IFRA|CPNP|MoCRA|SCPN)\b)[«"]?\p{Lu}[\p{L}\d.&'’-]*`, 'cs'],
);
const PATTERNS = P.map(([cat, src, mode]) => ({ cat, src, re: new RegExp(src, mode === 'cs' ? 'gu' : 'giu') }));

/* ---------- allow list ---------- */
const allowPath = resolve(root, 'scripts/profile-hedges-allow.json');
const ALLOW = existsSync(allowPath) ? JSON.parse(readFileSync(allowPath, 'utf8')) : [];
for (const a of ALLOW) {
  if (!a.reason || !(a.context || a.path || a.pathRe)) throw new Error(`allow entry without reason/context: ${JSON.stringify(a)}`);
  a.re = a.context ? new RegExp(a.context, 'iu') : null;
  a.pre = a.pathRe ? new RegExp(a.pathRe) : null;
}
function allowed(hit) {
  return ALLOW.some((a) =>
    (!a.file || hit.file.includes(a.file)) &&
    (!a.path || hit.path === a.path) &&
    (!a.pre || a.pre.test(hit.path)) &&
    (!a.re || a.re.test(hit.window)));
}

/* ---------- walking ---------- */
const SKIP_KEYS = new Set(['consentNote', 'slug', 'img', 'image', 'images', 'src', 'photo', 'photos', 'cover', 'logo', 'href', 'url', 'pdf', 'file', 'hero', 'related', 'brandColors', 'gallery']);
function* walk(o, p = '') {
  if (typeof o === 'string') { yield [p, o]; return; }
  if (Array.isArray(o)) { for (let i = 0; i < o.length; i++) yield* walk(o[i], `${p}[${i}]`); return; }
  if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) { if (!SKIP_KEYS.has(k)) yield* walk(v, p ? `${p}.${k}` : k); }
  }
}

const hits = [];
const seen = new Set();
function scanString(file, path, str, slug) {
  if (!str || str.length < 4) return;
  if (/^(?:\/|https?:\/\/[^\s]*\.(?:jpg|jpeg|png|webp|svg|pdf|mp4))/i.test(str)) return;
  for (const { cat, re } of PATTERNS) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(str))) {
      const s = Math.max(0, m.index - 60), e = Math.min(str.length, m.index + m[0].length + 60);
      const hit = { slug, file, path, cat, phrase: m[0], window: str.slice(s, e).replace(/\s+/g, ' ') };
      const key = `${file}|${path}|${m.index}|${cat}`;
      if (!seen.has(key) && !allowed(hit)) { seen.add(key); hits.push(hit); }
      if (m[0].length === 0) re.lastIndex++;
    }
  }
}

const i18nDir = resolve(root, 'src/data/suppliers-i18n');
const jsonStrings = new Set();
for (const f of readdirSync(i18nDir).filter((x) => x.endsWith('.json')).sort()) {
  const slug = f.split('.')[0];
  if (ONLY && !ONLY.has(slug)) continue;
  const data = JSON.parse(readFileSync(resolve(i18nDir, f), 'utf8'));
  for (const [p, v] of walk(data)) { jsonStrings.add(v); scanString(`src/data/suppliers-i18n/${f}`, p, v, slug); }
}

// TS-модули: профили в suppliers.ts (русская основа части марок) и прочие
// данные профилей/блога. Строки, уже пройденные в JSON, не дублируются.
// Блог: blog.json — как JSON с путём к полю; статьи в blog-*.ts — по модулю.
const postSlug = (x) => x.supplier || (x.related || [])[0] || 'blog';
{
  const posts = JSON.parse(readFileSync(resolve(root, 'src/data/blog.json'), 'utf8'));
  posts.forEach((post, i) => {
    const slug = postSlug(post);
    if (ONLY && !ONLY.has(slug) && !ONLY.has(post.slug)) return;
    for (const [p, v] of walk(post.i18n || {})) { jsonStrings.add(v); scanString('src/data/blog.json', `[${i}].i18n.${p}`, v, slug); }
  });
}
const TS_MODULES = [['src/data/suppliers.ts', 'suppliers', (x) => x.slug]];
for (const f of readdirSync(resolve(root, 'src/data')).sort()) {
  if (/^blog-[\w-]+\.ts$/.test(f)) TS_MODULES.push([`src/data/${f}`, '*posts', postSlug]);
  else if (/^(?:agafar|dongguk|exsolu|hair-scalp|tonever)[\w-]*\.ts$/.test(f)) TS_MODULES.push([`src/data/${f}`, null, null]);
}
async function loadModule(rel) {
  const bundle = await build({
    entryPoints: [resolve(root, rel)], bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
    loader: { '.json': 'json' },
  });
  return import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
}
for (const [rel, exportName, slugOf] of TS_MODULES) {
  const mod = await loadModule(rel);
  const isBlog = exportName === '*posts';
  const entries = isBlog ? Object.entries(mod).filter(([, v]) => Array.isArray(v))
    : exportName ? [[exportName, mod[exportName]]] : Object.entries(mod);
  for (const [name, val] of entries) {
    if (typeof val === 'function' || val == null) continue;
    const items = Array.isArray(val) && slugOf ? val : [val];
    for (const [idx, item] of items.entries()) {
      const slug = slugOf ? (slugOf(item) || name) : basename(rel, '.ts').replace(/-(?:ar|de|es|fr|he|hi|it|ja|ko|pt|tr|zh|storefront|locales|summaries)$/, '');
      if (ONLY && !ONLY.has(slug) && !(isBlog && ONLY.has(item.slug))) continue;
      const prefix = slugOf ? (isBlog ? `posts[${item.slug}]` : `suppliers[${item.slug}]`) : name;
      for (const [p, v] of walk(item)) {
        if (jsonStrings.has(v)) continue;
        scanString(rel, `${prefix}${p ? '.' + p : ''}`, v, slug);
      }
      void idx;
    }
  }
}

/* ---------- report ---------- */
const byCat = {};
for (const h of hits) byCat[h.cat] = (byCat[h.cat] || 0) + 1;
if (JSON_OUT) {
  process.stdout.write(JSON.stringify(hits, null, 1));
} else if (hits.length && !STRICT && !VERBOSE_ONLY && !args.includes('--verbose')) {
  const bySlug = {};
  for (const h of hits) bySlug[h.slug] = (bySlug[h.slug] || 0) + 1;
  console.log('profile hedges by profile/post (подробно: --verbose или --only=<slug>):\n  ' +
    Object.entries(bySlug).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', '));
} else if (hits.length) {
  const bySlug = {};
  for (const h of hits) (bySlug[h.slug] ||= []).push(h);
  const lines = [];
  for (const [slug, hs] of Object.entries(bySlug).sort((a, b) => b[1].length - a[1].length)) {
    lines.push(`\n■ ${slug} — ${hs.length}`);
    for (const h of hs) lines.push(`  [${h.cat}] ${h.file} :: ${h.path}\n      «${h.phrase}» … ${h.window}`);
  }
  console.log(lines.join('\n'));
}
const summary = `profile hedges: ${hits.length} found (${Object.entries(byCat).map(([k, v]) => `${k} ${v}`).join(', ') || 'none'}) in ${new Set(hits.map((h) => h.slug)).size} profiles/posts`;
if (hits.length && STRICT) {
  console.error(`✗ ${summary}. Правило: AI_COORDINATION/SPECS/PROFILI_BEZ_OGOVOROK_2026-12-01.md; ложное срабатывание — запись с причиной в scripts/profile-hedges-allow.json`);
  process.exit(1);
}
console.error(hits.length ? `⚠ ${summary} (warning mode)` : `✓ ${summary}`);
