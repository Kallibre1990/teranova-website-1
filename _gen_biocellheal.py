# -*- coding: utf-8 -*-
import json, os

BASE = os.path.dirname(os.path.abspath(__file__))
I18N_DIR = os.path.join(BASE, 'src/data/suppliers-i18n')

LANGS = ['ru','en','ko','zh','ja','it','de','fr','tr','es','pt','he','hi','ar']

# ---- Boilerplate UI (harvested verbatim from feelody.<lang>.json — generic site chrome) ----
UI_BOILER = {
 'ru': {"profile_sup": "Профиль поставщика", "about_h": "О компании", "for_whom": "Для кого:", "catalog_h": "Каталог продукции", "export_h": "Экспорт и рынки", "terms_h": "Условия сотрудничества", "cta_h": "Заинтересовал этот производитель?", "cta_d": "Свяжитесь с нами — Teranova организует переговоры, проверку и сопровождение сделки от первого контакта до поставки.", "cta_btn": "Связаться через Teranova", "more": "Открыть профиль →", "verified_suppliers": "Проверенные поставщики", "terms_disc": "Цены и минимальный заказ сообщаются по запросу через Teranova. Прямые контакты производителя не публикуются.", "products_h": "Продукция", "formats_h": "Форматы продукции"},
 'en': {"profile_sup": "Supplier profile", "about_h": "About the company", "for_whom": "Best for:", "catalog_h": "Product catalog", "export_h": "Export and markets", "terms_h": "Terms of cooperation", "cta_h": "Interested in this manufacturer?", "cta_d": "Get in touch — Teranova arranges negotiations, verification and deal support from first contact through delivery.", "cta_btn": "Contact via Teranova", "more": "Open profile →", "verified_suppliers": "Verified suppliers", "terms_disc": "Prices and minimum order are shared on inquiry through Teranova. The manufacturer's direct contacts are not published.", "products_h": "Products", "formats_h": "Product formats"},
 'ko': {"profile_sup": "공급사 프로필", "about_h": "회사 소개", "for_whom": "추천 대상:", "catalog_h": "제품 카탈로그", "export_h": "수출 및 시장", "terms_h": "협력 조건", "cta_h": "이 제조사에 관심이 있으신가요?", "cta_d": "문의해 주세요 — Teranova가 첫 접촉부터 공급까지 협상, 검증, 거래 지원을 진행합니다.", "cta_btn": "Teranova를 통해 문의하기", "more": "프로필 열기 →", "verified_suppliers": "검증된 공급사", "terms_disc": "가격과 최소 주문량은 Teranova를 통한 문의 시에만 공유됩니다. 제조사의 직접 연락처는 공개되지 않습니다.", "products_h": "제품", "formats_h": "제품 포맷"},
 'zh': {"profile_sup": "供应商简介", "about_h": "关于公司", "for_whom": "适用对象：", "catalog_h": "产品目录", "export_h": "出口与市场", "terms_h": "合作条件", "cta_h": "对这家制造商感兴趣吗？", "cta_d": "联系我们——Teranova将安排洽谈、核验并全程支持交易，从首次接洽直至完成供货。", "cta_btn": "通过 Teranova 联系", "more": "查看简介 →", "verified_suppliers": "已核验供应商", "terms_disc": "价格和最低订购量仅通过Teranova按询价提供。不公开制造商的直接联系方式。", "products_h": "产品", "formats_h": "产品形态"},
 'ja': {"profile_sup": "サプライヤープロフィール", "about_h": "会社概要", "for_whom": "対象:", "catalog_h": "製品カタログ", "export_h": "輸出と市場", "terms_h": "協業条件", "cta_h": "このメーカーにご興味をお持ちですか?", "cta_d": "お問い合わせください。Teranovaが、初回のご連絡から納品まで、交渉・検証・取引のサポートを行います。", "cta_btn": "Teranova を通じてお問い合わせ", "more": "プロフィールを開く →", "verified_suppliers": "検証済みサプライヤー", "terms_disc": "価格と最小注文数量は、Teranova経由の問い合わせ時にのみ共有されます。製造元の直接の連絡先は公開されません。", "products_h": "製品", "formats_h": "製品フォーマット"},
 'it': {"profile_sup": "Profilo del fornitore", "about_h": "Chi siamo", "for_whom": "Ideale per:", "catalog_h": "Catalogo prodotti", "export_h": "Esportazione e mercati", "terms_h": "Condizioni di cooperazione", "cta_h": "Interessato a questo produttore?", "cta_d": "Contattaci — Teranova organizza le trattative, la verifica e il supporto all'affare dal primo contatto alla consegna.", "cta_btn": "Contatta tramite Teranova", "more": "Apri il profilo →", "verified_suppliers": "Fornitori verificati", "terms_disc": "Prezzi e ordine minimo vengono condivisi solo su richiesta, tramite Teranova. I contatti diretti del produttore non vengono pubblicati.", "products_h": "Prodotti", "formats_h": "Formati di prodotto"},
 'de': {"profile_sup": "Lieferantenprofil", "about_h": "Über das Unternehmen", "for_whom": "Am besten geeignet für:", "catalog_h": "Produktkatalog", "export_h": "Export und Märkte", "terms_h": "Kooperationsbedingungen", "cta_h": "Interesse an diesem Hersteller?", "cta_d": "Kontaktieren Sie uns — Teranova organisiert Verhandlungen, Prüfung und Unterstützung des Geschäfts vom Erstkontakt bis zur Lieferung.", "cta_btn": "Über Teranova kontaktieren", "more": "Profil öffnen →", "verified_suppliers": "Verifizierte Lieferanten", "terms_disc": "Preise und Mindestbestellmenge werden auf Anfrage über Teranova mitgeteilt. Die direkten Kontakte des Herstellers werden nicht veröffentlicht.", "products_h": "Produkte", "formats_h": "Produktformate"},
 'fr': {"profile_sup": "Profil du fournisseur", "about_h": "À propos de l'entreprise", "for_whom": "Idéal pour :", "catalog_h": "Catalogue produits", "export_h": "Export et marchés", "terms_h": "Conditions de coopération", "cta_h": "Intéressé par ce fabricant ?", "cta_d": "Contactez-nous — Teranova organise les négociations, la vérification et l'accompagnement de la transaction, du premier contact à la livraison.", "cta_btn": "Contacter via Teranova", "more": "Ouvrir le profil →", "verified_suppliers": "Fournisseurs vérifiés", "terms_disc": "Les prix et la commande minimale ne sont communiqués que sur demande, via Teranova. Les coordonnées directes du fabricant ne sont pas publiées.", "products_h": "Produits", "formats_h": "Formats de produit"},
 'tr': {"profile_sup": "Tedarikçi profili", "about_h": "Şirket hakkında", "for_whom": "En uygun olduğu durum:", "catalog_h": "Ürün kataloğu", "export_h": "İhracat ve pazarlar", "terms_h": "İşbirliği şartları", "cta_h": "Bu üreticiyle mi ilgileniyorsunuz?", "cta_d": "Bizimle iletişime geçin — Teranova ilk iletişimden teslimata kadar görüşmeleri, doğrulamayı ve anlaşma desteğini düzenler.", "cta_btn": "Teranova üzerinden iletişime geçin", "more": "Profili aç →", "verified_suppliers": "Doğrulanmış tedarikçiler", "terms_disc": "Fiyatlar ve minimum sipariş yalnızca Teranova aracılığıyla talep üzerine paylaşılır. Üreticinin doğrudan iletişim bilgileri yayınlanmaz.", "products_h": "Ürünler", "formats_h": "Ürün formatları"},
 'es': {"profile_sup": "Perfil del proveedor", "about_h": "Sobre la empresa", "for_whom": "Ideal para:", "catalog_h": "Catálogo de productos", "export_h": "Exportación y mercados", "terms_h": "Condiciones de cooperación", "cta_h": "¿Le interesa este fabricante?", "cta_d": "Contáctenos — Teranova organiza las negociaciones, la verificación y el acompañamiento de la operación, desde el primer contacto hasta la entrega.", "cta_btn": "Contactar a través de Teranova", "more": "Abrir perfil →", "verified_suppliers": "Proveedores verificados", "terms_disc": "Los precios y el pedido mínimo se comparten solo a solicitud, a través de Teranova. Los contactos directos del fabricante no se publican.", "products_h": "Productos", "formats_h": "Formatos de producto"},
 'pt': {"profile_sup": "Perfil do fornecedor", "about_h": "Sobre a empresa", "for_whom": "Ideal para:", "catalog_h": "Catálogo de produtos", "export_h": "Exportação e mercados", "terms_h": "Condições de cooperação", "cta_h": "Interessado neste fabricante?", "cta_d": "Entre em contato — a Teranova organiza as negociações, a verificação e o acompanhamento da negociação, do primeiro contato até a entrega.", "cta_btn": "Contatar via Teranova", "more": "Abrir perfil →", "verified_suppliers": "Fornecedores verificados", "terms_disc": "Preços e pedido mínimo são compartilhados apenas sob consulta, por meio da Teranova. Os contatos diretos do fabricante não são publicados.", "products_h": "Produtos", "formats_h": "Formatos de produto"},
 'he': {"profile_sup": "פרופיל ספק", "about_h": "אודות החברה", "for_whom": "מתאים ל:", "catalog_h": "קטלוג מוצרים", "export_h": "יצוא ושווקים", "terms_h": "תנאי שיתוף פעולה", "cta_h": "מתעניינים ביצרן הזה?", "cta_d": "צרו קשר — Teranova מארגנת משא ומתן, אימות וליווי עסקה מהמגע הראשון ועד האספקה.", "cta_btn": "יצירת קשר דרך Teranova", "more": "פתיחת הפרופיל ←", "verified_suppliers": "ספקים מאומתים", "terms_disc": "המחירים וההזמנה המינימלית מועברים רק לפי פנייה, באמצעות Teranova. פרטי הקשר הישירים של היצרן אינם מתפרסמים.", "products_h": "מוצרים", "formats_h": "סוגי מוצרים"},
 'hi': {"profile_sup": "सप्लायर प्रोफ़ाइल", "about_h": "कंपनी के बारे में", "for_whom": "किसके लिए उपयुक्त:", "catalog_h": "उत्पाद कैटलॉग", "export_h": "निर्यात और बाज़ार", "terms_h": "सहयोग की शर्तें", "cta_h": "इस निर्माता में रुचि है?", "cta_d": "संपर्क करें — Teranova पहले संपर्क से लेकर डिलीवरी तक बातचीत, सत्यापन और सौदे में सहयोग की व्यवस्था करती है।", "cta_btn": "Teranova के माध्यम से संपर्क करें", "more": "प्रोफ़ाइल खोलें →", "verified_suppliers": "सत्यापित सप्लायर", "terms_disc": "कीमतें और न्यूनतम ऑर्डर केवल Teranova के माध्यम से पूछे जाने पर साझा किए जाते हैं। निर्माता के सीधे संपर्क प्रकाशित नहीं किए जाते।", "products_h": "उत्पाद", "formats_h": "उत्पाद प्रारूप"},
 'ar': {"profile_sup": "ملف المورد", "about_h": "عن الشركة", "for_whom": "الأنسب لـ:", "catalog_h": "كتالوج المنتجات", "export_h": "التصدير والأسواق", "terms_h": "شروط التعاون", "cta_h": "مهتمون بهذه الشركة المصنِّعة؟", "cta_d": "تواصلوا معنا — تنظّم Teranova المفاوضات والتحقق ومتابعة الصفقة من أول تواصل حتى التسليم.", "cta_btn": "التواصل عبر Teranova", "more": "فتح الملف ←", "verified_suppliers": "موردون موثّقون", "terms_disc": "الأسعار والحد الأدنى للطلب تُشارَك فقط عند الاستفسار عبر Teranova. لا تُنشر بيانات التواصل المباشر مع الشركة المصنِّعة.", "products_h": "المنتجات", "formats_h": "أشكال المنتجات"},
}

