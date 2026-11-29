# Feelody: source matrix and bounded progress

Task: T-20261129-083; parent T-20261129-082; executor codex; reviewer claude.
Branch: codex/T-20261129-083-feelody, baseline origin/main 0690005e.

## Sources

- Manufacturer email 23 November 2026, 21:29 +0900: local `_MAIL_CRM/_raw/messages/1a208621ce0264ab.json`. Product-specific CPNP, market registrations, CGMP/ISO/FSC. No numbers or dates of registration supplied.
- Manufacturer email 29 November 2026: local `_MAIL_CRM/_raw/messages/irina-1a2273fa2f505fc4.json`. Adds MoCRA for ampoule, foam cleanser, skin booster and barrier cream; does not add it for sunscreen.
- Terminology checked against https://www.fda.gov/cosmetics/registration-listing-cosmetic-product-facilities-and-products : registration/listing does not imply FDA approval. This source checks terminology, not Feelody's status.

## Product matrix

| Product | MoCRA per company | Other entries retained from baseline |
| --- | --- | --- |
| Day Supreme Multi Essence Sunscreen | No claim | CPNP; Japan/Malaysia/Thailand/Singapore/Indonesia/Myanmar registrations; CGMP; ISO; FSC |
| Night Flex Calming Ampoule | Yes, already present | CPNP; same market registrations; CGMP; ISO; FSC |
| Acne Wonder Bubble Foam Cleansing | Yes, added | CPNP; same market registrations; CGMP; ISO; FSC |
| Vital Surge Skin Booster | Yes, added | CPNP; same market registrations; ISO |
| All Day Shield Barrier Cream | Yes, added | CPNP; same market registrations; ISO |

Specific ISO standards already present in origin/main are retained; the emails say ISO without standard numbers. The original catalogue supports the production standards; this pass does not add or expand them. No certificate documents, registration numbers or registration dates are invented.

## Work performed

Updated shared `feelody.catalog.json` and `feelody.lines.json` arrays. Added explicit company attribution and registration/listing terminology to `ui.certs_note` for ru/en/ko only (3-language limit for this pass). Component code is unchanged. Graphify explain for SupplierProfile.astro returned no matching node.

Parsed both shared JSON files and compared every product's registrations against HEAD: four MoCRA entries, none for sunscreen, all other registrations identical. Parsed ru/en/ko JSON and checked the new notes. No prices, MOQ, OEM, contacts or markets changed.

Production baseline probe: all 14 profile URLs returned HTTP 403 from Python urllib in this environment. This is not evidence of HTTP 200 or a production outage. Use browser or another read-only client for the subsequent production check.

## Exact continuation

Stage 3 remains open. Next pass: add equivalent `ui.certs_note` text to zh/ja/it only; then remaining languages in batches of at most three. Do not repeat shared array changes. Inspect PDF generation and update only PDF sections containing registration lists. No PDFs updated yet.

Still required: remaining 11 translations, PDF audit/update, build, i18n parity, confidentiality checks, layout at 390/768/1280, independent accepted verdict, release, production read-back and result delivery. No merge, push or deploy has been performed. Parent goal must remain open.

## Second bounded pass: zh/ja/it

Updated only ui.certs_note in zh, ja and it. Each note names the same four products, attributes registration to company information, and distinguishes MoCRA registration/listing from certification or FDA approval. Separate editorial reread completed. JSON parse and comparison against previous commit prove no other fields changed; git diff --check passed. Repository i18n parity returned 0 errors and 28 warnings; dist is absent, so built-page checks were skipped. These results do not prove layout or production readiness.

PDF generator inspection: scripts/gen-supplier-pdfs.mjs Feelody configuration (around line 192) includes presentation and a general CGMP/ISO certificate list. Its presentation renders certs_note. PDF regeneration remains pending after all translations; do not extend the general certificate list to all products.

Next exact batch: de/fr/tr ui.certs_note; then es/pt/he and hi/ar in later passes. Eight translations remain. Shared arrays and ru/en/ko/zh/ja/it are already updated. Stage 3 remains open; no release performed.

## Third bounded pass: de/fr/tr

Updated one key per language, ui.certs_note, in German, French and Turkish. Editorial reread confirms company attribution, the same four product names, and registration/listing distinguished from certification and FDA approval. JSON comparison against HEAD confirms every other field unchanged; diff whitespace check passed. Repository parity: 0 errors, 28 pre-existing warnings; dist absent, so no built-page or layout claim. Nine of fourteen notes are now updated.

