/* DR. MOSSEA articles. Facts come from the brand's own profile data
   (src/data/suppliers-i18n/dr-mossea.*.json, src/data/suppliers-i18n/dr-mossea.catalog.json):
   the Jinjung line's three SKUs, their volumes, and the soothing/balancing
   positioning for sensitive, reactive skin. No invented ingredients, test
   results, prices or MOQ (T-20261223-022). */
import type { BlogPost } from './blog';

type Copy = { title: string; excerpt: string; seoTitle: string; seoDesc: string; h: string; p: [string, string] };
const make = (copy: Record<string, Copy>): BlogPost['i18n'] => Object.fromEntries(
  Object.entries(copy).map(([lang, c]) => [lang, {
    title: c.title, excerpt: c.excerpt, seoTitle: c.seoTitle, seoDesc: c.seoDesc,
    sections: [{ h: c.h, p: [c.p[0]] }, { p: [c.p[1]] }],
  }]),
) as BlogPost['i18n'];

const routineOrder = make({
  ru: { title: 'DR. MOSSEA: порядок трёх шагов линии Jinjung', excerpt: 'Пенка, тонер и крем линии Jinjung — как они складываются в последовательный уход за чувствительной кожей.', seoTitle: 'DR. MOSSEA Jinjung: порядок ухода · Teranova', seoDesc: 'DR. MOSSEA о порядке трёх шагов линии Jinjung: пенка, балансирующий тонер и балансирующий крем для чувствительной, реактивной кожи.', h: 'Три шага, один порядок', p: [
    'В линии Jinjung мы выпускаем три средства для ежедневного успокаивающего ухода за чувствительной, реактивной кожей: пенку для умывания Jinjung Foaming Cleanser (150 мл), балансирующий тонер Jinjung Balance Toner (300 мл) и балансирующий крем Jinjung Balance Cream (150 мл).',
    'Мы задумали их как последовательность, а не как три отдельных товара: пенка — первый шаг, мягкое очищение перед остальным уходом; тонер наносят на очищенную кожу вторым шагом, он успокаивает кожу и готовит её к следующему средству; крем завершает уход и увлажняет кожу. Три шага одной линии рассчитаны на то, чтобы использовать их вместе.',
  ] },
  en: { title: 'DR. MOSSEA: the order of the three Jinjung steps', excerpt: 'Cleanser, toner and cream in the Jinjung line — how they form a routine for sensitive skin.', seoTitle: 'DR. MOSSEA Jinjung: routine order · Teranova', seoDesc: 'DR. MOSSEA on the order of the three Jinjung steps: foaming cleanser, balance toner and balance cream for sensitive, reactive skin.', h: 'Three steps, one order', p: [
    'In the Jinjung line, we make three products for a daily soothing routine for sensitive, reactive skin: the Jinjung Foaming Cleanser (150 ml), the Jinjung Balance Toner (300 ml) and the Jinjung Balance Cream (150 ml).',
    'We designed them as a sequence, not three separate items: the cleanser comes first, a gentle cleanse before the rest of the routine; the toner goes on cleansed skin as the second step, soothing the skin and preparing it for the next product; the cream closes the routine and moisturizes the skin. The three steps of one line are meant to be used together.',
  ] },
  ko: { title: 'DR. MOSSEA: Jinjung 3단계 사용 순서', excerpt: 'Jinjung 라인의 클렌저, 토너, 크림이 민감성 피부 루틴으로 이어지는 방식.', seoTitle: 'DR. MOSSEA Jinjung: 사용 순서 · Teranova', seoDesc: 'DR. MOSSEA가 설명하는 Jinjung 3단계 순서: 폼 클렌저, 밸런스 토너, 밸런스 크림으로 민감하고 예민한 피부를 위한 진정 케어.', h: '세 단계, 하나의 순서', p: [
    'Jinjung 라인에서 저희는 민감하고 예민한 피부를 위한 매일 진정 케어로 세 가지 제품을 선보입니다: Jinjung Foaming Cleanser(150ml), 밸런스 토너 Jinjung Balance Toner(300ml), 밸런스 크림 Jinjung Balance Cream(150ml).',
    '저희는 이 세 제품을 각각이 아니라 하나의 순서로 설계했습니다. 클렌저가 첫 단계로 나머지 케어 전에 피부를 부드럽게 씻어내고, 토너는 세안한 피부에 두 번째 단계로 발라 피부를 진정시키고 다음 제품을 위해 준비시키며, 크림은 마지막 단계로 피부에 수분을 더합니다. 한 라인의 세 단계는 함께 사용하도록 설계되었습니다.',
  ] },
  zh: { title: 'DR. MOSSEA：Jinjung三步护理的使用顺序', excerpt: 'Jinjung系列的洁面、爽肤水与面霜如何组成针对敏感肌肤的护理步骤。', seoTitle: 'DR. MOSSEA Jinjung：使用顺序 · Teranova', seoDesc: 'DR. MOSSEA介绍Jinjung系列三步护理顺序：洁面乳、平衡爽肤水与平衡面霜，为敏感、易泛红肌肤带来舒缓护理。', h: '三个步骤，一个顺序', p: [
    '在Jinjung系列中，我们推出三款产品，用于敏感、易泛红肌肤的日常舒缓护理：Jinjung Foaming Cleanser洁面乳（150毫升）、Jinjung Balance Toner平衡爽肤水（300毫升）和Jinjung Balance Cream平衡面霜（150毫升）。',
    '我们将三者设计为一套顺序，而非三件独立产品：洁面乳是第一步，在其余护理之前温和清洁肌肤；爽肤水是第二步，涂抹于洁净肌肤，舒缓肌肤并为下一步做准备；面霜作为护理的最后一步，为肌肤补充水分。同一系列的三个步骤设计为配合使用。',
  ] },
  ja: { title: 'DR. MOSSEA：Jinjungライン3ステップの使用順序', excerpt: 'Jinjungラインの洗顔料、化粧水、クリームが敏感肌向けのケアとしてどうつながるか。', seoTitle: 'DR. MOSSEA Jinjung：使用順序 · Teranova', seoDesc: 'DR. MOSSEAが説明するJinjungライン3ステップの順序：フォーミングクレンザー、バランストナー、バランスクリームによる敏感肌・反応性肌のための鎮静ケア。', h: '3ステップ、ひとつの順序', p: [
    'Jinjungラインでは、敏感で反応しやすい肌のための毎日の鎮静ケアとして3つの製品を展開しています：Jinjung Foaming Cleanser（150ml）、バランストナーJinjung Balance Toner（300ml）、バランスクリームJinjung Balance Cream（150ml）。',
    '私たちはこの3つを別々の製品としてではなく、ひとつの順序として設計しました。クレンザーは最初のステップで、他のケアの前に肌をやさしく洗浄します。トナーは洗顔後の肌に2番目のステップとして使用し、肌を鎮静させながら次の製品への準備を整えます。クリームはケアの最後のステップとして、肌に水分を与えます。同じラインの3ステップは、一緒に使うことを前提に設計されています。',
  ] },
  it: { title: "DR. MOSSEA: l'ordine dei tre passaggi della linea Jinjung", excerpt: 'Detergente, tonico e crema della linea Jinjung: come formano una routine per pelli sensibili.', seoTitle: 'DR. MOSSEA Jinjung: ordine della routine · Teranova', seoDesc: "DR. MOSSEA sull'ordine dei tre passaggi della linea Jinjung: detergente in schiuma, tonico equilibrante e crema equilibrante per pelli sensibili e reattive.", h: 'Tre passaggi, un solo ordine', p: [
    "Nella linea Jinjung proponiamo tre prodotti per una routine lenitiva quotidiana per pelli sensibili e reattive: il detergente in schiuma Jinjung Foaming Cleanser (150 ml), il tonico equilibrante Jinjung Balance Toner (300 ml) e la crema equilibrante Jinjung Balance Cream (150 ml).",
    "Li abbiamo pensati come una sequenza, non come tre prodotti separati: il detergente è il primo passaggio, una pulizia delicata prima del resto della routine; il tonico si applica sulla pelle detersa come secondo passaggio, lenisce la pelle e la prepara al prodotto successivo; la crema chiude la routine e idrata la pelle. I tre passaggi di questa linea sono pensati per essere usati insieme.",
  ] },
  de: { title: 'DR. MOSSEA: die Reihenfolge der drei Jinjung-Schritte', excerpt: 'Reinigung, Toner und Creme der Jinjung-Linie — wie sie eine Pflegeroutine für empfindliche Haut ergeben.', seoTitle: 'DR. MOSSEA Jinjung: Reihenfolge der Routine · Teranova', seoDesc: 'DR. MOSSEA über die Reihenfolge der drei Jinjung-Schritte: Foaming Cleanser, Balance Toner und Balance Cream für empfindliche, reaktive Haut.', h: 'Drei Schritte, eine Reihenfolge', p: [
    'In der Jinjung-Linie bieten wir drei Produkte für eine tägliche beruhigende Pflege empfindlicher, reaktiver Haut: den Jinjung Foaming Cleanser (150 ml), den Balance Toner Jinjung Balance Toner (300 ml) und die Balance Creme Jinjung Balance Cream (150 ml).',
    'Wir haben sie als Abfolge konzipiert, nicht als drei einzelne Produkte: Der Cleanser ist der erste Schritt, eine sanfte Reinigung vor dem Rest der Pflege; der Toner wird als zweiter Schritt auf die gereinigte Haut aufgetragen, beruhigt die Haut und bereitet sie auf das nächste Produkt vor; die Creme schließt die Pflege ab und spendet der Haut Feuchtigkeit. Die drei Schritte dieser Linie sind für die gemeinsame Anwendung gedacht.',
  ] },
  fr: { title: "DR. MOSSEA : l'ordre des trois étapes de la ligne Jinjung", excerpt: 'Nettoyant, tonique et crème de la ligne Jinjung : comment ils forment une routine pour peaux sensibles.', seoTitle: 'DR. MOSSEA Jinjung : ordre de la routine · Teranova', seoDesc: "DR. MOSSEA sur l'ordre des trois étapes de la ligne Jinjung : nettoyant moussant, tonique équilibrant et crème équilibrante pour peaux sensibles et réactives.", h: 'Trois étapes, un seul ordre', p: [
    "Dans la ligne Jinjung, nous proposons trois produits pour une routine apaisante quotidienne destinée aux peaux sensibles et réactives : le nettoyant moussant Jinjung Foaming Cleanser (150 ml), le tonique équilibrant Jinjung Balance Toner (300 ml) et la crème équilibrante Jinjung Balance Cream (150 ml).",
    "Nous les avons conçus comme une séquence, et non comme trois produits séparés : le nettoyant est la première étape, un nettoyage en douceur avant le reste de la routine ; le tonique s'applique sur peau nettoyée en deuxième étape, il apaise la peau et la prépare au produit suivant ; la crème termine la routine et hydrate la peau. Les trois étapes de cette ligne sont pensées pour être utilisées ensemble.",
  ] },
  tr: { title: 'DR. MOSSEA: Jinjung serisinin üç adımlık kullanım sırası', excerpt: 'Jinjung serisindeki temizleyici, tonik ve krem hassas ciltler için nasıl bir rutin oluşturuyor.', seoTitle: 'DR. MOSSEA Jinjung: kullanım sırası · Teranova', seoDesc: "DR. MOSSEA'dan Jinjung serisinin üç adımı hakkında: köpük temizleyici, dengeleyici tonik ve dengeleyici krem — hassas, reaktif ciltler için yatıştırıcı bakım.", h: 'Üç adım, tek sıra', p: [
    'Jinjung serisinde, hassas ve reaktif ciltler için günlük yatıştırıcı bakım amacıyla üç ürün sunuyoruz: Jinjung Foaming Cleanser köpük temizleyici (150 ml), dengeleyici tonik Jinjung Balance Toner (300 ml) ve dengeleyici krem Jinjung Balance Cream (150 ml).',
    'Bunları üç ayrı ürün olarak değil, bir sıra olarak tasarladık: temizleyici ilk adımdır, rutinin geri kalanından önce cildi nazikçe temizler; tonik ikinci adım olarak temizlenmiş cilde uygulanır, cildi yatıştırır ve bir sonraki ürüne hazırlar; krem rutini tamamlar ve cilde nem kazandırır. Aynı serinin üç adımı birlikte kullanılmak üzere tasarlanmıştır.',
  ] },
  es: { title: 'DR. MOSSEA: el orden de los tres pasos de la línea Jinjung', excerpt: 'Limpiador, tónico y crema de la línea Jinjung: cómo forman una rutina para pieles sensibles.', seoTitle: 'DR. MOSSEA Jinjung: orden de la rutina · Teranova', seoDesc: 'DR. MOSSEA sobre el orden de los tres pasos de la línea Jinjung: limpiador espumoso, tónico equilibrante y crema equilibrante para pieles sensibles y reactivas.', h: 'Tres pasos, un solo orden', p: [
    'En la línea Jinjung presentamos tres productos para una rutina calmante diaria pensada para pieles sensibles y reactivas: el limpiador espumoso Jinjung Foaming Cleanser (150 ml), el tónico equilibrante Jinjung Balance Toner (300 ml) y la crema equilibrante Jinjung Balance Cream (150 ml).',
    'Los diseñamos como una secuencia, no como tres productos separados: el limpiador es el primer paso, una limpieza suave antes del resto de la rutina; el tónico se aplica sobre la piel limpia como segundo paso, calma la piel y la prepara para el siguiente producto; la crema cierra la rutina e hidrata la piel. Los tres pasos de esta línea están pensados para usarse juntos.',
  ] },
  pt: { title: 'DR. MOSSEA: a ordem dos três passos da linha Jinjung', excerpt: 'Limpador, tônico e creme da linha Jinjung: como formam uma rotina para peles sensíveis.', seoTitle: 'DR. MOSSEA Jinjung: ordem da rotina · Teranova', seoDesc: 'DR. MOSSEA sobre a ordem dos três passos da linha Jinjung: limpador espumoso, tônico equilibrante e creme equilibrante para peles sensíveis e reativas.', h: 'Três passos, uma ordem', p: [
    'Na linha Jinjung, apresentamos três produtos para uma rotina calmante diária voltada a peles sensíveis e reativas: o limpador espumoso Jinjung Foaming Cleanser (150 ml), o tônico equilibrante Jinjung Balance Toner (300 ml) e o creme equilibrante Jinjung Balance Cream (150 ml).',
    'Nós os concebemos como uma sequência, não como três produtos separados: o limpador é o primeiro passo, uma limpeza suave antes do restante da rotina; o tônico é aplicado na pele limpa como segundo passo, acalma a pele e a prepara para o próximo produto; o creme encerra a rotina e hidrata a pele. Os três passos desta linha foram pensados para serem usados juntos.',
  ] },
  he: { title: 'DR. MOSSEA: סדר שלושת שלבי קו Jinjung', excerpt: "ג'ל ניקוי, טונר וקרם מקו Jinjung — איך הם יוצרים שגרה לעור רגיש.", seoTitle: 'DR. MOSSEA Jinjung: סדר השגרה · Teranova', seoDesc: 'DR. MOSSEA על סדר שלושת שלבי קו Jinjung: קצף ניקוי, טונר מאזן וקרם מאזן לעור רגיש ותגובתי.', h: 'שלושה שלבים, סדר אחד', p: [
    'בקו Jinjung אנו מציעים שלושה מוצרים לשגרת הרגעה יומית לעור רגיש ותגובתי: קצף הניקוי Jinjung Foaming Cleanser (150 מ"ל), הטונר המאזן Jinjung Balance Toner (300 מ"ל) והקרם המאזן Jinjung Balance Cream (150 מ"ל).',
    'תכננו אותם כרצף אחד, לא כשלושה מוצרים נפרדים: קצף הניקוי הוא השלב הראשון, ניקוי עדין לפני שאר השגרה; הטונר מיושם על עור נקי כשלב שני, מרגיע את העור ומכין אותו למוצר הבא; הקרם מסיים את השגרה ומעניק לעור לחות. שלושת השלבים של אותו קו נועדו לשימוש יחד.',
  ] },
  hi: { title: 'DR. MOSSEA: Jinjung के तीन चरणों का क्रम', excerpt: 'Jinjung लाइन का क्लींज़र, टोनर और क्रीम संवेदनशील त्वचा के लिए एक रूटीन कैसे बनाते हैं।', seoTitle: 'DR. MOSSEA Jinjung: रूटीन का क्रम · Teranova', seoDesc: 'DR. MOSSEA से Jinjung लाइन के तीन चरणों का क्रम: फोमिंग क्लींज़र, बैलेंस टोनर और बैलेंस क्रीम, संवेदनशील, रिएक्टिव त्वचा के लिए सुखदायक देखभाल।', h: 'तीन चरण, एक क्रम', p: [
    'Jinjung लाइन में, हम संवेदनशील और रिएक्टिव त्वचा की रोज़ाना सुखदायक देखभाल के लिए तीन उत्पाद पेश करते हैं: Jinjung Foaming Cleanser (150 मिली), बैलेंस टोनर Jinjung Balance Toner (300 मिली) और बैलेंस क्रीम Jinjung Balance Cream (150 मिली)।',
    'हमने इन्हें तीन अलग उत्पादों के बजाय एक क्रम के रूप में डिज़ाइन किया है: क्लींज़र पहला चरण है, बाकी रूटीन से पहले त्वचा की हल्की सफाई; टोनर साफ त्वचा पर दूसरे चरण के रूप में लगाया जाता है, जो त्वचा को शांत करता है और अगले उत्पाद के लिए तैयार करता है; क्रीम रूटीन का अंतिम चरण है, जो त्वचा को नमी देती है। इस लाइन के तीनों चरण एक साथ उपयोग के लिए बनाए गए हैं।',
  ] },
  ar: { title: 'DR. MOSSEA: ترتيب خطوات خط Jinjung الثلاث', excerpt: 'غسول وتونر وكريم خط Jinjung — كيف يتكوّن منها روتين للبشرة الحساسة.', seoTitle: 'DR. MOSSEA Jinjung: ترتيب الروتين · Teranova', seoDesc: 'DR. MOSSEA حول ترتيب خطوات خط Jinjung الثلاث: غسول رغوي، تونر موازن وكريم موازن للبشرة الحساسة والمتفاعلة.', h: 'ثلاث خطوات، ترتيب واحد', p: [
    'في خط Jinjung، نقدّم ثلاثة منتجات لروتين تهدئة يومي للبشرة الحساسة والمتفاعلة: الغسول الرغوي Jinjung Foaming Cleanser (150 مل)، والتونر الموازن Jinjung Balance Toner (300 مل)، والكريم الموازن Jinjung Balance Cream (150 مل).',
    'صممناها كتسلسل واحد، لا كثلاثة منتجات منفصلة: الغسول هو الخطوة الأولى، تنظيف لطيف قبل باقي الروتين؛ يوضع التونر على البشرة النظيفة كخطوة ثانية، يهدئ البشرة ويجهزها للمنتج التالي؛ ويختتم الكريم الروتين ويمنح البشرة الترطيب. صُممت الخطوات الثلاث لهذا الخط لتُستخدم معاً.',
  ] },
});

