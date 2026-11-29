import type { BlogPost, BlogPostContent } from './blog';
import type { Lang } from '../i18n/ui';
import wati from './suppliers-i18n/wati-for-skin.catalog.json';
import papi from './suppliers-i18n/dr-papirub.catalog.json';

// Editorial facts: accepted T-20261123-100 public-v2 manifest.
// Names are product identities, never evidence of INCI, concentration or efficacy.
type Copy = { titles: string[]; intros: string[]; notes: string[]; selection: string; reading: string };
const copy: Record<Lang, Copy> = {
  ru: {
    titles: ['Wati For Skin: как устроена серия Micro Spicule 100', 'Wati For Skin: кремы Micro Spicule и Volufroshot', 'Wati For Skin: маски в упаковках по десять', 'Dr.Papirub: очищение и тонер в разных объёмах', 'Dr.Papirub: лосьон, крем и уход вокруг глаз', 'Dr.Papirub: знакомство с Silk Ampoule'],
    intros: [
      "В Wati For Skin мы объединяем в серии Micro Spicule 100 двенадцать эссенций по 30 мл. Одинаковый объём позволяет сравнивать варианты внутри одной категории. Ниже мы показываем весь ряд с точными названиями, чтобы при выборе можно было различить каждую позицию, а не ориентироваться только на общий вид флакона.",
      "В нашем каталоге Wati For Skin есть две группы кремов по 50 мл: Micro Spicule и Volufroshot, по шесть позиций в каждой. Мы разделяем их по названию серии. Общий объём упаковки не делает эти продукты взаимозаменяемыми и сам по себе не говорит о текстуре или составе.",
      "В Wati For Skin мы предлагаем десять позиций масок с обозначением упаковки 27g*10ea. Среди них есть названия Micro Spicule 100, Exosome, Volufroshot и Skin Booster. Здесь мы собрали именно эти маски; гидрогелевые маски другого формата относятся к отдельной части нашего каталога.",
      "В Dr.Papirub мы предлагаем слабокислую очищающую пенку Mild Acidic Rice Ceramide Cleansing Foam объёмом 150 мл с рисовым экстрактом и церамидами. После очищения используйте наш увлажняющий тонер Hyaluronic Acid Ceramide Dewy Toner объёмом 500 мл с гиалуроновой кислотой и церамидами.",
      "Для ухода за состоянием кожи в Dr.Papirub мы предлагаем Vita PDRN Exosome All-in-One Lotion объёмом 150 мл с витаминами, PDRN и комплексом экзосом. Collagen PDRN Cream объёмом 50 мл предназначен для ухода за упругостью кожи, а PDRN NMN Eye Cream объёмом 30 мл — для кожи вокруг глаз.",
      "В Dr.Papirub мы предлагаем PDRN Exosome Silk Ampoule объёмом 50 мл. Наша ампула сочетает PDRN, экзосомы и растворяющиеся нити для ухода за кожей. Наносите её перед кремом."
],
    notes: [
      "Слова Tea Tree, Propolis, Collagen и другие обозначения помогают найти нужное название в нашей серии. Они не заменяют полный перечень ингредиентов. Число 100 мы сохраняем как часть названия; из него нельзя выводить концентрацию, число спикул или частоту применения. Сравнивая варианты, сверяйте название целиком и инструкцию на конкретной упаковке.",
      "Сравнение наших кремов удобно начинать с серии, затем переходить к полному названию. Например, Hyaluronic Squalane Micro Spicule Cream и Panthenol Ceramide Volufroshot Cream принадлежат разным группам при одинаковом объёме. Названия не устанавливают концентрации компонентов. Последовательность нанесения и сочетание с другими средствами следует сверять с маркировкой выбранного продукта.",
      "В обозначении наших упаковок 27g*10ea отдельно указаны масса и количество. При сравнении масок полезно сохранять обе части обозначения вместе с полным названием. Слова Essence, Serum и Ampoule в названии не задают длительность процедуры. Время нанесения, способ снятия и ограничения нужно читать на упаковке конкретной маски.",
      "Небольшое количество нашей пенки вспеньте и распределите мягкими массирующими движениями, затем смойте тёплой водой. После умывания нанесите тонер на всё лицо и мягко распределите до впитывания.",
      "Наш лосьон и крем равномерно распределяют по лицу. Крем для кожи вокруг глаз наносят отдельно небольшим количеством и мягко вбивают похлопывающими движениями. Это разные форматы ухода со своим участком нанесения.",
      "Небольшое количество нашей ампулы нанесите на кожу перед кремом. Мы используем обозначение «растворяющиеся нити» для особенности формулы; это косметическое средство для наружного ухода."
], selection: 'Позиции нашего каталога', reading: 'Что учитывать при выборе'
  },
  en: {
    titles: ['Wati For Skin: the Micro Spicule 100 essence range', 'Wati For Skin: Micro Spicule and Volufroshot creams', 'Wati For Skin: masks in ten-piece packs', 'Dr.Papirub: cleansing foam and toner formats', 'Dr.Papirub: lotion, cream and eye care', 'Dr.Papirub: an introduction to Silk Ampoule'],
    intros: [
      "At Wati For Skin, we bring together twelve 30 ml essences in our Micro Spicule 100 range. Their shared pack size makes it easier to compare variants within the same category. Below, we list the complete range by its exact product names so you can distinguish each item rather than rely on the appearance of its bottle.",
      "Our Wati For Skin catalogue includes two groups of 50 ml creams: Micro Spicule and Volufroshot, with six products in each. We distinguish them by their range names. Having the same pack size does not make the products interchangeable or establish their texture or composition.",
      "At Wati For Skin, we offer ten mask products with the pack designation 27g*10ea. Their names include Micro Spicule 100, Exosome, Volufroshot and Skin Booster. We bring these masks together here; hydrogel masks in a different pack format belong to a separate part of our catalogue.",
      "At Dr.Papirub, we offer Mild Acidic Rice Ceramide Cleansing Foam in 150 ml with rice extract and ceramides. After cleansing, use our Hyaluronic Acid Ceramide Dewy Toner in 500 ml, a moisturising toner with hyaluronic acid and ceramides.",
      "Our Dr.Papirub range includes Vita PDRN Exosome All-in-One Lotion in 150 ml with vitamins, PDRN and an exosome complex for skin condition care. Collagen PDRN Cream in 50 ml cares for skin elasticity, while PDRN NMN Eye Cream in 30 ml cares for the eye area.",
      "At Dr.Papirub, we offer PDRN Exosome Silk Ampoule in 50 ml. Our ampoule combines PDRN, exosomes and dissolving threads for skincare. Apply it before your cream."
], notes: [
      "Tea Tree, Propolis, Collagen and other terms help identify individual names in our range. They do not replace a complete ingredient list. We retain 100 as part of the name; it does not establish a concentration, spicule count or application frequency. When comparing variants, check the complete name and the instructions on the specific pack.",
      "To compare our creams, start with the range and then the full product name. Hyaluronic Squalane Micro Spicule Cream and Panthenol Ceramide Volufroshot Cream, for example, belong to different groups despite having the same pack size. Their names do not establish ingredient concentrations. Check application order and combinations with other products against the selected product’s label.",
      "The designation 27g*10ea on our packs identifies mass and quantity separately. Keep both parts alongside the full name when comparing masks. Essence, Serum and Ampoule in a product name do not specify a treatment duration. Read the particular mask’s packaging for application time, removal method and restrictions.",
      "Lather a small amount of our foam, gently massage the face and rinse with lukewarm water. After cleansing, apply the toner evenly over the face with gentle movements until absorbed.",
      "Apply our lotion and face cream evenly over the face. Use a small amount of eye cream separately around the eyes and gently pat to absorb. Each format has its own application area.",
      "Apply a small amount of our ampoule to the skin before your cream. Dissolving threads describe a feature of the formula; this is a cosmetic product for topical skincare."
], selection: 'Products in our catalogue', reading: 'What to consider when choosing'
  },
  ko: {
    titles: ['Wati For Skin: Micro Spicule 100 에센스 구성', 'Wati For Skin: Micro Spicule과 Volufroshot 크림', 'Wati For Skin: 10매 구성 마스크', 'Dr.Papirub: 클렌징 폼과 토너의 용량', 'Dr.Papirub: 로션, 크림, 아이 케어', 'Dr.Papirub: Silk Ampoule 소개'],
    intros: [
      "저희 Wati For Skin의 Micro Spicule 100 시리즈는 각 30ml인 에센스 12종으로 구성됩니다. 같은 용량의 제품을 한 범주 안에서 비교할 수 있습니다. 용기 모양만 보고 고르지 않도록 아래에 전체 제품명을 안내합니다.",
      "저희 Wati For Skin 카탈로그에는 각 50ml인 Micro Spicule 크림 6종과 Volufroshot 크림 6종이 있습니다. 시리즈명으로 두 그룹을 구분합니다. 용량이 같다고 해서 서로 대체할 수 있거나 제형과 성분이 같다는 뜻은 아닙니다.",
      "저희 Wati For Skin은 27g*10ea로 표기된 마스크 10종을 소개합니다. 제품명에는 Micro Spicule 100, Exosome, Volufroshot, Skin Booster 등이 사용됩니다. 이 글에서는 해당 제품만 모았으며, 다른 포장 규격의 하이드로겔 마스크는 별도 범주입니다.",
      "Dr.Papirub에서는 쌀 추출물과 세라마이드를 담은 Mild Acidic Rice Ceramide Cleansing Foam 150ml를 선보입니다. 세안 후에는 히알루론산과 세라마이드를 함유한 저희 보습 토너 Hyaluronic Acid Ceramide Dewy Toner 500ml를 사용합니다.",
      "저희 Dr.Papirub의 Vita PDRN Exosome All-in-One Lotion 150ml는 비타민, PDRN, 엑소좀 복합체로 피부 컨디션을 케어합니다. Collagen PDRN Cream 50ml는 피부 탄력 케어를, PDRN NMN Eye Cream 30ml는 눈가 피부 케어를 위한 제품입니다.",
      "Dr.Papirub에서는 PDRN Exosome Silk Ampoule 50ml를 선보입니다. 저희 앰플은 PDRN과 엑소좀, 녹는 실을 담은 스킨케어 제품입니다. 크림을 바르기 전에 사용합니다."
],
    notes: [
      "Tea Tree, Propolis, Collagen 등의 표기는 저희 시리즈에서 제품을 구분하는 데 도움이 되지만 전성분을 대신하지는 않습니다. 100은 제품명의 일부이며 농도, 스피큘 수량 또는 사용 빈도로 해석하지 않습니다. 제품을 비교할 때는 전체 이름과 해당 포장의 사용법을 확인해 주십시오.",
      "저희 크림을 비교할 때는 시리즈와 전체 제품명을 차례로 살펴보십시오. Hyaluronic Squalane Micro Spicule Cream과 Panthenol Ceramide Volufroshot Cream은 용량은 같지만 다른 그룹에 속합니다. 명칭으로 성분 농도를 알 수는 없습니다. 사용 순서와 다른 제품과의 병용은 선택한 제품의 표시사항을 확인해 주십시오.",
      "저희 포장의 27g*10ea는 중량과 수량을 구분한 표기입니다. 마스크 비교 시 전체 제품명과 함께 두 정보를 모두 확인해 주십시오. 제품명의 Essence, Serum, Ampoule은 사용 시간을 뜻하지 않습니다. 부착 시간, 제거 방법과 주의사항은 해당 마스크 포장에서 확인해 주십시오.",
      "저희 클렌징 폼 적당량으로 거품을 내고 얼굴을 부드럽게 마사지한 뒤 미온수로 헹굽니다. 세안 후 토너를 얼굴 전체에 고르게 펴 바르고 부드럽게 흡수시켜 줍니다.",
      "저희 로션과 페이스 크림은 얼굴 전체에 고르게 펴 바릅니다. 아이크림은 눈가에 적당량을 덜어 가볍게 두드리며 흡수시켜 줍니다. 제품마다 사용하는 부위가 다릅니다.",
      "저희 앰플 적당량을 크림 사용 전에 피부에 바릅니다. 녹는 실은 제형의 특징을 설명하는 표현이며, 이 제품은 피부에 바르는 화장품입니다."
], selection: '저희 카탈로그의 제품', reading: '선택 시 확인할 사항'
  },
  zh: {
    titles: ['Wati For Skin：Micro Spicule 100精华系列', 'Wati For Skin：Micro Spicule与Volufroshot面霜', 'Wati For Skin：十片装面膜', 'Dr.Papirub：洁面泡沫与爽肤水的规格', 'Dr.Papirub：乳液、面霜与眼部护理', 'Dr.Papirub：认识Silk Ampoule'],
    intros: [
      "我们的Wati For Skin Micro Spicule 100系列包含十二款精华，每款30毫升。相同容量便于在同一品类内比较。下方列出完整产品名称，帮助您区分各款，而不是仅凭瓶身外观选择。",
      "我们的Wati For Skin目录有两组50毫升面霜：Micro Spicule和Volufroshot，每组六款。我们通过系列名称加以区分。包装容量相同，并不意味着产品可以互相替代，也不能据此判断质地或配方。",
      "我们的Wati For Skin有十款标注为27g*10ea的面膜，名称涉及Micro Spicule 100、Exosome、Volufroshot和Skin Booster。这里仅汇集这些产品；其他包装规格的水凝胶面膜属于目录的另一部分。",
      "在Dr.Papirub，我们提供150毫升的Mild Acidic Rice Ceramide Cleansing Foam弱酸性洁面泡沫，含有大米提取物和神经酰胺。洁面后可使用我们的Hyaluronic Acid Ceramide Dewy Toner保湿爽肤水，容量为500毫升，含有透明质酸和神经酰胺。",
      "我们的Dr.Papirub系列包括150毫升的Vita PDRN Exosome All-in-One Lotion，含有维生素、PDRN和外泌体复合物，用于肌肤状态护理。50毫升的Collagen PDRN Cream用于肌肤弹性护理，30毫升的PDRN NMN Eye Cream用于眼周护理。",
      "在Dr.Papirub，我们提供50毫升的PDRN Exosome Silk Ampoule。我们的安瓶结合PDRN、外泌体和可溶解丝线，用于日常护肤。请在面霜前使用。"
],
    notes: [
      "Tea Tree、Propolis、Collagen等词有助于辨认我们的不同产品，但不能代替完整成分表。我们保留名称中的100，不将其解释为浓度、微针数量或使用频率。比较时请核对完整名称及具体包装上的使用说明。",
      "比较我们的面霜时，可先看系列，再核对完整名称。例如Hyaluronic Squalane Micro Spicule Cream与Panthenol Ceramide Volufroshot Cream容量相同，但属于不同组别。名称不能说明成分浓度。涂抹顺序及与其他产品的搭配应以所选产品标签为准。",
      "我们的27g*10ea标识分别说明重量和数量。比较面膜时，应将两项信息与完整名称一同保留。名称中的Essence、Serum和Ampoule不规定敷用时长。使用时间、取下方式和注意事项请查看具体面膜的包装。",
      "取少量我们的洁面泡沫揉出泡沫，轻柔按摩面部，再用温水洗净。洁面后将爽肤水均匀涂于全脸，轻柔涂抹至吸收。",
      "将我们的乳液和面霜均匀涂于全脸。眼霜则单独取少量涂于眼周，轻拍至吸收。不同产品各有适用的涂抹部位。",
      "在面霜前，取少量我们的安瓶涂于肌肤。可溶解丝线描述的是配方的一项特点；本品是用于肌肤外部护理的化妆品。"
], selection: '我们目录中的产品', reading: '选择时应关注什么'
  },
  ja: {
    titles: ['Wati For Skin：Micro Spicule 100のエッセンス', 'Wati For Skin：Micro SpiculeとVolufroshotのクリーム', 'Wati For Skin：10枚入りマスク', 'Dr.Papirub：洗顔フォームとトナーの容量', 'Dr.Papirub：ローション、クリーム、アイケア', 'Dr.Papirub：Silk Ampouleのご紹介'],
    intros: [
      "私たちWati For SkinのMicro Spicule 100シリーズは、各30mlのエッセンス12種で構成されています。同じ容量なので、同じカテゴリー内で比較できます。容器の見た目だけで選ばずに済むよう、以下に全製品の正式名称をご紹介します。",
      "私たちWati For Skinのカタログには、Micro SpiculeとVolufroshotという2つのクリーム群があります。各群6製品、いずれも50mlです。シリーズ名で区別しており、容量が同じでも代用できることや、使用感・成分が同じことを意味しません。",
      "私たちWati For Skinでは、27g*10eaと表示されたマスク10製品をご紹介しています。名称にはMicro Spicule 100、Exosome、Volufroshot、Skin Boosterがあります。ここではこれらをまとめています。別の包装規格のハイドロゲルマスクは、カタログの別カテゴリーです。",
      "Dr.Papirubでは、コメエキスとセラミドを配合した弱酸性洗顔フォームMild Acidic Rice Ceramide Cleansing Foam（150 ml）をご用意しています。洗顔後には、ヒアルロン酸とセラミドを配合した私たちの保湿トナーHyaluronic Acid Ceramide Dewy Toner（500 ml）を使ってください。",
      "私たちのDr.Papirubシリーズには、ビタミン、PDRN、エクソソーム複合体で肌のコンディションをケアするVita PDRN Exosome All-in-One Lotion（150 ml）があります。Collagen PDRN Cream（50 ml）は肌のハリのケアに、PDRN NMN Eye Cream（30 ml）は目元のケアに使います。",
      "Dr.Papirubでは、PDRN Exosome Silk Ampoule（50 ml）をご用意しています。私たちのアンプルはPDRN、エクソソーム、溶ける糸を組み合わせたスキンケア製品です。クリームの前に使ってください。"
],
    notes: [
      "Tea Tree、Propolis、Collagenなどは私たちのシリーズの製品を見分ける手がかりですが、全成分表示の代わりにはなりません。100も製品名の一部であり、濃度、スピキュール数、使用頻度を示すとは解釈しません。比較時には正式名称と各製品の使用方法をご確認ください。",
      "私たちのクリームは、シリーズ名、正式名称の順に比較すると区別できます。例えばHyaluronic Squalane Micro Spicule CreamとPanthenol Ceramide Volufroshot Creamは同容量ですが別の群に属します。名称から成分濃度は分かりません。使用順序や他の製品との併用は、選んだ製品の表示をご確認ください。",
      "私たちの包装の27g*10eaは重量と数量を分けた表示です。比較する際は正式名称とともに両方をご確認ください。製品名のEssence、Serum、Ampouleは使用時間を規定しません。使用時間、取り外し方、注意事項は各マスクの包装をご確認ください。",
      "私たちの洗顔フォームを少量泡立て、顔をやさしくマッサージした後、ぬるま湯で洗い流してください。洗顔後はトナーを顔全体に均一に広げ、やさしくなじませてください。",
      "私たちのローションとフェイスクリームは顔全体に均一になじませてください。アイクリームは別に少量を目元に塗り、軽くたたくようになじませます。製品ごとに使う部位が異なります。",
      "私たちのアンプルを少量、クリームの前に肌になじませてください。「溶ける糸」は処方の特徴を表す言葉です。本品は肌に塗って使う化粧品です。"
], selection: '私たちのカタログ掲載製品', reading: '選ぶ際の確認点'
  },
  de: {
    titles: ['Wati For Skin: die Essenzen der Reihe Micro Spicule 100', 'Wati For Skin: Cremes von Micro Spicule und Volufroshot', 'Wati For Skin: Masken in Zehnerpackungen', 'Dr.Papirub: Reinigungsschaum und Toner im Vergleich', 'Dr.Papirub: Lotion, Creme und Augenpflege', 'Dr.Papirub: unsere Silk Ampoule im Überblick'],
    intros: [
      "Bei Wati For Skin vereinen wir zwölf Essenzen mit je 30 ml in unserer Reihe Micro Spicule 100. Die gleiche Packungsgröße erleichtert den Vergleich innerhalb einer Kategorie. Unten führen wir die gesamte Reihe mit genauen Produktnamen auf, damit Sie die Varianten unterscheiden können, ohne sich nur am Flakon zu orientieren.",
      "Unser Katalog von Wati For Skin enthält zwei Gruppen von Cremes mit je 50 ml: Micro Spicule und Volufroshot mit jeweils sechs Produkten. Wir unterscheiden sie anhand der Reihennamen. Die gleiche Füllmenge bedeutet weder Austauschbarkeit noch eine gleiche Textur oder Zusammensetzung.",
      "Bei Wati For Skin führen wir zehn Maskenprodukte mit der Packungsangabe 27g*10ea. Zu ihren Namen gehören Micro Spicule 100, Exosome, Volufroshot und Skin Booster. Hier stellen wir diese Masken zusammen; Hydrogelmasken mit anderer Packungsgröße gehören zu einem eigenen Katalogbereich.",
      "Bei Dr.Papirub bieten wir Mild Acidic Rice Ceramide Cleansing Foam mit 150 ml an, einen leicht sauren Reinigungsschaum mit Reisextrakt und Ceramiden. Nach der Reinigung verwenden Sie unseren Hyaluronic Acid Ceramide Dewy Toner mit 500 ml, einen feuchtigkeitsspendenden Toner mit Hyaluronsäure und Ceramiden.",
      "Zu unserem Dr.Papirub-Sortiment gehört die Vita PDRN Exosome All-in-One Lotion mit 150 ml. Sie enthält Vitamine, PDRN und einen Exosomenkomplex zur Hautpflege. Unsere Collagen PDRN Cream mit 50 ml pflegt die Hautelastizität, während unsere PDRN NMN Eye Cream mit 30 ml für die Augenpartie bestimmt ist.",
      "Bei Dr.Papirub bieten wir PDRN Exosome Silk Ampoule mit 50 ml an. Unsere Ampulle kombiniert PDRN, Exosomen und auflösbare Fäden für die Hautpflege. Vor der Creme auftragen."
],
    notes: [
      "Tea Tree, Propolis, Collagen und weitere Begriffe helfen, die Namen in unserer Reihe zu unterscheiden. Sie ersetzen keine vollständige Inhaltsstoffliste. Die Zahl 100 bleibt Teil des Namens; daraus lassen sich weder Konzentration noch Spikelzahl oder Anwendungshäufigkeit ableiten. Vergleichen Sie den vollständigen Namen und die Hinweise auf der jeweiligen Verpackung.",
      "Vergleichen Sie bei unseren Cremes zuerst die Reihe und dann den vollständigen Namen. Hyaluronic Squalane Micro Spicule Cream und Panthenol Ceramide Volufroshot Cream gehören trotz gleicher Füllmenge zu verschiedenen Gruppen. Die Namen nennen keine Inhaltsstoffkonzentrationen. Prüfen Sie Reihenfolge und Kombination mit anderen Produkten anhand der Kennzeichnung des gewählten Produkts.",
      "Die Angabe 27g*10ea auf unseren Packungen nennt Gewicht und Stückzahl getrennt. Behalten Sie beim Vergleich beide Angaben zusammen mit dem vollständigen Namen bei. Essence, Serum und Ampoule im Namen legen keine Anwendungsdauer fest. Anwendung, Abnahme und Einschränkungen entnehmen Sie der Verpackung der jeweiligen Maske.",
      "Eine kleine Menge unseres Reinigungsschaums aufschäumen, das Gesicht sanft massieren und mit lauwarmem Wasser abspülen. Nach der Reinigung den Toner sanft und gleichmäßig auf dem gesamten Gesicht verteilen und einziehen lassen.",
      "Unsere Lotion und Gesichtscreme gleichmäßig auf dem gesamten Gesicht verteilen. Die Augencreme separat in kleiner Menge auf die Augenpartie auftragen und sanft einklopfen. Jedes Produkt hat seinen eigenen Anwendungsbereich.",
      "Eine kleine Menge unserer Ampulle vor der Creme auf die Haut auftragen. Auflösbare Fäden bezeichnen ein Merkmal der Formel; das Produkt ist ein Kosmetikum zur äußeren Hautpflege."
], selection: 'Produkte aus unserem Katalog', reading: 'Worauf Sie bei der Auswahl achten sollten'
  },
  fr: {
    titles: ['Wati For Skin : les essences Micro Spicule 100', 'Wati For Skin : crèmes Micro Spicule et Volufroshot', 'Wati For Skin : les masques par dix', 'Dr.Papirub : mousse nettoyante et lotion tonique', 'Dr.Papirub : lotion, crème et contour des yeux', 'Dr.Papirub : découvrir Silk Ampoule'],
    intros: [
      "Chez Wati For Skin, nous réunissons douze essences de 30 ml dans notre série Micro Spicule 100. Ce volume commun permet de comparer les variantes dans une même catégorie. Nous présentons ci-dessous tous leurs noms exacts pour distinguer chaque référence sans se fier uniquement au flacon.",
      "Notre catalogue Wati For Skin comprend deux groupes de crèmes de 50 ml : Micro Spicule et Volufroshot, avec six références chacun. Nous les distinguons par leur nom de série. Un même volume ne signifie ni que les produits sont interchangeables, ni que leur texture ou leur composition sont identiques.",
      "Chez Wati For Skin, nous présentons dix références de masques portant la mention 27g*10ea. Leurs noms comprennent Micro Spicule 100, Exosome, Volufroshot et Skin Booster. Nous réunissons ici ces masques ; les masques hydrogel d’un autre conditionnement constituent une catégorie distincte de notre catalogue.",
      "Chez Dr.Papirub, nous proposons Mild Acidic Rice Ceramide Cleansing Foam en 150 ml, une mousse nettoyante légèrement acide à l'extrait de riz et aux céramides. Après le nettoyage, utilisez notre Hyaluronic Acid Ceramide Dewy Toner en 500 ml, un tonique hydratant à l'acide hyaluronique et aux céramides.",
      "Notre gamme Dr.Papirub comprend Vita PDRN Exosome All-in-One Lotion en 150 ml, aux vitamines, au PDRN et à un complexe d'exosomes pour le soin de la peau. Notre Collagen PDRN Cream en 50 ml prend soin de l'élasticité cutanée, tandis que notre PDRN NMN Eye Cream en 30 ml est destinée au contour des yeux.",
      "Chez Dr.Papirub, nous proposons PDRN Exosome Silk Ampoule en 50 ml. Notre ampoule associe PDRN, exosomes et fils solubles pour le soin de la peau. Appliquer avant la crème."
],
    notes: [
      "Tea Tree, Propolis, Collagen et les autres termes permettent de repérer les noms de notre série. Ils ne remplacent pas une liste complète d’ingrédients. Nous conservons 100 comme élément du nom, sans en déduire une concentration, un nombre de spicules ou une fréquence d’utilisation. Comparez le nom complet et les instructions du conditionnement concerné.",
      "Pour comparer nos crèmes, commencez par la série, puis par le nom complet. Hyaluronic Squalane Micro Spicule Cream et Panthenol Ceramide Volufroshot Cream appartiennent à deux groupes malgré leur volume identique. Les noms ne précisent pas les concentrations. Vérifiez l’ordre d’application et les associations avec d’autres produits sur l’étiquetage de la référence choisie.",
      "La mention 27g*10ea de nos conditionnements distingue la masse du nombre d’unités. Conservez ces deux informations avec le nom complet pour comparer les masques. Essence, Serum et Ampoule dans un nom ne fixent pas une durée de pose. Consultez l’emballage du masque pour la durée, le retrait et les restrictions.",
      "Faire mousser une petite quantité de notre mousse nettoyante, masser délicatement le visage, puis rincer à l'eau tiède. Après le nettoyage, répartir le tonique délicatement et uniformément sur l'ensemble du visage jusqu'à absorption.",
      "Répartir notre lotion et notre crème visage uniformément sur l'ensemble du visage. Appliquer séparément une petite quantité de crème contour des yeux et tapoter délicatement pour faire pénétrer. Chaque produit a sa propre zone d'application.",
      "Appliquer une petite quantité de notre ampoule sur la peau avant la crème. Les fils solubles désignent une caractéristique de la formule ; il s'agit d'un cosmétique pour le soin externe de la peau."
], selection: 'Les références de notre catalogue', reading: 'Les points à examiner avant de choisir'
  },
  it: {
    titles: ['Wati For Skin: le essenze Micro Spicule 100', 'Wati For Skin: creme Micro Spicule e Volufroshot', 'Wati For Skin: maschere in confezioni da dieci', 'Dr.Papirub: detergente in schiuma e tonico', 'Dr.Papirub: lozione, crema e contorno occhi', 'Dr.Papirub: conoscere Silk Ampoule'],
    intros: [
      "In Wati For Skin riuniamo dodici essenze da 30 ml nella serie Micro Spicule 100. Il formato comune permette di confrontare le varianti nella stessa categoria. Di seguito riportiamo tutti i nomi esatti per distinguere ogni referenza senza basarsi soltanto sull’aspetto del flacone.",
      "Il nostro catalogo Wati For Skin comprende due gruppi di creme da 50 ml: Micro Spicule e Volufroshot, ciascuno con sei referenze. Li distinguiamo attraverso il nome della serie. Lo stesso volume non rende i prodotti intercambiabili e non ne stabilisce consistenza o composizione.",
      "In Wati For Skin presentiamo dieci maschere con l’indicazione 27g*10ea. I loro nomi comprendono Micro Spicule 100, Exosome, Volufroshot e Skin Booster. Qui riuniamo queste referenze; le maschere in idrogel con confezionamento diverso appartengono a un’altra categoria del nostro catalogo.",
      "Da Dr.Papirub proponiamo Mild Acidic Rice Ceramide Cleansing Foam da 150 ml, una schiuma detergente leggermente acida con estratto di riso e ceramidi. Dopo la detersione, usare il nostro Hyaluronic Acid Ceramide Dewy Toner da 500 ml, un tonico idratante con acido ialuronico e ceramidi.",
      "La nostra gamma Dr.Papirub comprende Vita PDRN Exosome All-in-One Lotion da 150 ml con vitamine, PDRN e un complesso di esosomi per la cura delle condizioni della pelle. Collagen PDRN Cream da 50 ml si prende cura dell’elasticità cutanea, mentre PDRN NMN Eye Cream da 30 ml è dedicata al contorno occhi.",
      "Da Dr.Papirub proponiamo PDRN Exosome Silk Ampoule da 50 ml. La nostra ampolla combina PDRN, esosomi e fili dissolvibili per la cura della pelle. Applicare prima della crema."
],
    notes: [
      "Tea Tree, Propolis, Collagen e gli altri termini aiutano a individuare i nomi nella nostra serie. Non sostituiscono l’elenco completo degli ingredienti. Manteniamo 100 come parte del nome, senza dedurne concentrazione, numero di spicole o frequenza d’uso. Confrontate il nome completo e le istruzioni sulla confezione specifica.",
      "Per confrontare le nostre creme, partite dalla serie e poi dal nome completo. Hyaluronic Squalane Micro Spicule Cream e Panthenol Ceramide Volufroshot Cream appartengono a gruppi diversi pur avendo lo stesso volume. I nomi non indicano le concentrazioni. Verificate ordine di applicazione e abbinamenti con altri prodotti sull’etichetta della referenza scelta.",
      "L’indicazione 27g*10ea sulle nostre confezioni distingue peso e quantità. Conservate entrambe le informazioni insieme al nome completo nel confronto fra maschere. Essence, Serum e Ampoule nel nome non stabiliscono la durata di posa. Tempi, rimozione e limitazioni vanno letti sulla confezione della maschera specifica.",
      "Far schiumare una piccola quantità della nostra schiuma detergente, massaggiare delicatamente il viso e risciacquare con acqua tiepida. Dopo la detersione, applicare il tonico uniformemente su tutto il viso con movimenti delicati fino ad assorbimento.",
      "Applicare la nostra lozione e la crema viso uniformemente su tutto il viso. Usare separatamente una piccola quantità di crema contorno occhi e picchiettare delicatamente fino ad assorbimento. Ogni prodotto ha la propria zona di applicazione.",
      "Applicare una piccola quantità della nostra ampolla sulla pelle prima della crema. I fili dissolvibili descrivono una caratteristica della formula; si tratta di un cosmetico per la cura esterna della pelle."
], selection: 'Le referenze del nostro catalogo', reading: 'Cosa considerare nella scelta'
  },
  es: {
    titles: ['Wati For Skin: las esencias Micro Spicule 100', 'Wati For Skin: cremas Micro Spicule y Volufroshot', 'Wati For Skin: mascarillas en paquetes de diez', 'Dr.Papirub: espuma limpiadora y tónico', 'Dr.Papirub: loción, crema y contorno de ojos', 'Dr.Papirub: conocer Silk Ampoule'],
    intros: [
      "En Wati For Skin reunimos doce esencias de 30 ml en nuestra serie Micro Spicule 100. El mismo volumen permite comparar variantes dentro de una categoría. A continuación presentamos todos los nombres exactos para distinguir cada referencia sin depender solo del aspecto del envase.",
      "Nuestro catálogo Wati For Skin incluye dos grupos de cremas de 50 ml: Micro Spicule y Volufroshot, con seis referencias cada uno. Los distinguimos por el nombre de la serie. Compartir volumen no hace que los productos sean intercambiables ni establece su textura o composición.",
      "En Wati For Skin presentamos diez mascarillas con la indicación 27g*10ea. Sus nombres incluyen Micro Spicule 100, Exosome, Volufroshot y Skin Booster. Aquí reunimos estas referencias; las mascarillas de hidrogel con otro formato de envase pertenecen a una categoría distinta de nuestro catálogo.",
      "En Dr.Papirub ofrecemos Mild Acidic Rice Ceramide Cleansing Foam de 150 ml, una espuma limpiadora ligeramente ácida con extracto de arroz y ceramidas. Después de la limpieza, utilice nuestro Hyaluronic Acid Ceramide Dewy Toner de 500 ml, un tónico hidratante con ácido hialurónico y ceramidas.",
      "Nuestra gama Dr.Papirub incluye Vita PDRN Exosome All-in-One Lotion de 150 ml, con vitaminas, PDRN y un complejo de exosomas para el cuidado de la piel. Nuestra Collagen PDRN Cream de 50 ml cuida la elasticidad de la piel, mientras que nuestra PDRN NMN Eye Cream de 30 ml está destinada al contorno de ojos.",
      "En Dr.Papirub ofrecemos PDRN Exosome Silk Ampoule de 50 ml. Nuestra ampolla combina PDRN, exosomas e hilos solubles para el cuidado de la piel. Aplicar antes de la crema."
],
    notes: [
      "Tea Tree, Propolis, Collagen y otros términos ayudan a identificar nombres en nuestra serie. No sustituyen la lista completa de ingredientes. Conservamos 100 como parte del nombre, sin deducir concentración, número de espículas o frecuencia de uso. Al comparar, revise el nombre completo y las instrucciones del envase concreto.",
      "Para comparar nuestras cremas, empiece por la serie y después por el nombre completo. Hyaluronic Squalane Micro Spicule Cream y Panthenol Ceramide Volufroshot Cream pertenecen a grupos distintos pese a compartir volumen. Los nombres no indican concentraciones. Consulte el orden de aplicación y las combinaciones con otros productos en el etiquetado de la referencia elegida.",
      "La indicación 27g*10ea de nuestros envases distingue masa y cantidad. Conserve ambos datos junto al nombre completo al comparar mascarillas. Essence, Serum y Ampoule en el nombre no fijan un tiempo de uso. Consulte el envase de la mascarilla para conocer el tiempo, la retirada y las restricciones.",
      "Formar espuma con una pequeña cantidad de nuestra espuma limpiadora, masajear suavemente el rostro y aclarar con agua tibia. Después de la limpieza, extender el tónico suavemente y de manera uniforme por todo el rostro hasta su absorción.",
      "Extender nuestra loción y nuestra crema facial de manera uniforme por todo el rostro. Aplicar por separado una pequeña cantidad de crema para el contorno de ojos con suaves toques. Cada producto tiene su propia zona de aplicación.",
      "Aplicar una pequeña cantidad de nuestra ampolla sobre la piel antes de la crema. Los hilos solubles describen una característica de la fórmula; se trata de un cosmético para el cuidado externo de la piel."
], selection: 'Productos de nuestro catálogo', reading: 'Qué considerar al elegir'
  },
  pt: {
    titles: ['Wati For Skin: as essências Micro Spicule 100', 'Wati For Skin: cremes Micro Spicule e Volufroshot', 'Wati For Skin: máscaras em embalagens de dez', 'Dr.Papirub: espuma de limpeza e tónico', 'Dr.Papirub: loção, creme e contorno dos olhos', 'Dr.Papirub: conhecer Silk Ampoule'],
    intros: [
      "Na Wati For Skin reunimos doze essências de 30 ml na nossa série Micro Spicule 100. O volume comum permite comparar variantes dentro da mesma categoria. Abaixo apresentamos todos os nomes exatos para distinguir cada referência sem depender apenas do aspeto do frasco.",
      "O nosso catálogo Wati For Skin inclui dois grupos de cremes de 50 ml: Micro Spicule e Volufroshot, com seis referências em cada um. Distinguimos os grupos pelo nome da série. O mesmo volume não torna os produtos intercambiáveis nem determina a textura ou a composição.",
      "Na Wati For Skin apresentamos dez máscaras com a indicação 27g*10ea. Os seus nomes incluem Micro Spicule 100, Exosome, Volufroshot e Skin Booster. Reunimos aqui estas referências; as máscaras de hidrogel com outro formato de embalagem pertencem a uma categoria distinta do nosso catálogo.",
      "Na Dr.Papirub, oferecemos Mild Acidic Rice Ceramide Cleansing Foam de 150 ml, uma espuma de limpeza ligeiramente ácida com extrato de arroz e ceramidas. Após a limpeza, use nosso Hyaluronic Acid Ceramide Dewy Toner de 500 ml, um tônico hidratante com ácido hialurônico e ceramidas.",
      "Nossa linha Dr.Papirub inclui Vita PDRN Exosome All-in-One Lotion de 150 ml, com vitaminas, PDRN e um complexo de exossomos para o cuidado da pele. Nosso Collagen PDRN Cream de 50 ml cuida da elasticidade da pele, enquanto nosso PDRN NMN Eye Cream de 30 ml se destina ao contorno dos olhos.",
      "Na Dr.Papirub, oferecemos PDRN Exosome Silk Ampoule de 50 ml. Nossa ampola combina PDRN, exossomos e fios solúveis para o cuidado da pele. Aplicar antes do creme."
],
    notes: [
      "Tea Tree, Propolis, Collagen e outros termos ajudam a identificar os nomes da nossa série. Não substituem a lista completa de ingredientes. Mantemos 100 como parte do nome, sem deduzir concentração, número de espículas ou frequência de uso. Compare o nome completo e as instruções da embalagem específica.",
      "Para comparar os nossos cremes, comece pela série e depois pelo nome completo. Hyaluronic Squalane Micro Spicule Cream e Panthenol Ceramide Volufroshot Cream pertencem a grupos diferentes apesar do mesmo volume. Os nomes não indicam concentrações. Verifique a ordem de aplicação e as combinações com outros produtos no rótulo da referência escolhida.",
      "A indicação 27g*10ea das nossas embalagens distingue massa e quantidade. Ao comparar máscaras, mantenha ambos os dados com o nome completo. Essence, Serum e Ampoule no nome não determinam o tempo de utilização. Consulte a embalagem da máscara para o tempo, a remoção e as restrições.",
      "Fazer espuma com uma pequena quantidade da nossa espuma de limpeza, massagear suavemente o rosto e enxaguar com água morna. Após a limpeza, espalhar o tônico suavemente e de forma uniforme em todo o rosto até a absorção.",
      "Espalhar nossa loção e nosso creme facial uniformemente em todo o rosto. Aplicar separadamente uma pequena quantidade do creme de contorno dos olhos com leves toques. Cada produto tem a sua própria zona de aplicação.",
      "Aplicar uma pequena quantidade da nossa ampola na pele antes do creme. Os fios solúveis descrevem uma característica da fórmula; trata-se de um cosmético para o cuidado externo da pele."
], selection: 'Produtos do nosso catálogo', reading: 'O que considerar ao escolher'
  },
  tr: {
    titles: ['Wati For Skin: Micro Spicule 100 esans serisi', 'Wati For Skin: Micro Spicule ve Volufroshot kremler', 'Wati For Skin: onlu paketlerde maskeler', 'Dr.Papirub: temizleme köpüğü ve tonik boyutları', 'Dr.Papirub: losyon, krem ve göz çevresi bakımı', 'Dr.Papirub: Silk Ampoule ile tanışın'],
    intros: [
      "Wati For Skin olarak Micro Spicule 100 serimizde her biri 30 ml olan on iki esansı bir araya getiriyoruz. Aynı ambalaj boyutu, tek kategorideki seçenekleri karşılaştırmayı kolaylaştırır. Yalnızca şişenin görünümüne göre seçim yapmamanız için aşağıda tüm ürünlerin tam adlarını veriyoruz.",
      "Wati For Skin kataloğumuzda her biri 50 ml olan iki krem grubu bulunur: Micro Spicule ve Volufroshot. Her grupta altı ürün vardır. Grupları seri adlarıyla ayırıyoruz. Aynı hacim, ürünlerin birbirinin yerine kullanılabileceğini veya doku ve içeriklerinin aynı olduğunu göstermez.",
      "Wati For Skin olarak 27g*10ea ambalaj tanımlı on maske ürününü sunuyoruz. Adlarında Micro Spicule 100, Exosome, Volufroshot ve Skin Booster yer alır. Burada bu maskeleri topluyoruz; farklı ambalaj biçimindeki hidrojel maskeler kataloğumuzun başka bir grubudur.",
      "Dr.Papirub olarak pirinç özü ve seramidler içeren, hafif asidik Mild Acidic Rice Ceramide Cleansing Foam temizleme köpüğümüzü 150 ml olarak sunuyoruz. Temizlikten sonra hyalüronik asit ve seramidler içeren 500 ml Hyaluronic Acid Ceramide Dewy Toner nemlendirici toniğimizi kullanın.",
      "Dr.Papirub ürünlerimiz arasında cilt bakımı için vitamin, PDRN ve eksozom kompleksi içeren 150 ml Vita PDRN Exosome All-in-One Lotion bulunur. 50 ml Collagen PDRN Cream kremimiz cildin elastikiyetinin bakımı için, 30 ml PDRN NMN Eye Cream göz kremimiz ise göz çevresi için kullanılır.",
      "Dr.Papirub olarak PDRN Exosome Silk Ampoule ürünümüzü 50 ml olarak sunuyoruz. Ampulümüz cilt bakımı için PDRN, eksozom ve çözünebilen iplikleri bir araya getirir. Kremden önce uygulayın."
],
    notes: [
      "Tea Tree, Propolis, Collagen ve diğer terimler serimizdeki adları ayırt etmeye yardımcı olur. Tam içerik listesinin yerini tutmazlar. 100 ifadesini adın parçası olarak koruyoruz; bundan konsantrasyon, spikül sayısı veya kullanım sıklığı çıkarılmaz. Karşılaştırırken tam adı ve ilgili ambalajdaki talimatları inceleyin.",
      "Kremlerimizi karşılaştırırken önce seriye, ardından tam ürün adına bakın. Hyaluronic Squalane Micro Spicule Cream ve Panthenol Ceramide Volufroshot Cream aynı hacme rağmen farklı gruplardadır. Adlar bileşen konsantrasyonlarını açıklamaz. Uygulama sırası ve başka ürünlerle birlikte kullanım için seçtiğiniz ürünün etiketini inceleyin.",
      "Ambalajlarımızdaki 27g*10ea ifadesi ağırlığı ve adedi ayrı ayrı belirtir. Maskeleri karşılaştırırken iki bilgiyi de tam adla birlikte değerlendirin. Ürün adındaki Essence, Serum ve Ampoule uygulama süresini belirlemez. Süre, çıkarma yöntemi ve kısıtlamalar için ilgili maskenin ambalajını okuyun.",
      "Temizleme köpüğümüzden az miktarda alıp köpürtün, yüzünüze nazikçe masaj yapın ve ılık suyla durulayın. Temizlikten sonra toniği yüzün tamamına nazikçe ve eşit şekilde uygulayıp yedirin.",
      "Losyonumuzu ve yüz kremimizi yüzün tamamına eşit şekilde uygulayın. Göz kremimizden ayrıca az miktarda alıp göz çevresine hafif tampon hareketlerle yedirin. Her ürünün uygulama bölgesi farklıdır.",
      "Ampulümüzden az miktarda alıp kremden önce cildinize uygulayın. Çözünebilen iplikler, formülün bir özelliğini tanımlar; bu ürün cilde haricen uygulanan bir kozmetiktir."
], selection: 'Kataloğumuzdaki ürünler', reading: 'Seçim yaparken dikkat edilecekler'
  },
  he: {
    titles: ['Wati For Skin: סדרת התמציות Micro Spicule 100', 'Wati For Skin: קרמים מסדרות Micro Spicule ו־Volufroshot', 'Wati For Skin: מסכות באריזות של עשר יחידות', 'Dr.Papirub: קצף ניקוי וטונר בגדלים שונים', 'Dr.Papirub: תחליב, קרם וטיפוח סביב העיניים', 'Dr.Papirub: היכרות עם Silk Ampoule'],
    intros: [
      "אנו ב־Wati For Skin מרכזים בסדרת Micro Spicule 100 שתים עשרה תמציות, כל אחת בנפח 30 מ״ל. נפח אחיד מאפשר להשוות בין גרסאות באותה קטגוריה. להלן השמות המדויקים של כל המוצרים, כדי להבחין ביניהם ולא להסתמך רק על מראה הבקבוק.",
      "בקטלוג Wati For Skin שלנו שתי קבוצות של קרמים בנפח 50 מ״ל: Micro Spicule ו־Volufroshot, ובכל קבוצה שישה מוצרים. אנו מבדילים ביניהן לפי שם הסדרה. נפח זהה אינו הופך את המוצרים לתחליפים ואינו מעיד על מרקם או הרכב זהים.",
      "אנו ב־Wati For Skin מציגים עשר מסכות בסימון אריזה 27g*10ea. השמות כוללים Micro Spicule 100, Exosome, Volufroshot ו־Skin Booster. כאן אנו מרכזים מסכות אלו; מסכות הידרוג׳ל באריזה אחרת משתייכות לחלק נפרד בקטלוג שלנו.",
      "ב-Dr.Papirub אנו מציעים את Mild Acidic Rice Ceramide Cleansing Foam בנפח 150 מ״ל, קצף ניקוי בעל חומציות עדינה עם תמצית אורז וסרמידים. לאחר הניקוי, השתמשו ב-Hyaluronic Acid Ceramide Dewy Toner שלנו בנפח 500 מ״ל, טונר ללחות עם חומצה היאלורונית וסרמידים.",
      "סדרת Dr.Papirub שלנו כוללת את Vita PDRN Exosome All-in-One Lotion בנפח 150 מ״ל, עם ויטמינים, PDRN וקומפלקס אקסוזומים לטיפוח העור. Collagen PDRN Cream שלנו בנפח 50 מ״ל מיועד לטיפוח גמישות העור, ואילו PDRN NMN Eye Cream שלנו בנפח 30 מ״ל מיועד לאזור העיניים.",
      "ב-Dr.Papirub אנו מציעים את PDRN Exosome Silk Ampoule בנפח 50 מ״ל. האמפולה שלנו משלבת PDRN, אקסוזומים וחוטים מתמוססים לטיפוח העור. יש למרוח לפני הקרם."
],
    notes: [
      "Tea Tree, Propolis, Collagen ומונחים אחרים עוזרים להבחין בין שמות המוצרים בסדרה שלנו. הם אינם מחליפים רשימת רכיבים מלאה. אנו משמרים את 100 כחלק מהשם ולא מסיקים ממנו ריכוז, מספר ספִּיקולות או תדירות שימוש. בהשוואה יש לבדוק את השם המלא ואת ההוראות שעל האריזה המסוימת.",
      "בהשוואת הקרמים שלנו התחילו בסדרה ולאחר מכן בשם המלא. למשל, Hyaluronic Squalane Micro Spicule Cream ו־Panthenol Ceramide Volufroshot Cream שייכים לקבוצות שונות למרות הנפח הזהה. השמות אינם קובעים ריכוזי רכיבים. בדקו סדר מריחה ושילוב עם מוצרים אחרים לפי התווית של המוצר שנבחר.",
      "הסימון 27g*10ea על האריזות שלנו מפריד בין משקל לכמות יחידות. בהשוואת מסכות יש לשמור את שני הנתונים לצד השם המלא. Essence, Serum ו־Ampoule בשם אינם קובעים משך שימוש. בדקו זמן הנחה, הסרה ומגבלות על אריזת המסכה המסוימת.",
      "יש להקציף כמות קטנה מקצף הניקוי שלנו, לעסות בעדינות את הפנים ולשטוף במים פושרים. לאחר הניקוי, יש לפזר את הטונר בעדינות ובאופן אחיד על כל הפנים עד לספיגה.",
      "יש לפזר את התחליב ואת קרם הפנים שלנו באופן אחיד על כל הפנים. את קרם העיניים יש למרוח בנפרד בכמות קטנה בטפיחות עדינות סביב העיניים. לכל מוצר אזור שימוש משלו.",
      "יש למרוח כמות קטנה מהאמפולה שלנו על העור לפני הקרם. חוטים מתמוססים מתארים מאפיין של הפורמולה; זהו מוצר קוסמטי לטיפוח חיצוני של העור."
], selection: 'מוצרים מהקטלוג שלנו', reading: 'מה לבדוק בעת הבחירה'
  },
  hi: {
    titles: ['Wati For Skin: Micro Spicule 100 एसेंस श्रृंखला', 'Wati For Skin: Micro Spicule और Volufroshot क्रीम', 'Wati For Skin: दस मास्क वाले पैक', 'Dr.Papirub: क्लेंज़िंग फ़ोम और टोनर के आकार', 'Dr.Papirub: लोशन, क्रीम और आँखों के आसपास की देखभाल', 'Dr.Papirub: Silk Ampoule का परिचय'],
    intros: [
      "Wati For Skin में हम अपनी Micro Spicule 100 श्रृंखला में 30 मिलीलीटर के बारह एसेंस रखते हैं। समान पैक आकार से एक ही श्रेणी के विकल्पों की तुलना की जा सकती है। नीचे हम सभी उत्पादों के पूरे नाम दे रहे हैं, ताकि आप केवल बोतल की बनावट पर निर्भर हुए बिना प्रत्येक उत्पाद को पहचान सकें।",
      "हमारे Wati For Skin कैटलॉग में 50 मिलीलीटर की क्रीम के दो समूह हैं: Micro Spicule और Volufroshot। दोनों में छह-छह उत्पाद हैं। हम उन्हें श्रृंखला के नाम से अलग करते हैं। समान मात्रा का अर्थ यह नहीं कि उत्पाद एक-दूसरे की जगह इस्तेमाल किए जा सकते हैं या उनकी बनावट और संरचना समान है।",
      "Wati For Skin में हम 27g*10ea पैक संकेत वाले दस मास्क उत्पाद प्रस्तुत करते हैं। इनके नामों में Micro Spicule 100, Exosome, Volufroshot और Skin Booster शामिल हैं। यहाँ हमने इन्हीं उत्पादों को रखा है; दूसरे पैक प्रारूप वाले हाइड्रोजेल मास्क हमारे कैटलॉग की अलग श्रेणी हैं।",
      "Dr.Papirub में हम 150 ml का Mild Acidic Rice Ceramide Cleansing Foam पेश करते हैं। यह चावल के अर्क और सेरामाइड वाला हल्का अम्लीय क्लींज़िंग फ़ोम है। सफ़ाई के बाद हमारा 500 ml का Hyaluronic Acid Ceramide Dewy Toner इस्तेमाल करें, जिसमें नमी के लिए हायलूरोनिक एसिड और सेरामाइड हैं।",
      "हमारी Dr.Papirub श्रेणी में त्वचा की देखभाल के लिए विटामिन, PDRN और एक्सोसोम कॉम्प्लेक्स वाला 150 ml का Vita PDRN Exosome All-in-One Lotion शामिल है। हमारी 50 ml की Collagen PDRN Cream त्वचा की लोच की देखभाल के लिए है, जबकि हमारी 30 ml की PDRN NMN Eye Cream आँखों के आसपास की त्वचा के लिए है।",
      "Dr.Papirub में हम 50 ml का PDRN Exosome Silk Ampoule पेश करते हैं। हमारा ऐम्प्यूल त्वचा की देखभाल के लिए PDRN, एक्सोसोम और घुलने वाले धागों को एक साथ लाता है। इसे क्रीम से पहले लगाएँ।"
],
    notes: [
      "Tea Tree, Propolis, Collagen जैसे शब्द हमारी श्रृंखला में अलग नाम पहचानने में मदद करते हैं। वे पूरी सामग्री सूची की जगह नहीं लेते। हम 100 को नाम के हिस्से के रूप में रखते हैं; उससे सांद्रता, स्पिक्यूल की संख्या या उपयोग की आवृत्ति नहीं निकाली जाती। तुलना करते समय पूरा नाम और संबंधित पैक के निर्देश देखें।",
      "हमारी क्रीम की तुलना पहले श्रृंखला और फिर पूरे नाम से करें। उदाहरण के लिए Hyaluronic Squalane Micro Spicule Cream और Panthenol Ceramide Volufroshot Cream समान मात्रा के बावजूद अलग समूहों में हैं। नाम सामग्री की सांद्रता नहीं बताते। लगाने का क्रम और अन्य उत्पादों के साथ उपयोग चुने हुए उत्पाद के लेबल से जाँचें।",
      "हमारे पैक पर 27g*10ea वजन और इकाइयों की संख्या अलग बताता है। मास्क की तुलना में पूरे नाम के साथ दोनों जानकारियाँ रखें। नाम में Essence, Serum और Ampoule होने से लगाने की अवधि तय नहीं होती। समय, हटाने का तरीका और सीमाएँ संबंधित मास्क के पैक पर पढ़ें।",
      "हमारे क्लींज़िंग फ़ोम की थोड़ी मात्रा से झाग बनाएँ, चेहरे पर हल्के हाथों से मालिश करें और गुनगुने पानी से धो लें। सफ़ाई के बाद टोनर को पूरे चेहरे पर धीरे-धीरे और समान रूप से लगाएँ, जब तक यह सोख न जाए।",
      "हमारा लोशन और फ़ेस क्रीम पूरे चेहरे पर समान रूप से लगाएँ। आई क्रीम की थोड़ी मात्रा अलग से आँखों के आसपास लगाएँ और हल्के हाथों से थपथपाएँ। हर उत्पाद के इस्तेमाल की जगह अलग है।",
      "हमारे ऐम्प्यूल की थोड़ी मात्रा क्रीम से पहले त्वचा पर लगाएँ। घुलने वाले धागे फ़ॉर्मूले की एक विशेषता को बताते हैं; यह त्वचा पर बाहर से लगाने वाला कॉस्मेटिक उत्पाद है।"
], selection: 'हमारे कैटलॉग के उत्पाद', reading: 'चुनते समय किन बातों पर ध्यान दें'
  },
  ar: {
    titles: ['Wati For Skin: سلسلة إسنس Micro Spicule 100', 'Wati For Skin: كريمات Micro Spicule و Volufroshot', 'Wati For Skin: أقنعة بعبوات من عشر قطع', 'Dr.Papirub: أحجام رغوة التنظيف والتونر', 'Dr.Papirub: اللوشن والكريم والعناية حول العينين', 'Dr.Papirub: تعرّف على Silk Ampoule'],
    intros: [
      "في Wati For Skin نجمع في سلسلة Micro Spicule 100 اثنتي عشرة تركيبة إسنس بحجم 30 مل لكل منها. الحجم الموحّد يسهّل المقارنة بين الخيارات داخل الفئة نفسها. ندرج أدناه القائمة الكاملة بأسمائها الدقيقة لتتمكن من التمييز بين كل منتج دون الاعتماد فقط على شكل الزجاجة.",
      "يضم كتالوج Wati For Skin مجموعتين من الكريمات بحجم 50 مل: Micro Spicule و Volufroshot، وتحتوي كل مجموعة على ستة منتجات. نميّز بينهما باسم السلسلة. تماثل حجم العبوة لا يعني إمكانية استبدال المنتجات ببعضها، ولا يحدد قوامها أو تركيبتها.",
      "نقدّم في Wati For Skin عشرة منتجات من الأقنعة بتصنيف عبوة 27g*10ea. تشمل أسماؤها Micro Spicule 100 و Exosome و Volufroshot و Skin Booster. نجمع هذه الأقنعة هنا؛ أما أقنعة الهيدروجيل بتنسيق عبوة مختلف فتنتمي إلى جزء آخر من كتالوجنا.",
      "نقدم في Dr.Papirub منتج Mild Acidic Rice Ceramide Cleansing Foam بحجم 150 مل، وهو رغوة تنظيف ذات حموضة خفيفة بمستخلص الأرز والسيراميدات. بعد التنظيف، استخدموا Hyaluronic Acid Ceramide Dewy Toner لدينا بحجم 500 مل، وهو تونر مرطب بحمض الهيالورونيك والسيراميدات.",
      "تشمل مجموعتنا في Dr.Papirub منتج Vita PDRN Exosome All-in-One Lotion بحجم 150 مل، بالفيتامينات وPDRN ومركب من الإكسوسومات للعناية بالبشرة. كريم Collagen PDRN Cream لدينا بحجم 50 مل مخصص للعناية بمرونة البشرة، بينما كريم PDRN NMN Eye Cream لدينا بحجم 30 مل مخصص لمنطقة حول العينين.",
      "نقدم في Dr.Papirub منتج PDRN Exosome Silk Ampoule بحجم 50 مل. تجمع أمبولتنا بين PDRN والإكسوسومات والخيوط القابلة للذوبان للعناية بالبشرة. تُستخدم قبل الكريم."
],
    notes: [
      "تساعد مصطلحات مثل Tea Tree و Propolis و Collagen على تمييز الأسماء داخل سلسلتنا. وهي لا تحل محل قائمة المكوّنات الكاملة. نحتفظ بالرقم 100 كجزء من الاسم؛ ولا يُستدل منه على التركيز أو عدد السبيكولات أو تكرار الاستخدام. عند المقارنة، تحقّق من الاسم الكامل والتعليمات الموجودة على العبوة المحددة.",
      "لمقارنة كريماتنا، ابدأ بالسلسلة ثم بالاسم الكامل للمنتج. فمثلاً، ينتمي Hyaluronic Squalane Micro Spicule Cream و Panthenol Ceramide Volufroshot Cream إلى مجموعتين مختلفتين على الرغم من تطابق حجم العبوة. لا تحدد الأسماء تركيزات المكوّنات. تحقّق من ترتيب الاستخدام والدمج مع منتجات أخرى من خلال ملصق المنتج المختار.",
      "يوضّح تصنيف 27g*10ea على عبواتنا الكتلة والعدد كمعلومتين منفصلتين. احتفظ بهما معًا إلى جانب الاسم الكامل عند مقارنة الأقنعة. لا تحدد كلمات Essence و Serum و Ampoule في اسم المنتج مدة الاستخدام. اقرأ مدة التطبيق وطريقة الإزالة والقيود من عبوة القناع المحدد.",
      "تُرغى كمية صغيرة من رغوة التنظيف لدينا، ثم يُدلّك الوجه برفق ويُشطف بالماء الفاتر. بعد التنظيف، يُوزّع التونر برفق وبالتساوي على كامل الوجه حتى تمتصه البشرة.",
      "يُوزّع اللوشن وكريم الوجه لدينا بالتساوي على كامل الوجه. توضع كمية صغيرة من كريم العينين بشكل منفصل مع التربيت برفق حول العينين. لكل منتج منطقة استخدام خاصة به.",
      "توضع كمية صغيرة من أمبولتنا على البشرة قبل الكريم. تصف الخيوط القابلة للذوبان إحدى خصائص التركيبة؛ وهذا منتج تجميلي للعناية الخارجية بالبشرة."
], selection: 'منتجات من كتالوجنا', reading: 'ما ينبغي مراعاته عند الاختيار'
  }
};

