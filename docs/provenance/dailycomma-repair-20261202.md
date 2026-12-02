# DAILY COMMA image repair — T-20261202-045

Source inventory: `AI_COORDINATION/Codex/artifacts/T-20261202-045/inventory.json`
in the HQ workspace records all 73 products, current file hashes and PDF pages.
The source PDF hash is
`b778f9737acf113e7aba9e19386249aab61faafe943d65a8d17cfbfda10dee90`.
The existing 67 files are not all studio quality: enlarged low resolution
catalog images remain enlarged low resolution images regardless of JPEG size.
Replacement is in progress; this document is not a final quality verdict.

## Replaced in the first pass

`apm-juicy-candy-studio.jpg`:

- Official product page: https://www.dailycomma.com/product/detail.html?product_no=886
- Original image: https://www.dailycomma.com/web/upload/NNEditor/20250312/EC9881EBACB8_04.png
- Downloaded 2026-12-02, native source 1200 × 4407 px.
- Mechanical extraction: left 50, top 230, width 1100, height 780; no upscaling,
  no generative changes, no label retouching. JPEG quality 95, 4:4:4.
- The bottle is fully visible, including cap and base; JUICY CANDY is readable
  in the image viewer. The crop excludes the surrounding marketing text.
- Original legacy JPEG remains available for comparison and rollback.

## Missing confirmed individual photographs

The catalog lacks an unambiguous individual image for Most Hair Perfume
Marine Breeze, Blanc Rose, Clean Vail and Lily Bloom, and Crystal Edition
Diffuser Romantic Vis and Blanc Blanc. Prior source review is in
`dailycomma-catalog-contact-sheet-20261106.md`.
On 2026-12-02 all three public ALL listing pages and 19 official product detail
pages were collected in `official-sources.json` in HQ artifacts. These are
candidates for additional replacements, not proof of individual variant identity.
Browser-reported zero natural size on a lazy image is not a missing-image verdict;
each candidate must be downloaded and inspected before use.

## First locale batch

The overlap was reproduced in six line thumbnails: their image grew beyond
the 84 px frame and crossed the following heading by up to 67.796875 px.
The original product-card-only check missed this independent layout.
The extended negative control reproduced the defect on all 60 measured
combinations of three locales and 20 widths. The fix gives the line photo
an explicit 120 px frame and an absolutely positioned contained image;
the image cannot contribute intrinsic height to an implicit grid row.

ru/en/ar use a localized “photo not yet available” message for six missing photos.
Other locales still require that change and validation in subsequent batches
of at most three locales per pass. The repair must not be released as complete
until all locales and product photographs are verified independently.

Production remains https://teranovagroup.com/catalog/dailycomma/ .
This first pass does not publish partial assets or send external messages.