UI_EXTRA = {
 'ru': {"lines_h": "Линейка продукции", "tech_h": "Технологии", "certs_h": "Сертификаты"},
 'en': {"lines_h": "Product line", "tech_h": "Technology", "certs_h": "Certifications"},
 'ko': {"lines_h": "제품 라인", "tech_h": "기술", "certs_h": "인증"},
 'zh': {"lines_h": "产品系列", "tech_h": "技术", "certs_h": "认证"},
 'ja': {"lines_h": "製品ライン", "tech_h": "技術", "certs_h": "認証"},
 'it': {"lines_h": "Linea di prodotti", "tech_h": "Tecnologia", "certs_h": "Certificazioni"},
 'de': {"lines_h": "Produktlinie", "tech_h": "Technologie", "certs_h": "Zertifizierungen"},
 'fr': {"lines_h": "Gamme de produits", "tech_h": "Technologie", "certs_h": "Certifications"},
 'tr': {"lines_h": "Ürün serisi", "tech_h": "Teknoloji", "certs_h": "Sertifikalar"},
 'es': {"lines_h": "Línea de productos", "tech_h": "Tecnología", "certs_h": "Certificaciones"},
 'pt': {"lines_h": "Linha de produtos", "tech_h": "Tecnologia", "certs_h": "Certificações"},
 'he': {"lines_h": "קו המוצרים", "tech_h": "טכנולוגיה", "certs_h": "תעודות"},
 'hi': {"lines_h": "उत्पाद श्रेणी", "tech_h": "तकनीक", "certs_h": "प्रमाणन"},
 'ar': {"lines_h": "خط المنتجات", "tech_h": "التقنية", "certs_h": "الشهادات"},
}

CONTENT = {}

CONTENT['en'] = {
 "tagline": "Post-procedure skincare and lifting ampoules from Korea",
 "descriptor": "Post-procedure skincare (BLUECPR) and lifting ampoules (LEEDLE-TOX)",
 "origin": "Korea",
 "about": [
  "We are BIOCELLHEAL, a Korean skincare brand with two product lines: BLUECPR, a post-procedure and aftercare line developed with EGGCLINIC, and LEEDLE-TOX, a lifting-ampoule line built on a Skin-Tox-inspired bioactive-peptide delivery system.",
  "Our BLUECPR line covers the skin's recovery routine after in-clinic procedures: cleansing pads, a gel-to-foam pore cleanser, a soothing glow cream, a hand cream, a soother gel and a daily clear pad, most built on our PDRNOLEN™ complex. LEEDLE-TOX adds two lifting formats — a standalone Core Ampoule (15 ml) and a 2-Step Lifting Solution set (a 4-count box, each set pairing a 1 ml Core Ampoule with a 32 ml Lifting Banding Sheet) — both built on Tridecapeptide-1, which we describe as a Botox-like peptide.",
 ],
 "facts": [
  "Dermatest (Germany): \"Excellent\" rating",
  "Clean Beauty / Allergen Free assessment",
  "Skin Research Center / OATC testing",
  "GMP and ISO 22716 certified manufacturing",
  "PDRNOLEN™: our signature soothing complex across the BLUECPR line",
  "Tridecapeptide-1: the active peptide in the LEEDLE-TOX line, which we describe as Botox-like",
 ],
 "channels": ["Importers and distributors", "Dermatology and aesthetic clinics", "Pharmacy and beauty retail", "Marketplaces and e-commerce"],
 "lines": [
  {"name": "BLUECPR", "note": "A post-procedure and aftercare line developed with EGGCLINIC: Refresh Cleansing Pad and Daily Clear Pad (70 dual-texture pads, 200 ml each), Bubble Pore Booster Gel Cleanse (200 ml), Soothing Glow Cream (40 ml), Moisture Hand Cream (45 ml) and Soother Gel (150 ml). Most items are built on our PDRNOLEN™ complex."},
  {"name": "LEEDLE-TOX", "note": "A lifting line in two formats: the standalone Core Ampoule tube (15 ml) and the 2-Step Lifting Solution set (a 4-count box), which pairs a single-use 1 ml Core Ampoule with a 32 ml Lifting Banding Sheet (Lifting peptide & Colla-Microsome). Both are built on Tridecapeptide-1, delivered through our Skin-Tox-inspired bioactive-peptide system, marketed as a \"3,000Shot Next-Gen Tox-Like Spicule Delivery System.\""},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "The soothing complex used across the BLUECPR post-procedure line, present in five of its six products."},
  {"name": "Tridecapeptide-1", "note": "The active peptide in the LEEDLE-TOX lifting line, delivered through a Skin-Tox-inspired bioactive-peptide system; we describe it as a Botox-like peptide."},
 ],
 "formats": ["Dual-texture cleansing pads (70 pads / 200 ml)", "Gel-to-foam pore cleanser", "Face cream and hand cream", "Soothing gel", "Core ampoule tube", "2-step lifting set (1 ml ampoule + 32 ml sheet)"],
 "exportNote": "BIOCELLHEAL is supplied as a finished product from Korea; terms are agreed through Teranova.",
 "consentNote": "BIOCELLHEAL allowed publication of the BLUECPR and LEEDLE-TOX brand and product information on the Teranova website on 3 December 2026; pricing and social-media promotion are not part of this stage.",
 "catalog_notes": [
  "Dual-texture cleansing pad (textured + soft side), 70 pads / 200 ml, with our Panthezulene complex for soothing and moisture.",
  "Gel-to-foam pore cleanser with EGGCLINIC, 200 ml, with PDRNOLEN™ and a natural-enzyme pore-control complex.",
  "Moisturizing glow cream with EGGCLINIC, 40 ml, with PDRNOLEN™ and chamomile flower water.",
  "Moisturizing hand cream, 45 ml, with PDRNOLEN™, panthenol, shea butter and a Cicasome complex.",
  "Soft cream-type soothing gel with EGGCLINIC, 150 ml, with PDRNOLEN™ in a mild formula.",
  "Dual-texture daily cleansing pad, 70 pads / 200 ml, with PDRNOLEN™ for everyday use.",
  "Standalone Core Ampoule tube, 15 ml, built on Tridecapeptide-1 via our Skin-Tox-inspired bioactive-peptide system.",
  "2-Step Lifting Solution set (4-count box): each set pairs a 1 ml Core Ampoule (Bio Tox™) with a 32 ml Lifting Banding Sheet (Lifting peptide & Colla-Microsome).",
 ],
 "seoTitle": "BIOCELLHEAL — BLUECPR & LEEDLE-TOX skincare from Korea · Teranova",
 "seoDesc": "BIOCELLHEAL: BLUECPR post-procedure skincare with PDRNOLEN™ and LEEDLE-TOX lifting ampoules with Tridecapeptide-1. Dermatest-tested, GMP and ISO 22716. Terms on request via Teranova.",
}

CONTENT['ru'] = {
 "tagline": "Постпроцедурный уход и лифтинг-ампулы из Кореи",
 "descriptor": "Постпроцедурный уход (BLUECPR) и лифтинг-ампулы (LEEDLE-TOX)",
 "origin": "Корея",
 "about": [
  "Мы — BIOCELLHEAL, корейский косметический бренд с двумя линейками: BLUECPR — линия постпроцедурного восстановления, разработанная с EGGCLINIC, и LEEDLE-TOX — линия лифтинг-ампул на основе биоактивной пептидной системы доставки в духе Skin-Tox.",
  "Наша линия BLUECPR закрывает восстановление кожи после процедур в клинике: очищающие пэды, гелевый очищающий крем для пор, успокаивающий крем для сияния, крем для рук, успокаивающий гель и ежедневный очищающий пэд — большинство на основе нашего комплекса PDRNOLEN™. LEEDLE-TOX добавляет два лифтинг-формата — самостоятельную ампулу Core Ampoule (15 мл) и набор 2-Step Lifting Solution (коробка из 4 комплектов, в каждом — ампула Core Ampoule 1 мл и лифтинг-патч 32 мл) — оба на основе Tridecapeptide-1, который мы описываем как пептид, похожий по действию на ботокс.",
 ],
 "facts": [
  "Dermatest (Германия): рейтинг «Excellent»",
  "Оценка Clean Beauty / Allergen Free",
  "Тестирование Skin Research Center / OATC",
  "Производство по стандартам GMP и ISO 22716",
  "PDRNOLEN™ — наш фирменный успокаивающий комплекс в линии BLUECPR",
  "Tridecapeptide-1 — активный пептид в линии LEEDLE-TOX, который мы описываем как похожий по действию на ботокс",
 ],
 "channels": ["Импортёры и дистрибьюторы", "Дерматологические и эстетические клиники", "Аптеки и косметическая розница", "Маркетплейсы и e-commerce"],
 "lines": [
  {"name": "BLUECPR", "note": "Линия постпроцедурного восстановления, разработанная с EGGCLINIC: Refresh Cleansing Pad и Daily Clear Pad (70 двухслойных пэдов, по 200 мл), Bubble Pore Booster Gel Cleanse (200 мл), Soothing Glow Cream (40 мл), Moisture Hand Cream (45 мл) и Soother Gel (150 мл). Большинство позиций — на основе нашего комплекса PDRNOLEN™."},
  {"name": "LEEDLE-TOX", "note": "Лифтинг-линия в двух форматах: самостоятельная ампула Core Ampoule (15 мл) и набор 2-Step Lifting Solution (коробка из 4 комплектов), в каждом из которых одноразовая ампула Core Ampoule 1 мл сочетается с лифтинг-патчем 32 мл (Lifting peptide & Colla-Microsome). Оба формата на основе Tridecapeptide-1, доставляемого через нашу биоактивную пептидную систему в духе Skin-Tox, которую мы называем «3,000Shot Next-Gen Tox-Like Spicule Delivery System»."},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "Успокаивающий комплекс, используемый в линии постпроцедурного ухода BLUECPR — присутствует в пяти из шести продуктов линии."},
  {"name": "Tridecapeptide-1", "note": "Активный пептид в лифтинг-линии LEEDLE-TOX, доставляемый через биоактивную пептидную систему в духе Skin-Tox; мы описываем его как пептид, похожий по действию на ботокс."},
 ],
 "formats": ["Двухслойные очищающие пэды (70 шт / 200 мл)", "Гелевый очищающий крем для пор", "Крем для лица и крем для рук", "Успокаивающий гель", "Ампула-туба", "Лифтинг-набор 2 шага (ампула 1 мл + патч 32 мл)"],
 "exportNote": "BIOCELLHEAL поставляется как готовая продукция из Кореи; условия согласуются через Teranova.",
 "consentNote": "BIOCELLHEAL разрешила публикацию информации о брендах и продукции BLUECPR и LEEDLE-TOX на сайте Teranova 3 декабря 2026 года; цены и продвижение в соцсетях на этом этапе не публикуются.",
 "catalog_notes": [
  "Двухслойный очищающий пэд (текстурная сторона + мягкая сторона), 70 шт / 200 мл, с нашим комплексом Panthezulene для успокоения и увлажнения.",
  "Гелевый очищающий крем для пор, разработан с EGGCLINIC, 200 мл, с PDRNOLEN™ и комплексом контроля пор на натуральных энзимах.",
  "Увлажняющий крем для сияния, разработан с EGGCLINIC, 40 мл, с PDRNOLEN™ и ромашковой водой.",
  "Увлажняющий крем для рук, 45 мл, с PDRNOLEN™, пантенолом, маслом ши и комплексом Cicasome.",
  "Мягкий успокаивающий гель кремовой текстуры, разработан с EGGCLINIC, 150 мл, с PDRNOLEN™ в мягкой формуле.",
  "Двухслойный ежедневный очищающий пэд, 70 шт / 200 мл, с PDRNOLEN™ для повседневного использования.",
  "Самостоятельная ампула-туба Core Ampoule, 15 мл, на основе Tridecapeptide-1, доставляемого через нашу биоактивную пептидную систему в духе Skin-Tox.",
  "Набор 2-Step Lifting Solution (коробка из 4 комплектов): в каждом комплекте одноразовая ампула Core Ampoule 1 мл (Bio Tox™) сочетается с лифтинг-патчем 32 мл (Lifting peptide & Colla-Microsome).",
 ],
 "seoTitle": "BIOCELLHEAL — уход BLUECPR и ампулы LEEDLE-TOX из Кореи · Teranova",
 "seoDesc": "BIOCELLHEAL: постпроцедурный уход BLUECPR на PDRNOLEN™ и лифтинг-ампулы LEEDLE-TOX на Tridecapeptide-1. Тест Dermatest, GMP и ISO 22716. Условия по запросу через Teranova.",
}