Next exact batch: es/pt/he, then hi/ar. PDF regeneration, build, confidentiality scan, layout 390/768/1280, independent review and authorized release/read-back remain pending. Stage 3 and parent goal remain open. This pass performs no publication.

## Fourth bounded pass: es/pt/he

Updated only ui.certs_note in Spanish, Portuguese and Hebrew. Separate editorial reread confirms company attribution, the same four products and the distinction between registration/listing and certification or FDA approval. JSON comparison against HEAD proves all other fields unchanged; all fourteen Feelody locale files parse and git diff --check passes. Twelve of fourteen notes are updated.

Parity was rerun with the explicit worktree path: 0 errors, 28 warnings; dist is absent. The shared parity script currently enumerates eleven languages, so this is not proof of full fourteen-language parity; Hebrew JSON was additionally parsed and its unchanged fields compared directly. An initial invocation used the script's default main-worktree path and is not evidence for this branch.

Next exact batch: hi/ar ui.certs_note. Then inspect and regenerate affected PDFs, build, check all fourteen locales including he/hi/ar, confidential data and layout 390/768/1280, obtain independent reviewer verdict and follow the authorized release/read-back process. Stage 3 and parent T-20261129-082 remain open. No merge, push, deploy or publication performed.

## Fifth bounded pass: hi/ar, build and generated HTML

Updated only ui.certs_note in Hindi and Arabic; all fourteen notes now contain the same four product names, company attribution and the registration/listing distinction from certification or FDA approval. Separate editorial reread completed. JSON comparison against HEAD proves all other hi/ar fields unchanged. All fourteen JSON notes parse and all fourteen generated profile pages contain their exact translated note (HTML entities decoded for comparison).

npm run build passed, including translator-note and confidential-price guards; 4694 pages built, home-locale postbuild passed. git diff --check passed. Dedicated Feelody checks passed for all fourteen generated pages: html lang (pt-BR for pt), self canonical, all fourteen hreflang URLs and x-default pointing to Russian. These are local build checks, not production read-back or browser layout checks.

The shared parity report after build returned 985 errors/28 warnings. Page issues include 972 entries under ar/he/hi, which the outdated eleven-language checker interprets as Russian; 13 other issues concern the root, medical and agingtarget pages. No general parity PASS is claimed. Raw diagnostic report: /private/tmp/T-20261129-083-parity.json (temporary only). The shared checker is outside this card's website scopes and was not modified.

PDF generation attempted for hi/ar with PDF_OUT=/private/tmp/T-20261129-083-pdf-hi-ar. The initial attempt was stopped because the output directory did not exist; it was created before retry. Retry failed after its 70-second timeout: PDF not produced for feelody-terms-hi.pdf. No public PDF changed and watermark stage was not reached. Chrome failure cause is not yet established. Next pass: diagnose local Chrome PDF rendering, regenerate hi/ar presentations only from the existing data and verify text/watermark; other twelve PDF locales must be processed in batches of at most three per pass. Stage 3 remains open. Layout, independent review, release and production read-back remain pending. Parent T-20261129-082 stays open.

### Продолжение Codex — валидация PDF после HQ, 29.11.2026 23:46 KST

- Exact resource-lock website:code/content/release получены штатно. Все 14 presentation PDF читаются pdftotext, содержат по два упоминания MoCRA и центральный TERANOVA GROUP на каждой странице. Это проверка текста, не layout.
- Найдены 10 попутно пересобранных terms PDF. Сравнение английского с HEAD показало удаление copyright footer; все 10 terms восстановлены байт-в-байт из HEAD, поскольку правка регистраций их не затрагивает. Остались изменены только 14 presentation PDF.
- У новых presentation отсутствует copyright footer. Штатный watermark_pdfs.process на hi отказал безопасно: «снятие задело текст», fitz извлекает NUL перед TERANOVA. PDF при отказе не сохранён; проверки ar/en после assert не запускались. Защита не отключалась. Нельзя объявлять PDF готовыми только по успешному рендерингу HQ.
- Следующий шаг: изучить strip_old/words на отдельной временной копии hi PDF; исправить причину NUL-артефакта либо получить чистый PDF без встроенного центрального знака и применить штатный watermark, доказав сохранность текста. Затем обработать hi/ar/en (не более трёх локалей за проход), остальные пакетами. Layout 390/768/1280, reviewer, release/read-back остаются открыты. Родитель T-20261129-082 прочитан: planned, не закрывается.
- git diff --check PASS. Код генератора не менялся, публикации/merge/push/deploy не было. Этап 3 остаётся открыт; прежняя metadata browser blocker не является новым доказательством: HQ уже обеспечил рендеринг, текущий остаток — PDF postprocessing и QA.

