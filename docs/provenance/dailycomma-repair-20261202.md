# DAILY COMMA image repair — T-20261202-045 / T-20261202-046

Final source audit: 2026-12-02. The 73 catalog entries were checked against
current assets and official material. Original catalog PDF SHA256:
`b778f9737acf113e7aba9e19386249aab61faafe943d65a8d17cfbfda10dee90`.

## Result and limits

- 73 confirmed product photographs; no missing-photo notices remain.
- Replaced 15 low-detail or poorly framed images: Juicy Candy, four Crystal
  Edition, six newer Solid Perfume and four Balm. Added all six missing images:
  four Hair Perfume and Crystal Edition Romantic Vis / Blanc Blanc. Corrected Clean Vail
  to Clean Veil from the actual bottle label.
- Photos and captions occupy separate rows. The six line thumbnails also have
  an explicit contained image frame; their original intrinsic-height overlap
  was reproduced and corrected before this continuation.
- No generated packaging, relabeling, color change, retouching or upscaling.
  The crops below preserve the full product from official imagery. Styled
  scenes remain styled scenes; no claim of uniform isolated packshots or
  full fine-print legibility is made. Remaining real catalog photographs
  have limited magnification detail; a larger JPEG does not add native detail.
- Blanc Blanc: the official English 899 image 6 pairs a BLANC BLANC box with
  a DAILY LAUNDRY bottle. This contradictory image is not used for that SKU.
  A correctly labeled complete Blanc Blanc bottle was found on the official
  Korean product 784 page; that photograph is now used.
- Retail page titles 895/896 disagree with their own bottle/table volumes;
  those images were not substituted for a different volume.
- No prices, MOQ, confidential terms or external messages were added.

## Reproducible crops

Coordinates are [left, top, right, bottom] in native source pixels. JPEG95
4:4:4 encoding; no enlargement. Old files remain in Git for comparison.

