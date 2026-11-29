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