const tonerVsCream = make({
  ru: { title: 'DR. MOSSEA: тонер и крем Jinjung — разные форматы одного шага', excerpt: 'Почему в линии Jinjung балансирующий тонер и балансирующий крем — это два разных средства, а не взаимозаменяемые форматы.', seoTitle: 'DR. MOSSEA Jinjung: тонер и крем · Teranova', seoDesc: 'DR. MOSSEA о разнице между балансирующим тонером и балансирующим кремом линии Jinjung для чувствительной кожи.', h: 'Тонер и крем: разная роль', p: [
    'В линии Jinjung мы делаем тонер и крем разными по текстуре, хотя оба называются «балансирующими». Jinjung Balance Toner (300 мл) — жидкий тонер, который наносят на очищенную кожу сразу после пенки; увеличенный объём рассчитан на ежедневное применение. Jinjung Balance Cream (150 мл) — средство с более плотной текстурой, его наносят после тонера как финальный шаг увлажнения.',
    'Мы не объединяем два средства в одно, потому что у них разная роль: тонер успокаивает и готовит кожу, крем удерживает увлажнение дольше. Чувствительной, реактивной коже подходит сочетание обоих шагов, а не один вместо другого.',
  ] },
  en: { title: 'DR. MOSSEA: Jinjung toner and cream — two formats, one step', excerpt: "Why the Jinjung line's balance toner and balance cream are two different products, not interchangeable formats.", seoTitle: 'DR. MOSSEA Jinjung: toner and cream · Teranova', seoDesc: "DR. MOSSEA on the difference between the Jinjung line's balance toner and balance cream for sensitive skin.", h: 'Toner and cream: different roles', p: [
    'In the Jinjung line, we give the toner and the cream different textures, even though both are called "balance" products. The Jinjung Balance Toner (300 ml) is a liquid toner applied to cleansed skin right after the cleanser; its larger size is meant for daily use. The Jinjung Balance Cream (150 ml) has a thicker texture, applied after the toner as the final moisturizing step.',
    'We keep the two products separate because they play different roles: the toner soothes and prepares the skin, the cream holds in moisture for longer. For sensitive, reactive skin, we recommend both steps together, not one instead of the other.',
  ] },
  ko: { title: 'DR. MOSSEA: Jinjung 토너와 크림 — 하나의 단계, 두 가지 제형', excerpt: 'Jinjung 라인의 밸런스 토너와 밸런스 크림이 서로 대체할 수 없는 별개의 제품인 이유.', seoTitle: 'DR. MOSSEA Jinjung: 토너와 크림 · Teranova', seoDesc: 'DR. MOSSEA가 설명하는 Jinjung 라인 밸런스 토너와 밸런스 크림의 차이, 민감성 피부를 위한 역할.', h: '토너와 크림, 다른 역할', p: [
    "Jinjung 라인에서 저희는 토너와 크림 모두 '밸런스'라는 이름을 쓰지만 제형은 다르게 만듭니다. Jinjung Balance Toner(300ml)는 묽은 토너로 클렌저 사용 직후 세안한 피부에 바르며, 큰 용량은 매일 사용을 위한 것입니다. Jinjung Balance Cream(150ml)은 더 무거운 제형으로 토너 다음 마지막 보습 단계에 사용합니다.",
    '저희는 이 두 제품을 하나로 합치지 않습니다. 역할이 다르기 때문입니다 — 토너는 피부를 진정시키고 준비시키며, 크림은 수분을 더 오래 유지합니다. 민감하고 예민한 피부에는 하나만이 아니라 두 단계를 함께 사용하는 것이 맞습니다.',
  ] },
  zh: { title: 'DR. MOSSEA：Jinjung爽肤水与面霜——同一步骤的两种剂型', excerpt: '为什么Jinjung系列的平衡爽肤水与平衡面霜是两款不同产品，而非可以互相替代的剂型。', seoTitle: 'DR. MOSSEA Jinjung：爽肤水与面霜 · Teranova', seoDesc: 'DR. MOSSEA介绍Jinjung系列平衡爽肤水与平衡面霜的差异，及其在敏感肌护理中的不同作用。', h: '爽肤水与面霜：不同的角色', p: [
    '在Jinjung系列中，尽管爽肤水与面霜都带有"平衡"之名，我们仍将两者的质地做得不同。Jinjung Balance Toner平衡爽肤水（300毫升）质地为液态，在使用洁面乳后涂抹于洁净肌肤；较大的容量是为日常使用而设计。Jinjung Balance Cream平衡面霜（150毫升）质地更为厚实，在爽肤水之后作为补水的最后一步使用。',
    '我们不会将两款产品合并为一款，因为它们承担不同角色：爽肤水舒缓并为肌肤做准备，面霜则能更长时间地锁住水分。对敏感、易泛红的肌肤而言，我们建议两个步骤配合使用，而非只用其中一个。',
  ] },
  ja: { title: 'DR. MOSSEA：Jinjungのトナーとクリーム — ひとつのステップ、ふたつの剤形', excerpt: 'Jinjungラインのバランストナーとバランスクリームが、置き換え可能な製品ではなく別々の製品である理由。', seoTitle: 'DR. MOSSEA Jinjung：トナーとクリーム · Teranova', seoDesc: 'DR. MOSSEAが説明するJinjungラインのバランストナーとバランスクリームの違いと、それぞれが敏感肌ケアで担う役割。', h: 'トナーとクリーム：異なる役割', p: [
    'Jinjungラインでは、トナーとクリームの両方に「バランス」という名前を付けていますが、テクスチャーはあえて違えています。Jinjung Balance Toner（300ml）は液状のトナーで、クレンザーの後、洗顔した肌にすぐ使用します。大きめの容量は毎日の使用を想定したものです。Jinjung Balance Cream（150ml）はよりしっかりしたテクスチャーで、トナーの後、ケアの最後の保湿ステップとして使用します。',
    '私たちはこの2つを1つにまとめていません。それぞれ異なる役割を担っているからです。トナーは肌を鎮静させ、次への準備を整え、クリームはより長く水分を保持します。敏感で反応しやすい肌には、どちらか一方ではなく、両方のステップを組み合わせることをおすすめします。',
  ] },
  it: { title: 'DR. MOSSEA: tonico e crema Jinjung — due texture, un solo passaggio', excerpt: 'Perché il tonico e la crema equilibranti della linea Jinjung sono due prodotti diversi, non formati intercambiabili.', seoTitle: 'DR. MOSSEA Jinjung: tonico e crema · Teranova', seoDesc: 'DR. MOSSEA sulla differenza tra il tonico equilibrante e la crema equilibrante della linea Jinjung per pelli sensibili.', h: 'Tonico e crema: ruoli diversi', p: [
    'Nella linea Jinjung diamo al tonico e alla crema texture diverse, anche se entrambi si chiamano "equilibranti". Il Jinjung Balance Toner (300 ml) è un tonico liquido, applicato sulla pelle detersa subito dopo il detergente; il formato più grande è pensato per l\'uso quotidiano. La Jinjung Balance Cream (150 ml) ha una texture più corposa, applicata dopo il tonico come passaggio finale di idratazione.',
    "Non uniamo i due prodotti in uno solo perché hanno ruoli diversi: il tonico lenisce e prepara la pelle, la crema trattiene l'idratazione più a lungo. Per la pelle sensibile e reattiva consigliamo entrambi i passaggi insieme, non uno al posto dell'altro.",
  ] },
  de: { title: 'DR. MOSSEA: Jinjung Toner und Creme — zwei Texturen, ein Schritt', excerpt: 'Warum Balance Toner und Balance Creme der Jinjung-Linie zwei verschiedene Produkte sind, keine austauschbaren Formate.', seoTitle: 'DR. MOSSEA Jinjung: Toner und Creme · Teranova', seoDesc: 'DR. MOSSEA über den Unterschied zwischen Balance Toner und Balance Creme der Jinjung-Linie für empfindliche Haut.', h: 'Toner und Creme: unterschiedliche Rollen', p: [
    'In der Jinjung-Linie geben wir Toner und Creme unterschiedliche Texturen, auch wenn beide „Balance" heißen. Der Jinjung Balance Toner (300 ml) ist ein flüssiger Toner, der direkt nach dem Cleanser auf die gereinigte Haut aufgetragen wird; die größere Füllmenge ist für den täglichen Gebrauch gedacht. Die Jinjung Balance Cream (150 ml) hat eine dichtere Textur und wird nach dem Toner als letzter Feuchtigkeitsschritt aufgetragen.',
    'Wir fassen die beiden Produkte nicht zu einem zusammen, weil sie unterschiedliche Rollen haben: Der Toner beruhigt die Haut und bereitet sie vor, die Creme hält die Feuchtigkeit länger. Für empfindliche, reaktive Haut empfehlen wir beide Schritte zusammen, nicht den einen anstelle des anderen.',
  ] },
  fr: { title: 'DR. MOSSEA : tonique et crème Jinjung — deux textures, une étape', excerpt: "Pourquoi le tonique équilibrant et la crème équilibrante de la ligne Jinjung sont deux produits distincts, et non des formats interchangeables.", seoTitle: 'DR. MOSSEA Jinjung : tonique et crème · Teranova', seoDesc: 'DR. MOSSEA sur la différence entre le tonique équilibrant et la crème équilibrante de la ligne Jinjung pour peaux sensibles.', h: 'Tonique et crème : des rôles différents', p: [
    "Dans la ligne Jinjung, nous donnons au tonique et à la crème des textures différentes, même si les deux portent le nom « équilibrant ». Le Jinjung Balance Toner (300 ml) est un tonique liquide, appliqué sur peau nettoyée juste après le nettoyant ; son format plus grand est pensé pour un usage quotidien. La Jinjung Balance Cream (150 ml) a une texture plus riche, appliquée après le tonique comme étape finale d'hydratation.",
    "Nous ne réunissons pas les deux produits en un seul, car ils ont des rôles différents : le tonique apaise et prépare la peau, la crème retient l'hydratation plus longtemps. Pour une peau sensible et réactive, nous recommandons les deux étapes ensemble, et non l'une à la place de l'autre.",
  ] },
  tr: { title: 'DR. MOSSEA: Jinjung tonik ve krem — tek adım, iki doku', excerpt: "Jinjung serisinin dengeleyici toniği ve dengeleyici kreminin neden birbirinin yerini tutmayan iki ayrı ürün olduğu.", seoTitle: 'DR. MOSSEA Jinjung: tonik ve krem · Teranova', seoDesc: "DR. MOSSEA'dan Jinjung serisindeki dengeleyici tonik ile dengeleyici krem arasındaki fark ve hassas cilt bakımındaki rolleri.", h: 'Tonik ve krem: farklı roller', p: [
    'Jinjung serisinde, ikisi de "dengeleyici" adını taşısa da tonik ve kreme farklı dokular veriyoruz. Jinjung Balance Toner (300 ml) sıvı bir toniktir ve temizleyiciden hemen sonra temizlenmiş cilde uygulanır; daha büyük hacmi günlük kullanım için tasarlanmıştır. Jinjung Balance Cream (150 ml) daha yoğun bir dokuya sahiptir ve tonikten sonra nemlendirmenin son adımı olarak uygulanır.',
    'İki ürünü tek bir üründe birleştirmiyoruz çünkü farklı rolleri var: tonik cildi yatıştırır ve hazırlar, krem nemi daha uzun süre tutar. Hassas ve reaktif ciltler için iki adımı birlikte kullanmanızı, birini diğerinin yerine kullanmamanızı öneririz.',
  ] },
  es: { title: 'DR. MOSSEA: tónico y crema Jinjung — dos texturas, un solo paso', excerpt: 'Por qué el tónico equilibrante y la crema equilibrante de la línea Jinjung son dos productos distintos, no formatos intercambiables.', seoTitle: 'DR. MOSSEA Jinjung: tónico y crema · Teranova', seoDesc: 'DR. MOSSEA sobre la diferencia entre el tónico equilibrante y la crema equilibrante de la línea Jinjung para pieles sensibles.', h: 'Tónico y crema: funciones distintas', p: [
    'En la línea Jinjung damos al tónico y a la crema texturas distintas, aunque ambos se llamen "equilibrantes". El Jinjung Balance Toner (300 ml) es un tónico líquido que se aplica sobre la piel limpia justo después del limpiador; su mayor tamaño está pensado para el uso diario. La Jinjung Balance Cream (150 ml) tiene una textura más densa y se aplica después del tónico como paso final de hidratación.',
    'No combinamos los dos productos en uno porque cumplen funciones distintas: el tónico calma y prepara la piel, la crema retiene la hidratación más tiempo. Para la piel sensible y reactiva recomendamos ambos pasos juntos, no uno en lugar del otro.',
  ] },
  pt: { title: 'DR. MOSSEA: tônico e creme Jinjung — duas texturas, um passo', excerpt: 'Por que o tônico equilibrante e o creme equilibrante da linha Jinjung são dois produtos diferentes, não formatos intercambiáveis.', seoTitle: 'DR. MOSSEA Jinjung: tônico e creme · Teranova', seoDesc: 'DR. MOSSEA sobre a diferença entre o tônico equilibrante e o creme equilibrante da linha Jinjung para peles sensíveis.', h: 'Tônico e creme: papéis diferentes', p: [
    'Na linha Jinjung, damos ao tônico e ao creme texturas diferentes, mesmo que ambos se chamem "equilibrantes". O Jinjung Balance Toner (300 ml) é um tônico líquido, aplicado na pele limpa logo após o limpador; seu volume maior é pensado para o uso diário. O Jinjung Balance Cream (150 ml) tem textura mais densa, aplicado após o tônico como passo final de hidratação.',
    'Não unimos os dois produtos em um só porque eles têm papéis diferentes: o tônico acalma e prepara a pele, o creme retém a hidratação por mais tempo. Para peles sensíveis e reativas, recomendamos os dois passos juntos, não um no lugar do outro.',
  ] },
  he: { title: 'DR. MOSSEA: טונר וקרם Jinjung — שתי מרקמים, שלב אחד', excerpt: 'למה הטונר המאזן והקרם המאזן מקו Jinjung הם שני מוצרים שונים, ולא פורמטים הניתנים להחלפה.', seoTitle: 'DR. MOSSEA Jinjung: טונר וקרם · Teranova', seoDesc: 'DR. MOSSEA על ההבדל בין הטונר המאזן לקרם המאזן בקו Jinjung לעור רגיש.', h: 'טונר וקרם: תפקידים שונים', p: [
    'בקו Jinjung אנו נותנים לטונר ולקרם מרקמים שונים, גם ששניהם נקראים "מאזן". Jinjung Balance Toner (300 מ"ל) הוא טונר נוזלי, המיושם על עור נקי מיד אחרי קצף הניקוי; הנפח הגדול יותר נועד לשימוש יומיומי. ל-Jinjung Balance Cream (150 מ"ל) מרקם סמיך יותר, והוא מיושם אחרי הטונר כשלב הלחות האחרון.',
    'אנו לא מאחדים את שני המוצרים לאחד, מכיוון שיש להם תפקידים שונים: הטונר מרגיע ומכין את העור, הקרם שומר על הלחות לזמן ארוך יותר. לעור רגיש ותגובתי אנו ממליצים על שני השלבים יחד, לא אחד במקום השני.',
  ] },
  hi: { title: 'DR. MOSSEA: Jinjung टोनर और क्रीम — एक चरण, दो बनावट', excerpt: 'Jinjung लाइन का बैलेंस टोनर और बैलेंस क्रीम एक-दूसरे की जगह न लेने वाले दो अलग उत्पाद क्यों हैं।', seoTitle: 'DR. MOSSEA Jinjung: टोनर और क्रीम · Teranova', seoDesc: 'DR. MOSSEA से Jinjung लाइन के बैलेंस टोनर और बैलेंस क्रीम के बीच अंतर, संवेदनशील त्वचा की देखभाल में उनकी भूमिका।', h: 'टोनर और क्रीम: अलग भूमिका', p: [
    'Jinjung लाइन में, टोनर और क्रीम दोनों को "बैलेंस" कहा जाता है, फिर भी हम दोनों की बनावट अलग रखते हैं। Jinjung Balance Toner (300 मिली) एक तरल टोनर है, जिसे क्लींज़र के तुरंत बाद साफ त्वचा पर लगाया जाता है; इसका बड़ा आकार रोज़ाना उपयोग के लिए है। Jinjung Balance Cream (150 मिली) की बनावट अधिक गाढ़ी है, जिसे टोनर के बाद नमी देने के अंतिम चरण के रूप में लगाया जाता है।',
    'हम इन दोनों उत्पादों को एक में नहीं मिलाते, क्योंकि इनकी भूमिका अलग है: टोनर त्वचा को शांत करता है और तैयार करता है, क्रीम नमी को अधिक देर तक बनाए रखती है। संवेदनशील, रिएक्टिव त्वचा के लिए हम दोनों चरणों को एक साथ अपनाने की सलाह देते हैं, एक की जगह दूसरे की नहीं।',
  ] },
  ar: { title: 'DR. MOSSEA: تونر وكريم Jinjung — قوامان، خطوة واحدة', excerpt: 'لماذا يُعد التونر الموازن والكريم الموازن من خط Jinjung منتجين مختلفين، لا صيغتين قابلتين للتبديل.', seoTitle: 'DR. MOSSEA Jinjung: التونر والكريم · Teranova', seoDesc: 'DR. MOSSEA حول الفرق بين التونر الموازن والكريم الموازن من خط Jinjung للبشرة الحساسة.', h: 'التونر والكريم: دوران مختلفان', p: [
    'في خط Jinjung، نمنح التونر والكريم قوامين مختلفين رغم أن كليهما يحمل اسم "موازن". تونر Jinjung Balance Toner (300 مل) سائل القوام، يُوضع على البشرة النظيفة مباشرة بعد الغسول؛ وحجمه الأكبر مخصص للاستخدام اليومي. أما كريم Jinjung Balance Cream (150 مل) فقوامه أكثف، ويُوضع بعد التونر كخطوة ترطيب أخيرة.',
    'لا ندمج المنتجين في واحد لأن لكل منهما دوراً مختلفاً: التونر يهدئ البشرة ويجهزها، والكريم يحافظ على الترطيب لمدة أطول. للبشرة الحساسة والمتفاعلة، ننصح باستخدام الخطوتين معاً، لا إحداهما بدلاً من الأخرى.',
  ] },
});