### Продолжение Codex — восстановление PDF hi/en и проверка ar

- В hi/en поток подвала /AUni содержал только нулевые CID (hex 0000), текстовый экстракт давал NUL+TERANOVA; центральный знак исправен. Причина отказа process подтверждена непосредственно в content streams.
- На временных копиях удалены только потоки /AUni <600 байт с доказанно нулевыми hex-строками; штатный process выполнен без отключения защит. Для stamp временно использовано новое имя fontname AUniFresh вместо AUni, чтобы не переиспользовать существующий урезанный шрифт. Общий scripts/watermark_pdfs.py не изменён.
- hi/en: на каждой из 8 страниц NUL отсутствует, присутствуют © и teranovagroup.com, ровно один TERANOVA GROUP. Counter слов исходной страницы после удаления только NUL и собственного центрального знака целиком содержится в результате; потерь текста продуктов нет. MoCRA x2 на документ. Файлы заменены атомарно, read-back байт совпал. Исходные копии и проверенные результаты: /private/tmp/T-20261129-083-pdf-repair/.
- SHA256 hi: 140ec80fc309c180a9bc0e1448db09a0908c1db6e9e297e8bb16ce4cd20b7390; en: 713e0f142d694cddc907351e53d73da10c547dff53e608f8b174fa548fb496e2.
- ar: process безопасно отказал из-за существующего корректного HTML-подвала (Form XObject). Исходный файл не менялся; на каждой странице ©/URL, один знак, NUL отсутствует, MoCRA x2. SHA256 eba03ab798e2ea0eccc5c29c9aa590617d712e99732d49979f0f70d6822a40cb. Прежнее обобщение «у всех PDF нет footer» неверно для ar.
- Это текстовая и структурная проверка, не визуальная приёмка PDF или layout страницы. git diff --check PASS. В этом проходе обработаны только hi/ar/en, предел трёх локалей соблюдён.
- Следующий шаг: оставшиеся 11 presentation PDF, начиная ru/ko/zh, партиями <=3 за проход. Сначала проверить footer/NUL; для нулевого /AUni использовать описанное восстановление на копии, сохранять полный Counter текста продуктов и проверять footer/один знак/MoCRA. Корректные HTML-подвалы не удалять. Затем PDF visual QA, layout 390/768/1280, reviewer, release и production read-back. Родитель T-20261129-082 planned и открыт. Этап 3 открыт, публикации нет.


### Продолжение Codex — PDF ru/ko/zh

- Обработаны только ru/ko/zh. В каждом PDF один общий для страниц поток /AUni содержал исключительно нулевые CID; удалён на временной копии после проверки hex-строк. Штатный process выполнен с новым именем шрифта AUniFresh во временной утилите; общий watermark_pdfs.py не менялся, защиты сохранены.
- Для каждой страницы Counter исходного текста (без NUL и собственного центрального знака) полностью сохранён; NUL=0, © и URL присутствуют, ровно один TERANOVA GROUP. MoCRA x2 в каждом PDF. Атомарная замена и read-back байт PASS. Бэкапы и проверки: /private/tmp/T-20261129-083-pdf-repair/; повторная попытка до замены выявила общий xref вместо отдельного потока на страницу, после этого проверены все страницы.
- ru: 8 страниц, SHA256 `7c00f089bf90d4d9b9a5bc313ff8c1a986c7ab52c767e8436c3bc53183098021`.
- ko: 7 страниц, SHA256 `52d2b46812f89235ea4717cac24ab33c46194cfa55388c6438e094875277eac6`.
- zh: 7 страниц, SHA256 `b83c2c9f0e9d1ddbc83a1c3c6b38fe6cda3b45d2177d02a82e8baacacffc8eb1`.
- Текстовая/структурная проверка не является визуальной приёмкой. Следующий шаг: ja/it/de, затем fr/tr/es, затем pt/he (по <=3 языка за проход), тем же безопасным алгоритмом. Корректные HTML-подвалы сохранять. Затем PDF visual QA, layout 390/768/1280, reviewer, release/read-back. Этап 3 остаётся открыт; публикации нет.


