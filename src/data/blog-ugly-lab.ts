/* Ugly Lab articles (T-20261216-027). Every fact is on the brand's own labels, in its
   brochure (261010) or on its product pages, checked 28.12.2026: four scents in five
   designs, 250 ml bottle and refill, how to press the pump, the Gat-Cat ingredient list
   (shea butter 80,000 ppm = 8%), nectarine & cedarwood, 120 mm tube.
   Not published because the brand has not confirmed them to us: company name, founding
   year, manufacturing, certificates, countries of sale. No prices or MOQ. */
import type { BlogPost } from './blog';

type Copy = { title: string; excerpt: string; seoTitle: string; seoDesc: string; s: [string, string][] };
const make = (copy: Record<string, Copy>): BlogPost['i18n'] => Object.fromEntries(
  Object.entries(copy).map(([lang, c]) => [lang, {
    title: c.title, excerpt: c.excerpt, seoTitle: c.seoTitle, seoDesc: c.seoDesc,
    sections: c.s.map(([h, p]) => ({ h, p: [p] })),
  }]),
) as BlogPost['i18n'];

const foam = make({
  ru: {
    title: 'LovelyJoi Blossom Bubble: как получается пена в форме цветка',
    excerpt: 'Чем отличается помпа Ugly Lab, какие есть ароматы и как пополнять флакон.',
    seoTitle: 'LovelyJoi Blossom Bubble: пена-цветок для мытья рук · Teranova',
    seoDesc: 'Пенка для рук Ugly Lab, 250 мл: как нажимать на помпу, чтобы вышел цветок, четыре аромата, пять вариантов оформления и сменный блок.',
    s: [
      ['Цветок делает помпа', 'У флакона LovelyJoi Blossom Bubble широкая круглая помпа. На неё нажимают раскрытой ладонью, одним движением и до самого низа: на ладони остаётся плотная пена в форме цветка, которой затем моют руки. Если помпу только что промыли водой или долго не использовали, первый цветок может выйти неровным, а со второго нажатия форма восстанавливается.'],
      ['Четыре аромата, пять вариантов оформления', 'В линейке есть клубника, персиковый цвет, сакура и детская пудра. Персиковый цвет выпускается в двух вариантах оформления, поэтому на полке получается пять разных флаконов. Объём каждого — 250 мл. Детская пудра звучит мягко, с нотами ванили и мускуса, а клубника — сладко и свежо.'],
      ['Сменный блок', 'Для пополнения флакона есть мягкая упаковка на 250 мл. Помпа рассчитана на средство для пенных дозаторов: с обычным жидким мылом цветок не получится. Магазину удобно ставить флаконы и сменные блоки рядом: покупатель оставляет себе помпу и докупает только содержимое. Условия поставки обсуждаются через Teranova.'],
    ],
  },
  en: {
    title: 'LovelyJoi Blossom Bubble: how the foam turns into a flower',
    excerpt: 'What makes the Ugly Lab pump different, which scents there are and how the bottle is refilled.',
    seoTitle: 'LovelyJoi Blossom Bubble: flower foam hand wash · Teranova',
    seoDesc: 'Ugly Lab foam hand wash, 250 ml: how to press the pump to get the flower, four scents, five designs and a refill pouch.',
    s: [
      ['The pump makes the flower', 'The LovelyJoi Blossom Bubble bottle has a wide, round pump head. You press it with an open palm, in one movement and all the way down: a dense, flower-shaped foam stays on the palm, and you wash your hands with it. If the pump has just been rinsed or has stood unused for a long time, the first flower may come out uneven; from the second press the shape returns.'],
      ['Four scents, five designs', 'The line includes strawberry, peach blossom, cherry blossom and baby powder. Peach blossom comes in two designs, so there are five different bottles for the shelf. Each holds 250 ml. Baby powder is soft, with vanilla and musk notes, while strawberry is sweet and fresh.'],
      ['The refill', 'A 250 ml pouch is available for refilling the bottle. The pump is made for foam-dispenser liquid; ordinary liquid soap will not form the flower. For a shop it makes sense to place bottles and refills side by side: the customer keeps the pump and buys only the contents again. Supply terms are discussed through Teranova.'],
    ],
  },
  ko: {
    title: 'LovelyJoi Blossom Bubble: 거품이 꽃 모양이 되는 방법',
    excerpt: 'Ugly Lab 펌프의 특징, 향의 종류, 리필 방법을 소개합니다.',
    seoTitle: 'LovelyJoi Blossom Bubble 꽃 모양 거품 핸드워시 · Teranova',
    seoDesc: 'Ugly Lab 거품 핸드워시 250ml: 꽃 모양이 잘 나오는 펌프 사용법, 네 가지 향, 다섯 가지 디자인, 리필 파우치.',
    s: [
      ['꽃을 만드는 것은 펌프입니다', 'LovelyJoi Blossom Bubble 용기에는 넓고 둥근 펌프가 달려 있습니다. 손바닥을 펴서 한 번에 끝까지 누르면 손바닥 위에 쫀쫀한 꽃 모양 거품이 남고, 그 거품으로 손을 씻습니다. 펌프를 물로 씻은 직후이거나 오래 사용하지 않았다면 첫 번째 꽃은 모양이 고르지 않을 수 있으며, 두 번째부터는 정상적으로 나옵니다.'],
      ['네 가지 향, 다섯 가지 디자인', '딸기, 복숭아꽃, 체리블로섬, 베이비파우더 향이 있습니다. 복숭아꽃은 두 가지 디자인으로 나와 진열대에는 모두 다섯 가지 용기를 놓을 수 있습니다. 용량은 모두 250ml입니다. 베이비파우더는 바닐라와 머스크가 어우러진 포근한 향이고, 딸기는 달콤하고 상큼합니다.'],
      ['리필', '용기를 다시 채울 수 있는 250ml 리필 파우치가 있습니다. 펌프는 거품 용기 전용 내용물에 맞춰져 있어 일반 액체 비누로는 꽃 모양이 나오지 않습니다. 매장에서는 본품과 리필을 나란히 진열하기 좋습니다. 고객은 펌프를 계속 쓰고 내용물만 다시 구매하면 됩니다. 공급 조건은 Teranova를 통해 협의합니다.'],
    ],
  },
  zh: {
    title: 'LovelyJoi Blossom Bubble：泡沫如何变成一朵花',
    excerpt: '介绍 Ugly Lab 泵头的特点、香型种类以及补充方法。',
    seoTitle: 'LovelyJoi Blossom Bubble 花朵泡沫洗手液 · Teranova',
    seoDesc: 'Ugly Lab 泡沫洗手液，250毫升：如何按压才能得到花朵泡沫，四种香型、五款包装，另有补充装。',
    s: [
      ['花朵来自泵头', 'LovelyJoi Blossom Bubble 的瓶身配有宽大的圆形泵头。张开手掌，一次按压到底，掌心就会留下一朵绵密的花形泡沫，用它来洗手即可。如果泵头刚用水冲洗过，或长时间没有使用，第一朵花可能不够完整，从第二次按压起形状就会恢复。'],
      ['四种香型，五款包装', '该系列有草莓、桃花、樱花和婴儿爽身粉四种香型。桃花香型有两款包装设计，因此货架上可以陈列五款不同的瓶子。每瓶容量均为250毫升。婴儿爽身粉香型柔和，带有香草和麝香气息；草莓香型则甜美清新。'],
      ['补充装', '另有250毫升袋装补充液，可重新灌入瓶中。泵头专为泡沫型洗手液设计，使用普通洗手液无法形成花朵。门店可以将瓶装与补充装并排陈列：顾客保留泵瓶，之后只需购买补充液。供货条件通过 Teranova 洽谈。'],
    ],
  },
  ja: {
    title: 'LovelyJoi Blossom Bubble：泡が花の形になる仕組み',
    excerpt: 'Ugly Lab のポンプの特徴、香りの種類、詰め替え方法を紹介します。',
    seoTitle: 'LovelyJoi Blossom Bubble 花形泡ハンドウォッシュ · Teranova',
    seoDesc: 'Ugly Lab の泡ハンドウォッシュ250ml。花の形をきれいに出す押し方、4種類の香り、5種類のデザイン、詰め替え用パウチ。',
    s: [
      ['花をつくるのはポンプ', 'LovelyJoi Blossom Bubble のボトルには、幅の広い丸いポンプが付いています。手のひらを広げて一度に下まで押し切ると、手のひらに密度のある花形の泡が残り、その泡で手を洗います。ポンプを水で洗った直後や長く使わなかったあとは、最初の花の形が崩れることがありますが、2回目からは元どおりに出ます。'],
      ['4種類の香り、5種類のデザイン', '香りはいちご、桃の花、さくら、ベビーパウダーの4種類です。桃の花には2種類のデザインがあるため、棚には5種類のボトルが並びます。容量はいずれも250mlです。ベビーパウダーはバニラとムスクを感じるやわらかな香り、いちごは甘くさわやかな香りです。'],
      ['詰め替え用', 'ボトルに詰め替えられる250mlのパウチがあります。ポンプは泡ボトル専用の液に合わせて作られており、普通の液体せっけんでは花の形になりません。店舗ではボトルと詰め替え用を並べて置くと便利です。お客様はポンプを使い続け、中身だけを買い足せます。供給条件は Teranova を通じてご相談いただけます。'],
    ],
  },
  it: {
    title: 'LovelyJoi Blossom Bubble: come la schiuma diventa un fiore',
    excerpt: 'Che cosa distingue il dosatore di Ugly Lab, quali fragranze ci sono e come si ricarica il flacone.',
    seoTitle: 'LovelyJoi Blossom Bubble: schiuma a fiore per le mani · Teranova',
    seoDesc: 'Sapone mani in schiuma Ugly Lab, 250 ml: come premere il dosatore per ottenere il fiore, quattro fragranze, cinque design e la ricarica.',
    s: [
      ['Il fiore nasce dal dosatore', 'Il flacone LovelyJoi Blossom Bubble ha un dosatore largo e rotondo. Si preme con il palmo aperto, in un solo movimento e fino in fondo: sul palmo resta una schiuma densa a forma di fiore, con cui ci si lava le mani. Se il dosatore è stato appena sciacquato o è rimasto a lungo inutilizzato, il primo fiore può risultare irregolare; dalla seconda pressione la forma torna corretta.'],
      ['Quattro fragranze, cinque design', 'La linea comprende fragola, fiore di pesco, fiore di ciliegio e borotalco. Il fiore di pesco è proposto in due design, quindi sullo scaffale ci sono cinque flaconi diversi. Ognuno contiene 250 ml. Il borotalco è morbido, con note di vaniglia e muschio, mentre la fragola è dolce e fresca.'],
      ['La ricarica', 'Per riempire di nuovo il flacone c’è una busta da 250 ml. Il dosatore è pensato per un liquido da erogatori di schiuma: con un normale sapone liquido il fiore non si forma. In negozio conviene esporre flaconi e ricariche fianco a fianco: il cliente conserva il dosatore e riacquista solo il contenuto. Le condizioni di fornitura si discutono tramite Teranova.'],
    ],
  },
  de: {
    title: 'LovelyJoi Blossom Bubble: So wird aus Schaum eine Blüte',
    excerpt: 'Was die Pumpe von Ugly Lab besonders macht, welche Düfte es gibt und wie die Flasche nachgefüllt wird.',
    seoTitle: 'LovelyJoi Blossom Bubble: Blüten-Schaumseife · Teranova',
    seoDesc: 'Hand-Schaumseife von Ugly Lab, 250 ml: So drückt man die Pumpe für die Blüte, vier Düfte, fünf Designs und ein Nachfüllbeutel.',
    s: [
      ['Die Pumpe formt die Blüte', 'Die Flasche von LovelyJoi Blossom Bubble hat einen breiten, runden Pumpkopf. Man drückt ihn mit der offenen Handfläche in einer Bewegung ganz nach unten: Auf der Hand bleibt dichter Schaum in Blütenform, mit dem man sich die Hände wäscht. Wurde die Pumpe gerade ausgespült oder länger nicht benutzt, kann die erste Blüte ungleichmäßig ausfallen; ab dem zweiten Druck stimmt die Form wieder.'],
      ['Vier Düfte, fünf Designs', 'Zur Linie gehören Erdbeere, Pfirsichblüte, Kirschblüte und Babypuder. Pfirsichblüte gibt es in zwei Designs, im Regal stehen also fünf verschiedene Flaschen. Jede enthält 250 ml. Babypuder duftet weich mit Noten von Vanille und Moschus, Erdbeere süß und frisch.'],
      ['Die Nachfüllpackung', 'Zum Nachfüllen gibt es einen Beutel mit 250 ml. Die Pumpe ist auf Flüssigkeit für Schaumspender ausgelegt; mit gewöhnlicher Flüssigseife entsteht keine Blüte. Im Handel bietet es sich an, Flaschen und Nachfüllbeutel nebeneinander zu platzieren: Die Kundschaft behält die Pumpe und kauft nur den Inhalt nach. Lieferbedingungen werden über Teranova besprochen.'],
    ],
  },
  fr: {
    title: 'LovelyJoi Blossom Bubble : comment la mousse devient une fleur',
    excerpt: 'Ce qui distingue la pompe d’Ugly Lab, les parfums proposés et la façon de recharger le flacon.',
    seoTitle: 'LovelyJoi Blossom Bubble : mousse en fleur pour les mains · Teranova',
    seoDesc: 'Savon moussant Ugly Lab, 250 ml : comment appuyer sur la pompe pour obtenir la fleur, quatre parfums, cinq designs et une recharge.',
    s: [
      ['La fleur vient de la pompe', 'Le flacon LovelyJoi Blossom Bubble est doté d’une pompe large et ronde. On appuie dessus avec la paume ouverte, d’un seul geste et jusqu’en bas : une mousse dense en forme de fleur reste sur la paume, et on se lave les mains avec. Si la pompe vient d’être rincée ou n’a pas servi depuis longtemps, la première fleur peut être irrégulière ; la forme revient dès la deuxième pression.'],
      ['Quatre parfums, cinq designs', 'La gamme propose fraise, fleur de pêcher, fleur de cerisier et poudre pour bébé. La fleur de pêcher existe en deux designs, ce qui donne cinq flacons différents en rayon. Chacun contient 250 ml. La poudre pour bébé est douce, avec des notes de vanille et de musc ; la fraise est sucrée et fraîche.'],
      ['La recharge', 'Un sachet de 250 ml permet de remplir à nouveau le flacon. La pompe est conçue pour un liquide destiné aux distributeurs de mousse : avec un savon liquide ordinaire, la fleur ne se forme pas. En magasin, il est pratique de placer flacons et recharges côte à côte : le client garde la pompe et ne rachète que le contenu. Les conditions de fourniture se discutent via Teranova.'],
    ],
  },
  tr: {
    title: 'LovelyJoi Blossom Bubble: köpük nasıl çiçeğe dönüşüyor',
    excerpt: 'Ugly Lab pompasının farkı, koku seçenekleri ve şişenin nasıl yeniden doldurulduğu.',
    seoTitle: 'LovelyJoi Blossom Bubble: çiçek köpüklü el sabunu · Teranova',
    seoDesc: 'Ugly Lab köpük el sabunu, 250 ml: çiçek için pompaya nasıl basılır, dört koku, beş tasarım ve yedek paket.',
    s: [
      ['Çiçeği pompa oluşturur', 'LovelyJoi Blossom Bubble şişesinin geniş ve yuvarlak bir pompası vardır. Pompaya açık avuçla, tek harekette ve sonuna kadar basılır: avuçta çiçek biçiminde yoğun bir köpük kalır ve eller bu köpükle yıkanır. Pompa yeni durulanmışsa ya da uzun süre kullanılmamışsa ilk çiçek düzgün çıkmayabilir; ikinci basıştan itibaren şekil düzelir.'],
      ['Dört koku, beş tasarım', 'Seride çilek, şeftali çiçeği, kiraz çiçeği ve bebek pudrası kokuları bulunur. Şeftali çiçeği iki ayrı tasarımla sunulur, böylece rafta beş farklı şişe yer alır. Her biri 250 ml’dir. Bebek pudrası vanilya ve misk notalarıyla yumuşak, çilek ise tatlı ve ferahtır.'],
      ['Yedek paket', 'Şişeyi yeniden doldurmak için 250 ml’lik bir paket vardır. Pompa, köpük şişelerine uygun sıvı için tasarlanmıştır; sıradan sıvı sabunla çiçek oluşmaz. Mağazada şişeleri ve yedek paketleri yan yana koymak kullanışlıdır: müşteri pompayı saklar, yalnızca içeriği yeniden alır. Tedarik koşulları Teranova üzerinden görüşülür.'],
    ],
  },
  es: {
    title: 'LovelyJoi Blossom Bubble: cómo la espuma se convierte en flor',
    excerpt: 'Qué distingue a la bomba de Ugly Lab, qué aromas hay y cómo se recarga el envase.',
    seoTitle: 'LovelyJoi Blossom Bubble: jabón con espuma en flor · Teranova',
    seoDesc: 'Jabón de manos en espuma Ugly Lab, 250 ml: cómo presionar la bomba para obtener la flor, cuatro aromas, cinco diseños y recarga.',
    s: [
      ['La flor la hace la bomba', 'El envase de LovelyJoi Blossom Bubble tiene una bomba ancha y redonda. Se presiona con la palma abierta, en un solo movimiento y hasta el fondo: en la palma queda una espuma densa con forma de flor, con la que se lavan las manos. Si la bomba se acaba de enjuagar o lleva mucho tiempo sin usarse, la primera flor puede salir irregular; a partir de la segunda pulsación recupera la forma.'],
      ['Cuatro aromas, cinco diseños', 'La línea incluye fresa, flor de durazno, flor de cerezo y talco para bebé. La flor de durazno se presenta en dos diseños, de modo que en el estante hay cinco envases distintos. Cada uno contiene 250 ml. El talco para bebé es suave, con notas de vainilla y almizcle; la fresa es dulce y fresca.'],
      ['La recarga', 'Para rellenar el envase hay una bolsa de 250 ml. La bomba está pensada para líquido de dispensadores de espuma: con un jabón líquido común la flor no se forma. En la tienda conviene colocar los envases y las recargas juntos: el cliente conserva la bomba y vuelve a comprar solo el contenido. Las condiciones de suministro se acuerdan a través de Teranova.'],
    ],
  },
  pt: {
    title: 'LovelyJoi Blossom Bubble: como a espuma se transforma em flor',
    excerpt: 'O que distingue a bomba da Ugly Lab, que aromas existem e como se recarrega o frasco.',
    seoTitle: 'LovelyJoi Blossom Bubble: espuma em flor para as mãos · Teranova',
    seoDesc: 'Sabonete em espuma Ugly Lab, 250 ml: como pressionar a bomba para obter a flor, quatro aromas, cinco designs e recarga.',
    s: [
      ['A flor vem da bomba', 'O frasco LovelyJoi Blossom Bubble tem uma bomba larga e redonda. Pressiona-se com a palma aberta, num só movimento e até ao fundo: na palma fica uma espuma densa em forma de flor, com a qual se lavam as mãos. Se a bomba acabou de ser enxaguada ou esteve muito tempo sem uso, a primeira flor pode sair irregular; a partir da segunda pressão, a forma volta ao normal.'],
      ['Quatro aromas, cinco designs', 'A linha inclui morango, flor de pessegueiro, flor de cerejeira e talco de bebé. A flor de pessegueiro existe em dois designs, por isso há cinco frascos diferentes na prateleira. Cada um tem 250 ml. O talco de bebé é suave, com notas de baunilha e almíscar; o morango é doce e fresco.'],
      ['A recarga', 'Para voltar a encher o frasco há uma embalagem de 250 ml. A bomba foi pensada para líquido de dispensadores de espuma: com um sabonete líquido comum, a flor não se forma. Na loja, convém expor frascos e recargas lado a lado: o cliente guarda a bomba e volta a comprar apenas o conteúdo. As condições de fornecimento são discutidas através da Teranova.'],
    ],
  },
  he: {
    title: 'LovelyJoi Blossom Bubble: איך הקצף הופך לפרח',
    excerpt: 'מה מייחד את המשאבה של Ugly Lab, אילו ניחוחות יש ואיך ממלאים מחדש את הבקבוק.',
    seoTitle: 'LovelyJoi Blossom Bubble: קצף ידיים בצורת פרח · Teranova',
    seoDesc: 'קצף לשטיפת ידיים של Ugly Lab, ‏250 מ"ל: איך לוחצים על המשאבה כדי לקבל פרח, ארבעה ניחוחות, חמישה עיצובים ואריזת מילוי.',
    s: [
      ['המשאבה יוצרת את הפרח', 'לבקבוק LovelyJoi Blossom Bubble יש משאבה רחבה ועגולה. לוחצים עליה בכף יד פתוחה, בתנועה אחת ועד הסוף: על כף היד נשאר קצף סמיך בצורת פרח, ובו שוטפים את הידיים. אם המשאבה נשטפה זה עתה או לא הייתה בשימוש זמן רב, הפרח הראשון עלול לצאת לא אחיד; מהלחיצה השנייה הצורה חוזרת.'],
      ['ארבעה ניחוחות, חמישה עיצובים', 'בקו יש תות, פריחת אפרסק, פריחת דובדבן וטלק לתינוקות. פריחת האפרסק מגיעה בשני עיצובים, ולכן על המדף עומדים חמישה בקבוקים שונים. בכל אחד 250 מ"ל. ניחוח הטלק רך, עם נגיעות וניל ומאסק, והתות מתוק ורענן.'],
      ['אריזת המילוי', 'למילוי חוזר של הבקבוק יש אריזה של 250 מ"ל. המשאבה מיועדת לנוזל של מתקני קצף, ועם סבון נוזלי רגיל לא ייווצר פרח. בחנות נוח להציג את הבקבוקים ואת אריזות המילוי זה לצד זה: הלקוח שומר את המשאבה וקונה שוב רק את התכולה. תנאי האספקה נדונים דרך Teranova.'],
    ],
  },
  hi: {
    title: 'LovelyJoi Blossom Bubble: फोम फूल का आकार कैसे लेता है',
    excerpt: 'Ugly Lab के पंप की खासियत, उपलब्ध खुशबुएं और बोतल को दोबारा भरने का तरीका।',
    seoTitle: 'LovelyJoi Blossom Bubble: फूल के आकार का हैंड वॉश फोम · Teranova',
    seoDesc: 'Ugly Lab फोम हैंड वॉश, 250 मिली: फूल पाने के लिए पंप कैसे दबाएं, चार खुशबुएं, पांच डिज़ाइन और रीफिल पैक।',
    s: [
      ['फूल पंप से बनता है', 'LovelyJoi Blossom Bubble की बोतल में चौड़ा, गोल पंप है। इसे खुली हथेली से एक ही बार में नीचे तक दबाया जाता है: हथेली पर फूल के आकार का घना फोम रह जाता है और उसी से हाथ धोए जाते हैं। अगर पंप अभी-अभी पानी से धोया गया हो या लंबे समय तक इस्तेमाल न हुआ हो, तो पहला फूल असमान आ सकता है; दूसरी बार दबाने से आकार ठीक हो जाता है।'],
      ['चार खुशबुएं, पांच डिज़ाइन', 'इस श्रृंखला में स्ट्रॉबेरी, पीच ब्लॉसम, चेरी ब्लॉसम और बेबी पाउडर हैं। पीच ब्लॉसम दो डिज़ाइन में आता है, इसलिए शेल्फ पर पांच अलग-अलग बोतलें रखी जा सकती हैं। हर बोतल 250 मिली की है। बेबी पाउडर की खुशबू वनीला और मस्क के साथ मुलायम है, जबकि स्ट्रॉबेरी मीठी और ताज़ी है।'],
      ['रीफिल', 'बोतल को दोबारा भरने के लिए 250 मिली का पैक उपलब्ध है। पंप फोम डिस्पेंसर वाले तरल के लिए बना है; साधारण लिक्विड साबुन से फूल नहीं बनेगा। दुकान में बोतलें और रीफिल साथ-साथ रखना सुविधाजनक है: ग्राहक पंप अपने पास रखता है और केवल अंदर का तरल दोबारा खरीदता है। आपूर्ति की शर्तों पर Teranova के माध्यम से चर्चा होती है।'],
    ],
  },
  ar: {
    title: 'LovelyJoi Blossom Bubble: كيف تتحوّل الرغوة إلى زهرة',
    excerpt: 'ما الذي يميّز مضخة Ugly Lab، وما الروائح المتوفرة، وكيف تُعاد تعبئة العبوة.',
    seoTitle: 'LovelyJoi Blossom Bubble: رغوة يدين على شكل زهرة · Teranova',
    seoDesc: 'غسول رغوي لليدين من Ugly Lab، ‏250 مل: كيفية الضغط على المضخة للحصول على الزهرة، وأربع روائح، وخمسة تصاميم، وعبوة إعادة تعبئة.',
    s: [
      ['المضخة هي التي تصنع الزهرة', 'لعبوة LovelyJoi Blossom Bubble مضخة عريضة ومستديرة. يُضغط عليها براحة اليد المفتوحة بحركة واحدة حتى النهاية، فتبقى على الراحة رغوة كثيفة على شكل زهرة تُغسل بها اليدان. وإذا كانت المضخة قد شُطفت للتو أو لم تُستخدم منذ مدة طويلة، فقد تخرج الزهرة الأولى غير منتظمة، ثم يعود الشكل من الضغطة الثانية.'],
      ['أربع روائح وخمسة تصاميم', 'يضم الخط الفراولة وزهر الخوخ وزهر الكرز وبودرة الأطفال. ويأتي زهر الخوخ بتصميمين، فتظهر على الرف خمس عبوات مختلفة. سعة كل منها 250 مل. رائحة بودرة الأطفال ناعمة بلمسات من الفانيليا والمسك، أما الفراولة فحلوة ومنعشة.'],
      ['عبوة إعادة التعبئة', 'تتوفر عبوة مرنة سعة 250 مل لإعادة ملء الزجاجة. صُمّمت المضخة لسائل مخصّص لموزّعات الرغوة، ولن تتشكّل الزهرة مع الصابون السائل العادي. ومن المناسب في المتجر عرض العبوات الأصلية وعبوات إعادة التعبئة جنبًا إلى جنب: يحتفظ الزبون بالمضخة ويشتري المحتوى فقط من جديد. تُناقَش شروط التوريد عبر Teranova.'],
    ],
  },
});

