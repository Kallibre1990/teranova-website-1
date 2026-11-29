# T-20261129-067 — аудит заголовков профилей косметических компаний

Источник: `src/data/suppliers.ts`, category === 'cosmetics' (все позиции на момент аудита).
Для каждой позиции: `name` — юридическое лицо, `brand` — потребительский бренд(ы).

## Группа A — name ≈ brand (совпадают по корню/бренд входит в название юрлица)

Строка-роль не нужна: юрлицо и бренд — по факту одна и та же сущность, разница только в
корпоративном суффиксе (CO., LTD. / Inc. / Group) или в том, что brand-строка уже сама
называет юрлицо (например «Glow Pumpkin by FAU»). H1 показывает `profile.brand` как есть.

dreamcos, feelody, oanic, cayclly, kift, doobom, hanscos, maoom, skinroom, fau, glow-pumpkin,
btf, dr-pelo, themaqueen, vegan-nature, acfit, du-cosmetic, hiyo, aromaflavum, jellyko
(20 позиций).

## Группа B — name ≠ brand: нужна отдельная строка роли

Роль определена по тексту собственного `about` в `src/data/suppliers-i18n/<slug>.ru.json`
(или инлайн-строке в `suppliers.ts` для sante) — не придумана. Где текст не называет
производство явно, роль по умолчанию — «владелец бренда» (слабее, безопаснее: не
приписываем компании производство, которого источник не подтверждает).

| slug | name (юрлицо) | brand | role | источник / основание |
|---|---|---|---|---|
| dr-papirub | Two Tigers Corp | Dr.Papirub | owner | about two-tigers: «владеющая двумя брендами» |
| wati-for-skin | Two Tigers Corp | Wati For Skin | owner | то же |
| sante | SANTE COSMETICS | Dr.SANTE | manufacturer | suppliers.ts:1132 «разрабатывает и производит» |
| artface | ARTFACE CO.,LTD | TENZERO · MOOLDA | owner | «специализированного экспортёра», «запустила два собственных бренда» — производства не заявлено |
| dongdonggurimoo | DONGDONGGURIMOO | LEBELAGE · HEEYUL | owner | «владелец брендов LEBELAGE и HEEYUL» |
| ck-regeon | CK REGEON | DermaRegeon | owner | биотех-R&D компания, собственного завода не заявлено |
| jetsglobal | JETSGLOBAL | TOM-TIT-TOT | owner | явно: «не владеет собственным заводом», производство через OEM/ODM-партнёров |
| pineworld | PINE WORLD | RAVIEL | owner | явно: «а не как собственный производственный завод» |
| icelmedi | iCELmedi Co., Ltd. | cellmedics · KERASON | manufacturer | «производственно-офисную базу» — своя производственная база |
| three-days-love | THREE DAYS LOVE CO., LTD. | ThreeDaysLove · RETURN 10 · TIME 72 · EXOMERE | manufacturer | «разрабатывает и поставляет... под собственными бренд-линейками» + предлагает OEM/ODM другим — своя производственная цепочка |
| licorne | Limetree Co., Ltd. | LICORNE Cosmetics | owner | производство не заявлено явно |
| cubecap | CUBE CAP CO., LTD. | COCAPS | manufacturer | «корейский производитель косметики... под маркой COCAPS», свой завод |
| joycos | Joycos Ltd. | HUKSAMSOO · TRUE ISLAND · HOPE GIRL | owner | «ведёт три бренда», производство не заявлено |
| biopt | BIOPT Co., Ltd. | VENDERMA | manufacturer | «разрабатывает и выпускает... под собственным брендом» |
| loobee | SEUNGGUN COSMETICS CO., LTD. | LOOBEE | manufacturer | явно «работает как производство» |
| slow-lounge | TeamPass | SLOW LOUNGE | manufacturer | «выпускает компания TeamPass», третья сторона не названа |
| aberede | Lubedecacorn Global Co., Ltd. | ABEREDE | manufacturer | «выпускает компания Lubedecacorn Global», третья сторона не названа |
| aoi | Red Purple Blue Co., Ltd | aoi | manufacturer | «выпускает компания Red Purple Blue» + собственное сырьё |
| agerin | AGERA BioTech, Inc. | AGERIN | manufacturer | «выпустила бренд AGERIN» на собственном патенте |
| rnh-bio | RNH BIO CO., LTD. | EXOLUNA | manufacturer | явно «сама производит экзосомы» |
| desert-free | BEAUTYBLVD | DESERT FREE | owner | «представила бренд», производство не заявлено |
| arming | Enveco Cosmetic Co., Ltd. | ARMING | manufacturer | явно «производитель... с собственным заводом» |
| whamisa | ENS Korea Co., Ltd. | WHAMISA | manufacturer | явно «владеет и... производит» |
| chaewun | Twelve Global Inc. | CHAEWUN | owner | текст не описывает отношение юрлица к производству — дефолт |
| ooznary | DOTS CORPORATION | Ooznary | owner | производство не заявлено |
| oavo | Channel Swan Co., Ltd. | OAVO | owner | «представляет компания», производство не заявлено |
| koy | Brandholder Inc. | KOY | owner | само название юрлица — «держатель бренда» |
| cheon365 | Cheon365 Co., Ltd. | Scott Hamish | owner | явно: бренд «выпускает Korea Kolmar» — сторонний производитель |
| dailycomma | AD International Corp. | DAILY COMMA | manufacturer | явно «производитель косметики... по модели OEM/ODM», «собственный бренд» |
| abelty | UNIC Cosmetic (유니씨코스메틱) | ABELTY | owner | производство не заявлено |
| cellaheal | ESTC INTERNATIONAL | CELLAHEAL | owner | производство не заявлено |
| cetera | JCOSLAB Co., Ltd. (주식회사 제이코스랩) | CETERA | owner | «развивающая бренд» — без явного производства |

two-tigers (хаб-страница) не включён: это страница самого юрлица Two Tigers Corp
(TwoTigersHub.astro со своим `<h1>Two Tigers Corp</h1>`), не брендовая карточка —
смешения бренд/юрлицо там нет.

Итог: группа A — 20, группа B — 32 (18 owner + 14 manufacturer). Всего карточек
косметики: 52 + хаб two-tigers = 53.