### Продолжение Codex — PDF ja/it/de

- Обработаны только ja/it/de, лимит трёх локалей за проход соблюдён. Удалён по одному общему потоку /AUni с исключительно нулевыми CID; штатный process с AUniFresh выполнен на временных копиях без отключения защит. Общий watermark_pdfs.py не изменялся.
- Counter исходного текста каждой страницы сохранён полностью; NUL=0, ©/URL присутствуют, один TERANOVA GROUP на страницу, MoCRA x2 на документ. Атомарная замена и read-back байт PASS; git diff --check PASS. Бэкапы и JSON проверок: /private/tmp/T-20261129-083-pdf-repair/ja-it-de-checks.json.
- ja: 7 страниц; SHA256 `60b41b341e5b919c5336ca0fdf505c3fee8524dd787e77c11f9c706a2c9682d6`.
- it: 9 страниц; SHA256 `e0d1b92ee48e34db82ea25b592d10bc8445759fb3d1057b2cf161162eabb8351`.
- de: 9 страниц; SHA256 `cfb244e41394ef7e311a1427d38193285485401706579ce811c85a9dbf74a570`.
- Это текстовая/структурная проверка, визуальная приёмка не выполнена. Следующий шаг: fr/tr/es, затем pt/he партиями <=3 тем же алгоритмом; после этого PDF visual QA, layout 390/768/1280, reviewer, release/read-back. Этап 3 открыт; цель T-20261129-082 проверена: planned, остаётся открытой. Публикации не было.


### Продолжение Codex — PDF fr/tr/es

- Проверены только fr/tr/es (лимит трёх локалей). Все три уже содержат корректный copyright footer: NUL=0, ©/URL и один TERANOVA GROUP на каждой странице, MoCRA x2 на документ. Утилита восстановления безопасно остановилась на ненулевом /AUni в fr до записи; оригиналы не изменены. Корректные подвалы сохранены.
- Структурные проверки и SHA256: /private/tmp/T-20261129-083-pdf-repair/fr-tr-es-checks.json. Визуальная приёмка не выполнена.
- Следующий шаг: pt/he, затем PDF visual QA и layout 390/768/1280; независимый reviewer, release/read-back. Этап 3 открыт; родитель T-20261129-082 проверен: planned, остаётся открытым. Публикации нет.

[{"lang": "fr", "pages": 9, "sha256": "4e7ce8cbbde099db5058cc05c257fb42e5d6e4e322c79b09ab6d905bbabe9ae3", "unchanged": true}, {"lang": "tr", "pages": 8, "sha256": "2b03ee039630a0c89ba36116b0ea2bb76ea048db38abebea66d00bcf09a7563a", "unchanged": true}, {"lang": "es", "pages": 9, "sha256": "a74d2a67fd6f69360ac3c186c6f9d9b3e540c11e2d2f284524d05956b7bf5fdc", "unchanged": true}]


### Продолжение Codex — PDF pt/he

- Проверены только pt/he: NUL отсутствует, © и teranovagroup.com присутствуют, ровно один TERANOVA GROUP на каждой странице; MoCRA x2 на документ. Оба PDF уже корректны по этим структурным критериям и не изменялись. Португальский — 9 страниц, иврит — 8.
- Проверки и SHA256: /private/tmp/T-20261129-083-pdf-repair/pt-he-checks.json; read-back JSON совпал. Результаты:

```json
[
  {
    "lang": "pt",
    "pages": 9,
    "sha256": "d4e14bd0ea8f7c51ae37cdeb9d13f72b3cbe1693c2cfd0a17b8dfa2427c26a66",
    "unchanged": true
  },
  {
    "lang": "he",
    "pages": 8,
    "sha256": "3e4af087e4beec9833dc3d88785d5e8838963fe1f8fae48bfdbacd14b1d8b5a4",
    "unchanged": true
  }
]
```

