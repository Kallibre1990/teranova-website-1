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