CONTENT['ko'] = {
 "tagline": "한국산 시술 후 스킨케어와 리프팅 앰플",
 "descriptor": "시술 후 스킨케어(BLUECPR)와 리프팅 앰플(LEEDLE-TOX)",
 "origin": "한국",
 "about": [
  "저희는 BIOCELLHEAL입니다. 두 개의 제품 라인을 갖춘 한국 스킨케어 브랜드로, EGGCLINIC과 함께 개발한 시술 후 애프터케어 라인 BLUECPR와 Skin-Tox에서 착안한 생리활성 펩타이드 전달 시스템 기반의 리프팅 앰플 라인 LEEDLE-TOX를 운영합니다.",
  "저희 BLUECPR 라인은 시술 후 피부 회복 루틴을 담당합니다: 클렌징 패드, 젤투폼 포어 클렌저, 수딩 글로우 크림, 핸드 크림, 수더 젤, 데일리 클리어 패드로 구성되며 대부분 저희 PDRNOLEN™ 복합체를 기반으로 합니다. LEEDLE-TOX는 두 가지 리프팅 포맷을 더합니다 — 단독형 Core Ampoule(15ml)과 2-Step Lifting Solution 세트(4매입 박스, 각 세트는 1ml Core Ampoule과 32ml 리프팅 밴딩시트로 구성) — 모두 저희가 보톡스와 유사하다고 설명하는 Tridecapeptide-1을 기반으로 합니다.",
 ],
 "facts": [
  "Dermatest(독일): \"Excellent\" 등급",
  "Clean Beauty / Allergen Free 평가",
  "Skin Research Center / OATC 테스트",
  "GMP 및 ISO 22716 인증 생산",
  "PDRNOLEN™ — BLUECPR 라인 전반에 쓰이는 저희 시그니처 수딩 콤플렉스",
  "Tridecapeptide-1 — LEEDLE-TOX 라인의 활성 펩타이드로, 저희는 보톡스와 유사하다고 설명합니다",
 ],
 "channels": ["수입사 및 유통사", "피부과·에스테틱 클리닉", "약국 및 뷰티 리테일", "마켓플레이스 및 이커머스"],
 "lines": [
  {"name": "BLUECPR", "note": "EGGCLINIC과 함께 개발한 시술 후 애프터케어 라인: Refresh Cleansing Pad와 Daily Clear Pad(70매 듀얼 텍스처 패드, 각 200ml), Bubble Pore Booster Gel Cleanse(200ml), Soothing Glow Cream(40ml), Moisture Hand Cream(45ml), Soother Gel(150ml). 대부분 저희 PDRNOLEN™ 복합체 기반입니다."},
  {"name": "LEEDLE-TOX", "note": "두 가지 포맷의 리프팅 라인: 단독형 Core Ampoule 튜브(15ml)와 2-Step Lifting Solution 세트(4매입 박스)로, 1회용 1ml Core Ampoule과 32ml 리프팅 밴딩시트(Lifting peptide & Colla-Microsome)를 짝으로 구성합니다. 두 포맷 모두 Tridecapeptide-1을 기반으로 저희 Skin-Tox식 생리활성 펩타이드 시스템(\"3,000Shot Next-Gen Tox-Like Spicule Delivery System\")으로 전달됩니다."},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "BLUECPR 시술 후 라인 전반에 쓰이는 수딩 콤플렉스로, 6개 제품 중 5개에 포함되어 있습니다."},
  {"name": "Tridecapeptide-1", "note": "LEEDLE-TOX 리프팅 라인의 활성 펩타이드로 Skin-Tox식 생리활성 펩타이드 시스템으로 전달되며, 저희는 보톡스와 유사하다고 설명합니다."},
 ],
 "formats": ["듀얼 텍스처 클렌징 패드(70매 / 200ml)", "젤투폼 포어 클렌저", "페이스 크림 및 핸드 크림", "수딩 젤", "코어 앰플 튜브", "2단계 리프팅 세트(1ml 앰플 + 32ml 시트)"],
 "exportNote": "BIOCELLHEAL는 한국에서 완제품으로 공급되며, 조건은 Teranova를 통해 협의됩니다.",
 "consentNote": "BIOCELLHEAL는 2026년 12월 3일 Teranova 웹사이트에 BLUECPR와 LEEDLE-TOX 브랜드 및 제품 정보 게시를 허용했습니다. 이 단계에서는 가격과 소셜미디어 홍보는 포함되지 않습니다.",
 "catalog_notes": [
  "듀얼 텍스처 클렌징 패드(텍스처 면 + 소프트 면), 70매 / 200ml, 저희 Panthezulene 복합체로 진정과 보습을 돕습니다.",
  "EGGCLINIC과 함께 개발한 젤투폼 포어 클렌저, 200ml, PDRNOLEN™과 천연 엔자임 포어 컨트롤 복합체 함유.",
  "EGGCLINIC과 함께 개발한 수딩 글로우 크림, 40ml, PDRNOLEN™과 카모마일 플라워 워터 함유.",
  "모이스처 핸드크림, 45ml, PDRNOLEN™·판테놀·시어버터·Cicasome 콤플렉스 함유.",
  "EGGCLINIC과 함께 개발한 부드러운 크림형 수딩 젤, 150ml, 저자극 PDRNOLEN™ 포뮬러.",
  "듀얼 텍스처 데일리 클렌징 패드, 70매 / 200ml, 데일리 케어를 위한 PDRNOLEN™ 포뮬러.",
  "단독형 Core Ampoule 튜브, 15ml, Tridecapeptide-1 기반, 저희 Skin-Tox식 생리활성 펩타이드 시스템으로 전달.",
  "2-Step Lifting Solution 세트(4매입 박스): 각 세트는 1회용 1ml Core Ampoule(Bio Tox™)과 32ml 리프팅 밴딩시트(Lifting peptide & Colla-Microsome)로 구성됩니다.",
 ],
 "seoTitle": "BIOCELLHEAL — 한국산 BLUECPR·LEEDLE-TOX 스킨케어 · Teranova",
 "seoDesc": "BIOCELLHEAL: PDRNOLEN™ 기반 시술 후 스킨케어 BLUECPR와 Tridecapeptide-1 기반 리프팅 앰플 LEEDLE-TOX. Dermatest 테스트, GMP·ISO 22716. 조건은 Teranova를 통해 문의.",
}

CONTENT['zh'] = {
 "tagline": "来自韩国的术后护肤与提升安瓶",
 "descriptor": "术后护肤（BLUECPR）与提升安瓶（LEEDLE-TOX）",
 "origin": "韩国",
 "about": [
  "我们是 BIOCELLHEAL，一个韩国护肤品牌，拥有两个产品系列：与 EGGCLINIC 共同开发的术后修护线 BLUECPR，以及基于 Skin-Tox 理念生物活性肽递送系统的提升安瓶线 LEEDLE-TOX。",
  "我们的 BLUECPR 系列覆盖医美术后的皮肤恢复流程：洁面垫、胶泡双效洁面乳、舒缓亮肤霜、护手霜、舒缓凝胶和日常洁面垫，其中大部分以我们的 PDRNOLEN™ 复合成分为基础。LEEDLE-TOX 新增两种提升形态——单支装 Core Ampoule 安瓶（15ml）和 2-Step Lifting Solution 套装（4 套装盒，每套搭配 1ml 的 Core Ampoule 安瓶与 32ml 的提升贴片）——均以 Tridecapeptide-1 为核心成分，我们将其描述为类肉毒素效果的肽。",
 ],
 "facts": [
  "Dermatest（德国）：\"Excellent\" 评级",
  "Clean Beauty / Allergen Free 评估",
  "Skin Research Center / OATC 测试",
  "符合 GMP 与 ISO 22716 标准生产",
  "PDRNOLEN™——我们贯穿 BLUECPR 系列的招牌舒缓复合成分",
  "Tridecapeptide-1——LEEDLE-TOX 系列的活性肽，我们将其描述为类肉毒素效果",
 ],
 "channels": ["进口商与经销商", "皮肤科与医美诊所", "药房与美妆零售", "电商与在线平台"],
 "lines": [
  {"name": "BLUECPR", "note": "与 EGGCLINIC 共同开发的术后修护线：Refresh Cleansing Pad 与 Daily Clear Pad（各70片双效洁面垫，200ml）、Bubble Pore Booster Gel Cleanse（200ml）、Soothing Glow Cream（40ml）、Moisture Hand Cream（45ml）及 Soother Gel（150ml）。大部分产品以我们的 PDRNOLEN™ 复合成分为基础。"},
  {"name": "LEEDLE-TOX", "note": "两种形态的提升系列：单支装 Core Ampoule 安瓶（15ml）和 2-Step Lifting Solution 套装（4 套装盒），每套将一次性 1ml Core Ampoule 安瓶与 32ml 提升贴片（Lifting peptide & Colla-Microsome）搭配使用。两者均以 Tridecapeptide-1 为基础，通过我们基于 Skin-Tox 理念的生物活性肽系统递送，我们将其称为 \"3,000Shot Next-Gen Tox-Like Spicule Delivery System\"。"},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "贯穿 BLUECPR 术后系列使用的舒缓复合成分，六款产品中有五款含有该成分。"},
  {"name": "Tridecapeptide-1", "note": "LEEDLE-TOX 提升系列的活性肽，通过基于 Skin-Tox 理念的生物活性肽系统递送；我们将其描述为类肉毒素效果的肽。"},
 ],
 "formats": ["双效洁面垫（70片 / 200ml）", "胶泡双效洁面乳", "面霜与护手霜", "舒缓凝胶", "安瓶管", "两步提升套装（1ml安瓶 + 32ml贴片）"],
 "exportNote": "BIOCELLHEAL 以成品形式从韩国供货；具体条款通过 Teranova 商定。",
 "consentNote": "BIOCELLHEAL 已于2026年12月3日允许在 Teranova 网站上发布 BLUECPR 与 LEEDLE-TOX 的品牌及产品信息；此阶段不包含价格与社媒推广内容。",
 "catalog_notes": [
  "双效洁面垫（纹理面+柔软面），70片 / 200ml，含我们的 Panthezulene 复合成分，用于舒缓与保湿。",
  "与 EGGCLINIC 共同开发的胶泡双效洁面乳，200ml，含 PDRNOLEN™ 及天然酵素毛孔护理复合成分。",
  "与 EGGCLINIC 共同开发的保湿亮肤霜，40ml，含 PDRNOLEN™ 与洋甘菊花水。",
  "保湿护手霜，45ml，含 PDRNOLEN™、泛醇、乳木果油及 Cicasome 复合成分。",
  "与 EGGCLINIC 共同开发的柔和膏状舒缓凝胶，150ml，温和配方含 PDRNOLEN™。",
  "双效日常洁面垫，70片 / 200ml，含 PDRNOLEN™，适合日常使用。",
  "单支装 Core Ampoule 安瓶管，15ml，以 Tridecapeptide-1 为核心，通过我们基于 Skin-Tox 理念的生物活性肽系统递送。",
  "2-Step Lifting Solution 套装（4 套装盒）：每套将一次性 1ml Core Ampoule 安瓶（Bio Tox™）与 32ml 提升贴片（Lifting peptide & Colla-Microsome）搭配。",
 ],
 "seoTitle": "BIOCELLHEAL — 韩国 BLUECPR 与 LEEDLE-TOX 护肤品 · Teranova",
 "seoDesc": "BIOCELLHEAL：含 PDRNOLEN™ 的术后护肤系列 BLUECPR 与含 Tridecapeptide-1 的提升安瓶系列 LEEDLE-TOX。经 Dermatest 测试，符合 GMP 与 ISO 22716。条款通过 Teranova 按需提供。",
}