- Все 14 PDF теперь прошли текстовые/структурные проверки в последовательных проходах. Визуальная приёмка PDF ещё не выполнена; успешное извлечение текста её не заменяет.
- Следующий шаг: PDF visual QA (начать pt/he), затем layout 390/768/1280 по layout-check и оставшиеся проверки этапа 4, независимый reviewer, release/read-back. Этап 3 остаётся открытым до визуальной проверки PDF. Родитель T-20261129-082 проверен: planned, не закрывается. Публикации нет.


### Продолжение Codex — видимые штампы PDF pt/he

- Исправлены только pt/he (17 страниц): исходный Chrome stream изолирован q/Q, существующие два stamp streams перенесены после него. Общий watermark-скрипт не менялся. На временных копиях проверены все страницы: Counter всего текста совпал точно, MoCRA x2; каждый знак/footer даёт небелые пиксели в bbox.
- Просмотрены рендеры страницы 2 pt/he в полном размере и обзорные листы всех 17 страниц: знак и copyright видны, наложений на продуктовые блоки на обзоре нет. Полноразмерная проверка остальных 15 страниц после исправления ещё нужна; общий visual PASS не заявлен.
- SHA256 pt: 9119254e130952ffa01d4d7fc3aa48617549faa114e899fd379619341b8f9c75; he: 45e8b9b3fa3ccf2675993c0e6dae853270bb7e92df04ed9ec7efb76536d33c74. До атомарной замены проверено восстановление исходников из backup, после — read-back байт. Долговечные проверки: docs/T-20261129-083-pt-he-layers-checks.json; утилита/backup/рендеры: /private/tmp/T-20261129-083-pdf-repair/ и /private/tmp/T-20261129-083-layer-check.py.
- Следующий шаг: полноразмерно проверить оставшиеся страницы pt/he; затем исследовать видимость штампов остальных PDF пакетами <=3 локалей за проход, начиная ru/ko/zh. После — stage4/layout, независимый reviewer, release/read-back в разрешённом контуре. Этап3 открыт, публикации нет.


### Продолжение Codex — видимые штампы и visual QA ru/ko/zh

- Обработаны только ru/ko/zh (22 страницы), предел трёх локалей за проход соблюдён. Подтверждено перекрытие штампов исходным Chrome stream: footer на страницах 2+ полностью белый. В отличие от pt/he, страницы имеют семь streams, четыре промежуточных доказанно пустые. На копиях исходный основной stream изолирован q/Q, существующие два stamp streams перенесены после него; общий watermark-скрипт не менялся.
- Counter всего текста каждой страницы точно сохранён, MoCRA x2 на документ; каждый штамп/footer имеет небелые пиксели. Backup восстановлен на отдельную копию и сравнен байтами; атомарная замена и read-back PASS. Хэши и проверки: docs/T-20261129-083-ru-ko-zh-layers-checks.json.
- Просмотрены индивидуальные рендеры всех 22 страниц при масштабе 1.2, включая пояснения MoCRA: знак и footer видны, видимых обрезаний или перекрытий текста нет. Семантическая редактура переводов и веб-layout не заявляются. Хэши PDF/рендеров: docs/T-20261129-083-ru-ko-zh-full-visual-qa.json.
- Следующий шаг: видимость штампов и visual QA ja/it/de, затем fr/tr/es, hi/ar/en (<=3 локали за проход); корректные страницы не переделывать. Затем этап4/layout 390/768/1280, независимый reviewer и release/read-back в разрешённом контуре. Этап3 открыт, цель T-20261129-082 по goal-status — в работе; публикации/merge/push/deploy не было.


### Stage 4 — handoff readiness, 2026-11-29 UTC

- Re-ran stage4-check.py: PASS, 14 profiles / 70 product cards; unrelated commercial fields remain unchanged. git diff --check PASS.
- All 14 current PDF SHA256 values match the saved full-visual-qa reports. Previous build log records 4694 built pages; no new build claimed this pass.
- HQ layout evidence: docs/T-20261129-083-layout-hq.json, 42 measurements across 14 locales and widths 390/768/1280, PASS. This worker read the evidence; did not repeat browser inspection.
- Ready for independent Claude review of branch codex/T-20261129-083-feelody against baseline 0690005e. No merge/push/deploy in this pass. Parent T-20261129-082 remains open.
- Production URL https://teranovagroup.com/catalog/feelody/ is the existing publication, not a preview of this unpublished commit. No external preview created.
- Remaining: independent accepted verdict, authorized release, production read-back for all 14 locales.