| Output | Official source | Crop | SHA256 |
|---|---|---|---|
| `bspn-pure-blue-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260210/EAB3A0ECB2B4ED96A5EC88986ECA285_EC8381EC84B8ED8E98EC9DB4ECA780_EC9881EBACB8_02.jpg | `[0, 346, 1000, 1426]` | `7d04dc46b44bc58cf0b7eea17d4998f4e6f69b492ae2bac10b38730ba8f2cc63` |
| `bspn-sugar-cloud-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260210/EAB3A0ECB2B4ED96A5EC88986ECA285_EC8381EC84B8ED8E98EC9DB4ECA780_EC9881EBACB8_02.jpg | `[0, 2232, 1000, 3312]` | `8d0dd46b68ba0bd3cdeaba9fb132bdac4146406bc5eb58b2a89206f313946e00` |
| `bspn-coral-muse-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260210/EAB3A0ECB2B4ED96A5EC88986ECA285_EC8381EC84B8ED8E98EC9DB4ECA780_EC9881EBACB8_03.jpg | `[0, 0, 1000, 1080]` | `740b2afa5b9152d333f27814f537bb46b9bfaf3adfb85d1841b44edbb324cab5` |
| `bspn-soft-mellow-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260210/EAB3A0ECB2B4ED96A5EC88986ECA285_EC8381EC84B8ED8E98EC9DB4ECA780_EC9881EBACB8_03.jpg | `[0, 1892, 1000, 2972]` | `9542bc0ad431c941cf2a952011e629006ff7dd4b7fca430b7a66a5df2b2182be` |
| `bspn-sweet-coat-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260210/EAB3A0ECB2B4ED96A5EC88986ECA285_EC8381EC84B8ED8E98EC9DB4ECA780_EC9881EBACB8_04.jpg | `[0, 0, 1000, 1080]` | `c3e0301903108cbec98a3afde9841541105010be4dd7eeb93d5c81edc27b3c64` |
| `bspn-petal-wind-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260210/EAB3A0ECB2B4ED96A5EC88986ECA285_EC8381EC84B8ED8E98EC9DB4ECA780_EC9881EBACB8_04.jpg | `[0, 1900, 1000, 2980]` | `060fe230d30989f1fc96d427dce3d1ce72627b38b91f4a85b4be95d0db4787f8` |
| `bpb-lumea-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260529/EB8DB0EC9DBCEBA6ACECBDA4EBA788_ED8DBCED93B8EBB0A4_EC8381EC84B8ED8E98EC9DB4ECA780.jpg | `[50, 4110, 950, 4810]` | `2266ba64afc72dfe10607079f7821fef449585b78e9108b6aec6b886cb10b57e` |
| `bpb-silver-moss-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260529/EB8DB0EC9DBCEBA6ACECBDA4EBA788_ED8DBCED93B8EBB0A4_EC8381EC84B8ED8E98EC9DB4ECA780.jpg | `[50, 5910, 950, 6610]` | `c9ea61e105b8308120d06e3f8e5c249b9d1ab8c71d9a6cfc840fd22f81e9ab7a` |
| `bpb-hushen-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260529/EB8DB0EC9DBCEBA6ACECBDA4EBA788_ED8DBCED93B8EBB0A4_EC8381EC84B8ED8E98EC9DB4ECA780.jpg | `[50, 7570, 950, 8270]` | `84f4a392b5bbbbbd47f59da4117062dfe82d13ecaec6e07bd223802e9756a92d` |
| `bpb-noirvelle-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260529/EB8DB0EC9DBCEBA6ACECBDA4EBA788_ED8DBCED93B8EBB0A4_EC8381EC84B8ED8E98EC9DB4ECA780.jpg | `[50, 9320, 950, 10020]` | `c8bfacd4acb540bb89f8447050599030208d2c1f27b9902e898c3fb92d75b2fe` |
| `ced-black-cherry-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260203/260202_ED81ACEBA6ACEC8AA4ED8388EC9790EB9494EC8598_EC9881EBACB8_04.jpg | `[560, 420, 920, 870]` | `018c3dad2177b111c02e4d86fd6dbb7ac9496220b04a224ede4c88ffbea65288` |
| `ced-daily-five-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260203/260202_ED81ACEBA6ACEC8AA4ED8388EC9790EB9494EC8598_EC9881EBACB8_04.jpg | `[560, 1380, 920, 1830]` | `89cc64081a97c75d0f2aaa563df844d6be9db24f36e36f6b1154827cc2b4bc9b` |
| `ced-daily-laundry-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260203/260202_ED81ACEBA6ACEC8AA4ED8388EC9790EB9494EC8598_EC9881EBACB8_05.jpg | `[560, 170, 920, 620]` | `a279bfa4734763bd293b5eb2971a77b96ea64f7dafb57e671be9cc3b111732bf` |
| `ced-spring-flower-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260203/260202_ED81ACEBA6ACEC8AA4ED8388EC9790EB9494EC8598_EC9881EBACB8_05.jpg | `[560, 1160, 920, 1610]` | `c311b26a5711d68f6634e4be9b10540169d6bdd0783ecb1babdbe59e332e7a80` |
| `ced-romantic-vis-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20260203/260202_ED81ACEBA6ACEC8AA4ED8388EC9790EB9494EC8598_EC9881EBACB8_06.jpg | `[560, 215, 920, 665]` | `30f2461aa8c2e98d8e8d5c0a48998c0645d6e0791e36fdb74652404a2fcf979c` |
| `mhp-lily-bloom-official.jpg` | https://dailycomma.co.kr/web/upload/NNEditor/20260813/EBA6B4EBA6ACEBB894EBA3B8_EC8381EC84B86.jpg | `[90, 520, 790, 1200]` | `32ffbd5b9da3a3e0894bbf54f684f2bd7bcaf73a3d00d53bb991e825c66a9145` |
| `mhp-marine-breeze-official.jpg` | https://dailycomma.co.kr/web/upload/NNEditor/20260813/EBA788EBA6B0EBB88CEBA6ACECA688_EC8381EC84B87.jpg | `[90, 520, 790, 1200]` | `2843170ba54409ca3b4f652c7e959f2429da31673775abd09dc26b0c5bbbfa1a` |
| `mhp-blanc-rose-official.jpg` | https://dailycomma.co.kr/web/upload/NNEditor/20260813/EBB894EB9E91EBA19CECA688_EC8381EC84B87.jpg | `[90, 520, 790, 1200]` | `9682eff4679784ed7ae882adb30a1d13417c5c9d2c13672605b0a7e4d955d16e` |
| `mhp-clean-veil-official.jpg` | https://dailycomma.co.kr/web/upload/NNEditor/20260813/ED81B4EBA6B0EBB2A0EC9DBC_EC8381EC84B87.jpg | `[90, 520, 790, 1200]` | `0432d8da97ba39d0aa9c280652e9990cda1a1d80cf0b542884f82c4aee72803d` |
| `apm-juicy-candy-official.jpg` | https://www.dailycomma.com/web/upload/NNEditor/20250312/EC9881EBACB8_04.png | `[400, 350, 750, 910]` | `20d24b694baf2724b70779ff50f1b41648d8b320c88fc449a7bdf5261c16bb28` |

| `ced-blanc-blanc-official.jpg` | https://dailycomma.co.kr/web/upload/NNEditor/20260424/9_05.jpg | `[0, 3044, 464, 3718]` | `79cdaf3ce87361abe9f822c5eed565d7c335d106fd1f59e1f84406f4f44516bf` |

## Evidence in HQ workspace

`AI_COORDINATION/Codex/artifacts/T-20261202-046/`: full 73-row photo audit,
95 downloaded official source files from remaining 15 public English product
pages with hashes and sizes, source review, four newer Korean Hair Perfume
pages, candidate crop manifests, layout results and production read-back.
Earlier official pages 886/888/889/893 and 14-locale layout packages remain
under `T-20261202-045/`. Supporting Codex audits do not replace Claude review.