CONTENT['ja'] = {
 "tagline": "韓国発、施術後のスキンケアとリフティングアンプル",
 "descriptor": "施術後スキンケア（BLUECPR）とリフティングアンプル（LEEDLE-TOX）",
 "origin": "韓国",
 "about": [
  "私たちはBIOCELLHEALです。2つの製品ラインを展開する韓国のスキンケアブランドで、EGGCLINICと共同開発した施術後アフターケアラインのBLUECPRと、Skin-Tox由来の生理活性ペプチドデリバリーシステムを基盤とするリフティングアンプルラインのLEEDLE-TOXを運営しています。",
  "私たちのBLUECPRラインは、クリニック施術後の肌の回復ルーティンをカバーします：クレンジングパッド、ジェル・フォームのポアクレンザー、スージンググロークリーム、ハンドクリーム、スーザージェル、デイリークリアパッドで構成され、ほとんどが私たちのPDRNOLEN™複合体を基盤としています。LEEDLE-TOXは2つのリフティングフォーマットを追加します — 単品のCore Ampoule（15ml）と2-Step Lifting Solutionセット（4セット入りボックス、各セットは1mlのCore Ampouleと32mlのリフティングバンディングシートで構成） — いずれも私たちがボトックス様と説明するTridecapeptide-1を基盤としています。",
 ],
 "facts": [
  "Dermatest（ドイツ）：「Excellent」評価",
  "Clean Beauty / Allergen Free 評価",
  "Skin Research Center / OATC 試験",
  "GMPおよびISO 22716認証工場での生産",
  "PDRNOLEN™ — BLUECPRライン全体で使用する私たちのシグネチャー鎮静複合体",
  "Tridecapeptide-1 — LEEDLE-TOXラインの有効ペプチドで、私たちはボトックス様と説明しています",
 ],
 "channels": ["輸入業者・代理店", "皮膚科・美容クリニック", "薬局・ビューティーリテール", "マーケットプレイス・EC"],
 "lines": [
  {"name": "BLUECPR", "note": "EGGCLINICと共同開発した施術後アフターケアライン：Refresh Cleansing PadとDaily Clear Pad（各70枚入りデュアルテクスチャーパッド、200ml）、Bubble Pore Booster Gel Cleanse（200ml）、Soothing Glow Cream（40ml）、Moisture Hand Cream（45ml）、Soother Gel（150ml）。ほとんどが私たちのPDRNOLEN™複合体を基盤としています。"},
  {"name": "LEEDLE-TOX", "note": "2つのフォーマットのリフティングライン：単品のCore Ampouleチューブ（15ml）と2-Step Lifting Solutionセット（4セット入りボックス）で、使い捨ての1mlのCore Ampouleと32mlのリフティングバンディングシート（Lifting peptide & Colla-Microsome）を組み合わせています。いずれもTridecapeptide-1を基盤に、私たちのSkin-Tox由来の生理活性ペプチドシステム（「3,000Shot Next-Gen Tox-Like Spicule Delivery System」）で届けられます。"},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "BLUECPR施術後ライン全体で使用する鎮静複合体で、6製品中5製品に含まれています。"},
  {"name": "Tridecapeptide-1", "note": "LEEDLE-TOXリフティングラインの有効ペプチドで、Skin-Tox由来の生理活性ペプチドシステムで届けられます。私たちはボトックス様のペプチドと説明しています。"},
 ],
 "formats": ["デュアルテクスチャークレンジングパッド（70枚 / 200ml）", "ジェル・フォームのポアクレンザー", "フェイスクリーム・ハンドクリーム", "鎮静ジェル", "コアアンプルチューブ", "2ステップリフティングセット（1mlアンプル + 32mlシート）"],
 "exportNote": "BIOCELLHEALは韓国から完成品として供給されます。条件はTeranovaを通じて協議します。",
 "consentNote": "BIOCELLHEALは2026年12月3日、Teranovaウェブサイト上でBLUECPRおよびLEEDLE-TOXのブランド・製品情報の公開を許可しました。この段階では価格やSNSでの宣伝は含まれません。",
 "catalog_notes": [
  "デュアルテクスチャークレンジングパッド（テクスチャー面＋ソフト面）、70枚 / 200ml、鎮静・保湿のための私たちのPanthezulene複合体配合。",
  "EGGCLINICと共同開発したジェル・フォームのポアクレンザー、200ml、PDRNOLEN™と天然酵素によるポアコントロール複合体配合。",
  "EGGCLINICと共同開発した保湿グロークリーム、40ml、PDRNOLEN™とカモミールフラワーウォーター配合。",
  "保湿ハンドクリーム、45ml、PDRNOLEN™・パンテノール・シアバター・Cicasome複合体配合。",
  "EGGCLINICと共同開発したソフトなクリームタイプの鎮静ジェル、150ml、低刺激のPDRNOLEN™処方。",
  "デュアルテクスチャーのデイリークレンジングパッド、70枚 / 200ml、日常使いのためのPDRNOLEN™処方。",
  "単品のCore Ampouleチューブ、15ml、Tridecapeptide-1を基盤に、私たちのSkin-Tox由来の生理活性ペプチドシステムで届けます。",
  "2-Step Lifting Solutionセット（4セット入りボックス）：各セットは使い捨ての1mlのCore Ampoule（Bio Tox™）と32mlのリフティングバンディングシート（Lifting peptide & Colla-Microsome）を組み合わせています。",
 ],
 "seoTitle": "BIOCELLHEAL — 韓国発BLUECPR・LEEDLE-TOXスキンケア · Teranova",
 "seoDesc": "BIOCELLHEAL：PDRNOLEN™配合の施術後スキンケアBLUECPRと、Tridecapeptide-1配合のリフティングアンプルLEEDLE-TOX。Dermatestテスト済み、GMP・ISO 22716準拠。条件はTeranova経由でご相談ください。",
}

CONTENT['it'] = {
 "tagline": "Skincare post-trattamento e ampolle lifting dalla Corea",
 "descriptor": "Skincare post-trattamento (BLUECPR) e ampolle lifting (LEEDLE-TOX)",
 "origin": "Corea",
 "about": [
  "Siamo BIOCELLHEAL, un marchio coreano di skincare con due linee di prodotti: BLUECPR, una linea post-trattamento e aftercare sviluppata con EGGCLINIC, e LEEDLE-TOX, una linea di ampolle lifting basata su un sistema di rilascio bioattivo di peptidi ispirato al Skin-Tox.",
  "La nostra linea BLUECPR copre la routine di recupero della pelle dopo trattamenti in clinica: dischetti detergenti, un detergente gel-schiuma per i pori, una crema lenitiva illuminante, una crema mani, un gel lenitivo e un dischetto detergente quotidiano, la maggior parte basati sul nostro complesso PDRNOLEN™. LEEDLE-TOX aggiunge due formati lifting — un'ampolla Core Ampoule standalone (15 ml) e un set 2-Step Lifting Solution (una scatola da 4 set, ciascuno con un'ampolla Core Ampoule da 1 ml e un foglio lifting da 32 ml) — entrambi basati su Tridecapeptide-1, che descriviamo come un peptide simile al botox.",
 ],
 "facts": [
  "Dermatest (Germania): valutazione \"Excellent\"",
  "Valutazione Clean Beauty / Allergen Free",
  "Test Skin Research Center / OATC",
  "Produzione certificata GMP e ISO 22716",
  "PDRNOLEN™: il nostro complesso lenitivo distintivo nella linea BLUECPR",
  "Tridecapeptide-1: il peptide attivo nella linea LEEDLE-TOX, che descriviamo come simile al botox",
 ],
 "channels": ["Importatori e distributori", "Cliniche dermatologiche ed estetiche", "Farmacie e retail di bellezza", "Marketplace ed e-commerce"],
 "lines": [
  {"name": "BLUECPR", "note": "Una linea post-trattamento e aftercare sviluppata con EGGCLINIC: Refresh Cleansing Pad e Daily Clear Pad (70 dischetti a doppia texture, 200 ml ciascuno), Bubble Pore Booster Gel Cleanse (200 ml), Soothing Glow Cream (40 ml), Moisture Hand Cream (45 ml) e Soother Gel (150 ml). La maggior parte è basata sul nostro complesso PDRNOLEN™."},
  {"name": "LEEDLE-TOX", "note": "Una linea lifting in due formati: il tubo Core Ampoule standalone (15 ml) e il set 2-Step Lifting Solution (una scatola da 4 set), che abbina un'ampolla monouso da 1 ml a un foglio lifting da 32 ml (Lifting peptide & Colla-Microsome). Entrambi basati su Tridecapeptide-1, rilasciato tramite il nostro sistema bioattivo di peptidi ispirato al Skin-Tox, descritto come \"3,000Shot Next-Gen Tox-Like Spicule Delivery System\"."},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "Il complesso lenitivo usato in tutta la linea post-trattamento BLUECPR, presente in cinque dei sei prodotti."},
  {"name": "Tridecapeptide-1", "note": "Il peptide attivo nella linea lifting LEEDLE-TOX, rilasciato tramite un sistema bioattivo di peptidi ispirato al Skin-Tox; lo descriviamo come un peptide simile al botox."},
 ],
 "formats": ["Dischetti detergenti a doppia texture (70 pz / 200 ml)", "Detergente gel-schiuma per i pori", "Crema viso e crema mani", "Gel lenitivo", "Tubo ampolla", "Set lifting in 2 step (ampolla 1 ml + foglio 32 ml)"],
 "exportNote": "BIOCELLHEAL viene fornito come prodotto finito dalla Corea; le condizioni si concordano tramite Teranova.",
 "consentNote": "BIOCELLHEAL ha autorizzato la pubblicazione delle informazioni sui marchi e sui prodotti BLUECPR e LEEDLE-TOX sul sito Teranova il 3 dicembre 2026; prezzi e promozione sui social non fanno parte di questa fase.",
 "catalog_notes": [
  "Dischetto detergente a doppia texture (lato texturizzato + lato morbido), 70 pz / 200 ml, con il nostro complesso Panthezulene per lenire e idratare.",
  "Detergente gel-schiuma per i pori sviluppato con EGGCLINIC, 200 ml, con PDRNOLEN™ e un complesso di controllo pori a base di enzimi naturali.",
  "Crema idratante illuminante sviluppata con EGGCLINIC, 40 ml, con PDRNOLEN™ e acqua di fiori di camomilla.",
  "Crema mani idratante, 45 ml, con PDRNOLEN™, pantenolo, burro di karité e un complesso Cicasome.",
  "Gel lenitivo in crema morbida sviluppato con EGGCLINIC, 150 ml, formula delicata con PDRNOLEN™.",
  "Dischetto detergente quotidiano a doppia texture, 70 pz / 200 ml, con PDRNOLEN™ per l'uso quotidiano.",
  "Tubo Core Ampoule standalone, 15 ml, basato su Tridecapeptide-1, rilasciato tramite il nostro sistema bioattivo di peptidi ispirato al Skin-Tox.",
  "Set 2-Step Lifting Solution (scatola da 4 set): ogni set abbina un'ampolla monouso da 1 ml (Bio Tox™) a un foglio lifting da 32 ml (Lifting peptide & Colla-Microsome).",
 ],
 "seoTitle": "BIOCELLHEAL — skincare BLUECPR e LEEDLE-TOX dalla Corea · Teranova",
 "seoDesc": "BIOCELLHEAL: skincare post-trattamento BLUECPR con PDRNOLEN™ e ampolle lifting LEEDLE-TOX con Tridecapeptide-1. Testato Dermatest, GMP e ISO 22716. Condizioni su richiesta tramite Teranova.",
}