const definitions = [
  { slug: 'wati-for-skin-micro-spicule-100', supplier: 'wati-for-skin', rows: Array.from({ length: 12 }, (_, i) => i + 3) },
  { slug: 'wati-for-skin-cream-ranges', supplier: 'wati-for-skin', rows: Array.from({ length: 12 }, (_, i) => i + 15) },
  { slug: 'wati-for-skin-ten-piece-masks', supplier: 'wati-for-skin', rows: Array.from({ length: 10 }, (_, i) => i + 51) },
  { slug: 'dr-papirub-cleansing-and-toner', supplier: 'dr-papirub', rows: [139, 140] },
  { slug: 'dr-papirub-lotion-cream-eye-care', supplier: 'dr-papirub', rows: [136, 138, 137] },
  { slug: 'dr-papirub-silk-ampoule', supplier: 'dr-papirub', rows: [142] },
] as const;

const catalog = [...wati, ...papi].flatMap(group => group.items);
export const twoBrandPosts: BlogPost[] = definitions.map((definition, index) => {
  const products = definition.rows.map(row => {
    const product = catalog.find(p => p.manifestId === `two-tigers-row-${row}`);
    if (!product) throw new Error(`Missing admitted article product: ${row}`);
    return product;
  });
  return {
    slug: definition.slug, supplier: definition.supplier, category: 'guide', date: '2026-11-27',
    brandAuthor: definition.supplier === 'wati-for-skin' ? 'Wati For Skin' : 'Dr.Papirub',
    related: [definition.supplier, 'cosmetics'],
    hero: products[0].img, cover: products.slice(0, 3).map(p => p.img),
    i18n: Object.fromEntries(Object.entries(copy).map(([locale, c]) => {
      const lang = locale as Lang;
      return [lang, {
        title: c.titles[index], seoTitle: `${c.titles[index]} · Teranova`,
        excerpt: c.intros[index], seoDesc: c.intros[index],
        sections: [
          { h: c.selection, p: products.map(p => `${lang === 'en' ? p.name : p.nameI18n[lang]} · ${p.volume}`) },
          { h: c.reading, p: [c.notes[index]] },
        ],
      } satisfies BlogPostContent];
    })),
  };
});