const cleanser = { src: '/img/suppliers/dr-mossea/products/jinjung-foaming-cleanser.jpg', w: 1653, h: 1653 };
const toner = { src: '/img/suppliers/dr-mossea/products/jinjung-balance-toner.jpg', w: 1559, h: 1559 };
const cream = { src: '/img/suppliers/dr-mossea/products/jinjung-balance-cream.jpg', w: 1574, h: 1574 };

export const drMosseaPosts: BlogPost[] = [
  {
    slug: 'dr-mossea-jinjung-routine-order',
    category: 'guide',
    date: '2026-12-23',
    related: ['dr-mossea', 'cosmetics'],
    supplier: 'dr-mossea',
    brandAuthor: 'DR. MOSSEA',
    hero: cleanser.src,
    photos: { insertAfter: 0, items: [toner, cream] },
    i18n: routineOrder,
  },
  {
    slug: 'dr-mossea-jinjung-toner-vs-cream',
    category: 'guide',
    date: '2026-12-23',
    related: ['dr-mossea', 'cosmetics'],
    supplier: 'dr-mossea',
    brandAuthor: 'DR. MOSSEA',
    hero: toner.src,
    photos: { insertAfter: 0, items: [cream, cleanser] },
    i18n: tonerVsCream,
  },
];