CONTENT['de'] = {
 "tagline": "Pflege nach Behandlungen und Lifting-Ampullen aus Korea",
 "descriptor": "Pflege nach Behandlungen (BLUECPR) und Lifting-Ampullen (LEEDLE-TOX)",
 "origin": "Korea",
 "about": [
  "Wir sind BIOCELLHEAL, eine koreanische Hautpflegemarke mit zwei Produktlinien: BLUECPR, eine mit EGGCLINIC entwickelte Pflegelinie für die Zeit nach Behandlungen, und LEEDLE-TOX, eine Lifting-Ampullenlinie auf Basis eines an Skin-Tox angelehnten bioaktiven Peptid-Liefersystems.",
  "Unsere BLUECPR-Linie deckt die Hautregeneration nach Klinikbehandlungen ab: Reinigungspads, ein Gel-zu-Schaum-Porenreiniger, eine beruhigende Glow-Creme, eine Handcreme, ein Beruhigungsgel und ein tägliches Reinigungspad — die meisten auf Basis unseres PDRNOLEN™-Komplexes. LEEDLE-TOX ergänzt zwei Lifting-Formate — eine eigenständige Core Ampoule (15 ml) und ein 2-Step Lifting Solution-Set (eine 4er-Box, jedes Set mit einer 1-ml-Core-Ampoule und einem 32-ml-Lifting-Bandage-Sheet) — beide auf Basis von Tridecapeptide-1, das wir als Botox-ähnliches Peptid beschreiben.",
 ],
 "facts": [
  "Dermatest (Deutschland): Bewertung \"Excellent\"",
  "Clean-Beauty- / Allergen-Free-Bewertung",
  "Skin Research Center / OATC-Testung",
  "GMP- und ISO-22716-zertifizierte Herstellung",
  "PDRNOLEN™: unser charakteristischer Beruhigungskomplex in der gesamten BLUECPR-Linie",
  "Tridecapeptide-1: der Wirkstoff-Peptid in der LEEDLE-TOX-Linie, den wir als Botox-ähnlich beschreiben",
 ],
 "channels": ["Importeure und Distributoren", "Dermatologische und ästhetische Kliniken", "Apotheken und Beauty-Einzelhandel", "Marktplätze und E-Commerce"],
 "lines": [
  {"name": "BLUECPR", "note": "Eine mit EGGCLINIC entwickelte Pflegelinie für die Zeit nach Behandlungen: Refresh Cleansing Pad und Daily Clear Pad (je 70 Dual-Textur-Pads, 200 ml), Bubble Pore Booster Gel Cleanse (200 ml), Soothing Glow Cream (40 ml), Moisture Hand Cream (45 ml) und Soother Gel (150 ml). Die meisten Produkte basieren auf unserem PDRNOLEN™-Komplex."},
  {"name": "LEEDLE-TOX", "note": "Eine Lifting-Linie in zwei Formaten: die eigenständige Core-Ampoule-Tube (15 ml) und das 2-Step Lifting Solution-Set (eine 4er-Box), das eine Einweg-1-ml-Core-Ampoule mit einem 32-ml-Lifting-Bandage-Sheet (Lifting peptide & Colla-Microsome) kombiniert. Beide basieren auf Tridecapeptide-1, geliefert über unser an Skin-Tox angelehntes bioaktives Peptidsystem, vermarktet als \"3,000Shot Next-Gen Tox-Like Spicule Delivery System\"."},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "Der Beruhigungskomplex, der in der gesamten BLUECPR-Pflegelinie nach Behandlungen verwendet wird und in fünf der sechs Produkte enthalten ist."},
  {"name": "Tridecapeptide-1", "note": "Der Wirkstoff-Peptid in der LEEDLE-TOX-Lifting-Linie, geliefert über ein an Skin-Tox angelehntes bioaktives Peptidsystem; wir beschreiben es als Botox-ähnliches Peptid."},
 ],
 "formats": ["Dual-Textur-Reinigungspads (70 Stück / 200 ml)", "Gel-zu-Schaum-Porenreiniger", "Gesichtscreme und Handcreme", "Beruhigungsgel", "Ampullen-Tube", "2-Schritte-Lifting-Set (1-ml-Ampulle + 32-ml-Sheet)"],
 "exportNote": "BIOCELLHEAL wird als Fertigprodukt aus Korea geliefert; die Bedingungen werden über Teranova vereinbart.",
 "consentNote": "BIOCELLHEAL hat am 3. Dezember 2026 die Veröffentlichung von Marken- und Produktinformationen zu BLUECPR und LEEDLE-TOX auf der Teranova-Website erlaubt; Preise und Social-Media-Werbung sind in dieser Phase nicht enthalten.",
 "catalog_notes": [
  "Dual-Textur-Reinigungspad (Textur- + weiche Seite), 70 Stück / 200 ml, mit unserem Panthezulene-Komplex zur Beruhigung und Feuchtigkeitspflege.",
  "Mit EGGCLINIC entwickelter Gel-zu-Schaum-Porenreiniger, 200 ml, mit PDRNOLEN™ und einem Porenkontroll-Komplex auf Basis natürlicher Enzyme.",
  "Mit EGGCLINIC entwickelte feuchtigkeitsspendende Glow-Creme, 40 ml, mit PDRNOLEN™ und Kamillenblütenwasser.",
  "Feuchtigkeitsspendende Handcreme, 45 ml, mit PDRNOLEN™, Panthenol, Sheabutter und einem Cicasome-Komplex.",
  "Mit EGGCLINIC entwickeltes sanftes cremiges Beruhigungsgel, 150 ml, milde Formel mit PDRNOLEN™.",
  "Dual-Textur-Tagesreinigungspad, 70 Stück / 200 ml, mit PDRNOLEN™ für den täglichen Gebrauch.",
  "Eigenständige Core-Ampoule-Tube, 15 ml, auf Basis von Tridecapeptide-1, geliefert über unser an Skin-Tox angelehntes bioaktives Peptidsystem.",
  "2-Step Lifting Solution-Set (4er-Box): jedes Set kombiniert eine Einweg-1-ml-Core-Ampoule (Bio Tox™) mit einem 32-ml-Lifting-Bandage-Sheet (Lifting peptide & Colla-Microsome).",
 ],
 "seoTitle": "BIOCELLHEAL — BLUECPR & LEEDLE-TOX Skincare aus Korea · Teranova",
 "seoDesc": "BIOCELLHEAL: Pflege nach Behandlungen BLUECPR mit PDRNOLEN™ und Lifting-Ampullen LEEDLE-TOX mit Tridecapeptide-1. Dermatest-getestet, GMP und ISO 22716. Bedingungen auf Anfrage über Teranova.",
}

CONTENT['fr'] = {
 "tagline": "Soins post-intervention et ampoules liftantes de Corée",
 "descriptor": "Soins post-intervention (BLUECPR) et ampoules liftantes (LEEDLE-TOX)",
 "origin": "Corée",
 "about": [
  "Nous sommes BIOCELLHEAL, une marque coréenne de soins avec deux gammes : BLUECPR, une ligne de soins post-intervention développée avec EGGCLINIC, et LEEDLE-TOX, une ligne d'ampoules liftantes basée sur un système de délivrance bioactive de peptides inspiré du Skin-Tox.",
  "Notre ligne BLUECPR couvre la routine de récupération de la peau après une intervention en clinique : lingettes nettoyantes, un nettoyant gel-mousse pour les pores, une crème apaisante éclat, une crème pour les mains, un gel apaisant et une lingette nettoyante quotidienne, la plupart à base de notre complexe PDRNOLEN™. LEEDLE-TOX ajoute deux formats liftants — une ampoule Core Ampoule autonome (15 ml) et un set 2-Step Lifting Solution (une boîte de 4 sets, chaque set associant une ampoule Core Ampoule de 1 ml à une feuille liftante de 32 ml) — tous deux à base de Tridecapeptide-1, que nous décrivons comme un peptide proche du botox.",
 ],
 "facts": [
  "Dermatest (Allemagne) : évaluation \"Excellent\"",
  "Évaluation Clean Beauty / Allergen Free",
  "Tests Skin Research Center / OATC",
  "Fabrication certifiée GMP et ISO 22716",
  "PDRNOLEN™ : notre complexe apaisant signature présent dans toute la ligne BLUECPR",
  "Tridecapeptide-1 : le peptide actif de la ligne LEEDLE-TOX, que nous décrivons comme proche du botox",
 ],
 "channels": ["Importateurs et distributeurs", "Cliniques de dermatologie et d'esthétique", "Pharmacies et retail beauté", "Marketplaces et e-commerce"],
 "lines": [
  {"name": "BLUECPR", "note": "Une ligne de soins post-intervention développée avec EGGCLINIC : Refresh Cleansing Pad et Daily Clear Pad (70 lingettes double texture, 200 ml chacune), Bubble Pore Booster Gel Cleanse (200 ml), Soothing Glow Cream (40 ml), Moisture Hand Cream (45 ml) et Soother Gel (150 ml). La plupart des produits sont à base de notre complexe PDRNOLEN™."},
  {"name": "LEEDLE-TOX", "note": "Une ligne liftante en deux formats : le tube Core Ampoule autonome (15 ml) et le set 2-Step Lifting Solution (une boîte de 4 sets), associant une ampoule à usage unique de 1 ml à une feuille liftante de 32 ml (Lifting peptide & Colla-Microsome). Les deux sont à base de Tridecapeptide-1, délivré via notre système bioactif de peptides inspiré du Skin-Tox, commercialisé comme un \"3,000Shot Next-Gen Tox-Like Spicule Delivery System\"."},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "Le complexe apaisant utilisé dans toute la ligne post-intervention BLUECPR, présent dans cinq des six produits."},
  {"name": "Tridecapeptide-1", "note": "Le peptide actif de la ligne liftante LEEDLE-TOX, délivré via un système bioactif de peptides inspiré du Skin-Tox ; nous le décrivons comme un peptide proche du botox."},
 ],
 "formats": ["Lingettes nettoyantes double texture (70 pièces / 200 ml)", "Nettoyant gel-mousse pour les pores", "Crème visage et crème mains", "Gel apaisant", "Tube d'ampoule", "Set liftant en 2 étapes (ampoule 1 ml + feuille 32 ml)"],
 "exportNote": "BIOCELLHEAL est fourni en produit fini depuis la Corée ; les conditions sont convenues via Teranova.",
 "consentNote": "BIOCELLHEAL a autorisé la publication des informations de marque et de produit BLUECPR et LEEDLE-TOX sur le site Teranova le 3 décembre 2026 ; les prix et la promotion sur les réseaux sociaux ne font pas partie de cette étape.",
 "catalog_notes": [
  "Lingette nettoyante double texture (côté texturé + côté doux), 70 pièces / 200 ml, avec notre complexe Panthezulene pour apaiser et hydrater.",
  "Nettoyant gel-mousse pour les pores développé avec EGGCLINIC, 200 ml, avec PDRNOLEN™ et un complexe de contrôle des pores à base d'enzymes naturelles.",
  "Crème éclat hydratante développée avec EGGCLINIC, 40 ml, avec PDRNOLEN™ et eau de fleurs de camomille.",
  "Crème pour les mains hydratante, 45 ml, avec PDRNOLEN™, panthénol, beurre de karité et un complexe Cicasome.",
  "Gel apaisant texture crème souple développé avec EGGCLINIC, 150 ml, formule douce avec PDRNOLEN™.",
  "Lingette nettoyante quotidienne double texture, 70 pièces / 200 ml, avec PDRNOLEN™ pour un usage quotidien.",
  "Tube Core Ampoule autonome, 15 ml, à base de Tridecapeptide-1, délivré via notre système bioactif de peptides inspiré du Skin-Tox.",
  "Set 2-Step Lifting Solution (boîte de 4 sets) : chaque set associe une ampoule à usage unique de 1 ml (Bio Tox™) à une feuille liftante de 32 ml (Lifting peptide & Colla-Microsome).",
 ],
 "seoTitle": "BIOCELLHEAL — skincare BLUECPR & LEEDLE-TOX de Corée · Teranova",
 "seoDesc": "BIOCELLHEAL : soins post-intervention BLUECPR au PDRNOLEN™ et ampoules liftantes LEEDLE-TOX au Tridecapeptide-1. Testé Dermatest, GMP et ISO 22716. Conditions sur demande via Teranova.",
}

CONTENT['tr'] = {
 "tagline": "Kore'den işlem sonrası cilt bakımı ve lifting ampuller",
 "descriptor": "İşlem sonrası cilt bakımı (BLUECPR) ve lifting ampuller (LEEDLE-TOX)",
 "origin": "Kore",
 "about": [
  "Biz BIOCELLHEAL'iz; iki ürün serisi sunan bir Kore cilt bakımı markasıyız: EGGCLINIC ile geliştirilen işlem sonrası bakım serisi BLUECPR ve Skin-Tox'tan esinlenen biyoaktif peptit iletim sistemine dayanan lifting ampul serisi LEEDLE-TOX.",
  "BLUECPR serimiz, klinik işlemler sonrası cildin iyileşme rutinini kapsar: temizleme pedleri, jel-köpük gözenek temizleyici, yatıştırıcı parlaklık kremi, el kremi, yatıştırıcı jel ve günlük temizleme pedi — çoğu kendi PDRNOLEN™ kompleksimize dayanır. LEEDLE-TOX iki lifting formatı ekler — tek başına Core Ampoule (15 ml) ve 2-Step Lifting Solution seti (4'lü kutu, her set 1 ml Core Ampoule ile 32 ml lifting bantlama folyosunu birleştirir) — her ikisi de botoks benzeri olarak tanımladığımız Tridecapeptide-1'e dayanır.",
 ],
 "facts": [
  "Dermatest (Almanya): \"Excellent\" değerlendirmesi",
  "Clean Beauty / Allergen Free değerlendirmesi",
  "Skin Research Center / OATC testi",
  "GMP ve ISO 22716 sertifikalı üretim",
  "PDRNOLEN™: BLUECPR serisi boyunca kullanılan imza yatıştırıcı kompleksimiz",
  "Tridecapeptide-1: LEEDLE-TOX serisindeki aktif peptit, botoks benzeri olarak tanımlıyoruz",
 ],
 "channels": ["İthalatçılar ve distribütörler", "Dermatoloji ve estetik klinikleri", "Eczane ve güzellik perakendesi", "Pazaryerleri ve e-ticaret"],
 "lines": [
  {"name": "BLUECPR", "note": "EGGCLINIC ile geliştirilen işlem sonrası bakım serisi: Refresh Cleansing Pad ve Daily Clear Pad (her biri 70 adet çift dokulu ped, 200 ml), Bubble Pore Booster Gel Cleanse (200 ml), Soothing Glow Cream (40 ml), Moisture Hand Cream (45 ml) ve Soother Gel (150 ml). Ürünlerin çoğu PDRNOLEN™ kompleksimize dayanır."},
  {"name": "LEEDLE-TOX", "note": "İki formatta lifting serisi: tek başına Core Ampoule tüpü (15 ml) ve 2-Step Lifting Solution seti (4'lü kutu), tek kullanımlık 1 ml Core Ampoule'ü 32 ml lifting bantlama folyosuyla (Lifting peptide & Colla-Microsome) birleştirir. İkisi de Tridecapeptide-1'e dayanır ve \"3,000Shot Next-Gen Tox-Like Spicule Delivery System\" olarak pazarlanan Skin-Tox'tan esinlenen biyoaktif peptit sistemimizle iletilir."},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "BLUECPR işlem sonrası serisi boyunca kullanılan yatıştırıcı kompleks; altı üründen beşinde bulunur."},
  {"name": "Tridecapeptide-1", "note": "LEEDLE-TOX lifting serisindeki aktif peptit, Skin-Tox'tan esinlenen biyoaktif peptit sistemiyle iletilir; botoks benzeri bir peptit olarak tanımlıyoruz."},
 ],
 "formats": ["Çift dokulu temizleme pedleri (70 adet / 200 ml)", "Jel-köpük gözenek temizleyici", "Yüz kremi ve el kremi", "Yatıştırıcı jel", "Ampul tüpü", "2 adımlı lifting seti (1 ml ampul + 32 ml folyo)"],
 "exportNote": "BIOCELLHEAL, Kore'den bitmiş ürün olarak tedarik edilir; koşullar Teranova üzerinden görüşülür.",
 "consentNote": "BIOCELLHEAL, 3 Aralık 2026'da Teranova web sitesinde BLUECPR ve LEEDLE-TOX marka ve ürün bilgilerinin yayınlanmasına izin verdi; bu aşamada fiyatlandırma ve sosyal medya tanıtımı yer almıyor.",
 "catalog_notes": [
  "Çift dokulu temizleme pedi (dokulu yüz + yumuşak yüz), 70 adet / 200 ml, yatıştırma ve nem için Panthezulene kompleksimizle.",
  "EGGCLINIC ile geliştirilen jel-köpük gözenek temizleyici, 200 ml, PDRNOLEN™ ve doğal enzimli gözenek kontrol kompleksiyle.",
  "EGGCLINIC ile geliştirilen nemlendirici parlaklık kremi, 40 ml, PDRNOLEN™ ve papatya çiçeği suyuyla.",
  "Nemlendirici el kremi, 45 ml, PDRNOLEN™, pantenol, shea yağı ve Cicasome kompleksiyle.",
  "EGGCLINIC ile geliştirilen yumuşak krem dokulu yatıştırıcı jel, 150 ml, hafif formülde PDRNOLEN™ ile.",
  "Çift dokulu günlük temizleme pedi, 70 adet / 200 ml, günlük kullanım için PDRNOLEN™ ile.",
  "Tek başına Core Ampoule tüpü, 15 ml, Tridecapeptide-1'e dayanır, Skin-Tox'tan esinlenen biyoaktif peptit sistemimizle iletilir.",
  "2-Step Lifting Solution seti (4'lü kutu): her set, tek kullanımlık 1 ml Core Ampoule'ü (Bio Tox™) 32 ml lifting bantlama folyosuyla (Lifting peptide & Colla-Microsome) birleştirir.",
 ],
 "seoTitle": "BIOCELLHEAL — Kore'den BLUECPR ve LEEDLE-TOX cilt bakımı · Teranova",
 "seoDesc": "BIOCELLHEAL: PDRNOLEN™ içeren işlem sonrası bakım serisi BLUECPR ve Tridecapeptide-1 içeren lifting ampul serisi LEEDLE-TOX. Dermatest testli, GMP ve ISO 22716. Koşullar Teranova üzerinden talep üzerine.",
}