const gatCat = make({
  ru: {
    title: 'Yangban Gat-Cat: что внутри тюбика с котом в шляпе',
    excerpt: 'Масло ши, пять церамидов и коллоидная овсянка в тюбике-брелоке на 30 г.',
    seoTitle: 'Yangban Gat-Cat: состав ухода для рук · Teranova',
    seoDesc: 'Веганский уход для рук Ugly Lab, 30 г: 8% масла ши, пять церамидов, масло подсолнечника, коллоидная овсянка, аромат нектарина и кедра.',
    s: [
      ['Состав', 'Масло ши занимает в формуле 8% (80 000 ppm). Рядом с ним — масло семян подсолнечника, глицерин, декспантенол, коллоидная овсянка и экстракт плодов авокадо. Экстракт относится к вторичному сырью: его получают из плодов, которые иначе пошли бы в отходы. Дополняет формулу комплекс из пяти церамидов с холестерином, то есть липидов, которые есть и в самой коже.'],
      ['Тюбик, который носят на сумке', 'Из тюбика на 30 г выглядывает кот в гате, традиционной корейской шляпе. Название на упаковке написано в стиле корейской каллиграфии кистью, а круглая крышка напоминает бусину. К тюбику крепится кольцо-брелок, поэтому его вешают на сумку или ключи. Высота вместе с котом — около 12 см.'],
      ['Как представить в магазине', 'Это веганское средство, на упаковке оно обозначено как смываемый уход для рук. Аромат — нектарин и кедр. Небольшой размер и заметный персонаж подходят для подарочной полки, дорожных наборов и прикассовой зоны. Рядом хорошо смотрится пенка LovelyJoi Blossom Bubble той же марки. Условия поставки обсуждаются через Teranova.'],
    ],
  },
  en: {
    title: 'Yangban Gat-Cat: what is inside the tube with the cat in a hat',
    excerpt: 'Shea butter, five ceramides and colloidal oatmeal in a 30 g keyring tube.',
    seoTitle: 'Yangban Gat-Cat: hand treatment ingredients · Teranova',
    seoDesc: 'Ugly Lab vegan hand treatment, 30 g: 8% shea butter, five ceramides, sunflower seed oil, colloidal oatmeal, nectarine and cedarwood scent.',
    s: [
      ['The formula', 'Shea butter makes up 8% of the formula (80,000 ppm). Alongside it are sunflower seed oil, glycerin, dexpanthenol, colloidal oatmeal and avocado fruit extract. The extract is an upcycled ingredient: it comes from fruit that would otherwise be thrown away. The formula is completed by a complex of five ceramides with cholesterol, lipids that are also found in skin itself.'],
      ['A tube you wear on your bag', 'A cat in a gat, the traditional Korean hat, peeks out of the 30 g tube. The name on the pack is written in the style of Korean brush calligraphy, and the round cap resembles a bead. A keyring attaches to the tube, so it can hang on a bag or a set of keys. With the cat, it stands about 12 cm tall.'],
      ['How to present it in a shop', 'The product is vegan and is labelled as a wash-off hand treatment. The scent is nectarine and cedarwood. The small size and the memorable character suit a gift shelf, travel sets and the checkout area. LovelyJoi Blossom Bubble hand wash from the same brand sits well beside it. Supply terms are discussed through Teranova.'],
    ],
  },
  ko: {
    title: 'Yangban Gat-Cat: 갓 쓴 고양이 튜브 속 성분',
    excerpt: '시어버터, 세라마이드 5종, 콜로이달 오트밀을 담은 30g 키링 튜브.',
    seoTitle: 'Yangban Gat-Cat 핸드트리트먼트 성분 · Teranova',
    seoDesc: 'Ugly Lab 비건 핸드트리트먼트 30g: 시어버터 8%, 세라마이드 5종, 해바라기씨오일, 콜로이달 오트밀, 넥타린과 시더우드 향.',
    s: [
      ['성분', '시어버터가 처방의 8%(80,000ppm)를 차지합니다. 여기에 해바라기씨오일, 글리세린, 덱스판테놀, 콜로이달 오트밀, 아보카도 열매 추출물이 더해집니다. 아보카도 추출물은 버려지는 아보카도를 활용한 업사이클링 원료입니다. 피부에도 존재하는 지질인 세라마이드 5종과 콜레스테롤 복합체도 함께 들어 있습니다.'],
      ['가방에 다는 튜브', '30g 튜브 위로 전통 갓을 쓴 고양이가 얼굴을 내밀고 있습니다. 제품명은 한국 붓글씨 느낌으로 쓰였고, 둥근 캡은 구슬을 닮았습니다. 키링 고리가 있어 가방이나 열쇠에 달 수 있습니다. 고양이를 포함한 높이는 약 12cm입니다.'],
      ['매장에서 선보이는 방법', '비건 제품이며 패키지에는 워시오프 핸드트리트먼트로 표시되어 있습니다. 향은 넥타린과 시더우드입니다. 작은 크기와 눈에 띄는 캐릭터 덕분에 선물 코너, 여행용 세트, 계산대 주변 진열에 잘 맞습니다. 같은 브랜드의 LovelyJoi Blossom Bubble 핸드워시와 함께 진열하기에도 좋습니다. 공급 조건은 Teranova를 통해 협의합니다.'],
    ],
  },
  zh: {
    title: 'Yangban Gat-Cat：戴帽小猫软管里有什么',
    excerpt: '30克钥匙扣软管，含乳木果油、五种神经酰胺和胶态燕麦。',
    seoTitle: 'Yangban Gat-Cat 护手产品成分 · Teranova',
    seoDesc: 'Ugly Lab 纯素护手产品，30克：8%乳木果油、五种神经酰胺、葵花籽油、胶态燕麦，油桃与雪松木香型。',
    s: [
      ['配方', '乳木果油占配方的8%（80,000 ppm）。此外还有葵花籽油、甘油、右泛醇、胶态燕麦和鳄梨果提取物。其中鳄梨果提取物属于升级再造原料，取自原本会被丢弃的果实。配方还加入了五种神经酰胺与胆固醇的复合物，这些脂质也存在于皮肤之中。'],
      ['可以挂在包上的软管', '30克软管上方探出一只小猫，头戴韩国传统笠帽“gat”。包装上的名称采用韩国毛笔书法风格，圆形盖子则像一颗珠子。软管配有钥匙扣，可以挂在包或钥匙上。连同小猫在内，高度约12厘米。'],
      ['门店陈列建议', '这是一款纯素产品，包装上标明为冲洗型护手产品。香型为油桃与雪松木。小巧的尺寸和醒目的卡通形象适合礼品货架、旅行套装和收银台区域，也适合与同品牌的 LovelyJoi Blossom Bubble 洗手液一起陈列。供货条件通过 Teranova 洽谈。'],
    ],
  },
  ja: {
    title: 'Yangban Gat-Cat：帽子をかぶった猫のチューブの中身',
    excerpt: 'シアバター、5種類のセラミド、コロイドオートミールを配合した30gのキーリング付きチューブ。',
    seoTitle: 'Yangban Gat-Cat ハンドトリートメントの成分 · Teranova',
    seoDesc: 'Ugly Lab のヴィーガンハンドトリートメント30g。シアバター8%、5種類のセラミド、ヒマワリ種子油、コロイドオートミール、ネクタリンとシダーウッドの香り。',
    s: [
      ['処方', 'シアバターが処方の8%（80,000ppm）を占めます。そのほかにヒマワリ種子油、グリセリン、デクスパンテノール、コロイドオートミール、アボカド果実エキスを配合しています。アボカド果実エキスは、廃棄されるはずの果実を生かしたアップサイクル原料です。さらに、肌にも存在する脂質である5種類のセラミドとコレステロールの複合成分が加わります。'],
      ['バッグに付けて持ち歩くチューブ', '30gのチューブから、韓国の伝統的な帽子「カッ」をかぶった猫が顔をのぞかせています。パッケージの商品名は韓国の筆文字風で、丸いキャップは珠のような形です。キーリングが付いているので、バッグや鍵に下げられます。猫を含めた高さは約12cmです。'],
      ['店頭での見せ方', 'ヴィーガン製品で、パッケージには洗い流すタイプのハンドトリートメントと表示されています。香りはネクタリンとシダーウッドです。小さなサイズと印象に残るキャラクターは、ギフト棚、旅行用セット、レジ周りに向いています。同じブランドのハンドウォッシュ LovelyJoi Blossom Bubble と並べるのもおすすめです。供給条件は Teranova を通じてご相談いただけます。'],
    ],
  },
  it: {
    title: 'Yangban Gat-Cat: che cosa contiene il tubetto con il gatto col cappello',
    excerpt: 'Burro di karité, cinque ceramidi e avena colloidale in un tubetto portachiavi da 30 g.',
    seoTitle: 'Yangban Gat-Cat: ingredienti del trattamento mani · Teranova',
    seoDesc: 'Trattamento mani vegano Ugly Lab, 30 g: 8% di burro di karité, cinque ceramidi, olio di girasole, avena colloidale, fragranza pesca noce e cedro.',
    s: [
      ['La formula', 'Il burro di karité costituisce l’8% della formula (80.000 ppm). Accanto ci sono olio di semi di girasole, glicerina, destropantenolo, avena colloidale ed estratto di frutto di avocado. L’estratto è un ingrediente di recupero: proviene da frutti che altrimenti verrebbero scartati. Completa la formula un complesso di cinque ceramidi con colesterolo, lipidi presenti anche nella pelle.'],
      ['Un tubetto da appendere alla borsa', 'Dal tubetto da 30 g spunta un gatto con il gat, il cappello tradizionale coreano. Il nome sulla confezione è scritto nello stile della calligrafia coreana a pennello e il tappo rotondo ricorda una perla. Un anello portachiavi permette di appenderlo alla borsa o alle chiavi. Con il gatto è alto circa 12 cm.'],
      ['Come presentarlo in negozio', 'Il prodotto è vegano e in etichetta è indicato come trattamento mani da sciacquare. La fragranza è pesca noce e legno di cedro. Il formato piccolo e il personaggio riconoscibile sono adatti allo scaffale dei regali, ai set da viaggio e alla zona cassa. Sta bene accanto al sapone LovelyJoi Blossom Bubble dello stesso marchio. Le condizioni di fornitura si discutono tramite Teranova.'],
    ],
  },
  de: {
    title: 'Yangban Gat-Cat: Was in der Tube mit der Katze steckt',
    excerpt: 'Sheabutter, fünf Ceramide und kolloidales Hafermehl in einer 30-g-Tube mit Schlüsselring.',
    seoTitle: 'Yangban Gat-Cat: Inhaltsstoffe der Handpflege · Teranova',
    seoDesc: 'Vegane Handpflege von Ugly Lab, 30 g: 8 % Sheabutter, fünf Ceramide, Sonnenblumenöl, kolloidales Hafermehl, Duft Nektarine und Zedernholz.',
    s: [
      ['Die Formel', 'Sheabutter macht 8 % der Formel aus (80.000 ppm). Dazu kommen Sonnenblumenkernöl, Glycerin, Dexpanthenol, kolloidales Hafermehl und Avocadofruchtextrakt. Der Extrakt ist ein Upcycling-Rohstoff: Er stammt aus Früchten, die sonst weggeworfen würden. Ergänzt wird die Formel durch einen Komplex aus fünf Ceramiden mit Cholesterin, also Lipiden, die auch in der Haut vorkommen.'],
      ['Eine Tube für die Tasche', 'Aus der 30-g-Tube schaut eine Katze mit Gat hervor, dem traditionellen koreanischen Hut. Der Name auf der Packung ist im Stil koreanischer Pinselkalligrafie geschrieben, der runde Verschluss erinnert an eine Perle. Mit dem Schlüsselring lässt sich die Tube an Tasche oder Schlüsselbund hängen. Mit Katze ist sie etwa 12 cm hoch.'],
      ['So präsentiert man sie im Handel', 'Das Produkt ist vegan und auf der Packung als abwaschbare Handpflege gekennzeichnet. Der Duft ist Nektarine und Zedernholz. Das kleine Format und die einprägsame Figur passen ins Geschenkregal, in Reisesets und in den Kassenbereich. Gut daneben steht die Schaumseife LovelyJoi Blossom Bubble derselben Marke. Lieferbedingungen werden über Teranova besprochen.'],
    ],
  },
  fr: {
    title: 'Yangban Gat-Cat : que contient le tube au chat chapeauté',
    excerpt: 'Beurre de karité, cinq céramides et avoine colloïdale dans un tube porte-clés de 30 g.',
    seoTitle: 'Yangban Gat-Cat : ingrédients du soin des mains · Teranova',
    seoDesc: 'Soin des mains vegan Ugly Lab, 30 g : 8 % de beurre de karité, cinq céramides, huile de tournesol, avoine colloïdale, parfum nectarine et cèdre.',
    s: [
      ['La formule', 'Le beurre de karité représente 8 % de la formule (80 000 ppm). Il est accompagné d’huile de graines de tournesol, de glycérine, de dexpanthénol, d’avoine colloïdale et d’extrait de fruit d’avocat. Cet extrait est un ingrédient surcyclé : il provient de fruits qui seraient sinon jetés. Un complexe de cinq céramides et de cholestérol, des lipides également présents dans la peau, complète la formule.'],
      ['Un tube à accrocher au sac', 'Un chat coiffé du gat, le chapeau traditionnel coréen, dépasse du tube de 30 g. Le nom est écrit dans le style de la calligraphie coréenne au pinceau et le bouchon rond évoque une perle. Un anneau porte-clés permet de l’accrocher à un sac ou à des clés. Avec le chat, il mesure environ 12 cm de haut.'],
      ['Comment le présenter en magasin', 'Le produit est vegan et porte la mention soin des mains à rincer. Le parfum est nectarine et bois de cèdre. Son petit format et son personnage reconnaissable conviennent au rayon cadeaux, aux coffrets de voyage et à la zone de caisse. Le savon moussant LovelyJoi Blossom Bubble de la même marque l’accompagne bien. Les conditions de fourniture se discutent via Teranova.'],
    ],
  },
  tr: {
    title: 'Yangban Gat-Cat: şapkalı kedili tüpün içinde ne var',
    excerpt: '30 g’lık anahtarlıklı tüpte shea yağı, beş seramid ve kolloidal yulaf.',
    seoTitle: 'Yangban Gat-Cat: el bakımının içeriği · Teranova',
    seoDesc: 'Ugly Lab vegan el bakımı, 30 g: %8 shea yağı, beş seramid, ayçiçek yağı, kolloidal yulaf, nektarin ve sedir ağacı kokusu.',
    s: [
      ['Formül', 'Shea yağı formülün %8’ini (80.000 ppm) oluşturur. Yanında ayçiçek çekirdeği yağı, gliserin, dekspantenol, kolloidal yulaf ve avokado meyvesi özü bulunur. Bu öz ileri dönüştürülmüş bir ham maddedir: aksi hâlde atılacak meyvelerden elde edilir. Formülü, ciltte de bulunan lipitler olan beş seramid ve kolesterol kompleksi tamamlar.'],
      ['Çantaya takılan tüp', '30 g’lık tüpün üstünden, geleneksel Kore şapkası gat takan bir kedi bakar. Ambalajdaki isim Kore fırça kaligrafisi tarzında yazılmıştır, yuvarlak kapak ise bir boncuğu andırır. Anahtarlık halkası sayesinde tüp çantaya veya anahtarlara asılabilir. Kediyle birlikte yüksekliği yaklaşık 12 cm’dir.'],
      ['Mağazada nasıl sunulur', 'Ürün vegandır ve ambalajında durulanan el bakım ürünü olarak belirtilir. Kokusu nektarin ve sedir ağacıdır. Küçük boyutu ve akılda kalan karakteriyle hediye rafına, seyahat setlerine ve kasa çevresine uygundur. Aynı markanın LovelyJoi Blossom Bubble el sabunuyla yan yana iyi durur. Tedarik koşulları Teranova üzerinden görüşülür.'],
    ],
  },
  es: {
    title: 'Yangban Gat-Cat: qué hay dentro del tubo con el gato del sombrero',
    excerpt: 'Manteca de karité, cinco ceramidas y avena coloidal en un tubo llavero de 30 g.',
    seoTitle: 'Yangban Gat-Cat: ingredientes del tratamiento de manos · Teranova',
    seoDesc: 'Tratamiento de manos vegano Ugly Lab, 30 g: 8 % de manteca de karité, cinco ceramidas, aceite de girasol, avena coloidal, aroma de nectarina y cedro.',
    s: [
      ['La fórmula', 'La manteca de karité representa el 8 % de la fórmula (80.000 ppm). La acompañan aceite de semilla de girasol, glicerina, dexpantenol, avena coloidal y extracto de fruto de aguacate. El extracto es un ingrediente suprarreciclado: procede de frutos que de otro modo se desecharían. Completa la fórmula un complejo de cinco ceramidas con colesterol, lípidos que también están presentes en la piel.'],
      ['Un tubo para llevar en el bolso', 'Del tubo de 30 g asoma un gato con un gat, el sombrero tradicional coreano. El nombre del envase está escrito al estilo de la caligrafía coreana a pincel y la tapa redonda recuerda a una cuenta. Lleva una anilla de llavero para colgarlo del bolso o de las llaves. Con el gato mide unos 12 cm de alto.'],
      ['Cómo presentarlo en la tienda', 'El producto es vegano y en el envase figura como tratamiento de manos para aclarar con agua. El aroma es de nectarina y cedro. Su tamaño pequeño y su personaje llamativo encajan en el estante de regalos, en los sets de viaje y junto a la caja. Combina bien con el jabón LovelyJoi Blossom Bubble de la misma marca. Las condiciones de suministro se acuerdan a través de Teranova.'],
    ],
  },
  pt: {
    title: 'Yangban Gat-Cat: o que há dentro do tubo com o gato de chapéu',
    excerpt: 'Manteiga de karité, cinco ceramidas e aveia coloidal num tubo porta-chaves de 30 g.',
    seoTitle: 'Yangban Gat-Cat: ingredientes do tratamento de mãos · Teranova',
    seoDesc: 'Tratamento de mãos vegano Ugly Lab, 30 g: 8% de manteiga de karité, cinco ceramidas, óleo de girassol, aveia coloidal, aroma de nectarina e cedro.',
    s: [
      ['A fórmula', 'A manteiga de karité representa 8% da fórmula (80.000 ppm). Junto dela estão óleo de semente de girassol, glicerina, dexpantenol, aveia coloidal e extrato de fruto de abacate. O extrato é um ingrediente reaproveitado: vem de frutos que, de outra forma, seriam descartados. A fórmula completa-se com um complexo de cinco ceramidas com colesterol, lípidos que também existem na pele.'],
      ['Um tubo para levar na bolsa', 'Do tubo de 30 g espreita um gato com um gat, o chapéu tradicional coreano. O nome na embalagem está escrito ao estilo da caligrafia coreana a pincel e a tampa redonda lembra uma conta. Uma argola permite pendurá-lo na bolsa ou nas chaves. Com o gato, tem cerca de 12 cm de altura.'],
      ['Como apresentá-lo na loja', 'O produto é vegano e a embalagem indica que é um tratamento de mãos para enxaguar. O aroma é de nectarina e cedro. O tamanho pequeno e a personagem marcante combinam com a prateleira de presentes, os conjuntos de viagem e a zona da caixa. Fica bem ao lado do sabonete LovelyJoi Blossom Bubble da mesma marca. As condições de fornecimento são discutidas através da Teranova.'],
    ],
  },
  he: {
    title: 'Yangban Gat-Cat: מה יש בשפופרת עם החתול בכובע',
    excerpt: 'חמאת שיאה, חמישה צרמידים ושיבולת שועל קולואידית בשפופרת מחזיק מפתחות של 30 גרם.',
    seoTitle: 'Yangban Gat-Cat: רכיבי טיפול הידיים · Teranova',
    seoDesc: 'טיפול ידיים טבעוני של Ugly Lab, ‏30 גרם: 8% חמאת שיאה, חמישה צרמידים, שמן חמניות, שיבולת שועל קולואידית, ניחוח נקטרינה וארז.',
    s: [
      ['הנוסחה', 'חמאת שיאה מהווה 8% מהנוסחה (80,000 ppm). לצידה שמן זרעי חמניות, גליצרין, דקספנתנול, שיבולת שועל קולואידית ותמצית פרי אבוקדו. התמצית היא חומר גלם ממוחזר: היא מופקת מפירות שאחרת היו נזרקים. את הנוסחה משלים קומפלקס של חמישה צרמידים עם כולסטרול, שומנים שנמצאים גם בעור עצמו.'],
      ['שפופרת שתולים על התיק', 'מהשפופרת של 30 גרם מציץ חתול בכובע גאט, הכובע הקוריאני המסורתי. השם על האריזה כתוב בסגנון קליגרפיית מכחול קוריאנית, והפקק העגול מזכיר חרוז. לשפופרת מחוברת טבעת מחזיק מפתחות, כך שאפשר לתלות אותה על תיק או על צרור מפתחות. יחד עם החתול גובהה כ-12 ס"מ.'],
      ['איך להציג בחנות', 'המוצר טבעוני, ועל האריזה הוא מסומן כטיפול ידיים בשטיפה. הניחוח הוא נקטרינה ועץ ארז. הגודל הקטן והדמות הבולטת מתאימים למדף המתנות, לערכות נסיעה ולאזור הקופה. הוא משתלב היטב לצד קצף הידיים LovelyJoi Blossom Bubble של אותו מותג. תנאי האספקה נדונים דרך Teranova.'],
    ],
  },
  hi: {
    title: 'Yangban Gat-Cat: टोपी वाली बिल्ली की ट्यूब में क्या है',
    excerpt: '30 ग्राम की कीरिंग ट्यूब में शिया बटर, पांच सेरामाइड और कोलाइडल ओटमील।',
    seoTitle: 'Yangban Gat-Cat: हैंड ट्रीटमेंट की सामग्री · Teranova',
    seoDesc: 'Ugly Lab वीगन हैंड ट्रीटमेंट, 30 ग्राम: 8% शिया बटर, पांच सेरामाइड, सूरजमुखी का तेल, कोलाइडल ओटमील, नेक्टरीन और सीडरवुड की खुशबू।',
    s: [
      ['फ़ॉर्मूला', 'फ़ॉर्मूले में शिया बटर 8% (80,000 ppm) है। इसके साथ सूरजमुखी के बीज का तेल, ग्लिसरीन, डेक्सपैंथेनॉल, कोलाइडल ओटमील और एवोकाडो फल का अर्क है। यह अर्क अपसाइकल्ड सामग्री है: इसे उन फलों से लिया जाता है जो वरना फेंक दिए जाते। फ़ॉर्मूले में कोलेस्ट्रॉल के साथ पांच सेरामाइड का कॉम्प्लेक्स भी है; ये लिपिड त्वचा में भी पाए जाते हैं।'],
      ['बैग पर लटकने वाली ट्यूब', '30 ग्राम की ट्यूब के ऊपर से पारंपरिक कोरियाई टोपी गैट पहने एक बिल्ली झांकती है। पैक पर नाम कोरियाई ब्रश कैलीग्राफी की शैली में लिखा है और गोल ढक्कन मोती जैसा दिखता है। ट्यूब में कीरिंग लगती है, इसलिए इसे बैग या चाबियों पर लटकाया जा सकता है। बिल्ली सहित इसकी ऊंचाई लगभग 12 सेमी है।'],
      ['दुकान में कैसे पेश करें', 'उत्पाद वीगन है और पैक पर इसे वॉश-ऑफ हैंड ट्रीटमेंट बताया गया है। खुशबू नेक्टरीन और सीडरवुड की है। छोटा आकार और यादगार किरदार इसे उपहार शेल्फ, ट्रैवल सेट और बिलिंग काउंटर के लिए उपयुक्त बनाते हैं। उसी ब्रांड का LovelyJoi Blossom Bubble हैंड वॉश इसके साथ अच्छा लगता है। आपूर्ति की शर्तों पर Teranova के माध्यम से चर्चा होती है।'],
    ],
  },
  ar: {
    title: 'Yangban Gat-Cat: ماذا يوجد في أنبوب القطة ذات القبعة',
    excerpt: 'زبدة الشيا وخمسة سيراميدات والشوفان الغرواني في أنبوب بحلقة مفاتيح بوزن 30 غ.',
    seoTitle: 'Yangban Gat-Cat: مكوّنات علاج اليدين · Teranova',
    seoDesc: 'علاج يدين نباتي من Ugly Lab، ‏30 غ: زبدة الشيا بنسبة 8%، وخمسة سيراميدات، وزيت دوّار الشمس، والشوفان الغرواني، ورائحة النكتارين وخشب الأرز.',
    s: [
      ['التركيبة', 'تشكّل زبدة الشيا 8% من التركيبة (80,000 جزء في المليون). وإلى جانبها زيت بذور دوّار الشمس والغليسرين والديكسبانثينول والشوفان الغرواني وخلاصة ثمرة الأفوكادو. والخلاصة مادة خام مُعاد تدويرها، إذ تُستخرج من ثمار كانت ستُرمى لولا ذلك. ويكمّل التركيبة مركّب من خمسة سيراميدات مع الكوليسترول، وهي دهون موجودة أيضًا في البشرة نفسها.'],
      ['أنبوب يُعلَّق على الحقيبة', 'تطلّ من الأنبوب الذي يزن 30 غ قطة تعتمر الـ«غات»، القبعة الكورية التقليدية. كُتب الاسم على العبوة بأسلوب الخط الكوري بالفرشاة، ويشبه الغطاء المستدير خرزة. وللأنبوب حلقة مفاتيح تتيح تعليقه على الحقيبة أو المفاتيح. ويبلغ ارتفاعه مع القطة نحو 12 سم.'],
      ['كيف يُعرض في المتجر', 'المنتج نباتي، ومكتوب على العبوة أنه علاج لليدين يُشطف بالماء. الرائحة من النكتارين وخشب الأرز. يناسب حجمه الصغير وشخصيته اللافتة رفَّ الهدايا وأطقم السفر ومنطقة الدفع. وينسجم إلى جانبه غسول LovelyJoi Blossom Bubble من العلامة نفسها. تُناقَش شروط التوريد عبر Teranova.'],
    ],
  },
});

export const uglyLabPosts: BlogPost[] = [
  { slug: 'ugly-lab-flower-foam-hand-wash', category: 'overview', date: '2026-12-28', related: ['ugly-lab', 'cosmetics'], supplier: 'ugly-lab', hero: '/img/suppliers/ugly-lab/gallery/flower-foam-five-bottles.jpg', i18n: foam },
  { slug: 'ugly-lab-gat-cat-hand-treatment', category: 'overview', date: '2026-12-28', related: ['ugly-lab', 'cosmetics'], supplier: 'ugly-lab', hero: '/img/suppliers/ugly-lab/gallery/gat-cat-lineup.jpg', i18n: gatCat },
];