CONTENT['es'] = {
 "tagline": "Cuidado post-procedimiento y ampollas lifting de Corea",
 "descriptor": "Cuidado post-procedimiento (BLUECPR) y ampollas lifting (LEEDLE-TOX)",
 "origin": "Corea",
 "about": [
  "Somos BIOCELLHEAL, una marca coreana de cuidado de la piel con dos líneas de productos: BLUECPR, una línea post-procedimiento y de aftercare desarrollada con EGGCLINIC, y LEEDLE-TOX, una línea de ampollas lifting basada en un sistema de administración bioactiva de péptidos inspirado en Skin-Tox.",
  "Nuestra línea BLUECPR cubre la rutina de recuperación de la piel tras procedimientos en clínica: toallitas limpiadoras, un limpiador gel-espuma para los poros, una crema calmante iluminadora, una crema de manos, un gel calmante y una toallita limpiadora diaria, la mayoría a base de nuestro complejo PDRNOLEN™. LEEDLE-TOX añade dos formatos lifting — una ampolla Core Ampoule independiente (15 ml) y un set 2-Step Lifting Solution (una caja de 4 sets, cada set combina una ampolla Core Ampoule de 1 ml con una lámina lifting de 32 ml) — ambos a base de Tridecapeptide-1, que describimos como un péptido similar al botox.",
 ],
 "facts": [
  "Dermatest (Alemania): calificación \"Excellent\"",
  "Evaluación Clean Beauty / Allergen Free",
  "Pruebas de Skin Research Center / OATC",
  "Fabricación certificada GMP e ISO 22716",
  "PDRNOLEN™: nuestro complejo calmante distintivo en toda la línea BLUECPR",
  "Tridecapeptide-1: el péptido activo de la línea LEEDLE-TOX, que describimos como similar al botox",
 ],
 "channels": ["Importadores y distribuidores", "Clínicas de dermatología y estética", "Farmacias y retail de belleza", "Marketplaces y comercio electrónico"],
 "lines": [
  {"name": "BLUECPR", "note": "Una línea post-procedimiento y de aftercare desarrollada con EGGCLINIC: Refresh Cleansing Pad y Daily Clear Pad (70 toallitas de doble textura, 200 ml cada una), Bubble Pore Booster Gel Cleanse (200 ml), Soothing Glow Cream (40 ml), Moisture Hand Cream (45 ml) y Soother Gel (150 ml). La mayoría se basa en nuestro complejo PDRNOLEN™."},
  {"name": "LEEDLE-TOX", "note": "Una línea lifting en dos formatos: el tubo Core Ampoule independiente (15 ml) y el set 2-Step Lifting Solution (una caja de 4 sets), que combina una ampolla de un solo uso de 1 ml con una lámina lifting de 32 ml (Lifting peptide & Colla-Microsome). Ambos se basan en Tridecapeptide-1, administrado mediante nuestro sistema bioactivo de péptidos inspirado en Skin-Tox, comercializado como \"3,000Shot Next-Gen Tox-Like Spicule Delivery System\"."},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "El complejo calmante usado en toda la línea post-procedimiento BLUECPR, presente en cinco de sus seis productos."},
  {"name": "Tridecapeptide-1", "note": "El péptido activo de la línea lifting LEEDLE-TOX, administrado mediante un sistema bioactivo de péptidos inspirado en Skin-Tox; lo describimos como un péptido similar al botox."},
 ],
 "formats": ["Toallitas limpiadoras de doble textura (70 uds / 200 ml)", "Limpiador gel-espuma para los poros", "Crema facial y crema de manos", "Gel calmante", "Tubo de ampolla", "Set lifting en 2 pasos (ampolla 1 ml + lámina 32 ml)"],
 "exportNote": "BIOCELLHEAL se suministra como producto terminado desde Corea; las condiciones se acuerdan a través de Teranova.",
 "consentNote": "BIOCELLHEAL autorizó la publicación de la información de marca y producto de BLUECPR y LEEDLE-TOX en el sitio de Teranova el 3 de diciembre de 2026; el precio y la promoción en redes sociales no forman parte de esta etapa.",
 "catalog_notes": [
  "Toallita limpiadora de doble textura (lado texturizado + lado suave), 70 uds / 200 ml, con nuestro complejo Panthezulene para calmar e hidratar.",
  "Limpiador gel-espuma para los poros desarrollado con EGGCLINIC, 200 ml, con PDRNOLEN™ y un complejo de control de poros a base de enzimas naturales.",
  "Crema iluminadora hidratante desarrollada con EGGCLINIC, 40 ml, con PDRNOLEN™ y agua de flor de manzanilla.",
  "Crema de manos hidratante, 45 ml, con PDRNOLEN™, pantenol, manteca de karité y un complejo Cicasome.",
  "Gel calmante tipo crema suave desarrollado con EGGCLINIC, 150 ml, fórmula suave con PDRNOLEN™.",
  "Toallita limpiadora diaria de doble textura, 70 uds / 200 ml, con PDRNOLEN™ para el uso diario.",
  "Tubo Core Ampoule independiente, 15 ml, a base de Tridecapeptide-1, administrado mediante nuestro sistema bioactivo de péptidos inspirado en Skin-Tox.",
  "Set 2-Step Lifting Solution (caja de 4 sets): cada set combina una ampolla de un solo uso de 1 ml (Bio Tox™) con una lámina lifting de 32 ml (Lifting peptide & Colla-Microsome).",
 ],
 "seoTitle": "BIOCELLHEAL — skincare BLUECPR y LEEDLE-TOX de Corea · Teranova",
 "seoDesc": "BIOCELLHEAL: cuidado post-procedimiento BLUECPR con PDRNOLEN™ y ampollas lifting LEEDLE-TOX con Tridecapeptide-1. Probado por Dermatest, GMP e ISO 22716. Condiciones a solicitud a través de Teranova.",
}

CONTENT['pt'] = {
 "tagline": "Cuidados pós-procedimento e ampolas lifting da Coreia",
 "descriptor": "Cuidados pós-procedimento (BLUECPR) e ampolas lifting (LEEDLE-TOX)",
 "origin": "Coreia",
 "about": [
  "Somos a BIOCELLHEAL, uma marca coreana de skincare com duas linhas de produtos: BLUECPR, uma linha pós-procedimento e de aftercare desenvolvida com a EGGCLINIC, e LEEDLE-TOX, uma linha de ampolas lifting baseada num sistema de entrega bioativa de peptídeos inspirado no Skin-Tox.",
  "Nossa linha BLUECPR cobre a rotina de recuperação da pele após procedimentos em clínica: lenços de limpeza, um limpador gel-espuma para poros, um creme calmante iluminador, um creme para as mãos, um gel calmante e um lenço de limpeza diário, a maioria à base do nosso complexo PDRNOLEN™. A LEEDLE-TOX adiciona dois formatos lifting — uma ampola Core Ampoule independente (15 ml) e um set 2-Step Lifting Solution (uma caixa com 4 sets, cada set combinando uma ampola Core Ampoule de 1 ml com uma lâmina lifting de 32 ml) — ambos à base de Tridecapeptide-1, que descrevemos como um peptídeo semelhante à toxina botulínica.",
 ],
 "facts": [
  "Dermatest (Alemanha): classificação \"Excellent\"",
  "Avaliação Clean Beauty / Allergen Free",
  "Testes do Skin Research Center / OATC",
  "Fabricação certificada GMP e ISO 22716",
  "PDRNOLEN™: nosso complexo calmante característico em toda a linha BLUECPR",
  "Tridecapeptide-1: o peptídeo ativo da linha LEEDLE-TOX, que descrevemos como semelhante à toxina botulínica",
 ],
 "channels": ["Importadores e distribuidores", "Clínicas de dermatologia e estética", "Farmácias e varejo de beleza", "Marketplaces e e-commerce"],
 "lines": [
  {"name": "BLUECPR", "note": "Uma linha pós-procedimento e de aftercare desenvolvida com a EGGCLINIC: Refresh Cleansing Pad e Daily Clear Pad (70 lenços de dupla textura, 200 ml cada), Bubble Pore Booster Gel Cleanse (200 ml), Soothing Glow Cream (40 ml), Moisture Hand Cream (45 ml) e Soother Gel (150 ml). A maioria é à base do nosso complexo PDRNOLEN™."},
  {"name": "LEEDLE-TOX", "note": "Uma linha lifting em dois formatos: o tubo Core Ampoule independente (15 ml) e o set 2-Step Lifting Solution (uma caixa com 4 sets), que combina uma ampola de uso único de 1 ml com uma lâmina lifting de 32 ml (Lifting peptide & Colla-Microsome). Ambos à base de Tridecapeptide-1, entregue pelo nosso sistema bioativo de peptídeos inspirado no Skin-Tox, comercializado como \"3,000Shot Next-Gen Tox-Like Spicule Delivery System\"."},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "O complexo calmante usado em toda a linha pós-procedimento BLUECPR, presente em cinco dos seis produtos."},
  {"name": "Tridecapeptide-1", "note": "O peptídeo ativo da linha lifting LEEDLE-TOX, entregue por um sistema bioativo de peptídeos inspirado no Skin-Tox; descrevemos como um peptídeo semelhante à toxina botulínica."},
 ],
 "formats": ["Lenços de limpeza de dupla textura (70 un / 200 ml)", "Limpador gel-espuma para poros", "Creme facial e creme para as mãos", "Gel calmante", "Tubo de ampola", "Set lifting em 2 passos (ampola 1 ml + lâmina 32 ml)"],
 "exportNote": "A BIOCELLHEAL é fornecida como produto acabado a partir da Coreia; as condições são acordadas através da Teranova.",
 "consentNote": "A BIOCELLHEAL autorizou a publicação das informações de marca e produto BLUECPR e LEEDLE-TOX no site da Teranova em 3 de dezembro de 2026; preços e promoção em redes sociais não fazem parte desta etapa.",
 "catalog_notes": [
  "Lenço de limpeza de dupla textura (lado texturizado + lado suave), 70 un / 200 ml, com nosso complexo Panthezulene para calmar e hidratar.",
  "Limpador gel-espuma para poros desenvolvido com a EGGCLINIC, 200 ml, com PDRNOLEN™ e um complexo de controle de poros à base de enzimas naturais.",
  "Creme iluminador hidratante desenvolvido com a EGGCLINIC, 40 ml, com PDRNOLEN™ e água de flor de camomila.",
  "Creme de mãos hidratante, 45 ml, com PDRNOLEN™, pantenol, manteiga de karité e um complexo Cicasome.",
  "Gel calmante tipo creme suave desenvolvido com a EGGCLINIC, 150 ml, fórmula suave com PDRNOLEN™.",
  "Lenço de limpeza diário de dupla textura, 70 un / 200 ml, com PDRNOLEN™ para uso diário.",
  "Tubo Core Ampoule independente, 15 ml, à base de Tridecapeptide-1, entregue pelo nosso sistema bioativo de peptídeos inspirado no Skin-Tox.",
  "Set 2-Step Lifting Solution (caixa com 4 sets): cada set combina uma ampola de uso único de 1 ml (Bio Tox™) com uma lâmina lifting de 32 ml (Lifting peptide & Colla-Microsome).",
 ],
 "seoTitle": "BIOCELLHEAL — skincare BLUECPR e LEEDLE-TOX da Coreia · Teranova",
 "seoDesc": "BIOCELLHEAL: cuidados pós-procedimento BLUECPR com PDRNOLEN™ e ampolas lifting LEEDLE-TOX com Tridecapeptide-1. Testado pela Dermatest, GMP e ISO 22716. Condições sob consulta via Teranova.",
}

CONTENT['he'] = {
 "tagline": "טיפוח לאחר פרוצדורות ואמפולות לחיטוב מקוריאה",
 "descriptor": "טיפוח לאחר פרוצדורות (BLUECPR) ואמפולות לחיטוב (LEEDLE-TOX)",
 "origin": "קוריאה",
 "about": [
  "אנחנו BIOCELLHEAL, מותג טיפוח עור קוריאני עם שני קווי מוצרים: BLUECPR, קו טיפוח ואפטרקייר לאחר פרוצדורות שפותח עם EGGCLINIC, ו-LEEDLE-TOX, קו אמפולות לחיטוב המבוסס על מערכת העברת פפטידים ביו-אקטיבית בהשראת Skin-Tox.",
  "קו ה-BLUECPR שלנו מכיל שגרת החזרה לעור אחרי פרוצדורות קליניקה: פדים לניקוי, חומר ניקוי פוריםג'ל-קצף, קרם זוהר מרגיע, קרם ידיים, ג'ל מרגיע ופד ניקוי יומי — רובם מבוססים על קומפלקס PDRNOLEN™ שלנו. LEEDLE-TOX מוסיף שני פורמטים לחיטוב — אמפולת Core Ampoule עצמאית (15 מ\"ל) וסט 2-Step Lifting Solution (קופסה של 4 סטים, כל סט משלב אמפולת Core Ampoule של 1 מ\"ל עם גיליון חיטוב של 32 מ\"ל) — שניהם מבוססים על Tridecapeptide-1, שאנו מתארים כפפטיד בדמות בוטוקס.",
 ],
 "facts": [
  "Dermatest (גרמניה): דירוג \"Excellent\"",
  "הערכת Clean Beauty / Allergen Free",
  "בדיקות Skin Research Center / OATC",
  "ייצור בתקן GMP ו-ISO 22716",
  "PDRNOLEN™: קומפלקס ההרגעה החתימה שלנו בכל קו BLUECPR",
  "Tridecapeptide-1: הפפטיד הפעיל בקו LEEDLE-TOX, שאנו מתארים כבדמות בוטוקס",
 ],
 "channels": ["יבואנים ומפיצים", "קליניקות דרמטולוגיה ואסתטיקה", "בתי מרקחת וקמעונאות יופי", "מרקטפלייס ומסחר אלקטרוני"],
 "lines": [
  {"name": "BLUECPR", "note": "קו טיפוח ואפטרקייר לאחר פרוצדורות שפותח עם EGGCLINIC: Refresh Cleansing Pad ו-Daily Clear Pad (70 פדים דו-מרקמיים, 200 מ\"ל כל אחד), Bubble Pore Booster Gel Cleanse (200 מ\"ל), Soothing Glow Cream (40 מ\"ל), Moisture Hand Cream (45 מ\"ל) ו-Soother Gel (150 מ\"ל). רוב הפריטים מבוססים על קומפלקס PDRNOLEN™ שלנו."},
  {"name": "LEEDLE-TOX", "note": "קו חיטוב בשני פורמטים: שפופרת Core Ampoule עצמאית (15 מ\"ל) וסט 2-Step Lifting Solution (קופסה של 4 סטים), המשלב אמפולה חד-שימושית של 1 מ\"ל עם גיליון חיטוב של 32 מ\"ל (Lifting peptide & Colla-Microsome). שניהם מבוססים על Tridecapeptide-1, המועבר דרך מערכת הפפטידים הביו-אקטיבית שלנו בהשראת Skin-Tox, המשווקת כ-\"3,000Shot Next-Gen Tox-Like Spicule Delivery System\"."},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "קומפלקס ההרגעה המשמש בכל קו BLUECPR לאחר פרוצדורות, נמצא בחמישה מתוך שישה מוצרים."},
  {"name": "Tridecapeptide-1", "note": "הפפטיד הפעיל בקו החיטוב LEEDLE-TOX, המועבר דרך מערכת פפטידים ביו-אקטיבית בהשראת Skin-Tox; אנו מתארים אותו כפפטיד בדמות בוטוקס."},
 ],
 "formats": ["פדים לניקוי דו-מרקמיים (70 יח' / 200 מ\"ל)", "חומר ניקוי פוריםג'ל-קצף", "קרם פנים וקרם ידיים", "ג'ל מרגיע", "שפופרת אמפולה", "סט חיטוב בשני שלבים (אמפולה 1 מ\"ל + גיליון 32 מ\"ל)"],
 "exportNote": "BIOCELLHEAL מסופקת כמוצר מוגמר מקוריאה; התנאים נקבעים באמצעות Teranova.",
 "consentNote": "BIOCELLHEAL אישרה פרסום מידע על המותגים והמוצרים BLUECPR ו-LEEDLE-TOX באתר Teranova בתאריך 3 בדצמבר 2026; מחיר וקידום ברשתות חברתיות אינם חלק משלב זה.",
 "catalog_notes": [
  "פד ניקוי דו-מרקמי (צד מחורר + צד רך), 70 יח' / 200 מ\"ל, עם קומפלקס Panthezulene שלנו להרגעה ולחות.",
  "חומר ניקוי פוריםג'ל-קצף שפותח עם EGGCLINIC, 200 מ\"ל, עם PDRNOLEN™ וקומפלקס בקרת פורים על בסיס אנזימים טבעיים.",
  "קרם זוהר מלחלח שפותח עם EGGCLINIC, 40 מ\"ל, עם PDRNOLEN™ ומי פרחי קמומיל.",
  "קרם ידיים מלחלח, 45 מ\"ל, עם PDRNOLEN™, פנתנול, חמאת שיאה וקומפלקס Cicasome.",
  "ג'ל מרגיע בעל מרקם קרמי רך שפותח עם EGGCLINIC, 150 מ\"ל, פורמולה עדינה עם PDRNOLEN™.",
  "פד ניקוי יומי דו-מרקמי, 70 יח' / 200 מ\"ל, עם PDRNOLEN™ לשימוש יומיומי.",
  "שפופרת Core Ampoule עצמאית, 15 מ\"ל, מבוססת על Tridecapeptide-1, מועברת דרך מערכת הפפטידים הביו-אקטיבית שלנו בהשראת Skin-Tox.",
  "סט 2-Step Lifting Solution (קופסה של 4 סטים): כל סט משלב אמפולה חד-שימושית של 1 מ\"ל (Bio Tox™) עם גיליון חיטוב של 32 מ\"ל (Lifting peptide & Colla-Microsome).",
 ],
 "seoTitle": "BIOCELLHEAL — טיפוח BLUECPR ו-LEEDLE-TOX מקוריאה · Teranova",
 "seoDesc": "BIOCELLHEAL: טיפוח לאחר פרוצדורות BLUECPR עם PDRNOLEN™ ואמפולות חיטוב LEEDLE-TOX עם Tridecapeptide-1. נבדק ב-Dermatest, GMP ו-ISO 22716. תנאים לפי בקשה דרך Teranova.",
}

CONTENT['hi'] = {
 "tagline": "कोरिया से प्रोसीजर के बाद की स्किनकेयर और लिफ्टिंग एम्पूल",
 "descriptor": "प्रोसीजर के बाद की स्किनकेयर (BLUECPR) और लिफ्टिंग एम्पूल (LEEDLE-TOX)",
 "origin": "कोरिया",
 "about": [
  "हम BIOCELLHEAL हैं, एक कोरियाई स्किनकेयर ब्रांड जिसकी दो उत्पाद श्रृंखलाएँ हैं: BLUECPR, EGGCLINIC के साथ विकसित प्रोसीजर के बाद की आफ्टरकेयर लाइन, और LEEDLE-TOX, Skin-Tox से प्रेरित बायोएक्टिव पेप्टाइड डिलीवरी सिस्टम पर आधारित लिफ्टिंग-एम्पूल लाइन।",
  "हमारी BLUECPR लाइन क्लिनिक प्रोसीजर के बाद त्वचा की रिकवरी रूटीन को कवर करती है: क्लींजिंग पैड, एक जेल-टू-फोम पोर क्लींजर, एक सूदिंग ग्लो क्रीम, एक हैंड क्रीम, एक सूदर जेल और एक डेली क्लीयर पैड — इनमें से अधिकांश हमारे PDRNOLEN™ कॉम्प्लेक्स पर आधारित हैं। LEEDLE-TOX दो लिफ्टिंग फॉर्मैट जोड़ती है — एक स्टैंडअलोन Core Ampoule (15 मिली) और एक 2-Step Lifting Solution सेट (4-काउंट बॉक्स, हर सेट में 1 मिली का Core Ampoule और 32 मिली की लिफ्टिंग बैंडिंग शीट) — दोनों Tridecapeptide-1 पर आधारित हैं, जिसे हम बोटॉक्स-जैसा पेप्टाइड बताते हैं।",
 ],
 "facts": [
  "Dermatest (जर्मनी): \"Excellent\" रेटिंग",
  "Clean Beauty / Allergen Free मूल्यांकन",
  "Skin Research Center / OATC परीक्षण",
  "GMP और ISO 22716 प्रमाणित निर्माण",
  "PDRNOLEN™: BLUECPR लाइन में हमारा सिग्नेचर सूदिंग कॉम्प्लेक्स",
  "Tridecapeptide-1: LEEDLE-TOX लाइन का सक्रिय पेप्टाइड, जिसे हम बोटॉक्स-जैसा बताते हैं",
 ],
 "channels": ["आयातक और डिस्ट्रीब्यूटर", "डर्मेटोलॉजी और एस्थेटिक क्लीनिक", "फार्मेसी और ब्यूटी रिटेल", "मार्केटप्लेस और ई-कॉमर्स"],
 "lines": [
  {"name": "BLUECPR", "note": "EGGCLINIC के साथ विकसित प्रोसीजर के बाद की आफ्टरकेयर लाइन: Refresh Cleansing Pad और Daily Clear Pad (हर एक में 70 डुअल-टेक्सचर पैड, 200 मिली), Bubble Pore Booster Gel Cleanse (200 मिली), Soothing Glow Cream (40 मिली), Moisture Hand Cream (45 मिली) और Soother Gel (150 मिली)। अधिकांश उत्पाद हमारे PDRNOLEN™ कॉम्प्लेक्स पर आधारित हैं।"},
  {"name": "LEEDLE-TOX", "note": "दो फॉर्मैट में लिफ्टिंग लाइन: स्टैंडअलोन Core Ampoule ट्यूब (15 मिली) और 2-Step Lifting Solution सेट (4-काउंट बॉक्स), जो एक बार उपयोग होने वाले 1 मिली Core Ampoule को 32 मिली की लिफ्टिंग बैंडिंग शीट (Lifting peptide & Colla-Microsome) के साथ जोड़ता है। दोनों Tridecapeptide-1 पर आधारित हैं, जो हमारे Skin-Tox से प्रेरित बायोएक्टिव पेप्टाइड सिस्टम से पहुँचाया जाता है, जिसे \"3,000Shot Next-Gen Tox-Like Spicule Delivery System\" के रूप में प्रचारित किया जाता है।"},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "BLUECPR प्रोसीजर के बाद की लाइन में उपयोग होने वाला सूदिंग कॉम्प्लेक्स, इसके छह में से पाँच उत्पादों में मौजूद है।"},
  {"name": "Tridecapeptide-1", "note": "LEEDLE-TOX लिफ्टिंग लाइन का सक्रिय पेप्टाइड, जो Skin-Tox से प्रेरित बायोएक्टिव पेप्टाइड सिस्टम से पहुँचाया जाता है; हम इसे बोटॉक्स-जैसा पेप्टाइड बताते हैं।"},
 ],
 "formats": ["डुअल-टेक्सचर क्लींजिंग पैड (70 पैड / 200 मिली)", "जेल-टू-फोम पोर क्लींजर", "फेस क्रीम और हैंड क्रीम", "सूदिंग जेल", "कोर एम्पूल ट्यूब", "2-स्टेप लिफ्टिंग सेट (1 मिली एम्पूल + 32 मिली शीट)"],
 "exportNote": "BIOCELLHEAL को कोरिया से तैयार उत्पाद के रूप में सप्लाई किया जाता है; शर्तें Teranova के माध्यम से तय होती हैं।",
 "consentNote": "BIOCELLHEAL ने 3 दिसंबर 2026 को Teranova वेबसाइट पर BLUECPR और LEEDLE-TOX के ब्रांड और उत्पाद जानकारी प्रकाशित करने की अनुमति दी; इस चरण में कीमत और सोशल-मीडिया प्रचार शामिल नहीं है।",
 "catalog_notes": [
  "डुअल-टेक्सचर क्लींजिंग पैड (टेक्सचर्ड साइड + सॉफ्ट साइड), 70 पैड / 200 मिली, सुकून और नमी के लिए हमारे Panthezulene कॉम्प्लेक्स के साथ।",
  "EGGCLINIC के साथ विकसित जेल-टू-फोम पोर क्लींजर, 200 मिली, PDRNOLEN™ और नेचुरल-एंजाइम पोर-कंट्रोल कॉम्प्लेक्स के साथ।",
  "EGGCLINIC के साथ विकसित मॉइस्चराइज़िंग ग्लो क्रीम, 40 मिली, PDRNOLEN™ और कैमोमाइल फ्लावर वॉटर के साथ।",
  "मॉइस्चराइज़िंग हैंड क्रीम, 45 मिली, PDRNOLEN™, पैन्थेनॉल, शिया बटर और Cicasome कॉम्प्लेक्स के साथ।",
  "EGGCLINIC के साथ विकसित सॉफ्ट क्रीम-टाइप सूदिंग जेल, 150 मिली, PDRNOLEN™ वाला हल्का फॉर्मूला।",
  "डुअल-टेक्सचर डेली क्लींजिंग पैड, 70 पैड / 200 मिली, रोज़ाना उपयोग के लिए PDRNOLEN™ के साथ।",
  "स्टैंडअलोन Core Ampoule ट्यूब, 15 मिली, Tridecapeptide-1 पर आधारित, हमारे Skin-Tox से प्रेरित बायोएक्टिव पेप्टाइड सिस्टम से पहुँचाया जाता है।",
  "2-Step Lifting Solution सेट (4-काउंट बॉक्स): हर सेट एक बार उपयोग होने वाले 1 मिली Core Ampoule (Bio Tox™) को 32 मिली की लिफ्टिंग बैंडिंग शीट (Lifting peptide & Colla-Microsome) के साथ जोड़ता है।",
 ],
 "seoTitle": "BIOCELLHEAL — कोरिया से BLUECPR और LEEDLE-TOX स्किनकेयर · Teranova",
 "seoDesc": "BIOCELLHEAL: PDRNOLEN™ वाली प्रोसीजर के बाद की स्किनकेयर BLUECPR और Tridecapeptide-1 वाले लिफ्टिंग एम्पूल LEEDLE-TOX। Dermatest-टेस्टेड, GMP और ISO 22716। शर्तें Teranova के माध्यम से माँगने पर।",
}

CONTENT['ar'] = {
 "tagline": "عناية بعد الإجراءات وأمبولات شد من كوريا",
 "descriptor": "عناية بعد الإجراءات (BLUECPR) وأمبولات شد (LEEDLE-TOX)",
 "origin": "كوريا",
 "about": [
  "نحن BIOCELLHEAL، علامة كورية للعناية بالبشرة تضم خطين من المنتجات: BLUECPR، خط عناية ما بعد الإجراء طُوِّر مع EGGCLINIC، وLEEDLE-TOX، خط أمبولات شد يعتمد على نظام توصيل ببتيدات حيوي النشاط مستوحى من Skin-Tox.",
  "يغطّي خطّنا BLUECPR روتين تعافي البشرة بعد إجراءات العيادة: وسائد تنظيف، منظّف هلامي يتحول إلى رغوة للمسام، كريم مهدِّئ منعِّم، كريم يدين، جل مهدِّئ، ووسادة تنظيف يومية — ومعظمها مبني على مركّبنا PDRNOLEN™. تضيف LEEDLE-TOX صيغتين للشد — أمبولة Core Ampoule مستقلة (15 مل) ومجموعة 2-Step Lifting Solution (علبة من 4 مجموعات، كل مجموعة تجمع أمبولة Core Ampoule بحجم 1 مل مع رقعة شد بحجم 32 مل) — وكلاهما يعتمد على Tridecapeptide-1، الذي نصفه بأنه ببتيد شبيه بالبوتوكس.",
 ],
 "facts": [
  "Dermatest (ألمانيا): تصنيف \"Excellent\"",
  "تقييم Clean Beauty / Allergen Free",
  "اختبارات Skin Research Center / OATC",
  "تصنيع معتمد وفق GMP وISO 22716",
  "PDRNOLEN™: مركّبنا المهدِّئ المميز في خط BLUECPR بالكامل",
  "Tridecapeptide-1: الببتيد الفعّال في خط LEEDLE-TOX، الذي نصفه بأنه شبيه بالبوتوكس",
 ],
 "channels": ["المستوردون والموزعون", "عيادات الجلدية والتجميل", "الصيدليات وتجارة التجميل بالتجزئة", "الأسواق الإلكترونية والتجارة الإلكترونية"],
 "lines": [
  {"name": "BLUECPR", "note": "خط عناية ما بعد الإجراء طُوِّر مع EGGCLINIC: Refresh Cleansing Pad و Daily Clear Pad (70 وسادة مزدوجة الملمس لكل منهما، 200 مل)، Bubble Pore Booster Gel Cleanse (200 مل)، Soothing Glow Cream (40 مل)، Moisture Hand Cream (45 مل) و Soother Gel (150 مل). معظم المنتجات مبنية على مركّبنا PDRNOLEN™."},
  {"name": "LEEDLE-TOX", "note": "خط شد بصيغتين: أنبوب Core Ampoule المستقل (15 مل) ومجموعة 2-Step Lifting Solution (علبة من 4 مجموعات)، تجمع أمبولة للاستخدام مرة واحدة بحجم 1 مل مع رقعة شد بحجم 32 مل (Lifting peptide & Colla-Microsome). يعتمد كلاهما على Tridecapeptide-1 المُوصَّل عبر نظامنا الببتيدي الحيوي النشاط المستوحى من Skin-Tox، والمُسوَّق باسم \"3,000Shot Next-Gen Tox-Like Spicule Delivery System\"."},
 ],
 "tech": [
  {"name": "PDRNOLEN™", "note": "المركّب المهدِّئ المستخدم في خط BLUECPR لما بعد الإجراء بالكامل، ويوجد في خمسة من أصل ستة منتجات."},
  {"name": "Tridecapeptide-1", "note": "الببتيد الفعّال في خط الشد LEEDLE-TOX، يُوصَّل عبر نظام ببتيدي حيوي النشاط مستوحى من Skin-Tox؛ نصفه بأنه ببتيد شبيه بالبوتوكس."},
 ],
 "formats": ["وسائد تنظيف مزدوجة الملمس (70 وسادة / 200 مل)", "منظّف هلامي يتحول إلى رغوة للمسام", "كريم للوجه وكريم للیدین", "جل مهدِّئ", "أنبوب أمبولة", "مجموعة شد بخطوتين (أمبولة 1 مل + رقعة 32 مل)"],
 "exportNote": "تُورَّد BIOCELLHEAL كمنتج نهائي من كوريا؛ تُتَّفق الشروط عبر Teranova.",
 "consentNote": "سمحت BIOCELLHEAL بنشر معلومات العلامتين والمنتجات BLUECPR وLEEDLE-TOX على موقع Teranova في 3 ديسمبر 2026؛ لا يشمل هذا المرحلة التسعير والترويج على وسائل التواصل الاجتماعي.",
 "catalog_notes": [
  "وسادة تنظيف مزدوجة الملمس (جانب خشن + جانب ناعم)، 70 وسادة / 200 مل، بمركّبنا Panthezulene للتهدئة والترطيب.",
  "منظّف هلامي يتحول إلى رغوة للمسام طُوِّر مع EGGCLINIC، 200 مل، بـ PDRNOLEN™ ومركّب للتحكم بالمسام بإنزيمات طبيعية.",
  "كريم منعِّم مرطِّب طُوِّر مع EGGCLINIC، 40 مل، بـ PDRNOLEN™ وماء زهر البابونج.",
  "كريم يدين مرطِّب، 45 مل، بـ PDRNOLEN™ والبانثينول وزبدة الشيا ومركّب Cicasome.",
  "جل مهدِّئ بقوام كريمي ناعم طُوِّر مع EGGCLINIC، 150 مل، بتركيبة لطيفة تحتوي PDRNOLEN™.",
  "وسادة تنظيف يومية مزدوجة الملمس، 70 وسادة / 200 مل، بـ PDRNOLEN™ للاستخدام اليومي.",
  "أنبوب Core Ampoule مستقل، 15 مل، يعتمد على Tridecapeptide-1، يُوصَّل عبر نظامنا الببتيدي الحيوي النشاط المستوحى من Skin-Tox.",
  "مجموعة 2-Step Lifting Solution (علبة من 4 مجموعات): تجمع كل مجموعة أمبولة للاستخدام مرة واحدة بحجم 1 مل (Bio Tox™) مع رقعة شد بحجم 32 مل (Lifting peptide & Colla-Microsome).",
 ],
 "seoTitle": "BIOCELLHEAL — عناية BLUECPR وLEEDLE-TOX من كوريا · Teranova",
 "seoDesc": "BIOCELLHEAL: عناية ما بعد الإجراء BLUECPR بـ PDRNOLEN™ وأمبولات شد LEEDLE-TOX بـ Tridecapeptide-1. مختبر من Dermatest، معتمد GMP وISO 22716. الشروط عند الطلب عبر Teranova.",
}

print("content he/hi/ar loaded OK")

assert set(CONTENT.keys()) == set(LANGS), f"missing langs: {set(LANGS) - set(CONTENT.keys())}"

REQUIRED_CONTENT_KEYS = {"tagline","descriptor","origin","about","facts","channels","lines","tech","formats","exportNote","consentNote","catalog_notes","seoTitle","seoDesc"}
for lang, c in CONTENT.items():
    missing = REQUIRED_CONTENT_KEYS - set(c.keys())
    assert not missing, f"{lang} missing keys: {missing}"
    assert len(c['about']) == 2
    assert len(c['facts']) == 6
    assert len(c['channels']) == 4
    assert len(c['lines']) == 2
    assert len(c['tech']) == 2
    assert len(c['formats']) == 6
    assert len(c['catalog_notes']) == 8

for lang in LANGS:
    ui = dict(UI_BOILER[lang])
    ui.update(UI_EXTRA[lang])
    ui['products_note'] = ''
    ui['certs_note'] = ''
    out = {"content": CONTENT[lang], "ui": ui}
    path = os.path.join(I18N_DIR, f'biocellheal.{lang}.json')
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print('wrote', path)

# ---- Fix catalog.json: clarify 2-Step Lifting Solution component volumes ----
catalog_path = os.path.join(I18N_DIR, 'biocellheal.catalog.json')
catalog = json.load(open(catalog_path, encoding='utf-8'))
for line in catalog:
    if line['line'] == 'LEEDLE-TOX':
        for item in line['items']:
            if item['name'] == '2-Step Lifting Solution':
                item['volume'] = '4-count box (1 ml + 32 ml per set)'
with open(catalog_path, 'w', encoding='utf-8') as f:
    json.dump(catalog, f, ensure_ascii=False, indent=1)
    f.write('\n')
print('fixed', catalog_path)

print("ALL DONE")
