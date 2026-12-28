import pluRu from './suppliers-i18n/plu.ru.json';
import pluEn from './suppliers-i18n/plu.en.json';
import pluKo from './suppliers-i18n/plu.ko.json';
import pluZh from './suppliers-i18n/plu.zh.json';
import pluJa from './suppliers-i18n/plu.ja.json';
import pluIt from './suppliers-i18n/plu.it.json';
import pluDe from './suppliers-i18n/plu.de.json';
import pluFr from './suppliers-i18n/plu.fr.json';
import pluTr from './suppliers-i18n/plu.tr.json';
import pluEs from './suppliers-i18n/plu.es.json';
import pluPt from './suppliers-i18n/plu.pt.json';
import pluHe from './suppliers-i18n/plu.he.json';
import pluHi from './suppliers-i18n/plu.hi.json';
import pluAr from './suppliers-i18n/plu.ar.json';
import pluCatalog from './suppliers-i18n/plu.catalog.json';
import drPapirubRu from './suppliers-i18n/dr-papirub.ru.json';
import drPapirubEn from './suppliers-i18n/dr-papirub.en.json';
import drPapirubKo from './suppliers-i18n/dr-papirub.ko.json';
import drPapirubZh from './suppliers-i18n/dr-papirub.zh.json';
import drPapirubJa from './suppliers-i18n/dr-papirub.ja.json';
import drPapirubIt from './suppliers-i18n/dr-papirub.it.json';
import drPapirubDe from './suppliers-i18n/dr-papirub.de.json';
import drPapirubFr from './suppliers-i18n/dr-papirub.fr.json';
import drPapirubTr from './suppliers-i18n/dr-papirub.tr.json';
import drPapirubEs from './suppliers-i18n/dr-papirub.es.json';
import drPapirubPt from './suppliers-i18n/dr-papirub.pt.json';
import drPapirubHe from './suppliers-i18n/dr-papirub.he.json';
import drPapirubHi from './suppliers-i18n/dr-papirub.hi.json';
import drPapirubAr from './suppliers-i18n/dr-papirub.ar.json';
import drPapirubCatalog from './suppliers-i18n/dr-papirub.catalog.json';
import watiForSkinRu from './suppliers-i18n/wati-for-skin.ru.json';
import watiForSkinEn from './suppliers-i18n/wati-for-skin.en.json';
import watiForSkinKo from './suppliers-i18n/wati-for-skin.ko.json';
import watiForSkinZh from './suppliers-i18n/wati-for-skin.zh.json';
import watiForSkinJa from './suppliers-i18n/wati-for-skin.ja.json';
import watiForSkinIt from './suppliers-i18n/wati-for-skin.it.json';
import watiForSkinDe from './suppliers-i18n/wati-for-skin.de.json';
import watiForSkinFr from './suppliers-i18n/wati-for-skin.fr.json';
import watiForSkinTr from './suppliers-i18n/wati-for-skin.tr.json';
import watiForSkinEs from './suppliers-i18n/wati-for-skin.es.json';
import watiForSkinPt from './suppliers-i18n/wati-for-skin.pt.json';
import watiForSkinHe from './suppliers-i18n/wati-for-skin.he.json';
import watiForSkinHi from './suppliers-i18n/wati-for-skin.hi.json';
import watiForSkinAr from './suppliers-i18n/wati-for-skin.ar.json';
import watiForSkinCatalog from './suppliers-i18n/wati-for-skin.catalog.json';
import oanicRu from './suppliers-i18n/oanic.ru.json';
import { agafarProfile } from './agafar';
import { toneverProfile, toneverLines } from './tonever';
import { localizedContent } from '../i18n/strict-content';
import oanicEn from './suppliers-i18n/oanic.en.json';
import oanicKo from './suppliers-i18n/oanic.ko.json';
import oanicZh from './suppliers-i18n/oanic.zh.json';
import oanicJa from './suppliers-i18n/oanic.ja.json';
import oanicIt from './suppliers-i18n/oanic.it.json';
import oanicDe from './suppliers-i18n/oanic.de.json';
import oanicFr from './suppliers-i18n/oanic.fr.json';
import oanicEs from './suppliers-i18n/oanic.es.json';
import oanicPt from './suppliers-i18n/oanic.pt.json';
import oanicHe from './suppliers-i18n/oanic.he.json';
import oanicHi from './suppliers-i18n/oanic.hi.json';
import oanicTr from './suppliers-i18n/oanic.tr.json';
import oanicAr from './suppliers-i18n/oanic.ar.json';
import oanicCatalog from './suppliers-i18n/oanic.catalog.json';
import oanicLines from './suppliers-i18n/oanic.lines.json';
/* Real suppliers published WITH written consent.
   First entry: SANTE COSMETICS / Dr.SANTE (InterCHARM Korea 2026; written consent
   to publish logo, product images and catalogs on the Teranova platform, 2026-07-20).

   Content is localized per language in `i18n` (ru is the source of truth). Neutral,
   language-independent fields (slug, name, brand, status, brand colors) live on the
   profile itself. This shape is what the supplier pipeline fills per company.

   RULES honored (docs/CONTENT-RULES.md): status 'provided' (fair, not a factory
   visit); origin "Korea" only (no city); no invented metrics or unverified certs;
   no supplier personal contacts (contact via Teranova). All copy from the supplier's
   own site/catalog. */
import type { CategoryKey, CountryKey } from './site';
import { isHiddenSupplier } from './site';
import doobomRu from './suppliers-i18n/doobom.ru.json';
import doobomEn from './suppliers-i18n/doobom.en.json';
import doobomKo from './suppliers-i18n/doobom.ko.json';
import doobomZh from './suppliers-i18n/doobom.zh.json';
import doobomJa from './suppliers-i18n/doobom.ja.json';
import doobomIt from './suppliers-i18n/doobom.it.json';
import doobomDe from './suppliers-i18n/doobom.de.json';
import doobomFr from './suppliers-i18n/doobom.fr.json';
import doobomTr from './suppliers-i18n/doobom.tr.json';
import doobomEs from './suppliers-i18n/doobom.es.json';
import doobomPt from './suppliers-i18n/doobom.pt.json';
import doobomHe from './suppliers-i18n/doobom.he.json';
import doobomAr from './suppliers-i18n/doobom.ar.json';
import doobomHi from './suppliers-i18n/doobom.hi.json';
import doobomCatalog from './suppliers-i18n/doobom.catalog.json';
import cocoRu from './suppliers-i18n/cocospack.ru.json';
import cocoCatalog from './suppliers-i18n/cocospack.catalog.json';
import cocoEn from './suppliers-i18n/cocospack.en.json';
import cocoKo from './suppliers-i18n/cocospack.ko.json';
import cocoZh from './suppliers-i18n/cocospack.zh.json';
import cocoJa from './suppliers-i18n/cocospack.ja.json';
import cocoIt from './suppliers-i18n/cocospack.it.json';
import cocoDe from './suppliers-i18n/cocospack.de.json';
import cocoFr from './suppliers-i18n/cocospack.fr.json';
import cocoTr from './suppliers-i18n/cocospack.tr.json';
import cocoEs from './suppliers-i18n/cocospack.es.json';
import cocoPt from './suppliers-i18n/cocospack.pt.json';
import cocoHe from './suppliers-i18n/cocospack.he.json';
import cocoAr from './suppliers-i18n/cocospack.ar.json';
import cocoHi from './suppliers-i18n/cocospack.hi.json';
import sunpureRu from './suppliers-i18n/sunpure.ru.json';
import sunpureEn from './suppliers-i18n/sunpure.en.json';
import sunpureKo from './suppliers-i18n/sunpure.ko.json';
import sunpureZh from './suppliers-i18n/sunpure.zh.json';
import sunpureJa from './suppliers-i18n/sunpure.ja.json';
import sunpureIt from './suppliers-i18n/sunpure.it.json';
import sunpureDe from './suppliers-i18n/sunpure.de.json';
import sunpureFr from './suppliers-i18n/sunpure.fr.json';
import sunpureTr from './suppliers-i18n/sunpure.tr.json';
import sunpureEs from './suppliers-i18n/sunpure.es.json';
import sunpurePt from './suppliers-i18n/sunpure.pt.json';
import sunpureHe from './suppliers-i18n/sunpure.he.json';
import sunpureHi from './suppliers-i18n/sunpure.hi.json';
import sunpureAr from './suppliers-i18n/sunpure.ar.json';
import sunpureCatalog from './suppliers-i18n/sunpure.catalog.json';
import maoomRu from './suppliers-i18n/maoom.ru.json';
import maoomEn from './suppliers-i18n/maoom.en.json';
import maoomKo from './suppliers-i18n/maoom.ko.json';
import maoomZh from './suppliers-i18n/maoom.zh.json';
import maoomJa from './suppliers-i18n/maoom.ja.json';
import maoomIt from './suppliers-i18n/maoom.it.json';
import maoomDe from './suppliers-i18n/maoom.de.json';
import maoomFr from './suppliers-i18n/maoom.fr.json';
import maoomTr from './suppliers-i18n/maoom.tr.json';
import maoomEs from './suppliers-i18n/maoom.es.json';
import maoomPt from './suppliers-i18n/maoom.pt.json';
import maoomHe from './suppliers-i18n/maoom.he.json';
import maoomHi from './suppliers-i18n/maoom.hi.json';
import maoomAr from './suppliers-i18n/maoom.ar.json';
import maoomCatalog from './suppliers-i18n/maoom.catalog.json';
import skinroomRu from './suppliers-i18n/skinroom.ru.json';
import skinroomEn from './suppliers-i18n/skinroom.en.json';
import skinroomKo from './suppliers-i18n/skinroom.ko.json';
import skinroomZh from './suppliers-i18n/skinroom.zh.json';
import skinroomJa from './suppliers-i18n/skinroom.ja.json';
import skinroomIt from './suppliers-i18n/skinroom.it.json';
import skinroomDe from './suppliers-i18n/skinroom.de.json';
import skinroomFr from './suppliers-i18n/skinroom.fr.json';
import skinroomTr from './suppliers-i18n/skinroom.tr.json';
import skinroomEs from './suppliers-i18n/skinroom.es.json';
import skinroomPt from './suppliers-i18n/skinroom.pt.json';
import skinroomHe from './suppliers-i18n/skinroom.he.json';
import skinroomHi from './suppliers-i18n/skinroom.hi.json';
import skinroomAr from './suppliers-i18n/skinroom.ar.json';
import skinroomCatalog from './suppliers-i18n/skinroom.catalog.json';
import joycosRu from './suppliers-i18n/joycos.ru.json';
import joycosEn from './suppliers-i18n/joycos.en.json';
import joycosKo from './suppliers-i18n/joycos.ko.json';
import joycosZh from './suppliers-i18n/joycos.zh.json';
import joycosJa from './suppliers-i18n/joycos.ja.json';
import joycosIt from './suppliers-i18n/joycos.it.json';
import joycosDe from './suppliers-i18n/joycos.de.json';
import joycosFr from './suppliers-i18n/joycos.fr.json';
import joycosTr from './suppliers-i18n/joycos.tr.json';
import joycosEs from './suppliers-i18n/joycos.es.json';
import joycosPt from './suppliers-i18n/joycos.pt.json';
import joycosHe from './suppliers-i18n/joycos.he.json';
import joycosHi from './suppliers-i18n/joycos.hi.json';
import joycosAr from './suppliers-i18n/joycos.ar.json';
import joycosCatalog from './suppliers-i18n/joycos.catalog.json';
import hanscosRu from './suppliers-i18n/hanscos.ru.json';
import hanscosEn from './suppliers-i18n/hanscos.en.json';
import hanscosKo from './suppliers-i18n/hanscos.ko.json';
import hanscosZh from './suppliers-i18n/hanscos.zh.json';
import hanscosJa from './suppliers-i18n/hanscos.ja.json';
import hanscosIt from './suppliers-i18n/hanscos.it.json';
import hanscosDe from './suppliers-i18n/hanscos.de.json';
import hanscosFr from './suppliers-i18n/hanscos.fr.json';
import hanscosTr from './suppliers-i18n/hanscos.tr.json';
import hanscosEs from './suppliers-i18n/hanscos.es.json';
import hanscosPt from './suppliers-i18n/hanscos.pt.json';
import hanscosHe from './suppliers-i18n/hanscos.he.json';
import hanscosHi from './suppliers-i18n/hanscos.hi.json';
import hanscosAr from './suppliers-i18n/hanscos.ar.json';
import hanscosCatalog from './suppliers-i18n/hanscos.catalog.json';
import bioptRu from './suppliers-i18n/biopt.ru.json';
import bioptEn from './suppliers-i18n/biopt.en.json';
import bioptKo from './suppliers-i18n/biopt.ko.json';
import bioptZh from './suppliers-i18n/biopt.zh.json';
import bioptJa from './suppliers-i18n/biopt.ja.json';
import bioptIt from './suppliers-i18n/biopt.it.json';
import bioptDe from './suppliers-i18n/biopt.de.json';
import bioptFr from './suppliers-i18n/biopt.fr.json';
import bioptTr from './suppliers-i18n/biopt.tr.json';
import bioptEs from './suppliers-i18n/biopt.es.json';
import bioptPt from './suppliers-i18n/biopt.pt.json';
import bioptHe from './suppliers-i18n/biopt.he.json';
import bioptHi from './suppliers-i18n/biopt.hi.json';
import bioptAr from './suppliers-i18n/biopt.ar.json';
import bioptCatalog from './suppliers-i18n/biopt.catalog.json';
import loobeeRu from './suppliers-i18n/loobee.ru.json';
import loobeeEn from './suppliers-i18n/loobee.en.json';
import loobeeKo from './suppliers-i18n/loobee.ko.json';
import loobeeZh from './suppliers-i18n/loobee.zh.json';
import loobeeJa from './suppliers-i18n/loobee.ja.json';
import loobeeIt from './suppliers-i18n/loobee.it.json';
import loobeeDe from './suppliers-i18n/loobee.de.json';
import loobeeFr from './suppliers-i18n/loobee.fr.json';
import loobeeTr from './suppliers-i18n/loobee.tr.json';
import loobeeEs from './suppliers-i18n/loobee.es.json';
import loobeePt from './suppliers-i18n/loobee.pt.json';
import loobeeHe from './suppliers-i18n/loobee.he.json';
import loobeeHi from './suppliers-i18n/loobee.hi.json';
import loobeeAr from './suppliers-i18n/loobee.ar.json';
import loobeeCatalog from './suppliers-i18n/loobee.catalog.json';
import slRu from './suppliers-i18n/slow-lounge.ru.json';
import slEn from './suppliers-i18n/slow-lounge.en.json';
import slKo from './suppliers-i18n/slow-lounge.ko.json';
import slZh from './suppliers-i18n/slow-lounge.zh.json';
import slJa from './suppliers-i18n/slow-lounge.ja.json';
import slIt from './suppliers-i18n/slow-lounge.it.json';
import slDe from './suppliers-i18n/slow-lounge.de.json';
import slFr from './suppliers-i18n/slow-lounge.fr.json';
import slTr from './suppliers-i18n/slow-lounge.tr.json';
import slEs from './suppliers-i18n/slow-lounge.es.json';
import slPt from './suppliers-i18n/slow-lounge.pt.json';
import slHe from './suppliers-i18n/slow-lounge.he.json';
import slHi from './suppliers-i18n/slow-lounge.hi.json';
import slAr from './suppliers-i18n/slow-lounge.ar.json';
import slCatalog from './suppliers-i18n/slow-lounge.catalog.json';
import abRu from './suppliers-i18n/aberede.ru.json';
import abEn from './suppliers-i18n/aberede.en.json';
import abKo from './suppliers-i18n/aberede.ko.json';
import abZh from './suppliers-i18n/aberede.zh.json';
import abJa from './suppliers-i18n/aberede.ja.json';
import abIt from './suppliers-i18n/aberede.it.json';
import abDe from './suppliers-i18n/aberede.de.json';
import abFr from './suppliers-i18n/aberede.fr.json';
import abTr from './suppliers-i18n/aberede.tr.json';
import abEs from './suppliers-i18n/aberede.es.json';
import abPt from './suppliers-i18n/aberede.pt.json';
import abHe from './suppliers-i18n/aberede.he.json';
import abHi from './suppliers-i18n/aberede.hi.json';
import abAr from './suppliers-i18n/aberede.ar.json';
import abCatalog from './suppliers-i18n/aberede.catalog.json';
import aoiRu from './suppliers-i18n/aoi.ru.json';
import aoiEn from './suppliers-i18n/aoi.en.json';
import aoiKo from './suppliers-i18n/aoi.ko.json';
import aoiZh from './suppliers-i18n/aoi.zh.json';
import aoiJa from './suppliers-i18n/aoi.ja.json';
import aoiIt from './suppliers-i18n/aoi.it.json';
import aoiDe from './suppliers-i18n/aoi.de.json';
import aoiFr from './suppliers-i18n/aoi.fr.json';
import aoiTr from './suppliers-i18n/aoi.tr.json';
import aoiEs from './suppliers-i18n/aoi.es.json';
import aoiPt from './suppliers-i18n/aoi.pt.json';
import aoiHe from './suppliers-i18n/aoi.he.json';
import aoiHi from './suppliers-i18n/aoi.hi.json';
import aoiAr from './suppliers-i18n/aoi.ar.json';
import aoiCatalog from './suppliers-i18n/aoi.catalog.json';
import aoiLines from './suppliers-i18n/aoi.lines.json';
import fauRu from './suppliers-i18n/fau.ru.json';
import fauEn from './suppliers-i18n/fau.en.json';
import fauKo from './suppliers-i18n/fau.ko.json';
import fauZh from './suppliers-i18n/fau.zh.json';
import fauJa from './suppliers-i18n/fau.ja.json';
import fauIt from './suppliers-i18n/fau.it.json';
import fauDe from './suppliers-i18n/fau.de.json';
import fauFr from './suppliers-i18n/fau.fr.json';
import fauTr from './suppliers-i18n/fau.tr.json';
import fauEs from './suppliers-i18n/fau.es.json';
import fauPt from './suppliers-i18n/fau.pt.json';
import fauHe from './suppliers-i18n/fau.he.json';
import fauAr from './suppliers-i18n/fau.ar.json';
import fauHi from './suppliers-i18n/fau.hi.json';
import fauCatalog from './suppliers-i18n/fau.catalog.json';
import agerinRu from './suppliers-i18n/agerin.ru.json';
import agerinEn from './suppliers-i18n/agerin.en.json';
import agerinKo from './suppliers-i18n/agerin.ko.json';
import agerinZh from './suppliers-i18n/agerin.zh.json';
import agerinJa from './suppliers-i18n/agerin.ja.json';
import agerinIt from './suppliers-i18n/agerin.it.json';
import agerinDe from './suppliers-i18n/agerin.de.json';
import agerinFr from './suppliers-i18n/agerin.fr.json';
import agerinTr from './suppliers-i18n/agerin.tr.json';
import agerinEs from './suppliers-i18n/agerin.es.json';
import agerinPt from './suppliers-i18n/agerin.pt.json';
import agerinHe from './suppliers-i18n/agerin.he.json';
import agerinHi from './suppliers-i18n/agerin.hi.json';
import agerinAr from './suppliers-i18n/agerin.ar.json';
import agerinCatalog from './suppliers-i18n/agerin.catalog.json';
import sprxRu from './suppliers-i18n/sprx.ru.json';
import sprxEn from './suppliers-i18n/sprx.en.json';
import sprxKo from './suppliers-i18n/sprx.ko.json';
import sprxZh from './suppliers-i18n/sprx.zh.json';
import sprxJa from './suppliers-i18n/sprx.ja.json';
import sprxIt from './suppliers-i18n/sprx.it.json';
import sprxDe from './suppliers-i18n/sprx.de.json';
import sprxFr from './suppliers-i18n/sprx.fr.json';
import sprxTr from './suppliers-i18n/sprx.tr.json';
import sprxEs from './suppliers-i18n/sprx.es.json';
import sprxPt from './suppliers-i18n/sprx.pt.json';
import sprxHe from './suppliers-i18n/sprx.he.json';
import sprxHi from './suppliers-i18n/sprx.hi.json';
import sprxAr from './suppliers-i18n/sprx.ar.json';
import sprxCatalog from './suppliers-i18n/sprx.catalog.json';
import btfRu from './suppliers-i18n/btf.ru.json';
import btfEn from './suppliers-i18n/btf.en.json';
import btfKo from './suppliers-i18n/btf.ko.json';
import btfZh from './suppliers-i18n/btf.zh.json';
import btfJa from './suppliers-i18n/btf.ja.json';
import btfIt from './suppliers-i18n/btf.it.json';
import btfDe from './suppliers-i18n/btf.de.json';
import btfFr from './suppliers-i18n/btf.fr.json';
import btfTr from './suppliers-i18n/btf.tr.json';
import btfEs from './suppliers-i18n/btf.es.json';
import btfPt from './suppliers-i18n/btf.pt.json';
import btfHe from './suppliers-i18n/btf.he.json';
import btfHi from './suppliers-i18n/btf.hi.json';
import btfAr from './suppliers-i18n/btf.ar.json';
import btfCatalog from './suppliers-i18n/btf.catalog.json';
import btfLines from './suppliers-i18n/btf.lines.json';
import desertFreeRu from './suppliers-i18n/desert-free.ru.json';
import desertFreeEn from './suppliers-i18n/desert-free.en.json';
import desertFreeKo from './suppliers-i18n/desert-free.ko.json';
import desertFreeZh from './suppliers-i18n/desert-free.zh.json';
import desertFreeJa from './suppliers-i18n/desert-free.ja.json';
import desertFreeIt from './suppliers-i18n/desert-free.it.json';
import desertFreeDe from './suppliers-i18n/desert-free.de.json';
import desertFreeFr from './suppliers-i18n/desert-free.fr.json';
import desertFreeTr from './suppliers-i18n/desert-free.tr.json';
import desertFreeEs from './suppliers-i18n/desert-free.es.json';
import desertFreePt from './suppliers-i18n/desert-free.pt.json';
import desertFreeHe from './suppliers-i18n/desert-free.he.json';
import desertFreeAr from './suppliers-i18n/desert-free.ar.json';
import desertFreeHi from './suppliers-i18n/desert-free.hi.json';
import desertFreeCatalog from './suppliers-i18n/desert-free.catalog.json';
import desertFreeLines from './suppliers-i18n/desert-free.lines.json';
import drPeloRu from './suppliers-i18n/dr-pelo.ru.json';
import drPeloEn from './suppliers-i18n/dr-pelo.en.json';
import drPeloKo from './suppliers-i18n/dr-pelo.ko.json';
import drPeloZh from './suppliers-i18n/dr-pelo.zh.json';
import drPeloJa from './suppliers-i18n/dr-pelo.ja.json';
import drPeloIt from './suppliers-i18n/dr-pelo.it.json';
import drPeloDe from './suppliers-i18n/dr-pelo.de.json';
import drPeloFr from './suppliers-i18n/dr-pelo.fr.json';
import drPeloTr from './suppliers-i18n/dr-pelo.tr.json';
import drPeloEs from './suppliers-i18n/dr-pelo.es.json';
import drPeloPt from './suppliers-i18n/dr-pelo.pt.json';
import drPeloHe from './suppliers-i18n/dr-pelo.he.json';
import drPeloAr from './suppliers-i18n/dr-pelo.ar.json';
import drPeloHi from './suppliers-i18n/dr-pelo.hi.json';
import drPeloCatalog from './suppliers-i18n/dr-pelo.catalog.json';
import armingRu from './suppliers-i18n/arming.ru.json';
import armingEn from './suppliers-i18n/arming.en.json';
import armingKo from './suppliers-i18n/arming.ko.json';
import armingZh from './suppliers-i18n/arming.zh.json';
import armingJa from './suppliers-i18n/arming.ja.json';
import armingIt from './suppliers-i18n/arming.it.json';
import armingDe from './suppliers-i18n/arming.de.json';
import armingFr from './suppliers-i18n/arming.fr.json';
import armingTr from './suppliers-i18n/arming.tr.json';
import armingEs from './suppliers-i18n/arming.es.json';
import armingPt from './suppliers-i18n/arming.pt.json';
import armingHe from './suppliers-i18n/arming.he.json';
import armingHi from './suppliers-i18n/arming.hi.json';
import armingAr from './suppliers-i18n/arming.ar.json';
import armingCatalog from './suppliers-i18n/arming.catalog.json';
import whamisaRu from './suppliers-i18n/whamisa.ru.json';
import whamisaEn from './suppliers-i18n/whamisa.en.json';
import whamisaKo from './suppliers-i18n/whamisa.ko.json';
import whamisaZh from './suppliers-i18n/whamisa.zh.json';
import whamisaJa from './suppliers-i18n/whamisa.ja.json';
import whamisaIt from './suppliers-i18n/whamisa.it.json';
import whamisaDe from './suppliers-i18n/whamisa.de.json';
import whamisaFr from './suppliers-i18n/whamisa.fr.json';
import whamisaTr from './suppliers-i18n/whamisa.tr.json';
import whamisaEs from './suppliers-i18n/whamisa.es.json';
import whamisaPt from './suppliers-i18n/whamisa.pt.json';
import whamisaHe from './suppliers-i18n/whamisa.he.json';
import whamisaHi from './suppliers-i18n/whamisa.hi.json';
import whamisaAr from './suppliers-i18n/whamisa.ar.json';
import whamisaCatalog from './suppliers-i18n/whamisa.catalog.json';
import veoBiotechRu from './suppliers-i18n/veo-biotech.ru.json';
import veoBiotechEn from './suppliers-i18n/veo-biotech.en.json';
import veoBiotechKo from './suppliers-i18n/veo-biotech.ko.json';
import veoBiotechZh from './suppliers-i18n/veo-biotech.zh.json';
import veoBiotechJa from './suppliers-i18n/veo-biotech.ja.json';
import veoBiotechIt from './suppliers-i18n/veo-biotech.it.json';
import veoBiotechDe from './suppliers-i18n/veo-biotech.de.json';
import veoBiotechFr from './suppliers-i18n/veo-biotech.fr.json';
import veoBiotechTr from './suppliers-i18n/veo-biotech.tr.json';
import veoBiotechEs from './suppliers-i18n/veo-biotech.es.json';
import veoBiotechPt from './suppliers-i18n/veo-biotech.pt.json';
import veoBiotechHe from './suppliers-i18n/veo-biotech.he.json';
import veoBiotechHi from './suppliers-i18n/veo-biotech.hi.json';
import veoBiotechAr from './suppliers-i18n/veo-biotech.ar.json';
import veoBiotechCatalog from './suppliers-i18n/veo-biotech.catalog.json';
import themaqueenRu from './suppliers-i18n/themaqueen.ru.json';
import themaqueenEn from './suppliers-i18n/themaqueen.en.json';
import themaqueenKo from './suppliers-i18n/themaqueen.ko.json';
import themaqueenZh from './suppliers-i18n/themaqueen.zh.json';
import themaqueenJa from './suppliers-i18n/themaqueen.ja.json';
import themaqueenIt from './suppliers-i18n/themaqueen.it.json';
import themaqueenDe from './suppliers-i18n/themaqueen.de.json';
import themaqueenFr from './suppliers-i18n/themaqueen.fr.json';
import themaqueenTr from './suppliers-i18n/themaqueen.tr.json';
import themaqueenEs from './suppliers-i18n/themaqueen.es.json';
import themaqueenPt from './suppliers-i18n/themaqueen.pt.json';
import themaqueenHe from './suppliers-i18n/themaqueen.he.json';
import themaqueenHi from './suppliers-i18n/themaqueen.hi.json';
import themaqueenAr from './suppliers-i18n/themaqueen.ar.json';
import acfitRu from './suppliers-i18n/acfit.ru.json';
import acfitEn from './suppliers-i18n/acfit.en.json';
import acfitKo from './suppliers-i18n/acfit.ko.json';
import acfitZh from './suppliers-i18n/acfit.zh.json';
import acfitJa from './suppliers-i18n/acfit.ja.json';
import acfitIt from './suppliers-i18n/acfit.it.json';
import acfitDe from './suppliers-i18n/acfit.de.json';
import acfitFr from './suppliers-i18n/acfit.fr.json';
import acfitTr from './suppliers-i18n/acfit.tr.json';
import acfitEs from './suppliers-i18n/acfit.es.json';
import acfitPt from './suppliers-i18n/acfit.pt.json';
import acfitHe from './suppliers-i18n/acfit.he.json';
import acfitHi from './suppliers-i18n/acfit.hi.json';
import acfitAr from './suppliers-i18n/acfit.ar.json';
import acfitCatalog from './suppliers-i18n/acfit.catalog.json';
import plkLiftRu from './suppliers-i18n/plk-lift.ru.json';
import plkLiftEn from './suppliers-i18n/plk-lift.en.json';
import plkLiftKo from './suppliers-i18n/plk-lift.ko.json';
import plkLiftZh from './suppliers-i18n/plk-lift.zh.json';
import plkLiftJa from './suppliers-i18n/plk-lift.ja.json';
import plkLiftIt from './suppliers-i18n/plk-lift.it.json';
import plkLiftDe from './suppliers-i18n/plk-lift.de.json';
import plkLiftFr from './suppliers-i18n/plk-lift.fr.json';
import plkLiftTr from './suppliers-i18n/plk-lift.tr.json';
import plkLiftEs from './suppliers-i18n/plk-lift.es.json';
import plkLiftPt from './suppliers-i18n/plk-lift.pt.json';
import plkLiftHe from './suppliers-i18n/plk-lift.he.json';
import plkLiftHi from './suppliers-i18n/plk-lift.hi.json';
import plkLiftAr from './suppliers-i18n/plk-lift.ar.json';
import plkLiftCatalog from './suppliers-i18n/plk-lift.catalog.json';
import oavoRu from './suppliers-i18n/oavo.ru.json';
import oavoEn from './suppliers-i18n/oavo.en.json';
import oavoKo from './suppliers-i18n/oavo.ko.json';
import oavoZh from './suppliers-i18n/oavo.zh.json';
import oavoJa from './suppliers-i18n/oavo.ja.json';
import oavoIt from './suppliers-i18n/oavo.it.json';
import oavoDe from './suppliers-i18n/oavo.de.json';
import oavoFr from './suppliers-i18n/oavo.fr.json';
import oavoTr from './suppliers-i18n/oavo.tr.json';
import oavoEs from './suppliers-i18n/oavo.es.json';
import oavoPt from './suppliers-i18n/oavo.pt.json';
import oavoHe from './suppliers-i18n/oavo.he.json';
import oavoHi from './suppliers-i18n/oavo.hi.json';
import oavoAr from './suppliers-i18n/oavo.ar.json';
import aromaflavumRu from './suppliers-i18n/aromaflavum.ru.json';
import aromaflavumEn from './suppliers-i18n/aromaflavum.en.json';
import aromaflavumKo from './suppliers-i18n/aromaflavum.ko.json';
import aromaflavumZh from './suppliers-i18n/aromaflavum.zh.json';
import aromaflavumJa from './suppliers-i18n/aromaflavum.ja.json';
import aromaflavumIt from './suppliers-i18n/aromaflavum.it.json';
import aromaflavumDe from './suppliers-i18n/aromaflavum.de.json';
import aromaflavumFr from './suppliers-i18n/aromaflavum.fr.json';
import aromaflavumTr from './suppliers-i18n/aromaflavum.tr.json';
import aromaflavumEs from './suppliers-i18n/aromaflavum.es.json';
import aromaflavumPt from './suppliers-i18n/aromaflavum.pt.json';
import aromaflavumHe from './suppliers-i18n/aromaflavum.he.json';
import aromaflavumHi from './suppliers-i18n/aromaflavum.hi.json';
import aromaflavumAr from './suppliers-i18n/aromaflavum.ar.json';
import koyRu from './suppliers-i18n/koy.ru.json';
import koyEn from './suppliers-i18n/koy.en.json';
import koyKo from './suppliers-i18n/koy.ko.json';
import koyZh from './suppliers-i18n/koy.zh.json';
import koyJa from './suppliers-i18n/koy.ja.json';
import koyIt from './suppliers-i18n/koy.it.json';
import koyDe from './suppliers-i18n/koy.de.json';
import koyFr from './suppliers-i18n/koy.fr.json';
import koyTr from './suppliers-i18n/koy.tr.json';
import koyEs from './suppliers-i18n/koy.es.json';
import koyPt from './suppliers-i18n/koy.pt.json';
import koyHe from './suppliers-i18n/koy.he.json';
import koyHi from './suppliers-i18n/koy.hi.json';
import koyAr from './suppliers-i18n/koy.ar.json';
import koyCatalog from './suppliers-i18n/koy.catalog.json';
import doctorsSecretRu from './suppliers-i18n/doctors-secret.ru.json';
import doctorsSecretEn from './suppliers-i18n/doctors-secret.en.json';
import doctorsSecretKo from './suppliers-i18n/doctors-secret.ko.json';
import doctorsSecretZh from './suppliers-i18n/doctors-secret.zh.json';
import doctorsSecretJa from './suppliers-i18n/doctors-secret.ja.json';
import doctorsSecretIt from './suppliers-i18n/doctors-secret.it.json';
import doctorsSecretDe from './suppliers-i18n/doctors-secret.de.json';
import doctorsSecretFr from './suppliers-i18n/doctors-secret.fr.json';
import doctorsSecretTr from './suppliers-i18n/doctors-secret.tr.json';
import doctorsSecretEs from './suppliers-i18n/doctors-secret.es.json';
import doctorsSecretPt from './suppliers-i18n/doctors-secret.pt.json';
import doctorsSecretHe from './suppliers-i18n/doctors-secret.he.json';
import doctorsSecretHi from './suppliers-i18n/doctors-secret.hi.json';
import doctorsSecretAr from './suppliers-i18n/doctors-secret.ar.json';
import doctorsSecretCatalog from './suppliers-i18n/doctors-secret.catalog.json';
import jellykoRu from './suppliers-i18n/jellyko.ru.json';
import jellykoEn from './suppliers-i18n/jellyko.en.json';
import jellykoKo from './suppliers-i18n/jellyko.ko.json';
import jellykoZh from './suppliers-i18n/jellyko.zh.json';
import jellykoJa from './suppliers-i18n/jellyko.ja.json';
import jellykoIt from './suppliers-i18n/jellyko.it.json';
import jellykoDe from './suppliers-i18n/jellyko.de.json';
import jellykoFr from './suppliers-i18n/jellyko.fr.json';
import jellykoTr from './suppliers-i18n/jellyko.tr.json';
import jellykoEs from './suppliers-i18n/jellyko.es.json';
import jellykoPt from './suppliers-i18n/jellyko.pt.json';
import jellykoHe from './suppliers-i18n/jellyko.he.json';
import jellykoHi from './suppliers-i18n/jellyko.hi.json';
import jellykoAr from './suppliers-i18n/jellyko.ar.json';
import jellykoCatalog from './suppliers-i18n/jellyko.catalog.json';
import jellykoLines from './suppliers-i18n/jellyko.lines.json';
import cheon365Ru from './suppliers-i18n/cheon365.ru.json';
import cheon365En from './suppliers-i18n/cheon365.en.json';
import cheon365Ko from './suppliers-i18n/cheon365.ko.json';
import cheon365Zh from './suppliers-i18n/cheon365.zh.json';
import cheon365Ja from './suppliers-i18n/cheon365.ja.json';
import cheon365It from './suppliers-i18n/cheon365.it.json';
import cheon365De from './suppliers-i18n/cheon365.de.json';
import cheon365Fr from './suppliers-i18n/cheon365.fr.json';
import cheon365Tr from './suppliers-i18n/cheon365.tr.json';
import cheon365Es from './suppliers-i18n/cheon365.es.json';
import cheon365Pt from './suppliers-i18n/cheon365.pt.json';
import cheon365He from './suppliers-i18n/cheon365.he.json';
import cheon365Ar from './suppliers-i18n/cheon365.ar.json';
import cheon365Hi from './suppliers-i18n/cheon365.hi.json';
import cheon365Catalog from './suppliers-i18n/cheon365.catalog.json';
import dailycommaRu from './suppliers-i18n/dailycomma.ru.json';
import dailycommaEn from './suppliers-i18n/dailycomma.en.json';
import dailycommaKo from './suppliers-i18n/dailycomma.ko.json';
import dailycommaZh from './suppliers-i18n/dailycomma.zh.json';
import dailycommaJa from './suppliers-i18n/dailycomma.ja.json';
import dailycommaIt from './suppliers-i18n/dailycomma.it.json';
import dailycommaDe from './suppliers-i18n/dailycomma.de.json';
import dailycommaFr from './suppliers-i18n/dailycomma.fr.json';
import dailycommaTr from './suppliers-i18n/dailycomma.tr.json';
import dailycommaEs from './suppliers-i18n/dailycomma.es.json';
import dailycommaPt from './suppliers-i18n/dailycomma.pt.json';
import dailycommaHe from './suppliers-i18n/dailycomma.he.json';
import dailycommaAr from './suppliers-i18n/dailycomma.ar.json';
import dailycommaHi from './suppliers-i18n/dailycomma.hi.json';
import dailycommaCatalog from './suppliers-i18n/dailycomma.catalog.json';
import abeltyRu from './suppliers-i18n/abelty.ru.json';
import abeltyEn from './suppliers-i18n/abelty.en.json';
import abeltyKo from './suppliers-i18n/abelty.ko.json';
import abeltyZh from './suppliers-i18n/abelty.zh.json';
import abeltyJa from './suppliers-i18n/abelty.ja.json';
import abeltyIt from './suppliers-i18n/abelty.it.json';
import abeltyDe from './suppliers-i18n/abelty.de.json';
import abeltyFr from './suppliers-i18n/abelty.fr.json';
import abeltyTr from './suppliers-i18n/abelty.tr.json';
import abeltyEs from './suppliers-i18n/abelty.es.json';
import abeltyPt from './suppliers-i18n/abelty.pt.json';
import abeltyHe from './suppliers-i18n/abelty.he.json';
import abeltyHi from './suppliers-i18n/abelty.hi.json';
import abeltyAr from './suppliers-i18n/abelty.ar.json';
import abeltyCatalog from './suppliers-i18n/abelty.catalog.json';
import ceteraRu from './suppliers-i18n/cetera.ru.json';
import ceteraEn from './suppliers-i18n/cetera.en.json';
import ceteraKo from './suppliers-i18n/cetera.ko.json';
import ceteraZh from './suppliers-i18n/cetera.zh.json';
import ceteraJa from './suppliers-i18n/cetera.ja.json';
import ceteraIt from './suppliers-i18n/cetera.it.json';
import ceteraDe from './suppliers-i18n/cetera.de.json';
import ceteraFr from './suppliers-i18n/cetera.fr.json';
import ceteraTr from './suppliers-i18n/cetera.tr.json';
import ceteraEs from './suppliers-i18n/cetera.es.json';
import ceteraPt from './suppliers-i18n/cetera.pt.json';
import ceteraHe from './suppliers-i18n/cetera.he.json';
import ceteraHi from './suppliers-i18n/cetera.hi.json';
import ceteraAr from './suppliers-i18n/cetera.ar.json';
import ceteraCatalog from './suppliers-i18n/cetera.catalog.json';
import biomebiolabsRu from './suppliers-i18n/biomebiolabs.ru.json';
import biomebiolabsEn from './suppliers-i18n/biomebiolabs.en.json';
import biomebiolabsKo from './suppliers-i18n/biomebiolabs.ko.json';
import biomebiolabsZh from './suppliers-i18n/biomebiolabs.zh.json';
import biomebiolabsJa from './suppliers-i18n/biomebiolabs.ja.json';
import biomebiolabsIt from './suppliers-i18n/biomebiolabs.it.json';
import biomebiolabsDe from './suppliers-i18n/biomebiolabs.de.json';
import biomebiolabsFr from './suppliers-i18n/biomebiolabs.fr.json';
import biomebiolabsTr from './suppliers-i18n/biomebiolabs.tr.json';
import biomebiolabsEs from './suppliers-i18n/biomebiolabs.es.json';
import biomebiolabsPt from './suppliers-i18n/biomebiolabs.pt.json';
import biomebiolabsHe from './suppliers-i18n/biomebiolabs.he.json';
import biomebiolabsHi from './suppliers-i18n/biomebiolabs.hi.json';
import biomebiolabsAr from './suppliers-i18n/biomebiolabs.ar.json';
import biomebiolabsCatalog from './suppliers-i18n/biomebiolabs.catalog.json';
import naapRu from './suppliers-i18n/naap.ru.json';
import naapEn from './suppliers-i18n/naap.en.json';
import naapKo from './suppliers-i18n/naap.ko.json';
import naapZh from './suppliers-i18n/naap.zh.json';
import naapJa from './suppliers-i18n/naap.ja.json';
import naapIt from './suppliers-i18n/naap.it.json';
import naapDe from './suppliers-i18n/naap.de.json';
import naapFr from './suppliers-i18n/naap.fr.json';
import naapTr from './suppliers-i18n/naap.tr.json';
import naapEs from './suppliers-i18n/naap.es.json';
import naapPt from './suppliers-i18n/naap.pt.json';
import naapHe from './suppliers-i18n/naap.he.json';
import naapHi from './suppliers-i18n/naap.hi.json';
import naapAr from './suppliers-i18n/naap.ar.json';
import naapCatalog from './suppliers-i18n/naap.catalog.json';
import missmoreRu from './suppliers-i18n/missmore.ru.json';
import missmoreEn from './suppliers-i18n/missmore.en.json';
import missmoreKo from './suppliers-i18n/missmore.ko.json';
import missmoreZh from './suppliers-i18n/missmore.zh.json';
import missmoreJa from './suppliers-i18n/missmore.ja.json';
import missmoreIt from './suppliers-i18n/missmore.it.json';
import missmoreDe from './suppliers-i18n/missmore.de.json';
import missmoreFr from './suppliers-i18n/missmore.fr.json';
import missmoreTr from './suppliers-i18n/missmore.tr.json';
import missmoreEs from './suppliers-i18n/missmore.es.json';
import missmorePt from './suppliers-i18n/missmore.pt.json';
import missmoreHe from './suppliers-i18n/missmore.he.json';
import missmoreHi from './suppliers-i18n/missmore.hi.json';
import missmoreAr from './suppliers-i18n/missmore.ar.json';
import missmoreCatalog from './suppliers-i18n/missmore.catalog.json';
import dBraunersRu from './suppliers-i18n/d-brauners.ru.json';
import dBraunersEn from './suppliers-i18n/d-brauners.en.json';
import dBraunersKo from './suppliers-i18n/d-brauners.ko.json';
import dBraunersZh from './suppliers-i18n/d-brauners.zh.json';
import dBraunersJa from './suppliers-i18n/d-brauners.ja.json';
import dBraunersIt from './suppliers-i18n/d-brauners.it.json';
import dBraunersDe from './suppliers-i18n/d-brauners.de.json';
import dBraunersFr from './suppliers-i18n/d-brauners.fr.json';
import dBraunersTr from './suppliers-i18n/d-brauners.tr.json';
import dBraunersEs from './suppliers-i18n/d-brauners.es.json';
import dBraunersPt from './suppliers-i18n/d-brauners.pt.json';
import dBraunersHe from './suppliers-i18n/d-brauners.he.json';
import dBraunersHi from './suppliers-i18n/d-brauners.hi.json';
import dBraunersAr from './suppliers-i18n/d-brauners.ar.json';
import dBraunersCatalog from './suppliers-i18n/d-brauners.catalog.json';
import cellahealRu from './suppliers-i18n/cellaheal.ru.json';
import cellahealEn from './suppliers-i18n/cellaheal.en.json';
import cellahealKo from './suppliers-i18n/cellaheal.ko.json';
import cellahealZh from './suppliers-i18n/cellaheal.zh.json';
import cellahealJa from './suppliers-i18n/cellaheal.ja.json';
import cellahealIt from './suppliers-i18n/cellaheal.it.json';
import cellahealDe from './suppliers-i18n/cellaheal.de.json';
import cellahealFr from './suppliers-i18n/cellaheal.fr.json';
import cellahealTr from './suppliers-i18n/cellaheal.tr.json';
import cellahealEs from './suppliers-i18n/cellaheal.es.json';
import cellahealPt from './suppliers-i18n/cellaheal.pt.json';
import cellahealHe from './suppliers-i18n/cellaheal.he.json';
import cellahealHi from './suppliers-i18n/cellaheal.hi.json';
import cellahealAr from './suppliers-i18n/cellaheal.ar.json';
import cellahealCatalog from './suppliers-i18n/cellaheal.catalog.json';
import twoTigersRu from './suppliers-i18n/two-tigers.ru.json';
import twoTigersEn from './suppliers-i18n/two-tigers.en.json';
import twoTigersKo from './suppliers-i18n/two-tigers.ko.json';
import twoTigersZh from './suppliers-i18n/two-tigers.zh.json';
import twoTigersJa from './suppliers-i18n/two-tigers.ja.json';
import twoTigersIt from './suppliers-i18n/two-tigers.it.json';
import twoTigersDe from './suppliers-i18n/two-tigers.de.json';
import twoTigersFr from './suppliers-i18n/two-tigers.fr.json';
import twoTigersTr from './suppliers-i18n/two-tigers.tr.json';
import twoTigersEs from './suppliers-i18n/two-tigers.es.json';
import twoTigersPt from './suppliers-i18n/two-tigers.pt.json';
import twoTigersHe from './suppliers-i18n/two-tigers.he.json';
import twoTigersHi from './suppliers-i18n/two-tigers.hi.json';
import twoTigersAr from './suppliers-i18n/two-tigers.ar.json';
import veganNatureRu from './suppliers-i18n/vegan-nature.ru.json';
import veganNatureEn from './suppliers-i18n/vegan-nature.en.json';
import veganNatureKo from './suppliers-i18n/vegan-nature.ko.json';
import veganNatureZh from './suppliers-i18n/vegan-nature.zh.json';
import veganNatureJa from './suppliers-i18n/vegan-nature.ja.json';
import veganNatureIt from './suppliers-i18n/vegan-nature.it.json';
import veganNatureDe from './suppliers-i18n/vegan-nature.de.json';
import veganNatureFr from './suppliers-i18n/vegan-nature.fr.json';
import veganNatureTr from './suppliers-i18n/vegan-nature.tr.json';
import veganNatureEs from './suppliers-i18n/vegan-nature.es.json';
import veganNaturePt from './suppliers-i18n/vegan-nature.pt.json';
import veganNatureHe from './suppliers-i18n/vegan-nature.he.json';
import veganNatureHi from './suppliers-i18n/vegan-nature.hi.json';
import veganNatureAr from './suppliers-i18n/vegan-nature.ar.json';
import veganNatureCatalog from './suppliers-i18n/vegan-nature.catalog.json';
import veganNatureLines from './suppliers-i18n/vegan-nature.lines.json';
import duCosmeticRu from './suppliers-i18n/du-cosmetic.ru.json';
import duCosmeticEn from './suppliers-i18n/du-cosmetic.en.json';
import duCosmeticKo from './suppliers-i18n/du-cosmetic.ko.json';
import duCosmeticZh from './suppliers-i18n/du-cosmetic.zh.json';
import duCosmeticJa from './suppliers-i18n/du-cosmetic.ja.json';
import duCosmeticIt from './suppliers-i18n/du-cosmetic.it.json';
import duCosmeticDe from './suppliers-i18n/du-cosmetic.de.json';
import duCosmeticFr from './suppliers-i18n/du-cosmetic.fr.json';
import duCosmeticTr from './suppliers-i18n/du-cosmetic.tr.json';
import duCosmeticEs from './suppliers-i18n/du-cosmetic.es.json';
import duCosmeticPt from './suppliers-i18n/du-cosmetic.pt.json';
import duCosmeticHe from './suppliers-i18n/du-cosmetic.he.json';
import duCosmeticAr from './suppliers-i18n/du-cosmetic.ar.json';
import duCosmeticHi from './suppliers-i18n/du-cosmetic.hi.json';
import ooznaryRu from './suppliers-i18n/ooznary.ru.json';
import ooznaryEn from './suppliers-i18n/ooznary.en.json';
import ooznaryKo from './suppliers-i18n/ooznary.ko.json';
import ooznaryZh from './suppliers-i18n/ooznary.zh.json';
import ooznaryJa from './suppliers-i18n/ooznary.ja.json';
import ooznaryIt from './suppliers-i18n/ooznary.it.json';
import ooznaryDe from './suppliers-i18n/ooznary.de.json';
import ooznaryFr from './suppliers-i18n/ooznary.fr.json';
import ooznaryTr from './suppliers-i18n/ooznary.tr.json';
import ooznaryEs from './suppliers-i18n/ooznary.es.json';
import ooznaryPt from './suppliers-i18n/ooznary.pt.json';
import ooznaryHe from './suppliers-i18n/ooznary.he.json';
import ooznaryHi from './suppliers-i18n/ooznary.hi.json';
import ooznaryAr from './suppliers-i18n/ooznary.ar.json';
import ooznaryCatalog from './suppliers-i18n/ooznary.catalog.json';
import hiyoRu from './suppliers-i18n/hiyo.ru.json';
import hiyoEn from './suppliers-i18n/hiyo.en.json';
import hiyoKo from './suppliers-i18n/hiyo.ko.json';
import hiyoZh from './suppliers-i18n/hiyo.zh.json';
import hiyoJa from './suppliers-i18n/hiyo.ja.json';
import hiyoIt from './suppliers-i18n/hiyo.it.json';
import hiyoDe from './suppliers-i18n/hiyo.de.json';
import hiyoFr from './suppliers-i18n/hiyo.fr.json';
import hiyoTr from './suppliers-i18n/hiyo.tr.json';
import hiyoEs from './suppliers-i18n/hiyo.es.json';
import hiyoPt from './suppliers-i18n/hiyo.pt.json';
import hiyoHe from './suppliers-i18n/hiyo.he.json';
import hiyoHi from './suppliers-i18n/hiyo.hi.json';
import hiyoAr from './suppliers-i18n/hiyo.ar.json';
import dachenRu from './suppliers-i18n/dachen.ru.json';
import dachenEn from './suppliers-i18n/dachen.en.json';
import dachenKo from './suppliers-i18n/dachen.ko.json';
import dachenZh from './suppliers-i18n/dachen.zh.json';
import dachenJa from './suppliers-i18n/dachen.ja.json';
import dachenIt from './suppliers-i18n/dachen.it.json';
import dachenDe from './suppliers-i18n/dachen.de.json';
import dachenFr from './suppliers-i18n/dachen.fr.json';
import dachenTr from './suppliers-i18n/dachen.tr.json';
import dachenEs from './suppliers-i18n/dachen.es.json';
import dachenPt from './suppliers-i18n/dachen.pt.json';
import dachenHe from './suppliers-i18n/dachen.he.json';
import dachenAr from './suppliers-i18n/dachen.ar.json';
import dachenHi from './suppliers-i18n/dachen.hi.json';
import toptrendRu from './suppliers-i18n/toptrend.ru.json';
import toptrendEn from './suppliers-i18n/toptrend.en.json';
import toptrendKo from './suppliers-i18n/toptrend.ko.json';
import toptrendZh from './suppliers-i18n/toptrend.zh.json';
import toptrendJa from './suppliers-i18n/toptrend.ja.json';
import toptrendIt from './suppliers-i18n/toptrend.it.json';
import toptrendDe from './suppliers-i18n/toptrend.de.json';
import toptrendFr from './suppliers-i18n/toptrend.fr.json';
import toptrendTr from './suppliers-i18n/toptrend.tr.json';
import toptrendEs from './suppliers-i18n/toptrend.es.json';
import toptrendPt from './suppliers-i18n/toptrend.pt.json';
import toptrendHe from './suppliers-i18n/toptrend.he.json';
import toptrendHi from './suppliers-i18n/toptrend.hi.json';
import toptrendAr from './suppliers-i18n/toptrend.ar.json';
import mozScienceRu from './suppliers-i18n/moz-science.ru.json';
import mozScienceEn from './suppliers-i18n/moz-science.en.json';
import mozScienceKo from './suppliers-i18n/moz-science.ko.json';
import mozScienceZh from './suppliers-i18n/moz-science.zh.json';
import mozScienceJa from './suppliers-i18n/moz-science.ja.json';
import mozScienceIt from './suppliers-i18n/moz-science.it.json';
import mozScienceDe from './suppliers-i18n/moz-science.de.json';
import mozScienceFr from './suppliers-i18n/moz-science.fr.json';
import mozScienceTr from './suppliers-i18n/moz-science.tr.json';
import mozScienceEs from './suppliers-i18n/moz-science.es.json';
import mozSciencePt from './suppliers-i18n/moz-science.pt.json';
import mozScienceHe from './suppliers-i18n/moz-science.he.json';
import mozScienceHi from './suppliers-i18n/moz-science.hi.json';
import mozScienceAr from './suppliers-i18n/moz-science.ar.json';
import chaewunRu from './suppliers-i18n/chaewun.ru.json';
import chaewunEn from './suppliers-i18n/chaewun.en.json';
import chaewunKo from './suppliers-i18n/chaewun.ko.json';
import chaewunZh from './suppliers-i18n/chaewun.zh.json';
import chaewunJa from './suppliers-i18n/chaewun.ja.json';
import chaewunIt from './suppliers-i18n/chaewun.it.json';
import chaewunDe from './suppliers-i18n/chaewun.de.json';
import chaewunFr from './suppliers-i18n/chaewun.fr.json';
import chaewunTr from './suppliers-i18n/chaewun.tr.json';
import chaewunEs from './suppliers-i18n/chaewun.es.json';
import chaewunPt from './suppliers-i18n/chaewun.pt.json';
import chaewunHe from './suppliers-i18n/chaewun.he.json';
import chaewunHi from './suppliers-i18n/chaewun.hi.json';
import chaewunAr from './suppliers-i18n/chaewun.ar.json';
import chaewunCatalog from './suppliers-i18n/chaewun.catalog.json';
import chaewunLines from './suppliers-i18n/chaewun.lines.json';
import koyLines from './suppliers-i18n/koy.lines.json';
import doctorsSecretLines from './suppliers-i18n/doctors-secret.lines.json';
import uglyLabLines from './suppliers-i18n/ugly-lab.lines.json';
import glowPumpkinRu from './suppliers-i18n/glow-pumpkin.ru.json';
import glowPumpkinEn from './suppliers-i18n/glow-pumpkin.en.json';
import glowPumpkinKo from './suppliers-i18n/glow-pumpkin.ko.json';
import glowPumpkinZh from './suppliers-i18n/glow-pumpkin.zh.json';
import glowPumpkinJa from './suppliers-i18n/glow-pumpkin.ja.json';
import glowPumpkinIt from './suppliers-i18n/glow-pumpkin.it.json';
import glowPumpkinDe from './suppliers-i18n/glow-pumpkin.de.json';
import glowPumpkinFr from './suppliers-i18n/glow-pumpkin.fr.json';
import glowPumpkinTr from './suppliers-i18n/glow-pumpkin.tr.json';
import glowPumpkinEs from './suppliers-i18n/glow-pumpkin.es.json';
import glowPumpkinPt from './suppliers-i18n/glow-pumpkin.pt.json';
import glowPumpkinHe from './suppliers-i18n/glow-pumpkin.he.json';
import glowPumpkinAr from './suppliers-i18n/glow-pumpkin.ar.json';
import glowPumpkinHi from './suppliers-i18n/glow-pumpkin.hi.json';
import glowPumpkinCatalog from './suppliers-i18n/glow-pumpkin.catalog.json';
import rnhBioRu from './suppliers-i18n/rnh-bio.ru.json';
import rnhBioEn from './suppliers-i18n/rnh-bio.en.json';
import rnhBioKo from './suppliers-i18n/rnh-bio.ko.json';
import rnhBioZh from './suppliers-i18n/rnh-bio.zh.json';
import rnhBioJa from './suppliers-i18n/rnh-bio.ja.json';
import rnhBioIt from './suppliers-i18n/rnh-bio.it.json';
import rnhBioDe from './suppliers-i18n/rnh-bio.de.json';
import rnhBioFr from './suppliers-i18n/rnh-bio.fr.json';
import rnhBioTr from './suppliers-i18n/rnh-bio.tr.json';
import rnhBioEs from './suppliers-i18n/rnh-bio.es.json';
import rnhBioPt from './suppliers-i18n/rnh-bio.pt.json';
import rnhBioHe from './suppliers-i18n/rnh-bio.he.json';
import rnhBioHi from './suppliers-i18n/rnh-bio.hi.json';
import rnhBioAr from './suppliers-i18n/rnh-bio.ar.json';
import rnhBioCatalog from './suppliers-i18n/rnh-bio.catalog.json';

import multifitRu from './suppliers-i18n/multifit.ru.json';
import multifitCatalog from './suppliers-i18n/multifit.catalog.json';
import multifitEn from './suppliers-i18n/multifit.en.json';
import multifitKo from './suppliers-i18n/multifit.ko.json';
import multifitZh from './suppliers-i18n/multifit.zh.json';
import multifitJa from './suppliers-i18n/multifit.ja.json';
import multifitIt from './suppliers-i18n/multifit.it.json';
import multifitDe from './suppliers-i18n/multifit.de.json';
import multifitFr from './suppliers-i18n/multifit.fr.json';
import multifitTr from './suppliers-i18n/multifit.tr.json';
import multifitEs from './suppliers-i18n/multifit.es.json';
import multifitPt from './suppliers-i18n/multifit.pt.json';
import multifitHe from './suppliers-i18n/multifit.he.json';
import multifitHi from './suppliers-i18n/multifit.hi.json';
import multifitAr from './suppliers-i18n/multifit.ar.json';
import cubecapCatalog from './suppliers-i18n/cubecap.catalog.json';
import cubecapRu from './suppliers-i18n/cubecap.ru.json';
import cubecapEn from './suppliers-i18n/cubecap.en.json';
import cubecapKo from './suppliers-i18n/cubecap.ko.json';
import cubecapZh from './suppliers-i18n/cubecap.zh.json';
import cubecapJa from './suppliers-i18n/cubecap.ja.json';
import cubecapIt from './suppliers-i18n/cubecap.it.json';
import cubecapDe from './suppliers-i18n/cubecap.de.json';
import cubecapFr from './suppliers-i18n/cubecap.fr.json';
import cubecapTr from './suppliers-i18n/cubecap.tr.json';
import cubecapEs from './suppliers-i18n/cubecap.es.json';
import cubecapPt from './suppliers-i18n/cubecap.pt.json';
import cubecapHe from './suppliers-i18n/cubecap.he.json';
import cubecapAr from './suppliers-i18n/cubecap.ar.json';
import cubecapHi from './suppliers-i18n/cubecap.hi.json';
import type { Lang } from '../i18n/ui';
import santeEn from './suppliers-i18n/sante.en.json';
import santeKo from './suppliers-i18n/sante.ko.json';
import santeZh from './suppliers-i18n/sante.zh.json';
import santeJa from './suppliers-i18n/sante.ja.json';
import santeIt from './suppliers-i18n/sante.it.json';
import santeDe from './suppliers-i18n/sante.de.json';
import santeFr from './suppliers-i18n/sante.fr.json';
import santeTr from './suppliers-i18n/sante.tr.json';
import santeEs from './suppliers-i18n/sante.es.json';
import santePt from './suppliers-i18n/sante.pt.json';
import santeHe from './suppliers-i18n/sante.he.json';
import santeHi from './suppliers-i18n/sante.hi.json';
import santeAr from './suppliers-i18n/sante.ar.json';
import santeCatalog from './suppliers-i18n/sante.catalog.json';
import dongdonggurimooCatalog from './suppliers-i18n/dongdonggurimoo.catalog.json';
import ckRegeonCatalog from './suppliers-i18n/ck-regeon.catalog.json';
import jetsglobalCatalog from './suppliers-i18n/jetsglobal.catalog.json';
import pineworldCatalog from './suppliers-i18n/pineworld.catalog.json';
import kiftCatalog from './suppliers-i18n/kift.catalog.json';
import caycllyRu from './suppliers-i18n/cayclly.ru.json';
import caycllyEn from './suppliers-i18n/cayclly.en.json';
import caycllyKo from './suppliers-i18n/cayclly.ko.json';
import caycllyZh from './suppliers-i18n/cayclly.zh.json';
import caycllyJa from './suppliers-i18n/cayclly.ja.json';
import caycllyIt from './suppliers-i18n/cayclly.it.json';
import caycllyDe from './suppliers-i18n/cayclly.de.json';
import caycllyFr from './suppliers-i18n/cayclly.fr.json';
import caycllyTr from './suppliers-i18n/cayclly.tr.json';
import caycllyEs from './suppliers-i18n/cayclly.es.json';
import caycllyPt from './suppliers-i18n/cayclly.pt.json';
import caycllyHe from './suppliers-i18n/cayclly.he.json';
import caycllyHi from './suppliers-i18n/cayclly.hi.json';
import caycllyAr from './suppliers-i18n/cayclly.ar.json';
import cayclyCatalog from './suppliers-i18n/cayclly.catalog.json';
import icelmediCatalog from './suppliers-i18n/icelmedi.catalog.json';
import tdlCatalog from './suppliers-i18n/three-days-love.catalog.json';
import licorneCatalog from './suppliers-i18n/licorne.catalog.json';
import dreamcosCatalog from './suppliers-i18n/dreamcos.catalog.json';
import santeLines from './suppliers-i18n/sante.lines.json';
import dongdonggurimooLines from './suppliers-i18n/dongdonggurimoo.lines.json';
import pineworldLines from './suppliers-i18n/pineworld.lines.json';
import dreamcosLines from './suppliers-i18n/dreamcos.lines.json';
import jetsglobalLines from './suppliers-i18n/jetsglobal.lines.json';
import kiftLines from './suppliers-i18n/kift.lines.json';
import ckRegeonLines from './suppliers-i18n/ck-regeon.lines.json';
import dreamcosEn from './suppliers-i18n/dreamcos.en.json';
import dreamcosKo from './suppliers-i18n/dreamcos.ko.json';
import dreamcosZh from './suppliers-i18n/dreamcos.zh.json';
import dreamcosJa from './suppliers-i18n/dreamcos.ja.json';
import dreamcosIt from './suppliers-i18n/dreamcos.it.json';
import dreamcosDe from './suppliers-i18n/dreamcos.de.json';
import dreamcosFr from './suppliers-i18n/dreamcos.fr.json';
import dreamcosTr from './suppliers-i18n/dreamcos.tr.json';
import dreamcosEs from './suppliers-i18n/dreamcos.es.json';
import dreamcosPt from './suppliers-i18n/dreamcos.pt.json';
import dreamcosHe from './suppliers-i18n/dreamcos.he.json';
import dreamcosAr from './suppliers-i18n/dreamcos.ar.json';
import dreamcosHi from './suppliers-i18n/dreamcos.hi.json';
import feelodyCatalog from './suppliers-i18n/feelody.catalog.json';
import feelodyLines from './suppliers-i18n/feelody.lines.json';
import feelodyRu from './suppliers-i18n/feelody.ru.json';
import feelodyEn from './suppliers-i18n/feelody.en.json';
import feelodyKo from './suppliers-i18n/feelody.ko.json';
import feelodyZh from './suppliers-i18n/feelody.zh.json';
import feelodyJa from './suppliers-i18n/feelody.ja.json';
import feelodyHe from './suppliers-i18n/feelody.he.json';
import feelodyAr from './suppliers-i18n/feelody.ar.json';
import feelodyHi from './suppliers-i18n/feelody.hi.json';
import feelodyIt from './suppliers-i18n/feelody.it.json';
import feelodyDe from './suppliers-i18n/feelody.de.json';
import feelodyFr from './suppliers-i18n/feelody.fr.json';
import feelodyTr from './suppliers-i18n/feelody.tr.json';
import feelodyEs from './suppliers-i18n/feelody.es.json';
import feelodyPt from './suppliers-i18n/feelody.pt.json';
import biocellhealCatalog from './suppliers-i18n/biocellheal.catalog.json';
import biocellhealLines from './suppliers-i18n/biocellheal.lines.json';
import biocellhealRu from './suppliers-i18n/biocellheal.ru.json';
import biocellhealEn from './suppliers-i18n/biocellheal.en.json';
import biocellhealKo from './suppliers-i18n/biocellheal.ko.json';
import biocellhealZh from './suppliers-i18n/biocellheal.zh.json';
import biocellhealJa from './suppliers-i18n/biocellheal.ja.json';
import biocellhealHe from './suppliers-i18n/biocellheal.he.json';
import biocellhealAr from './suppliers-i18n/biocellheal.ar.json';
import biocellhealHi from './suppliers-i18n/biocellheal.hi.json';
import biocellhealIt from './suppliers-i18n/biocellheal.it.json';
import biocellhealDe from './suppliers-i18n/biocellheal.de.json';
import biocellhealFr from './suppliers-i18n/biocellheal.fr.json';
import biocellhealTr from './suppliers-i18n/biocellheal.tr.json';
import biocellhealEs from './suppliers-i18n/biocellheal.es.json';
import biocellhealPt from './suppliers-i18n/biocellheal.pt.json';
import artfaceCatalog from './suppliers-i18n/artface.catalog.json';
import artfaceRu from './suppliers-i18n/artface.ru.json';
import artfaceEn from './suppliers-i18n/artface.en.json';
import artfaceKo from './suppliers-i18n/artface.ko.json';
import artfaceZh from './suppliers-i18n/artface.zh.json';
import artfaceJa from './suppliers-i18n/artface.ja.json';
import artfaceIt from './suppliers-i18n/artface.it.json';
import artfaceDe from './suppliers-i18n/artface.de.json';
import artfaceFr from './suppliers-i18n/artface.fr.json';
import artfaceTr from './suppliers-i18n/artface.tr.json';
import artfaceEs from './suppliers-i18n/artface.es.json';
import artfacePt from './suppliers-i18n/artface.pt.json';
import artfaceHe from './suppliers-i18n/artface.he.json';
import artfaceHi from './suppliers-i18n/artface.hi.json';
import artfaceAr from './suppliers-i18n/artface.ar.json';
import dongEn from './suppliers-i18n/dongdonggurimoo.en.json';
import dongKo from './suppliers-i18n/dongdonggurimoo.ko.json';
import dongZh from './suppliers-i18n/dongdonggurimoo.zh.json';
import dongJa from './suppliers-i18n/dongdonggurimoo.ja.json';
import dongIt from './suppliers-i18n/dongdonggurimoo.it.json';
import dongDe from './suppliers-i18n/dongdonggurimoo.de.json';
import dongFr from './suppliers-i18n/dongdonggurimoo.fr.json';
import dongTr from './suppliers-i18n/dongdonggurimoo.tr.json';
import dongEs from './suppliers-i18n/dongdonggurimoo.es.json';
import dongPt from './suppliers-i18n/dongdonggurimoo.pt.json';
import dongHe from './suppliers-i18n/dongdonggurimoo.he.json';
import dongAr from './suppliers-i18n/dongdonggurimoo.ar.json';
import dongHi from './suppliers-i18n/dongdonggurimoo.hi.json';
import ckrEn from './suppliers-i18n/ck-regeon.en.json';
import ckrKo from './suppliers-i18n/ck-regeon.ko.json';
import ckrZh from './suppliers-i18n/ck-regeon.zh.json';
import ckrJa from './suppliers-i18n/ck-regeon.ja.json';
import ckrIt from './suppliers-i18n/ck-regeon.it.json';
import ckrDe from './suppliers-i18n/ck-regeon.de.json';
import ckrFr from './suppliers-i18n/ck-regeon.fr.json';
import ckrTr from './suppliers-i18n/ck-regeon.tr.json';
import ckrEs from './suppliers-i18n/ck-regeon.es.json';
import ckrPt from './suppliers-i18n/ck-regeon.pt.json';
import ckrHe from './suppliers-i18n/ck-regeon.he.json';
import ckrAr from './suppliers-i18n/ck-regeon.ar.json';
import ckrHi from './suppliers-i18n/ck-regeon.hi.json';
import jetsRu from './suppliers-i18n/jetsglobal.ru.json';
import jetsEn from './suppliers-i18n/jetsglobal.en.json';
import jetsKo from './suppliers-i18n/jetsglobal.ko.json';
import jetsZh from './suppliers-i18n/jetsglobal.zh.json';
import jetsJa from './suppliers-i18n/jetsglobal.ja.json';
import jetsIt from './suppliers-i18n/jetsglobal.it.json';
import jetsDe from './suppliers-i18n/jetsglobal.de.json';
import jetsFr from './suppliers-i18n/jetsglobal.fr.json';
import jetsTr from './suppliers-i18n/jetsglobal.tr.json';
import jetsEs from './suppliers-i18n/jetsglobal.es.json';
import jetsPt from './suppliers-i18n/jetsglobal.pt.json';
import jetsHe from './suppliers-i18n/jetsglobal.he.json';
import jetsHi from './suppliers-i18n/jetsglobal.hi.json';
import jetsAr from './suppliers-i18n/jetsglobal.ar.json';
import pineRu from './suppliers-i18n/pineworld.ru.json';
import pineEn from './suppliers-i18n/pineworld.en.json';
import pineKo from './suppliers-i18n/pineworld.ko.json';
import pineZh from './suppliers-i18n/pineworld.zh.json';
import pineJa from './suppliers-i18n/pineworld.ja.json';
import pineIt from './suppliers-i18n/pineworld.it.json';
import pineDe from './suppliers-i18n/pineworld.de.json';
import pineFr from './suppliers-i18n/pineworld.fr.json';
import pineTr from './suppliers-i18n/pineworld.tr.json';
import pineEs from './suppliers-i18n/pineworld.es.json';
import pinePt from './suppliers-i18n/pineworld.pt.json';
import pineHe from './suppliers-i18n/pineworld.he.json';
import pineHi from './suppliers-i18n/pineworld.hi.json';
import pineAr from './suppliers-i18n/pineworld.ar.json';
import kiftRu from './suppliers-i18n/kift.ru.json';
import kiftEn from './suppliers-i18n/kift.en.json';
import kiftKo from './suppliers-i18n/kift.ko.json';
import kiftZh from './suppliers-i18n/kift.zh.json';
import kiftJa from './suppliers-i18n/kift.ja.json';
import kiftIt from './suppliers-i18n/kift.it.json';
import kiftDe from './suppliers-i18n/kift.de.json';
import kiftFr from './suppliers-i18n/kift.fr.json';
import kiftTr from './suppliers-i18n/kift.tr.json';
import kiftEs from './suppliers-i18n/kift.es.json';
import kiftPt from './suppliers-i18n/kift.pt.json';
import kiftHe from './suppliers-i18n/kift.he.json';
import kiftHi from './suppliers-i18n/kift.hi.json';
import kiftAr from './suppliers-i18n/kift.ar.json';
import icelmediRu from './suppliers-i18n/icelmedi.ru.json';
import icelmediEn from './suppliers-i18n/icelmedi.en.json';
import icelmediKo from './suppliers-i18n/icelmedi.ko.json';
import icelmediZh from './suppliers-i18n/icelmedi.zh.json';
import icelmediJa from './suppliers-i18n/icelmedi.ja.json';
import icelmediIt from './suppliers-i18n/icelmedi.it.json';
import icelmediDe from './suppliers-i18n/icelmedi.de.json';
import icelmediFr from './suppliers-i18n/icelmedi.fr.json';
import icelmediTr from './suppliers-i18n/icelmedi.tr.json';
import icelmediEs from './suppliers-i18n/icelmedi.es.json';
import icelmediPt from './suppliers-i18n/icelmedi.pt.json';
import icelmediHe from './suppliers-i18n/icelmedi.he.json';
import icelmediHi from './suppliers-i18n/icelmedi.hi.json';
import icelmediAr from './suppliers-i18n/icelmedi.ar.json';
import tdlRu from './suppliers-i18n/three-days-love.ru.json';
import tdlEn from './suppliers-i18n/three-days-love.en.json';
import tdlKo from './suppliers-i18n/three-days-love.ko.json';
import tdlZh from './suppliers-i18n/three-days-love.zh.json';
import tdlJa from './suppliers-i18n/three-days-love.ja.json';
import tdlIt from './suppliers-i18n/three-days-love.it.json';
import tdlDe from './suppliers-i18n/three-days-love.de.json';
import tdlFr from './suppliers-i18n/three-days-love.fr.json';
import tdlTr from './suppliers-i18n/three-days-love.tr.json';
import tdlEs from './suppliers-i18n/three-days-love.es.json';
import tdlPt from './suppliers-i18n/three-days-love.pt.json';
import tdlHe from './suppliers-i18n/three-days-love.he.json';
import tdlHi from './suppliers-i18n/three-days-love.hi.json';
import tdlAr from './suppliers-i18n/three-days-love.ar.json';
import licorneRu from './suppliers-i18n/licorne.ru.json';
import licorneEn from './suppliers-i18n/licorne.en.json';
import licorneKo from './suppliers-i18n/licorne.ko.json';
import licorneZh from './suppliers-i18n/licorne.zh.json';
import licorneJa from './suppliers-i18n/licorne.ja.json';
import licorneIt from './suppliers-i18n/licorne.it.json';
import licorneDe from './suppliers-i18n/licorne.de.json';
import licorneFr from './suppliers-i18n/licorne.fr.json';
import licorneTr from './suppliers-i18n/licorne.tr.json';
import licorneEs from './suppliers-i18n/licorne.es.json';
import licornePt from './suppliers-i18n/licorne.pt.json';
import licorneHe from './suppliers-i18n/licorne.he.json';
import licorneHi from './suppliers-i18n/licorne.hi.json';
import licorneAr from './suppliers-i18n/licorne.ar.json';
import drMosseaCatalog from './suppliers-i18n/dr-mossea.catalog.json';
import drMosseaLines from './suppliers-i18n/dr-mossea.lines.json';
import drMosseaRu from './suppliers-i18n/dr-mossea.ru.json';
import drMosseaEn from './suppliers-i18n/dr-mossea.en.json';
import drMosseaKo from './suppliers-i18n/dr-mossea.ko.json';
import drMosseaZh from './suppliers-i18n/dr-mossea.zh.json';
import drMosseaJa from './suppliers-i18n/dr-mossea.ja.json';
import drMosseaIt from './suppliers-i18n/dr-mossea.it.json';
import drMosseaDe from './suppliers-i18n/dr-mossea.de.json';
import drMosseaFr from './suppliers-i18n/dr-mossea.fr.json';
import drMosseaTr from './suppliers-i18n/dr-mossea.tr.json';
import drMosseaEs from './suppliers-i18n/dr-mossea.es.json';
import drMosseaPt from './suppliers-i18n/dr-mossea.pt.json';
import drMosseaHe from './suppliers-i18n/dr-mossea.he.json';
import drMosseaHi from './suppliers-i18n/dr-mossea.hi.json';
import drMosseaAr from './suppliers-i18n/dr-mossea.ar.json';
import agingTargetKo from './suppliers-i18n/agingtarget.ko.json';
import agingTargetZh from './suppliers-i18n/agingtarget.zh.json';
import agingTargetJa from './suppliers-i18n/agingtarget.ja.json';
import agingTargetIt from './suppliers-i18n/agingtarget.it.json';
import agingTargetDe from './suppliers-i18n/agingtarget.de.json';
import agingTargetFr from './suppliers-i18n/agingtarget.fr.json';
import agingTargetTr from './suppliers-i18n/agingtarget.tr.json';
import agingTargetEs from './suppliers-i18n/agingtarget.es.json';
import agingTargetPt from './suppliers-i18n/agingtarget.pt.json';
import agingTargetHe from './suppliers-i18n/agingtarget.he.json';
import agingTargetHi from './suppliers-i18n/agingtarget.hi.json';
import agingTargetAr from './suppliers-i18n/agingtarget.ar.json';

export interface SupplierLine {
  name: string;
  note: string;
  /** Planned lines remain visible but must not become commercial offers. */
  planned?: boolean;
}
export interface SupplierTech {
  name: string;
  note: string;
}
export interface SupplierUI {
  profile_sup: string;
  about_h: string;
  for_whom: string;
  lines_h: string;
  catalog_h: string;
  tech_h: string;
  /** Источник кейсов в разделе «Сделанные марки»: чьи это данные и откуда.
      Нужен там, где кейсы описаны словами самого поставщика. */
  tech_note?: string;
  products_h: string;
  products_note: string;
  formats_h: string;
  export_h: string;
  terms_h?: string;
  download_btn?: string;
  price_btn?: string;
  pres_btn?: string;
  terms_disc?: string;
  cta_h: string;
  cta_d: string;
  cta_btn: string;
  more: string;
  verified_suppliers: string;
  certs_h?: string;
  certs_note?: string;
  company_h?: string;
  leadership_h?: string;
  advisors_h?: string;
  gallery_h?: string;
  gallery_note?: string;
  video_h?: string;
  video_note?: string;
  faq_h?: string;
  /** Labels of the single-product pages (SupplierProductDetail). */
  product?: Record<'step' | 'volume' | 'skin' | 'texture' | 'pack' | 'purpose' | 'actives' | 'howto' | 'inci' | 'caution' | 'photos' | 'routine', string>;
}
export interface SupplierContent {
  tagline: string;
  descriptor: string;
  origin: string;
  about: string[];
  facts: string[];
  channels: string[];
  lines: SupplierLine[];
  tech: SupplierTech[];
  formats: string[];
  exportNote: string;
  /* Optional Q&A grounded only in the company's own confirmed materials
     already used elsewhere in this profile (facts/tech/terms/exportNote) —
     no new claims, prices, MOQ or contacts (T-20261116-002). */
  faq?: { q: string; a: string }[];
  /* Source-attributed company outline; omitted where publishable leadership
     material is not available. */
  company?: {
    history: string;
    leadership: { name: string; role: string }[];
    advisors: { name: string; role: string }[];
    sourceNote: string;
  };
  /* Optional band under the hero: one dated fact about the brand (a retail
     launch, an award) plus the slug of the article that unpacks it. */
  /* `href` points to a third-party article when the piece lives on an
     external outlet rather than our own blog cluster. */
  spotlight?: { label: string; title: string; text: string; cta: string; post?: string; href?: string };
  /* Optional time-bound band under the hero: a promotion the supplier is running,
     named with its dates only. Volumes, percentages and any pricing stay off the
     page — a buyer who asks is given the terms directly, the same way price is.
     Removed once the promotion ends. */
  promo?: { label: string; text: string };
  terms?: { label: string; value: string }[];
  /* Подпись под блоком личного визита. Общая строка card_visited_d говорит
     «был на заводе», и для производителей это верно. У BIOPT визит был в офис
     компании, поэтому подпись задаётся здесь и перекрывает общую. */
  visitNote?: string;
  consentNote: string;
  /* Per-product short notes, aligned by flat index with profile.catalog items. */
  catalog_notes?: string[];
  seoTitle: string;
  seoDesc: string;
  ui: SupplierUI;
}
export interface SupplierProfile {
  slug: string;
  category: CategoryKey;
  /* Where the supplier manufactures. The catalog splits by country before it
     splits by category. Omitted means Korea — that is where the platform
     started and where every supplier published before August 2026 sits. */
  country?: CountryKey;
  /* True when no local primary source says where the company is based. The
     catalog card, the profile header and the JSON-LD then carry no country at
     all instead of falling back to Korea. */
  countryUnconfirmed?: boolean;
  /* Страна не подтверждена первичным источником (одного кода телефона мало).
     Тогда country не задаётся, а это поле отключает умолчание «Корея»:
     карточки каталога не показывают флаг и страну, JSON-LD — addressCountry. */
  countryUnconfirmed?: boolean;
  name: string; // company display name (language-neutral)
  brand: string; // primary brand (language-neutral)
  /* When `name` (the legal entity) differs from `brand` (what buyers recognise),
     the profile header discloses the entity's relationship to the brand as a
     separate line next to the H1 — not invented, taken from the company's own
     "about" text (T-20261129-067 audit: docs/T-20261129-067/brand-headers-audit.md).
     owner = holds/runs the brand without a stated own factory; manufacturer =
     the company states it makes the product itself (own plant, "производит/выпускает"). */
  legalRole?: 'owner' | 'manufacturer';
  status: 'visited' | 'provided';
  visitDate?: string;
  visitGallery?: string[];
  /* Фотографии объектов и оборудования в работе, присланные самим поставщиком.
     Отдельно от visitGallery: тот блок подписан «Проверено — личный визит» и
     говорит о том, что мы видели своими глазами. Здесь — материалы компании,
     и подпись это называет прямо (устав, два статуса и ничего между ними). */
  gallery?: string[];
  /** Supplier-provided logo stored under /public when no Astro import is needed. */
  logoUrl?: string;
  /** Alt text for logoUrl when it must name the company, not profile.brand
   * (e.g. a product brand like "Helio PDRN" is not the company's name). */
  logoAlt?: string;
  /* Ролики самого поставщика, лежащие на нашем домене. Не встраиваем чужой
     плеер: он приносит на страницу имя канала, кнопку «смотреть там» и витрину
     остальных роликов производителя — то есть прямой канал к нему, а прямые
     каналы поставщика мы не публикуем (CONTENT-RULES, §7). Файл отдаётся нами,
     играет в карточке и до нажатия не грузится вовсе. Названия латиницей —
     это коды моделей, они одинаковы во всех одиннадцати языках. */
  videos?: { src: string; poster: string; name: string }[];
  brandColors: { deep: string; sky: string; accent: string; bg: string };
  /* How the brand carries itself, taken from its own site and packaging. Our
     layout stays the same everywhere; this decides the accents on top of it —
     shape language, background motif, and whether headings run serif. So a
     buyer arriving from the brand's own site recognises it on our page.
       clinical — professional / lab (Dr.SANTE, DermaRegeon, cellmedics)
       natural  — plant, cica, vegan (LEBELAGE, LICORNE)
       soft     — home care, pastel (RAVIEL)
       playful  — young, bright (KIFT)
       premium  — warm, gold, aesthetic (THREE DAYS LOVE)
       pop      — colour-block, fragrance (DUFT&DOFT / Dreamcos group)
       minimal  — white space, serif, monogram (tom-tit-tot) */
  voice?: 'clinical' | 'natural' | 'soft' | 'playful' | 'premium' | 'pop' | 'minimal';
  /* Photo for a product line that has no products in the photo catalog — the
     line is sold (it is in the price list) but the supplier sent no packshots
     for it. Keyed by the line name as written in i18n.lines. Real photographs
     from the brand's own materials only; never a drawing (docs/IMAGERY.md). */
  lineShots?: Record<string, string>;
  /* Product identities/assets stay shared; descriptive group/pack labels can be localized. */
  /* img необязателен: у поставщика сырья товар — порошок или масло, и снимка
     позиции может не быть вовсе. Карточка тогда показывает монограмму. */
  catalog?: { line: string; lineI18n?: Partial<Record<Lang, string>>; items: { name: string; brand?: string; manifestId?: string; nameI18n?: Partial<Record<Lang, string>>; img?: string; volume?: string; volumeI18n?: Partial<Record<Lang, string>>; price?: string; moq?: number; certs?: string[]; certsI18n?: Partial<Record<Lang, string[]>>; actives?: string[]; activesI18n?: Partial<Record<Lang, string[]>> }[] }[];
  /* scripts/check-product-photo-size.mjs требует ≥800px по длинной стороне у
     каждого снимка в public/img/suppliers/<slug>/{products,cutout}. Когда у
     поставщика нет источника крупнее (брошюра/сайт не дают больше — пример:
     T-20261205-020, 13 SKU KOY без источника), это осознанное исключение
     записывается сюда, а не замалчивается провалом сборки. Ключ — имя файла
     без расширения (SKU, общее для products/ и cutout/), значение — короткая
     причина отсутствия лучшего источника. */
  photoSizeExceptions?: Record<string, string>;
  /* Certifications/registrations declared by the company (shown with a caveat). */
  certs?: string[];
  /* Translated display text for certs (e.g. a bare "0.00" needs a per-language
   * caption such as "Skin irritation index 0.00") — same contract as catalog
   * items' certsI18n. Optional: other suppliers' plain cert labels are
   * untranslated technical names (ISO 9001, CPNP…) and render unchanged. */
  certsI18n?: Partial<Record<Lang, string[]>>;
  /* Downloadable terms sheet (per language, path under /public). */
  termsFile?: Partial<Record<Lang, string>>;
  priceFile?: Partial<Record<Lang, string>>;
  presFile?: Partial<Record<Lang, string>>;
  i18n: Partial<Record<Lang, SupplierContent>>;
}

const santeRu: SupplierContent = {
  tagline: 'Ваш успех — наша радость',
  descriptor: 'Профессиональная эстетическая косметика из Кореи',
  origin: 'Корея',
  about: [
    'Dr.SANTE — корейский эстетический бренд с более чем 20-летней историей (с 2003 года). Компания разрабатывает и производит профессиональную уходовую косметику, сочетая многолетний практический опыт, профессиональные знания и внимание к здоровью кожи.',
    'Философия бренда — здоровье и красота кожи одновременно. Продукция создаётся для профессионального сегмента и ориентирована на чувствительную, сухую, раздражённую и возрастную кожу.',
  ],
  facts: ['С 2003 года', 'Собственная разработка и производство', 'Экспорт в 30+ стран', '8 000+ салонов и клиник', 'Профессиональный сегмент'],
  channels: ['Клиники эстетики', 'Дерматологические клиники', 'Кабинеты восточной медицины', 'Салоны красоты'],
  lines: [
    { name: 'Azulene Soother', note: 'Успокаивающая линейка с гуайазуленом и ромашковой водой: быстро снижает раздражение, понижает температуру кожи и укрепляет барьер, работая с первопричинами проблем чувствительной кожи. Кремы, сыворотки, маски, лосьоны, мисты, гели, солнцезащитные эссенции.' },
    { name: 'Artemisia AKA', note: 'Линейка для проблемной и раздражённой кожи: оказывает выраженное успокаивающее действие и помогает визуально уменьшить признаки раздражения. Ампулы, кремы и маски для восстановления и барьерного ухода.' },
    { name: 'Collagen Leader', note: 'Коллагеновый уход, ориентированный на упругость и возрастную кожу.' },
    { name: 'Hyalquad Core', note: 'Интенсивное увлажнение на комплексе гиалуроновой кислоты.' },
    { name: 'Elsol', note: 'Линейка растительных масел на основе премиального израильского масла жожоба с сертификатом USDA — нерафинированного, холодного отжима. Его структура близка к барьеру кожи и помогает восстановить и укрепить его.' },
    { name: 'Hair Care', note: 'Уход за волосами и кожей головы на ромашковой воде: шампунь и уход с запатентованным комплексом YUKMIJIHWANG, гуайазуленом и эко-керамидным маслом. Флаконы 500 мл и дорожные стики.' },
  ],
  tech: [
    { name: 'Гуайазулен + ромашковая вода', note: 'Real Blue Calming Solution — успокаивает раздражённую кожу, снижает её температуру и укрепляет защитный барьер.' },
    { name: 'LHASOL™', note: 'Фирменный ингредиент 4-го поколения — стабилизированный LHA в высокой концентрации. Оказывает отшелушивающее действие на ороговевшие клетки и помогает проблемной коже вернуться к здоровому слабокислому pH.' },
  ],
  formats: ['Ампулы', 'Сыворотки', 'Кремы', 'Маски', 'Тонеры и пэды', 'Очищающие средства', 'Солнцезащита', 'Мисты', 'Масла'],
  exportNote: 'Продукция Dr.SANTE поставляется более чем в 30 стран — среди них США, Канада, Чехия, Греция, Япония, Китай и Тайвань — и представлена более чем в 8 000 салонов и клиник эстетики по всему миру. Официальные партнёры работают в Китае, Японии, на Тайване, в Канаде, на Гавайях, в Австралии (онлайн), Гонконге, Макао, Греции, Аргентине и России. Компания участвует в выставках Cosmoprof, Beautyworld, InterCHARM и K-Beauty Expo.',
  terms: [
    { label: 'Форматы сотрудничества', value: 'Оптовые поставки готовой продукции; OEM/ODM — собственная разработка и производство.' },
    { label: 'Минимальный заказ', value: 'Ориентировочно от $4 000 на первый заказ; небольшие партии по отдельным позициям.' },
    { label: 'Цены', value: 'Цены по запросу: актуальные цены и базис поставки покупатель получает на стадии сделки через Teranova.' },
    { label: 'Как идёт работа', value: 'Заявка → проверка и согласование Teranova → переговоры и образцы → логистика, таможня и оплата под ключ.' },
  ],
  consentNote: 'Данные и материалы предоставлены компанией SANTE COSMETICS и публикуются с её письменного согласия. Teranova координирует и сопровождает сделку.',
  catalog_notes: [
    'Очищающее средство со слабокислым pH 5.5, близким к состоянию здоровой кожи; гипоаллергенное, увлажняет, успокаивает и укрепляет барьер кожи.',
    'Мягко кислотное гипоаллергенное очищающее молочко (pH 5.5), снимает дневной макияж и даже солнцезащиту, оставляя увлажняющий барьер без стянутости.',
    'Тонер на основе экстракта ромашки и азулена вместо очищенной воды, с 50 000 ppm экстракта мяты горы Чирисан для успокоения и увлажнения; технология Aquaporin для глубокого увлажнения.',
    'Гель на основе ромашковой воды. Быстро успокаивает, охлаждает и увлажняет кожу, раздражённую улицей, солнцем, УФ, отоплением или кондиционером.',
    'Успокаивающий уход Azulene Soother в компактном формате стика.',
    'Лосьон с настоящим синим азуленом на ромашковой воде. Содержит пантенол и церамид NP; прошёл гипоаллергенные тесты для чувствительной и детской кожи.',
    'Ампула для чувствительной кожи с высоким содержанием азулена (известна среди эстетических брендов). Сильное успокоение, удержание влаги и защита.',
    'Крем натурального синего цвета азулена без искусственных красителей. Сильное успокоение, удержание влаги и защита, баланс воды и себума для здоровья кожи.',
    'Смываемая крем-маска на ромашковой воде с 1 000 ppm гуайазулена, 20 000 ppm дэкспантенола и 8 видами гиалуроновой кислоты. Увлажняет, успокаивает и смягчает кожу.',
    'Сыворотка-эксфолиант с PHA и LHA на ромашковой воде. Мягко удаляет ороговевшие клетки без раздражения, увлажняет и придаёт сияние.',
    'Тканевая маска из биоцеллюлозы, эссенция на 87% ромашковой воде для быстрого успокоения и увлажнения. Восстанавливающий лист 4-го поколения плотно прилегает и доставляет активные компоненты.',
    'Полугелевая тканевая маска на ромашковой воде с гуайазуленом: успокаивает и увлажняет. В комплекте отдельный лист для шеи. Полотно — гелированное натуральное бамбуковое волокно, плотно прилегает и удерживает влагу.',
    'Несохнущая гелевая моделирующая маска с 79% ромашковой воды и азуленом. Мгновенно успокаивает разогретую кожу и укрепляет барьер влаги.',
    'Мист-спрей для успокоения, расслабления, увлажнения и питания уставшей и раздражённой кожи.',
    'Солнцезащитная эссенция на ромашковой воде с 11 видами гиалуроновой кислоты; увлажняет весь день и защищает от УФ. Экстракт софоры успокаивает и удерживает влагу.',
    'Увлажняющий кушон на ромашковой воде с гуайазуленом: тонкое естественное покрытие, пантенол и церамид NP. Безвоздушная упаковка и пуховка rubycell, в комплекте сменный блок.',
    'BB-крем линии Azulene Soother: лёгкое покрытие на уходовой основе из ромашковой воды и гуайазулена. Объём 35 г.',
    'Профессиональный массажный крем на ромашковой воде с гуайазуленом, оливковым маслом, маслом зародышей пшеницы и маслом ши. Не требует снятия салфеткой, подходит для лица, тела и аппаратных процедур. Объём 1 000 мл.',
    'Тонер-пэды из гелифицированного натурального бамбукового волокна. Мягко прилегают, предотвращают потерю влаги и доставляют активные компоненты весь день с эффектом обёртывания.',
    'Сменный блок для тонер-пэдов Azulene Soother Semi-Gel.',
    'Слабокислый успокаивающий тонер, контролирует избыток себума и улучшает поры; подходит для ежедневного ухода даже за чувствительной кожей.',
    'Успокаивающая ампула с экстрактом полыни. LHA-SOL™ и ниацинамид мягко регулируют избыток себума и работают с порами, а AKA-DERM™ — смесь шести растительных экстрактов и увлажняющих компонентов.',
    'Успокаивающий крем с экстрактом полыни, LHA-SOL™ и AKA-DERM™ для чувствительной кожи с расширенными порами. CERAVITE™ поддерживает увлажнение и укрепляет барьер кожи.',
    'Полугелевая маска для лица и шеи: помогает поддерживать кожу чистой и комфортной, быстро успокаивает её и улучшает вид несовершенств.',
    'Веганский пэд из экологичных материалов (хлопок и Tencel). Не рвётся и не растягивается, прилегает без раздражения, впитывает тонер в кожу.',
    'BB-крем линии Artemisia AKA с уходовой основой для чувствительной и склонной к высыпаниям кожи. Объём 35 г.',
    'Тонер линии Collagen Leader с гидролизованным коллагеном для упругости и увлажнения. Три формата: 500 и 200 мл, а также Bubble Toner 100 мл.',
    'Ампула с гидролизованным коллагеном и пептидным комплексом для упругости и плотности кожи. Объём 100 мл.',
    'Крем с гидролизованным коллагеном, средой кондиционирования стволовых клеток человека и шестью видами пептидов. Церамид NP, пантенол, витамин B12 и вода розы столистной — для увлажнения и сияния. Объём 150 г.',
    'Тканевая маска линии Collagen Leader для упругости и увлажнения. Упаковка — 10 листов.',
    'Ампула системы HyalQuad-4: четыре типа гиалуроновой кислоты разной молекулярной массы для увлажнения на разной глубине. Объём 100 мл.',
    'Крем системы HyalQuad-4 с комплексом TE HA, сакраном, скваланом и маслом ши; NAD и ресвератрол поддерживают сияние кожи. Объёмы 50 и 200 г.',
    'Надёжное масло жожоба из Израиля высшего сорта, сертификат USDA. Нерафинированное холодного отжима — выше антиоксидантный эффект; структура близка к барьеру кожи, помогает восстановить и укрепить его.',
    'Надёжное масло жожоба из Израиля высшего сорта, сертификат USDA. Нерафинированное холодного отжима — выше антиоксидантный эффект; структура близка к барьеру кожи, помогает восстановить и укрепить его.',
    'Шампунь на ромашковой воде с запатентованным комплексом YUKMIJIHWANG и экстрактом коры магнолии. Гуайазулен и эко-керамидное масло питают кожу головы и волосы. Без ингредиентов животного происхождения, минерального масла, искусственных красителей, семи видов парабенов и силиконов. Флакон 500 мл и стики 5 мл.',
    'Уход для волос той же линии: гуайазулен и эко-керамидное масло смягчают волосы и облегчают расчёсывание. Флакон 500 мл и стики 5 мл.',
    'Парфюмированный крем для рук с пантенолом и гиалуроновой кислотой, аромат Rosewood Vanilla. Лёгкая текстура, быстро впитывается и не оставляет липкости. Объём 55 мл.',
  ],
  seoTitle: 'Dr.SANTE — косметика из Кореи · Teranova',
  seoDesc: 'Dr.SANTE — профессиональная эстетическая косметика из Кореи. Линейки Azulene Soother, Artemisia AKA, Collagen Leader, Hyalquad Core для чувствительной и проблемной кожи. Поставки и сопровождение сделки через Teranova.',
  ui: {
    profile_sup: 'Профиль поставщика',
    about_h: 'О компании',
    for_whom: 'Для кого:',
    lines_h: 'Продуктовые линейки',
    catalog_h: 'Каталог продукции',
    tech_h: 'Фирменные решения',
    products_h: 'Продукция',
    products_note: 'Профессиональные форматы Dr.SANTE — очищение, тонизирование, ампулы, кремы, маски, солнцезащита и масла. Линейки Azulene Soother и AKA объединены единым визуальным языком бренда.',
    formats_h: 'Форматы продукции',
    export_h: 'Экспорт',
    terms_h: 'Условия сотрудничества',
    download_btn: 'Скачать условия (PDF)',
    pres_btn: 'Скачать презентацию (PDF)',
    terms_disc: 'Цены и условия ориентировочные и уточняются на стадии сделки через Teranova. Прямые контакты производителя не публикуются.',
    cta_h: 'Заинтересовал этот производитель?',
    cta_d: 'Свяжитесь с нами — Teranova организует переговоры, проверку и сопровождение сделки от первого контакта до поставки.',
    cta_btn: 'Связаться через Teranova',
    more: 'Открыть профиль →',
    verified_suppliers: 'Проверенные поставщики',
    certs_h: 'Сертификаты и регистрации',
    certs_note: 'Копии подтверждающих документов предоставляются на стадии сделки.',
  },
};

/* DREAMCOS — head company of a Korean cosmetics group (InterCHARM Korea 2026).
   Published with written consent from the group's brand-holding entities
   (General Brands, Inc. and Celebritykorea Corporation) for LatAm markets.
   Group = 4 divisions: Dreamcos (platform/export), General Brands (skincare/
   fragrance brands), Celebritykorea (color/skincare brands), Atoz International
   (own OEM/ODM factory, ISO 9001 / ISO 22716 GMP). No product photos yet — the
   profile runs on text blocks; catalog(photos) intentionally omitted. */
const dreamcosRu: SupplierContent = {
  catalog_notes: ["Парфюмированный крем для рук флагманского бренда группы DUFT&DOFT; 6 ароматов на выбор.", "Парфюмированный крем для рук с укреплением водного барьера кожи; 6 ароматов.", "Парфюмированный мист для тела; 7 ароматов на выбор.", "Ароматический мист для волос и тела линии Fine Fragrance; 4 аромата.", "Парфюмированный лосьон для тела; 5 ароматов на выбор.", "Парфюмированный гель для душа; 4 аромата на выбор.", "Расслабляющий спа-гель для душа; 3 аромата на выбор.", "Парфюмированный скраб для тела линии Signature; 4 аромата.", "Парфюмированный пилинг-мист для тела с ароматом Apple Sophy.", "Парфюмированный шампунь для волос линии Enriched Perfume.", "Парфюмированный кондиционер для волос с ароматом Sophy Sophy.", "Парфюмированный тоник для кожи головы с кофеином линии Signature.", "Сыворотка с глутатионом для сияния и выравнивания тона кожи.", "Восстанавливающая сыворотка с бакучиолом (растительная альтернатива ретинолу).", "Очищающая сыворотка для ухода за порами.", "Питательный крем с пантенолом линии Crown для интенсивного питания кожи.", "Витаминная ампула с морковью линии Crown для сияния кожи.", "Ампула Master Benone линии Crown с идебеноном и коллагеном; работает с пигментацией и следами постакне.", "Восстанавливающая ампула с коллагеном и EGF-комплексом линии Crown.", "Солнцезащитный кушон с эссенцией и эффектом тон-ап, SPF50+ PA+++.", "CC-крем с покрытием и солнцезащитой SPF50+ PA+++.", "Палетка теней для век на 9 оттенков.", "Консилер для маскировки несовершенств.", "Компактные румяна Sweet Candy.", "Ухаживающее масло для губ; 3 оттенка на выбор.", "Кушон-консилер с солнцезащитой SPF50+ PA+++ линии City Girl.", "Солнцезащитный крем с эффектом тон-ап и PDRN, SPF50+ PA++++.", "Глянцевый тинт для губ линии City Girl.", "Ароматизированный гель для душа линии Fresh Flash.", "Средство для интимной гигиены с ампульным концентратом; 2 варианта.", "Твёрдый парфюмированный бальзам для тела."],
  tagline: 'Партнёр для вывода косметического бренда на мировой рынок',
  descriptor: 'Корейская косметическая группа: OEM/ODM-производство и собственные бренды',
  origin: 'Корея',
  about: [
    'Dreamcos Group — головная компания корейской косметической группы, которая объединяет разработку, производство и вывод брендов на международный рынок. В группу входят собственный OEM/ODM-завод Atoz International и бренд-подразделения General Brands и Celebritykorea, каждое со своим портфелем марок.',
    'Группа работает как платформа полного цикла: от разработки формулы и образца до производства, упаковки, экспорта и маркетинга. Продукция поставляется в страны Азии, Северной Америки и Европы через розничные сети и маркетплейсы.',
    'Компания отмечена как экспортёр на национальном уровне и входит в число перспективных предприятий Республики Корея.',
  ],
  facts: ['Косметическая группа полного цикла', 'Собственный OEM/ODM-завод (Atoz International)', 'ISO 9001 · ISO 22716 (GMP)', 'Портфель из 7 брендов', 'Экспорт в Азию, Америку и Европу'],
  channels: ['Импортёры и дистрибьюторы косметики', 'Розничные и аптечные сети', 'Маркетплейсы и e-commerce', 'Собственные и мультибрендовые магазины'],
  lines: [
    { name: 'DUFT&DOFT', note: 'Флагманский бренд группы: парфюмированный уход за телом, руками и волосами и нишевый парфюм. Широко представлен в корейской рознице (сеть Olive Young). Около 600 магазинов Olive Young в Корее и маркетплейс Ulta Beauty в США. Награда Sensory Beauty Wellness Award премии Korea Wellness Brand Awards 2026.' },
    { name: 'SALMON:LAB', note: 'Премиальный восстанавливающий уход с PDRN на основе ДНК лосося: ампулы, сыворотки и кремы линии VGENE, пятиступенчатая система ухода. Продаётся в сети Rossmann в Польше, в онлайн-магазине Ulta Beauty в США и в дьюти-фри.' },
    { name: 'RUDIA', note: 'Функциональный уход для чувствительной кожи с активными формулами (глутатион, ниацинамид, бакучиол): сыворотки и питательные кремы. Перезапуск бренда в 2026 году. Награда Beauty Wellness Innovation Award премии Korea Wellness Brand Awards 2026. Линия RUDIA CROWN продаётся в City Duty Free аэропорта Инчхон.' },
    { name: 'LOVELYCC', note: 'Доступная декоративная косметика и солнцезащита для молодой аудитории: CC-кремы, кушоны, тинты, тени. Флагманский собственный бренд группы.' },
    { name: 'LADYBIZ', note: 'Декоративная косметика: лип-тинты, тени, кушон-консилеры. Стильный и практичный макияж на каждый день.' },
    { name: 'NOLIE', note: 'Премиальный уход за телом и средства личной гигиены для молодой аудитории.' },
    { name: 'CAMIHOUSE', note: 'Розничная и акселерирующая платформа группы для вывода косметических брендов на зарубежные рынки, включая флагманские офлайн-магазины.' },
  ],
  tech: [
    { name: 'OEM/ODM полного цикла', note: 'Собственный завод группы Atoz International (Седжон): разработка, производство, упаковка. Образцы за 7–10 дней, до ~20 тонн продукции в сутки, 7 линий упаковки.' },
    { name: 'PDRN на ДНК лосося', note: 'Премиальная восстанавливающая косметика бренда SALMON:LAB (линия VGENE) на основе PDRN — полинуклеотидов из ДНК лосося.' },
    { name: 'Парфюмерная разработка', note: 'Собственная экспертиза в парфюмированном уходе за телом и волосами и нишевом парфюме (бренды DUFT&DOFT, NOLIE).' },
  ],
  formats: ['Сыворотки и ампулы', 'Кремы и эмульсии', 'Маски', 'CC-кремы и кушоны', 'Тинты, тени, консилеры', 'Солнцезащита', 'Парфюм и мисты для тела', 'Уход за волосами', 'Средства гигиены'],
  exportNote: 'Продукция брендов группы поставляется в страны Азии, Юго-Восточной Азии, Северной Америки и Европы через розничные сети и маркетплейсы (в том числе Olive Young, Ulta Beauty, Rossmann, Tmall, Amazon, iHerb, Qoo10, Shopee). RUDIA и SALMON:LAB продаются также в дьюти-фри.',
  terms: [
    { label: 'Форматы сотрудничества', value: 'Оптовые поставки готовой продукции по брендам; OEM/ODM — разработка и производство под маркой заказчика.' },
    { label: 'Минимальный заказ', value: 'Уточняется по бренду и позиции на стадии сделки.' },
    { label: 'Цены', value: 'Ориентировочный оптовый диапазон: SALMON:LAB — на условиях FOB, остальные бренды — EXW; точные цены по запросу.' },
    { label: 'Как идёт работа', value: 'Заявка → проверка и согласование Teranova → переговоры и образцы → логистика, таможня и оплата под ключ.' },
  ],
  consentNote: 'Данные и материалы предоставлены компаниями группы Dreamcos (General Brands, Inc. и Celebritykorea Corporation) и публикуются с их письменного согласия для рынков Латинской Америки. Прямые контакты производителя не раскрываются. Teranova координирует и сопровождает сделку.',
  seoTitle: 'Dreamcos Group — корейская косметическая группа · Teranova',
  seoDesc: 'Dreamcos Group — головная компания корейской косметической группы: собственный OEM/ODM-завод и бренды DUFT&DOFT, SALMON:LAB, RUDIA, LOVELYCC, LADYBIZ, NOLIE. Поставки и сопровождение сделки через Teranova.',
  ui: {
    profile_sup: 'Профиль поставщика',
    about_h: 'О компании',
    for_whom: 'Для кого:',
    lines_h: 'Бренды группы',
    catalog_h: 'Каталог продукции',
    tech_h: 'Возможности и технологии',
    products_h: 'Продукция',
    products_note: 'Бренды группы Dreamcos охватывают уход за кожей, декоративную косметику, солнцезащиту и парфюмированный уход за телом.',
    formats_h: 'Форматы продукции',
    export_h: 'Экспорт и рынки',
    terms_h: 'Условия сотрудничества',
    download_btn: 'Скачать условия (PDF)',
    price_btn: 'Скачать прайс-лист (PDF)',
    pres_btn: 'Скачать презентацию (PDF)',
    terms_disc: 'Цены и условия ориентировочные и уточняются на стадии сделки через Teranova. Прямые контакты производителя не публикуются.',
    cta_h: 'Заинтересовал этот производитель?',
    cta_d: 'Свяжитесь с нами — Teranova организует переговоры, проверку и сопровождение сделки от первого контакта до поставки.',
    cta_btn: 'Связаться через Teranova',
    more: 'Открыть профиль →',
    verified_suppliers: 'Проверенные поставщики',
    certs_h: 'Сертификаты и регистрации',
    certs_note: 'ISO 9001 и ISO 22716 (GMP) оформлены на производство группы (Atoz International). Копии подтверждающих документов предоставляются на стадии сделки.',
  },
};

const dongdongguriRu: SupplierContent = {
  catalog_notes: ["Ампула с коллагеном для упругости и увлажнения кожи, 30 мл.", "Ампула с керамидами для укрепления защитного барьера и увлажнения кожи, 30 мл.", "Ампула с центеллой (CICA) для успокоения чувствительной кожи, 30 мл.", "Ампула с витамином C для сияния и выравнивания тона кожи, 30 мл.", "Восстанавливающий крем с центеллой для успокоения и защиты кожи, 70 мл.", "Восстанавливающий крем с керамидами для укрепления барьера кожи, 70 мл.", "Восстанавливающий крем с муцином улитки для питания и регенерации кожи, 70 мл.", "Гидрогелевые патчи с коллагеном для упругости и увлажнения кожи вокруг глаз, 60 шт.", "Концентрированная ампула с центеллой и мадекассосидом для успокоения и тонуса кожи, 35 мл.", "Питательный крем с центеллой и мадекассосидом для смягчения и восстановления кожи, 55 мл.", "Тонер с центеллой и мадекассосидом для очищения и увлажнения кожи, 120 мл.", "Ампула с прополисом, миррой и центеллой для питания и увлажнения кожи, 15 мл.", "Успокаивающий мист с центеллой для увлажнения и освежения кожи в течение дня, 120 мл.", "Увлажняющий тонер с центеллой для смягчения и подготовки кожи к уходу, 150 мл.", "Увлажняющая эмульсия с центеллой для смягчения и питания кожи, 150 мл.", "Сыворотка с липосомным комплексом центеллы (80 000 ppm) для успокоения кожи, 35 мл.", "Сыворотка с липосомным ретинолом (10 000 ppm) для обновления и упругости кожи, 35 мл.", "Сыворотка с пантенолом (100 000 ppm) для увлажнения и восстановления кожи, 35 мл.", "Сыворотка с липосомным глутатионом (80 000 ppm) для сияния кожи, 35 мл.", "Пропитанные пэды с центеллой для успокоения и мягкого тонизирования кожи, 60 шт.", "Пропитанные пэды с ретинолом для обновления и выравнивания текстуры кожи, 60 шт.", "Пропитанные пэды с глутатионом для сияния и тонизирования кожи, 60 шт.", "Пропитанные пэды с пантенолом для увлажнения и восстановления кожи, 60 шт.", "Ампула с 5% гиалуроновой кислоты для глубокого увлажнения кожи, 30 мл.", "Ампула с 7% пантенола для увлажнения и восстановления кожи, 30 мл.", "Высококонцентрированная сыворотка с центеллой для интенсивного успокоения кожи, 20 г.", "Высококонцентрированная сыворотка с глутатионом для сияния кожи, 20 г.", "Высококонцентрированная сыворотка с PDRN для упругости и восстановления кожи, 20 г.", "Тканевые маски с центеллой для успокоения кожи, 10 шт.", "Тканевые маски с мадекассосидом для восстановления и тонуса кожи, 10 шт.", "Тканевые маски с муцином улитки для питания и регенерации кожи, 10 шт.", "Тканевые маски с зелёным чаем для очищения и баланса кожи, 10 шт.", "Тканевые маски с витаминами для сияния и тонуса кожи, 10 шт.", "Тканевые маски с алоэ для увлажнения и успокоения кожи, 10 шт.", "Ампульные тканевые маски с центеллой для интенсивного успокоения кожи, 10 шт.", "Ежедневные тканевые маски с витаминами для сияния кожи, 30 шт.", "Компактный солнцезащитный крем SPF50+ PA++++ в удобном дорожном формате, 40 мл.", "Солнцезащитный стик SPF50 широкого спектра UVA+UVB, 20 г.", "Очищающая пенка с муцином улитки для мягкого ежедневного умывания, 100 мл.", "Водостойкий солнцезащитный крем SPF50+ PA++++ в дорожном формате, 40 мл.", "Успокаивающий солнцезащитный крем с центеллой SPF50+ PA++++, 50 г.", "Охлаждающий солнцезащитный кушон SPF50+ PA++++ для удобного нанесения, 20 г.", "Очищающая пенка с зелёным чаем для мягкого умывания и баланса кожи, 100 мл.", "Глиняная очищающая пенка с углём для глубокого очищения пор, 180 мл.", "Тональная основа с коллагеном и матирующим эффектом, оттенок Natural Beige, 100 мл.", "Набор ухода с центеллой: тонер и эмульсия для увлажнения кожи.", "Набор глубокого увлажнения Super Aqua: тонер и эмульсия.", "Набор из 3 кремов для рук с ароматами ши, сандала и франжипани, по 30 г.", "Набор ухода с центеллой: тонер, эмульсия, ампула и крем.", "Набор из 10 ампул с прополисом и центеллой, по 15 мл каждая."],

  tagline: 'Широкая линейка корейской косметики под двумя собственными брендами',
  descriptor: 'Корейская косметическая компания: бренды LEBELAGE и HEEYUL',
  origin: 'Корея',
  about: [
    'LEBELAGE и HEEYUL — два бренда корейской косметической компании из Сеула. LEBELAGE — бренд ухода за кожей и декоративной косметики с акцентом на натуральные и функциональные составы. HEEYUL — специализированный бренд по уходу за волосами, включая линию против выпадения.',
    'Ассортимент охватывает полный цикл ухода: очищение, тонеры, эссенции и ампулы, кремы и сыворотки, тканевые маски и патчи, солнцезащиту, уход за телом и руками, а также декоративную косметику и парфюмерию. Действующий прайс включает 351 товарную позицию в 30 категориях.',
    'Продукция поставляется на зарубежные рынки, включая Россию и страны Юго-Восточной Азии. Для части позиций указаны регистрационные номера MoCRA (США), CPNP (ЕС) и SCPN (Великобритания).',
  ],
  facts: ['Два собственных бренда: LEBELAGE и HEEYUL', '351 позиция в 30 категориях', 'Регистрации MoCRA · CPNP · SCPN (по части позиций)', 'Уход, макияж, солнцезащита и уход за волосами', 'Экспортный опыт'],
  channels: ['Импортёры и дистрибьюторы косметики', 'Розничные и дрогери-сети', 'Маркетплейсы и e-commerce', 'Салоны и специализированные магазины'],
  lines: [
    { name: 'LEBELAGE', note: 'Основной бренд компании: уход за кожей и декоративная косметика. Очищение, тонеры, эссенции, ампулы, сыворотки, кремы, тканевые маски и патчи, солнцезащита, уход за телом и руками, макияж и парфюмерия.' },
    { name: 'HEEYUL', note: 'Специализированный бренд по уходу за волосами и кожей головы: линия против выпадения волос (шампунь, кондиционер, тоник, ампула), а также наборы ухода в традициях корейской фитотерапии.' },
  ],
  tech: [
    { name: 'Функциональные активы в составах', note: 'Линейки построены вокруг известных косметических активов: коллаген, центелла (Cica), витамин C, гиалуроновая кислота, PDRN, глутатион, ретинол, пептиды, пантенол, керамиды, ниацинамид, муцин улитки, чайное дерево.' },
    { name: 'Широкая продуктовая матрица', note: 'Крупнейшие категории прайса — декоративная косметика (47 позиций), тканевые маски (42), кремы (39), пенки для умывания (32) и ампулы (25): можно собрать стартовый ассортимент под конкретный канал продаж.' },
    { name: 'Регистрации для экспортных рынков', note: 'В прайсе указаны номера регистраций: MoCRA (США) — по 240 позициям, EU CPNP — по 77, UK SCPN — по 76. Актуальность подтверждается документами на стадии сделки.' },
  ],
  formats: ['Очищение и пенки', 'Тонеры и мисты', 'Эссенции и ампулы', 'Сыворотки и кремы', 'Тканевые маски и патчи', 'Солнцезащита', 'Уход за волосами', 'Уход за телом и руками', 'Декоративная косметика', 'Парфюмерия'],
  exportNote: 'Продукция брендов поставляется на зарубежные рынки, включая Россию и страны Юго-Восточной Азии. Конкретные территории, действующие дистрибьюторы и возможные ограничения уточняются на стадии сделки через Teranova.',
  terms: [
    { label: 'Форматы сотрудничества', value: 'Оптовые поставки готовой продукции брендов LEBELAGE и HEEYUL.' },
    { label: 'Минимальный заказ', value: 'Уточняется по позиции и объёму на стадии сделки.' },
    { label: 'Цены', value: 'Ориентировочный оптовый диапазон (Supply Price, июль 2026); точные цены и базис поставки — по запросу.' },
    { label: 'Как идёт работа', value: 'Заявка → проверка и согласование Teranova → переговоры и образцы → логистика, таможня и оплата под ключ.' },
  ],
  consentNote: 'Данные и материалы предоставлены компанией DONGDONGGURIMOO CO., LTD. и публикуются с её согласия. Прямые контакты производителя не раскрываются. Teranova координирует и сопровождает сделку.',
  seoTitle: 'LEBELAGE и HEEYUL — корейская косметика оптом · Teranova',
  seoDesc: 'LEBELAGE и HEEYUL — корейские бренды косметики: уход, маски, солнцезащита, макияж, уход за волосами. 351 позиция. Поставки и сопровождение сделки через Teranova.',
  ui: {
    profile_sup: 'Профиль поставщика',
    about_h: 'О компании',
    for_whom: 'Для кого:',
    lines_h: 'Бренды компании',
    catalog_h: 'Каталог продукции',
    tech_h: 'Возможности и ассортимент',
    products_h: 'Продукция',
    products_note: 'Бренды LEBELAGE и HEEYUL охватывают уход за кожей, декоративную косметику, солнцезащиту и уход за волосами.',
    formats_h: 'Форматы продукции',
    export_h: 'Экспорт и рынки',
    terms_h: 'Условия сотрудничества',
    download_btn: 'Скачать условия (PDF)',
    price_btn: 'Скачать прайс-лист (PDF)',
    pres_btn: 'Скачать презентацию (PDF)',
    terms_disc: 'Цены и условия ориентировочные и уточняются на стадии сделки через Teranova. Прямые контакты производителя не публикуются.',
    cta_h: 'Заинтересовал этот производитель?',
    cta_d: 'Свяжитесь с нами — Teranova организует переговоры, проверку и сопровождение сделки от первого контакта до поставки.',
    cta_btn: 'Связаться через Teranova',
    more: 'Открыть профиль →',
    verified_suppliers: 'Проверенные поставщики',
    certs_h: 'Сертификаты и регистрации',
    certs_note: 'Регистрационные номера MoCRA, CPNP и SCPN указаны в прайс-листе по части позиций; копии подтверждающих документов предоставляются на стадии сделки.',
  },
};

/* CK Regeon — cosmetics only. Regulatory guardrails (journal D-210): never "FDA approved"
   (MoCRA listing is not FDA approval), no claims of treating hair loss, no injectable/MTS
   use, and the published research is preclinical (cells, ex vivo, animal models). */
const ckRegeonRu: SupplierContent = {
  catalog_notes: [
    'Профессиональный двухкомпонентный набор для интенсивного косметического ухода за кожей головы: флакон с лиофилизированным порошком PTD-DBM 200 мг и флакон-растворитель 5 мл. Содержимое второго флакона переносят в первый и полностью растворяют непосредственно перед процедурой. Стандартная доза в кабинете — около 5 мл мезотерапией за сеанс, с поправкой на диффузное или локальное выпадение и чувствительность кожи головы. Противопоказания: аллергия на компоненты, активная инфекция кожи головы, псориаз, экзема или открытые раны, беременность и грудное вскармливание — как мера предосторожности. Упаковка — 5 наборов.',
    'Ежедневный шампунь линии «WNT ON» — второй шаг четырёхступенчатого ухода, после скалера. Бережно очищает кожу головы и волосы, освежает и поддерживает ощущение чистоты и лёгкости. Без парабенов, сульфатов и искусственных красителей. Объём 500 мл.',
    'Скальп-скалер — первый шаг ухода: массируют 2–3 минуты и смывают. Снимает отмершие клетки и излишки себума с кожи головы перед основным уходом. Объём 300 мл.',
    'Маска-уход для волос линии «WNT ON» — третий шаг: смягчает, увлажняет и облегчает расчёсывание, придаёт волосам ощущение плотности. Объём 250 мл.',
    'Несмываемый тоник для кожи головы «WNT ON» — завершающий шаг ухода, применяется 2–3 раза в неделю. Наносится равномерно, не смывается и не оставляет липкости. Объём 50 мл. Перед применением взболтать.',
  ],
  tagline: 'Наука о восстановлении баланса кожи головы и волос',
  descriptor: 'Корейская биотех-компания: бренды HAIRREGEON и HERIBON',
  origin: 'Корея',
  about: [
    'DermaRegeon — косметический бренд корейской биотехнологической компании, основанной в 2016 году в Сеуле (Yonsei Engineering Research Park) и возглавляемой профессором Kang-Yell Choi, исследователем сигнального пути Wnt с более чем двадцатилетним опытом в регенеративной науке. Бренд состоит из двух линий: HAIRREGEON для профессионального канала и HERIBON для домашнего ухода.',
    'За обеими линиями стоят 20 лет исследований Wnt-сигналинга, пять патентов в США, Евросоюзе, Корее и Китае и регуляторные уведомления, оформленные в девяти странах. Технология «WNT ON» работает через целевой белок CXXC5: PTD-DBM и KY19382 нарушают его связывание с белком Dishevelled и восстанавливают подавленный сигнальный путь Wnt/β-catenin в клетках кожи головы при выпадении волос. Механизм описан в рецензируемых журналах — Journal of Investigative Dermatology (2017), British Journal of Pharmacology (2020 и 2021), BMB Reports (2022), Cells (2023) и Journal of Experimental Medicine (2015).',
    'Важно для корректной коммуникации: опубликованные исследования описывают механизм действия компонентов на доклиническом уровне — клеточные культуры, ex vivo и пилотные наблюдения, — а не подтверждают клиническую эффективность готовых продуктов. HAIRREGEON и HERIBON выпускаются и продаются как косметические средства, а не медицинские изделия, и не позиционируются как лечение алопеции.',
  ],
  facts: ['Биотех-компания, основана в 2016 году', 'Патенты в 4 юрисдикциях: США, ЕС, Корея, Китай', 'Публикации в ведущих журналах: JID, BJP, Cells, BMB Reports и JEM', 'Регистрации и уведомления в 9 странах', 'Два бренда: HAIRREGEON и HERIBON'],
  channels: ['Импортёры и дистрибьюторы косметики', 'Аптечные и специализированные сети', 'Салоны, дерматологические клиники и трихологические студии', 'Маркетплейсы и e-commerce'],
  lines: [
    { name: 'HAIRREGEON', note: 'Профессиональная линия интенсивного косметического ухода за кожей головы — для клиник, салонов и трихологических студий. Флагман: PTD-DBM Hair Booster, двухкомпонентный набор из флакона с лиофилизированным порошком 200 мг и флакона-растворителя 5 мл, пять наборов в упаковке. Смешивается непосредственно перед процедурой; компания рекомендует сочетать с MTS-микронидлингом 0,5–1,5 мм с интервалом в две недели и отмечает, что заметный результат обычно наблюдают после двенадцати недель курса. Производство по ISO 22716, срок годности 36 месяцев.' },
    { name: 'HERIBON', note: 'Домашняя линия ежедневного ухода «WNT ON» из четырёх шагов, в порядке применения: скальп-скалер 300 мл, шампунь 500 мл, маска-уход 250 мл и несмываемый тоник 50 мл. Подходит для всех типов кожи головы — чувствительной, жирной и сухой; без парабенов, сульфатов и искусственных красителей. Срок годности 36 месяцев в закрытой упаковке, после вскрытия компания рекомендует использовать в течение 12 месяцев.' },
  ],
  tech: [
    { name: 'Технология «WNT ON»', note: 'Собственная разработка компании. PTD-DBM и KY19382 подавляют функцию белка CXXC5, ключевой фактор выпадения волос, и восстанавливают подавленный сигнальный путь Wnt/β-catenin в клетках кожи головы — переводя его из состояния «WNT OFF» в состояние «WNT ON».' },
    { name: 'Пептид PTD-DBM', note: 'Действующий компонент профессиональной линии HAIRREGEON. Механизм подавления функции CXXC5 через блокаду взаимодействия CXXC5 с белком Dishevelled описан на доклиническом уровне в Journal of Investigative Dermatology (2017).' },
    { name: 'MetaAct и KY19382', note: 'MetaAct — активатор PKM2, работает в HAIRREGEON в паре с PTD-DBM и усиливает активацию пути Wnt/β-catenin. KY19382 — действующий компонент HERIBON, запатентован в США, Евросоюзе, Корее и Китае; красноватый оттенок продуктов HERIBON даёт сам KY19382, а не краситель.' },
    { name: 'Патенты и публикации', note: 'Зарегистрированные патенты в США, ЕС, Корее и Китае — на композицию WNT Hair и на сам пептид PTD-DBM. Механизм описан в четырёх рецензируемых журналах: Journal of Investigative Dermatology (2017), British Journal of Pharmacology (2020 и 2021), Cells (2023) и Journal of Experimental Medicine (2015).' },
  ],
  formats: ['Ампулы и бустеры', 'Шампуни', 'Скальп-скалеры (пилинг кожи головы)', 'Маски-уход для волос', 'Тоники для кожи головы'],
  exportNote: 'Косметические бренды компании запущены в 2025 году; компания участвует в международных отраслевых выставках и развивает дистрибуцию. В Юго-Восточной Азии, Европе и СНГ у компании уже есть партнёры по эксклюзивным и условно-эксклюзивным соглашениям. Территории и условия по конкретному рынку подтверждаются на стадии запроса через Teranova.',
  terms: [
    { label: 'Форматы сотрудничества', value: 'Оптовые поставки готовой продукции брендов HAIRREGEON и HERIBON. OEM/ODM обсуждается по запросу.' },
    { label: 'Территории', value: 'В части рынков у компании уже есть партнёры по эксклюзивным и условно-эксклюзивным соглашениям. Территории подтверждаются на стадии запроса.' },
    { label: 'Объёмы и цены', value: 'Минимальные объёмы и цены подтверждаются на стадии запроса. Прайс-лист не публикуется.' },
    { label: 'Как идёт работа', value: 'Заявка → проверка и согласование Teranova → переговоры и образцы → логистика, таможня и оплата под ключ.' },
  ],
  consentNote: 'Данные и материалы предоставлены компанией CK Regeon Inc. и публикуются с её письменного согласия с сохранением исходного содержания. Прайс-лист не публикуется. Прямые контакты производителя не раскрываются. Teranova координирует и сопровождает сделку.',
  seoTitle: 'DermaRegeon — уход за кожей головы · Teranova',
  seoDesc: 'DermaRegeon — корейский косметический бренд: линии HAIRREGEON и HERIBON, технология WNT ON, патенты в США, ЕС, Корее и Китае, регистрации MoCRA, CPNP, SCPN и Dermatest. Оптовые поставки и сопровождение сделки через Teranova.',
  ui: {
    profile_sup: 'Профиль поставщика',
    about_h: 'О компании',
    for_whom: 'Для кого:',
    lines_h: 'Бренды компании',
    catalog_h: 'Каталог продукции',
    tech_h: 'Технология и научная база',
    products_h: 'Продукция',
    products_note: 'Бренды HAIRREGEON и HERIBON — косметический уход за кожей головы и волосами.',
    formats_h: 'Форматы продукции',
    export_h: 'Экспорт и рынки',
    terms_h: 'Условия сотрудничества',
    download_btn: 'Скачать условия (PDF)',
    pres_btn: 'Скачать презентацию (PDF)',
    terms_disc: 'Объёмы и условия подтверждаются на стадии запроса через Teranova. Прайс-лист не публикуется, прямые контакты производителя не раскрываются. Продукция представлена как косметические средства; описанные исследования относятся к механизму действия компонентов и носят доклинический характер.',
    cta_h: 'Заинтересовал этот производитель?',
    cta_d: 'Свяжитесь с нами — Teranova организует переговоры, проверку и сопровождение сделки от первого контакта до поставки.',
    cta_btn: 'Связаться через Teranova',
    more: 'Открыть профиль →',
    verified_suppliers: 'Проверенные поставщики',
    certs_h: 'Сертификаты и регистрации',
    certs_note: 'Копии подтверждающих документов и регистраций предоставляются на стадии сделки.',
  },
};

import siorisCatalog from './suppliers-i18n/sioris.catalog.json';
import siorisRu from './suppliers-i18n/sioris.ru.json';
import siorisEn from './suppliers-i18n/sioris.en.json';
import siorisKo from './suppliers-i18n/sioris.ko.json';
import siorisZh from './suppliers-i18n/sioris.zh.json';
import siorisJa from './suppliers-i18n/sioris.ja.json';
import siorisIt from './suppliers-i18n/sioris.it.json';
import siorisDe from './suppliers-i18n/sioris.de.json';
import siorisFr from './suppliers-i18n/sioris.fr.json';
import siorisTr from './suppliers-i18n/sioris.tr.json';
import siorisEs from './suppliers-i18n/sioris.es.json';
import siorisPt from './suppliers-i18n/sioris.pt.json';
import siorisHe from './suppliers-i18n/sioris.he.json';
import siorisHi from './suppliers-i18n/sioris.hi.json';
import siorisAr from './suppliers-i18n/sioris.ar.json';

import uglyLabCatalog from './suppliers-i18n/ugly-lab.catalog.json';
import uglyLabRu from './suppliers-i18n/ugly-lab.ru.json';
import uglyLabEn from './suppliers-i18n/ugly-lab.en.json';
import uglyLabKo from './suppliers-i18n/ugly-lab.ko.json';
import uglyLabZh from './suppliers-i18n/ugly-lab.zh.json';
import uglyLabJa from './suppliers-i18n/ugly-lab.ja.json';
import uglyLabIt from './suppliers-i18n/ugly-lab.it.json';
import uglyLabDe from './suppliers-i18n/ugly-lab.de.json';
import uglyLabFr from './suppliers-i18n/ugly-lab.fr.json';
import uglyLabTr from './suppliers-i18n/ugly-lab.tr.json';
import uglyLabEs from './suppliers-i18n/ugly-lab.es.json';
import uglyLabPt from './suppliers-i18n/ugly-lab.pt.json';
import uglyLabHe from './suppliers-i18n/ugly-lab.he.json';
import uglyLabHi from './suppliers-i18n/ugly-lab.hi.json';
import uglyLabAr from './suppliers-i18n/ugly-lab.ar.json';

/* Translator agents return { content: {...}, ui: {...} }; flatten to SupplierContent. */
const mk = (j: { content: Record<string, unknown>; ui: SupplierUI }): SupplierContent => ({ ...(j.content as unknown as Omit<SupplierContent, 'ui'>), ui: j.ui });

/* The 28 October catalogue confirms product groups and GTBZ-22J, but not the
   earlier website claims about headcount, spider-crane capacity or boom-lift
   working-height ranges.  Keep the translated profile chrome and remove those
   claims centrally for every locale, including SEO text. */
const confirmedPlk = (j: { content: Record<string, unknown>; ui: SupplierUI }): SupplierContent => {
  const content = mk(j) as SupplierContent & Record<string, any>;
  const ranges = /(?:1\s*(?:[–-]|to|до|a|à|bis|から|至|에서|से|إلى)\s*8|14\s*(?:[–-]|to|до|a|à|bis|から|至|에서|से|إلى)\s*52)/iu;
  content.about = content.about.filter((text: string) => !/(?:500|５００).*(?:people|employees|staff|сотруд|человек|empleados|Mitarbeit|mitarbeitende|dipendenti|colaboradores|çalışan|funcionários|עובדים|कर्मचारी|लोग|명|人|موظف)/iu.test(text));
  content.facts = content.facts.filter((text: string) => !ranges.test(text));
  content.lines = content.lines.map((line: any) => ranges.test(line.note) ? ({ ...line, note: line.name }) : line);
  content.seoDesc = 'Jinan PLK Machinery: lifting equipment shown in the company catalogue, including GTBZ-22J telescopic boom lift.';
  return content;
};

/* AgingTarget supplied a reduced company deck. This profile uses only the
   approved subset; the company’s research statements stay attributed. */
const agingTargetUi: SupplierUI = {
  profile_sup: 'Supplier profile', about_h: 'About the company', for_whom: 'Looking for:',
  lines_h: 'Research programs', catalog_h: 'Research programs', tech_h: 'Research focus',
  products_h: 'Programs', products_note: 'Research candidates.',
  formats_h: 'Program format', export_h: 'Partnership', cta_h: 'Interested in this company?',
  cta_d: 'Contact Teranova to discuss a potential partnership.', cta_btn: 'Contact via Teranova',
  terms_h: 'Documents', download_btn: 'Research program summary (PDF)',
  price_btn: 'Program overview (PDF)', pres_btn: 'Company presentation (PDF)',
  more: 'Open profile →', verified_suppliers: 'Verified companies',
};

const agingTargetRu: SupplierContent = {
  tagline: 'Исследовательские программы для лицензирования',
  descriptor: 'Корейский разработчик низкомолекулярных кандидатов для атеросклероза и болезни Альцгеймера.',
  origin: 'Корея',
  about: [
    'AgingTarget — корейская компания, разрабатывающая низкомолекулярные лекарственные кандидаты. На 05.10.2026 её две программы НИОКР посвящены «разработке принципиально новых антиатеросклеротических препаратов, воздействующих на старение сосудов» и «разработке мультитаргетного препарата против болезни Альцгеймера».',
    'Оба кандидата в настоящее время находятся на ранней стадии доклинических исследований.',
  ],
  facts: [
    'Две программы НИОКР: атеросклероз и болезнь Альцгеймера',
    'Низкомолекулярные кандидаты',
    'Доклинические исследования на 05.10.2026',
    'Модель сотрудничества: licensing-out после доклинических исследований или фазы 1',
  ],
  channels: ['Фармацевтические компании для licensing-in', 'Инвесторы', 'Партнёры по совместным исследованиям', 'Партнёры по трансферу технологий и выходу на рынки'],
  lines: [
    { name: 'Атеросклероз', note: 'Низкомолекулярный исследовательский кандидат, связанный с механизмом старения сосудов.' },
    { name: 'Болезнь Альцгеймера', note: 'Низкомолекулярный исследовательский кандидат. Программа на ранней стадии доклинических исследований.' },
  ],
  tech: [{ name: 'Стадия и данные', note: 'Стадия, программы и модель партнёрства на 05.10.2026.' }],
  formats: ['Низкомолекулярные исследовательские кандидаты'],
  exportNote: 'Компания ищет инвестиции, совместные исследования, трансфер технологий и партнёров для выхода на рынки. Условия обсуждаются через Teranova по конкретному запросу.',
  company: {
    history: 'У AgingTarget есть руководство, команда синтеза новых препаратов и научный консультативный круг (на 05.10.2026).',
    leadership: [{ name: 'Dr. Kim', role: 'CEO/CTO, руководитель bio-команды' }, { name: 'Dr. Cheong', role: 'руководитель команды синтеза новых препаратов' }],
    advisors: [{ name: 'Prof. Tae Ho Lee', role: 'научный консультант; болезнь Альцгеймера' }, { name: 'Prof. Sang-Hyun Min', role: 'научный консультант; дизайн и разработка лекарств' }, { name: 'Prof. Jungho Kim', role: 'научный консультант; радиосенсибилизаторы' }, { name: 'Prof. Seongsoon Park', role: 'научный консультант; органический синтез и молекулярное моделирование' }],
    sourceNote: '',
  },
  consentNote: 'Компания дала письменное согласие на профиль. Профиль собран по сокращённым материалам компании и не содержит исключённые компанией сведения.',
  seoTitle: 'AgingTarget — исследовательские программы для лицензирования · Teranova',
  seoDesc: 'AgingTarget Inc.: низкомолекулярные исследовательские кандидаты для атеросклероза и болезни Альцгеймера, на ранней стадии доклинических исследований на 05.10.2026.',
  ui: { ...agingTargetUi, profile_sup: 'Профиль компании', about_h: 'О компании', for_whom: 'Ищет партнёров:', lines_h: 'Исследовательские программы', catalog_h: 'Программы', tech_h: 'Фокус исследований', products_h: 'Программы', products_note: 'Исследовательские кандидаты.', formats_h: 'Формат программ', export_h: 'Партнёрство', terms_h: 'Документы', download_btn: 'Сводка исследовательских программ (PDF)', price_btn: 'Обзор программ (PDF)', pres_btn: 'Презентация компании (PDF)', company_h: 'Команда и научные консультанты', leadership_h: 'Руководство', advisors_h: 'Научные консультанты', cta_h: 'Интересна эта компания?', cta_d: 'Свяжитесь с Teranova, чтобы обсудить возможное партнёрство.', cta_btn: 'Связаться через Teranova', more: 'Открыть профиль →', verified_suppliers: 'Проверенные компании' },
};

const agingTargetEn: SupplierContent = {
  ...agingTargetRu,
  tagline: 'Research programs for licensing',
  descriptor: 'Korean developer of small-molecule candidates for atherosclerosis and Alzheimer’s disease.',
  origin: 'Korea',
  about: ['AgingTarget is a Korean company developing small-molecule drug candidates. As of 5 October 2026, its two R&D programs address "Development of novel anti-atherosclerotic drugs targeting vascular senescence" and "Development of multi-targeting anti-Alzheimer\'s drugs".', 'Both of these new drug candidates are currently in the early stages of preclinical trials.'],
  facts: ['Two R&D programs: atherosclerosis and Alzheimer’s disease', 'Small-molecule candidates', 'Preclinical trial, as of 5 October 2026', 'Licensing-out after preclinical trial or phase 1 clinical trial'],
  channels: ['Pharmaceutical companies for licensing-in', 'Investors', 'Collaborative research partners', 'Technology-transfer and market-entry partners'],
  lines: [{ name: 'Atherosclerosis', note: 'Small-molecule research candidate associated with vascular ageing.' }, { name: 'Alzheimer’s disease', note: 'Small-molecule research candidate in the early stages of preclinical trials.' }],
  tech: [{ name: 'Stage and information', note: 'Stage, programs and partnership model as of 5 October 2026.' }],
  formats: ['Small-molecule research candidates'],
  exportNote: 'The company seeks investment, collaborative research, technology transfer and market-entry partners. Terms are discussed through Teranova for a specific enquiry.',
  company: {
    history: 'AgingTarget has a leadership team, a new-drug-synthesis team and a scientific advisory group (as of 5 October 2026).',
    leadership: [{ name: 'Dr. Kim', role: 'CEO/CTO, Bio-team Director' }, { name: 'Dr. Cheong', role: 'New Drug Synthesis Team Director' }],
    advisors: [{ name: 'Prof. Tae Ho Lee', role: 'Scientific adviser; Alzheimer’s disease' }, { name: 'Prof. Sang-Hyun Min', role: 'Scientific adviser; drug design and development' }, { name: 'Prof. Jungho Kim', role: 'Scientific adviser; radiosensitizing agents' }, { name: 'Prof. Seongsoon Park', role: 'Scientific adviser; organic synthesis and molecular modelling' }],
    sourceNote: '',
  },
  consentNote: 'The company gave written consent for this profile. It uses the company’s reduced materials and excludes information the company reserved.',
  seoTitle: 'AgingTarget — research programs for licensing · Teranova',
  seoDesc: 'AgingTarget Inc.: small-molecule research candidates for atherosclerosis and Alzheimer’s disease, in early-stage preclinical trials as of 5 October 2026.',
  /* Without this override agingTargetEn inherited agingTargetRu's Russian ui
     block via the spread above — every non-ru locale showed Russian chrome
     (headings, buttons) around English/machine-locale body text
     (T-20261016-054). */
  ui: { ...agingTargetUi, company_h: 'Team and scientific advisers', leadership_h: 'Leadership', advisors_h: 'Scientific advisers' },
};

export const suppliers: SupplierProfile[] = [
  {
    slug: 'dr-papirub', category: 'cosmetics', country: 'kr',
    name: 'Two Tigers Corp', brand: 'Dr.Papirub', status: 'provided',
    legalRole: 'owner',
    // T-041: seven available identities and official packshots from accepted T-100.
    brandColors: { deep: '#141414', sky: '#1A1A1A', accent: '#E3A62F', bg: '#FAFAFA' },
    voice: 'clinical',
    catalog: drPapirubCatalog as SupplierProfile['catalog'],
    certs: ['FDA', 'MoCRA', 'CPNP', 'SCPN'],
    // Fixed Russian line keys bypass lossy ASCII matching in SupplierProfile.
    lineShots: {
      'Dr.Papirub Уход за кожей': '/img/suppliers/two-tigers/products/dr-12-1.webp',
      'Dr.Papirub Парфюмерия': '/img/suppliers/two-tigers/products/dr-14-1.webp',
    },
    i18n: {
      ru: mk(drPapirubRu as any),
      en: mk(drPapirubEn as any),
      ko: mk(drPapirubKo as any),
      zh: mk(drPapirubZh as any),
      ja: mk(drPapirubJa as any),
      it: mk(drPapirubIt as any),
      de: mk(drPapirubDe as any),
      fr: mk(drPapirubFr as any),
      tr: mk(drPapirubTr as any),
      es: mk(drPapirubEs as any),
      pt: mk(drPapirubPt as any),
      he: mk(drPapirubHe as any),
      hi: mk(drPapirubHi as any),
      ar: mk(drPapirubAr as any)
    },
  },

  {
    slug: 'wati-for-skin',
    category: 'cosmetics',
    country: 'kr',
    name: 'Two Tigers Corp',
    brand: 'Wati For Skin',
    status: 'provided',
    legalRole: 'owner',
    // T-20261127-040: identities, properties and packshots from accepted T-100 manifest.
    brandColors: { deep: '#241B19', sky: '#C8433A', accent: '#C8433A', bg: '#FBF6F2' },
    voice: 'clinical',
    catalog: watiForSkinCatalog as SupplierProfile['catalog'],
    certs: ['FDA', 'MoCRA', 'CPNP', 'SCPN'],
    // T-20261129-064: the Russian line summary groups several catalog groups under
    // one name ("Уход за телом, волосами и руками" = Hair Care + Body Lotion & Wash
    // + Hand & Foot Cream) or translates it ("Уход за губами" = Lip Care), so the
    // English-keyed catalog match in lineShot() misses them and the overview card
    // falls back to a drawn initials mark even though a real product photo exists.
    lineShots: {
      'Уход за кожей вокруг глаз': '/img/suppliers/two-tigers/products/wati-24-2.webp',
      'Уход за губами': '/img/suppliers/two-tigers/products/wati-39-1.webp',
      'Уход за телом, волосами и руками': '/img/suppliers/two-tigers/products/wati-62-2.webp',
    },
    i18n: {
      ru: mk(watiForSkinRu as any),
      en: mk(watiForSkinEn as any),
      ko: mk(watiForSkinKo as any),
      zh: mk(watiForSkinZh as any),
      ja: mk(watiForSkinJa as any),
      it: mk(watiForSkinIt as any),
      de: mk(watiForSkinDe as any),
      fr: mk(watiForSkinFr as any),
      tr: mk(watiForSkinTr as any),
      es: mk(watiForSkinEs as any),
      pt: mk(watiForSkinPt as any),
      he: mk(watiForSkinHe as any),
      hi: mk(watiForSkinHi as any),
      ar: mk(watiForSkinAr as any)
    },
  },

  toneverProfile,
  agafarProfile,
  {
    slug: 'sante',
    category: 'cosmetics',
    name: 'SANTE COSMETICS',
    brand: 'Dr.SANTE',
    status: 'provided',
    legalRole: 'manufacturer',
    brandColors: { deep: '#12306e', sky: '#4ca6fc', accent: '#ff2552', bg: '#f3f8ff' },
    voice: 'clinical',
    /* Collagen Leader, Hyalquad Core and Hair Care are in the price list but had
       no photos at all; these are the brand's own shots from santeshop.co.kr. */
    lineShots: {
      'Collagen Leader': '/img/suppliers/sante/lines/collagen-leader-toner.webp',
      'Hyalquad Core': '/img/suppliers/sante/lines/hyalquad-core-cream.webp',
      'Hair Care': '/img/suppliers/sante/lines/sante-amour-perfume-diffuser.webp',
    },
    catalog: santeCatalog as { line: string; items: { name: string; img: string }[] }[],
    certs: ['ISO 9001', 'ISO 14001', 'ISO 45001', 'MoCRA', 'CPNP', 'HALAL', 'NMPA', 'SCPN', 'DAV'],
    termsFile: {
      ru: '/docs/sante-terms-ru.pdf',
      en: '/docs/sante-terms-en.pdf',
      ko: '/docs/sante-terms-ko.pdf',
      zh: '/docs/sante-terms-zh.pdf',
      ja: '/docs/sante-terms-ja.pdf',
      it: '/docs/sante-terms-it.pdf',
      de: '/docs/sante-terms-de.pdf',
      fr: '/docs/sante-terms-fr.pdf',
      tr: '/docs/sante-terms-tr.pdf',
      es: '/docs/sante-terms-es.pdf',
      pt: '/docs/sante-terms-pt.pdf',
    },
    /* Прайс не публикуется: SANTE COSMETICS 18.08.2026 письменно попросила снять
       экспортные цены — прайс закрытый. Цены — по запросу на стадии сделки. */
    presFile: {
      ru: '/docs/sante-presentation-ru.pdf', en: '/docs/sante-presentation-en.pdf', ko: '/docs/sante-presentation-ko.pdf', zh: '/docs/sante-presentation-zh.pdf', ja: '/docs/sante-presentation-ja.pdf', it: '/docs/sante-presentation-it.pdf', de: '/docs/sante-presentation-de.pdf', fr: '/docs/sante-presentation-fr.pdf', tr: '/docs/sante-presentation-tr.pdf', es: '/docs/sante-presentation-es.pdf', pt: '/docs/sante-presentation-pt.pdf',
    },
    i18n: {
      ru: santeRu,
      en: mk(santeEn),
      ko: mk(santeKo),
      zh: mk(santeZh),
      ja: mk(santeJa),
      it: mk(santeIt),
      de: mk(santeDe),
      fr: mk(santeFr),
      tr: mk(santeTr),
      es: mk(santeEs),
      pt: mk(santePt), he: mk(santeHe), hi: mk(santeHi), ar: mk(santeAr as any),
    },
  },
  {
    slug: 'dreamcos',
    category: 'cosmetics',
    name: 'DREAMCOS',
    brand: 'DREAMCOS',
    legalRole: 'owner',
    status: 'visited',
    visitDate: '2026-07-31',
    visitGallery: [
      '/img/suppliers/dreamcos/visit/visit-1.jpg',
      '/img/suppliers/dreamcos/visit/visit-2.jpg',
      '/img/suppliers/dreamcos/visit/visit-3.jpg',
      '/img/suppliers/dreamcos/visit/visit-4.jpg',
      '/img/suppliers/dreamcos/visit/visit-5.jpg',
      '/img/suppliers/dreamcos/visit/visit-6.jpg',
      '/img/suppliers/dreamcos/visit/visit-7.jpg',
      '/img/suppliers/dreamcos/visit/visit-8.jpg',
    ],
    brandColors: { deep: '#1c1c22', sky: '#f2c500', accent: '#ff4d8d', bg: '#fdf7e6' },
    voice: 'pop',
    catalog: dreamcosCatalog as { line: string; items: { name: string; img: string }[] }[],
    certs: ['ISO 9001', 'ISO 22716 (GMP)', 'CPNP', 'CPSR', 'FSC'],
    termsFile: {
      ru: '/docs/dreamcos-terms-ru.pdf', en: '/docs/dreamcos-terms-en.pdf', ko: '/docs/dreamcos-terms-ko.pdf',
      zh: '/docs/dreamcos-terms-zh.pdf', ja: '/docs/dreamcos-terms-ja.pdf', it: '/docs/dreamcos-terms-it.pdf',
      de: '/docs/dreamcos-terms-de.pdf', fr: '/docs/dreamcos-terms-fr.pdf', tr: '/docs/dreamcos-terms-tr.pdf',
      es: '/docs/dreamcos-terms-es.pdf', pt: '/docs/dreamcos-terms-pt.pdf',
    },
    priceFile: {
      ru: '/docs/dreamcos-price-ru.pdf', en: '/docs/dreamcos-price-en.pdf', ko: '/docs/dreamcos-price-ko.pdf',
      zh: '/docs/dreamcos-price-zh.pdf', ja: '/docs/dreamcos-price-ja.pdf', it: '/docs/dreamcos-price-it.pdf',
      de: '/docs/dreamcos-price-de.pdf', fr: '/docs/dreamcos-price-fr.pdf', tr: '/docs/dreamcos-price-tr.pdf',
      es: '/docs/dreamcos-price-es.pdf', pt: '/docs/dreamcos-price-pt.pdf',
    },
    presFile: {
      ru: '/docs/dreamcos-presentation-ru.pdf', en: '/docs/dreamcos-presentation-en.pdf', ko: '/docs/dreamcos-presentation-ko.pdf',
      zh: '/docs/dreamcos-presentation-zh.pdf', ja: '/docs/dreamcos-presentation-ja.pdf', it: '/docs/dreamcos-presentation-it.pdf',
      de: '/docs/dreamcos-presentation-de.pdf', fr: '/docs/dreamcos-presentation-fr.pdf', tr: '/docs/dreamcos-presentation-tr.pdf',
      es: '/docs/dreamcos-presentation-es.pdf', pt: '/docs/dreamcos-presentation-pt.pdf',
    },
    i18n: {
      ru: dreamcosRu,
      en: mk(dreamcosEn),
      ko: mk(dreamcosKo),
      zh: mk(dreamcosZh),
      ja: mk(dreamcosJa),
      it: mk(dreamcosIt),
      de: mk(dreamcosDe),
      fr: mk(dreamcosFr),
      tr: mk(dreamcosTr),
      es: mk(dreamcosEs),
      pt: mk(dreamcosPt), he: mk(dreamcosHe), hi: mk(dreamcosHi), ar: mk(dreamcosAr),
    },
  },
  {
    /* FEELODY — Korean skincare brand (Teen + Derma lines). Published with the
       company's written consent (correspondence Oct–Nov 2026, feelody.official@gmail.com).
       FOB price list and MOQ stay confidential at the company's request — no priceFile,
       no price fields in catalog/lines. Source: Feelody Introduction_202611_Eng_revised.pdf. */
    slug: 'feelody',
    category: 'cosmetics',
    name: 'Feelody',
    brand: 'Feelody',
    status: 'provided',
    brandColors: { deep: '#0e6b5c', sky: '#5fc9b0', accent: '#ff5a8a', bg: '#f1faf7' },
    voice: 'natural',
    catalog: feelodyCatalog as { line: string; items: { name: string; img: string }[] }[],
    /* Official brand logo (wordmark, Pantone 326C teal) from Feelody's own
       Logos folder (Drive, LVX materials, read via Irina's token 29.11.2026). */
    logoUrl: '/img/suppliers/feelody/logo.png',
    logoAlt: 'Feelody',
    /* Official presentation photography (Feelody Introduction_202611_Eng_revised.pdf)
       plus, from 29.11.2026, the official studio photography in the same Drive
       folder Dale shared (LVX and Feeling Studio sets): packaging, texture
       (제형컷), ingredient (원물연출컷), styled/daily (데일리연출컷, 화이트배경
       일반연출컷) and per-product group shots (Feeling Studio) — lossless,
       product unchanged (docs/IMAGERY.md class 1). No status change to 'visited':
       no one from Teranova has been to Feelody's site or a trade-show booth, so no
       visitGallery/visitDate is added (see aoi.ru.json gallery_note for the same
       pattern: supplier-provided material, not a personal visit). Booth/pop-up-store,
       influencer/celebrity content and any shot with a person in frame are excluded
       — people's image rights are not ours (HQ instruction 28.11.2026); the Miri
       Canvas and Signature Studio subfolders and all ad/interview videos were
       skipped for the same reason, independent of the brand-film check below. */
    gallery: [
      '/img/suppliers/feelody/gallery/teen-line-group.webp',
      '/img/suppliers/feelody/gallery/derma-line-group.webp',
      '/img/suppliers/feelody/gallery/day-supreme-tray.webp',
      '/img/suppliers/feelody/gallery/day-supreme-sky.webp',
      '/img/suppliers/feelody/gallery/day-supreme-drip.webp',
      '/img/suppliers/feelody/gallery/night-flex-styled.webp',
      '/img/suppliers/feelody/gallery/night-flex-boxed.webp',
      '/img/suppliers/feelody/gallery/night-flex-texture.webp',
      '/img/suppliers/feelody/gallery/acne-wonder-tray.webp',
      '/img/suppliers/feelody/gallery/acne-wonder-foam.webp',
      '/img/suppliers/feelody/gallery/acne-wonder-boxed.webp',
      '/img/suppliers/feelody/gallery/vital-surge-boxed.webp',
      '/img/suppliers/feelody/gallery/vital-surge-fur.webp',
      '/img/suppliers/feelody/gallery/vital-surge-drip.webp',
      '/img/suppliers/feelody/gallery/all-day-shield-texture.webp',
      '/img/suppliers/feelody/gallery/all-day-shield-cream.webp',
      '/img/suppliers/feelody/gallery/all-day-shield-boxed.webp',
      '/img/suppliers/feelody/gallery/lvx-package-1.webp',
      '/img/suppliers/feelody/gallery/lvx-package-2.webp',
      '/img/suppliers/feelody/gallery/lvx-texture-1.webp',
      '/img/suppliers/feelody/gallery/lvx-texture-2.webp',
      '/img/suppliers/feelody/gallery/lvx-texture-3.webp',
      '/img/suppliers/feelody/gallery/lvx-texture-4.webp',
      '/img/suppliers/feelody/gallery/lvx-texture-5.webp',
      '/img/suppliers/feelody/gallery/lvx-texture-6.webp',
      '/img/suppliers/feelody/gallery/lvx-ingredient-1.webp',
      '/img/suppliers/feelody/gallery/lvx-ingredient-2.webp',
      '/img/suppliers/feelody/gallery/lvx-ingredient-3.webp',
      '/img/suppliers/feelody/gallery/lvx-styled-1.webp',
      '/img/suppliers/feelody/gallery/lvx-styled-2.webp',
      '/img/suppliers/feelody/gallery/lvx-styled-3.webp',
      '/img/suppliers/feelody/gallery/lvx-styled-4.webp',
      '/img/suppliers/feelody/gallery/lvx-styled-5.webp',
      '/img/suppliers/feelody/gallery/lvx-daily-1.webp',
      '/img/suppliers/feelody/gallery/lvx-daily-2.webp',
      '/img/suppliers/feelody/gallery/lvx-daily-3.webp',
      '/img/suppliers/feelody/gallery/lvx-daily-4.webp',
      '/img/suppliers/feelody/gallery/lvx-daily-5.webp',
      '/img/suppliers/feelody/gallery/lvx-daily-6.webp',
      '/img/suppliers/feelody/gallery/lvx-daily-7.webp',
      '/img/suppliers/feelody/gallery/lvx-daily-8.webp',
      '/img/suppliers/feelody/gallery/studio-group-1.webp',
      '/img/suppliers/feelody/gallery/studio-group-2.webp',
      '/img/suppliers/feelody/gallery/studio-group-3.webp',
      '/img/suppliers/feelody/gallery/studio-group-4.webp',
      '/img/suppliers/feelody/gallery/studio-group-5.webp',
      '/img/suppliers/feelody/gallery/studio-nightflex-1.webp',
      '/img/suppliers/feelody/gallery/studio-nightflex-2.webp',
      '/img/suppliers/feelody/gallery/studio-daysupreme-1.webp',
      '/img/suppliers/feelody/gallery/studio-daysupreme-2.webp',
      '/img/suppliers/feelody/gallery/studio-acnewonder-1.webp',
      '/img/suppliers/feelody/gallery/studio-acnewonder-2.webp',
      '/img/suppliers/feelody/gallery/studio-booster-1.webp',
      '/img/suppliers/feelody/gallery/studio-booster-2.webp',
      '/img/suppliers/feelody/gallery/studio-service-1.webp',
      '/img/suppliers/feelody/gallery/studio-service-2.webp',
    ],
    /* One short official brand-film clip (19s, Drive folder 브랜드필름영상 →
       편집본 → "가로 19초.mp4" — the finished horizontal edit, not a raw
       numbered clip). Re-encoded locally to 1280px/H.264 for web delivery
       (169MB 4K master → 3.3MB); poster frame only loads on page load, the
       clip itself loads on click like every other videos[] entry. Full
       19.7s reviewed frame-by-frame before publishing: pure product/CGI
       footage, no people, no price/contact/factory info. */
    videos: [
      { src: '/video/feelody/brand-film.mp4', poster: '/video/feelody/brand-film-poster.jpg', name: 'Feelody' },
    ],
    /* Agregate of per-product certs below (feelody.lines.json/feelody.catalog.json),
       sourced from Feelody's letter of 23.11.2026 (feelody.official@gmail.com,
       message 1a208621ce0264ab). No registration numbers — company's word only,
       not independently verified. */
    certs: ['CPNP', 'MoCRA', 'Japan/Malaysia/Thailand/Singapore/Indonesia/Myanmar FDA', 'CGMP', 'ISO 9001', 'ISO 14001', 'ISO 22716', 'FSC'],
    termsFile: {
      ru: '/docs/feelody-terms-ru.pdf', en: '/docs/feelody-terms-en.pdf', ko: '/docs/feelody-terms-ko.pdf',
      zh: '/docs/feelody-terms-zh.pdf', ja: '/docs/feelody-terms-ja.pdf', he: '/docs/feelody-terms-he.pdf',
      hi: '/docs/feelody-terms-hi.pdf', it: '/docs/feelody-terms-it.pdf', de: '/docs/feelody-terms-de.pdf',
      fr: '/docs/feelody-terms-fr.pdf', tr: '/docs/feelody-terms-tr.pdf', es: '/docs/feelody-terms-es.pdf',
      pt: '/docs/feelody-terms-pt.pdf', ar: '/docs/feelody-terms-ar.pdf',
    },
    /* Прайс не публикуется: условие Feelody из переписки — FOB-цены и MOQ
       остаются закрытыми. Прайс-файла нет и не создаётся. */
    presFile: {
      ru: '/docs/feelody-presentation-ru.pdf', en: '/docs/feelody-presentation-en.pdf', ko: '/docs/feelody-presentation-ko.pdf',
      zh: '/docs/feelody-presentation-zh.pdf', ja: '/docs/feelody-presentation-ja.pdf', he: '/docs/feelody-presentation-he.pdf',
      hi: '/docs/feelody-presentation-hi.pdf', it: '/docs/feelody-presentation-it.pdf', de: '/docs/feelody-presentation-de.pdf',
      fr: '/docs/feelody-presentation-fr.pdf', tr: '/docs/feelody-presentation-tr.pdf', es: '/docs/feelody-presentation-es.pdf',
      pt: '/docs/feelody-presentation-pt.pdf', ar: '/docs/feelody-presentation-ar.pdf',
    },
    i18n: {
      ru: mk(feelodyRu), en: mk(feelodyEn), ko: mk(feelodyKo), zh: mk(feelodyZh),
      ja: mk(feelodyJa), he: mk(feelodyHe), hi: mk(feelodyHi), ar: mk(feelodyAr),
      it: mk(feelodyIt), de: mk(feelodyDe), fr: mk(feelodyFr),
      tr: mk(feelodyTr), es: mk(feelodyEs), pt: mk(feelodyPt),
    },
  },
  {
    /* BIOCELLHEAL — Korean skincare group with two brands: BLUECPR (post-procedure
       aftercare, developed with EGGCLINIC) and LEEDLE-TOX (lifting ampoules on
       Tridecapeptide-1). Published with the company's written consent (3 December
       2026) to publish BLUECPR/LEEDLE-TOX brand and product information; pricing
       and social-media promotion are explicitly out of scope for this stage — no
       priceFile, no price fields in catalog/lines. Source: the brand's own PDF
       deck and official product pages (bluecpr.com), cross-checked per the review
       in AI_COORDINATION/Codex/PROPOSALS_TO_CLAUDE/T-20261204-034-owner-and-result-routing.md
       (T-20261204-039): the 2-Step Lifting Solution 4-count set pairs a 1 ml Core
       Ampoule with a 32 ml Lifting Banding Sheet per set; the standalone Core
       Ampoule (15 ml) is a separate product card. */
    slug: 'biocellheal',
    category: 'cosmetics',
    name: 'BIOCELLHEAL',
    brand: 'BIOCELLHEAL',
    status: 'provided',
    brandColors: { deep: '#1a4d6e', sky: '#6fb8d6', accent: '#e8537a', bg: '#f2f8fb' },
    voice: 'clinical',
    catalog: biocellhealCatalog as { line: string; items: { name: string; img: string }[] }[],
    /* Declared by the brand across both product lines; no registration numbers, company's
       word only, not independently verified. */
    certs: ['Dermatest (Germany) — Excellent', 'Clean Beauty / Allergen Free', 'Skin Research Center / OATC tested', 'GMP', 'ISO 22716'],
    i18n: {
      ru: mk(biocellhealRu), en: mk(biocellhealEn), ko: mk(biocellhealKo), zh: mk(biocellhealZh),
      ja: mk(biocellhealJa), he: mk(biocellhealHe), hi: mk(biocellhealHi), ar: mk(biocellhealAr),
      it: mk(biocellhealIt), de: mk(biocellhealDe), fr: mk(biocellhealFr),
      tr: mk(biocellhealTr), es: mk(biocellhealEs), pt: mk(biocellhealPt),
    },
  },
  {
    // Preview only. Written final approval from OANIC is required before main/production.
    slug: 'oanic', category: 'cosmetics', country: 'kr',
    name: 'OANIC GLOBAL CO., LTD.', brand: 'OANIC', status: 'provided',
    /* about[0]: "разрабатывает уход" — развитие бренда, без заявления о
       собственном производстве. */
    legalRole: 'owner',
    brandColors: { deep: '#16485F', sky: '#65B8D1', accent: '#B79662', bg: '#F4F9FB' },
    voice: 'clinical', catalog: oanicCatalog,
    termsFile: { ru: '/docs/oanic-terms-ru.pdf', en: '/docs/oanic-terms-en.pdf', ko: '/docs/oanic-terms-ko.pdf', zh: '/docs/oanic-terms-zh.pdf', ja: '/docs/oanic-terms-ja.pdf', it: '/docs/oanic-terms-it.pdf', de: '/docs/oanic-terms-de.pdf', fr: '/docs/oanic-terms-fr.pdf', es: '/docs/oanic-terms-es.pdf', pt: '/docs/oanic-terms-pt.pdf', tr: '/docs/oanic-terms-tr.pdf' },
    presFile: { ru: '/docs/oanic-presentation-ru.pdf', en: '/docs/oanic-presentation-en.pdf', ko: '/docs/oanic-presentation-ko.pdf', zh: '/docs/oanic-presentation-zh.pdf', ja: '/docs/oanic-presentation-ja.pdf', it: '/docs/oanic-presentation-it.pdf', de: '/docs/oanic-presentation-de.pdf', fr: '/docs/oanic-presentation-fr.pdf', es: '/docs/oanic-presentation-es.pdf', pt: '/docs/oanic-presentation-pt.pdf', tr: '/docs/oanic-presentation-tr.pdf' },
    i18n: { ru: mk(oanicRu), en: mk(oanicEn), ko: mk(oanicKo), zh: mk(oanicZh), ja: mk(oanicJa), it: mk(oanicIt), de: mk(oanicDe), fr: mk(oanicFr), es: mk(oanicEs), pt: mk(oanicPt), he: mk(oanicHe), hi: mk(oanicHi), tr: mk(oanicTr), ar: mk(oanicAr) },
  },
  {
    slug: 'artface',
    category: 'cosmetics',
    name: 'ARTFACE CO.,LTD',
    brand: 'TENZERO · MOOLDA',
    status: 'provided',
    legalRole: 'owner',
    brandColors: { deep: '#0e5a37', sky: '#2fa363', accent: '#e0574e', bg: '#f0f7f2' },
    voice: 'natural',
    catalog: artfaceCatalog as { line: string; items: { name: string; img: string }[] }[],
    /* The fuzzy line→photo matcher in SupplierProfile keys off shared English
       words between the line name and the catalog group/item names. These
       three TENZERO lines are named only in Russian ("Очищение", "Маски,
       патчи и точечный уход", "Тело, руки и волосы") with no English word in
       common with their catalog groups ("Cleansing", "Pads, Patches &
       Targeted Care" + "Masks", "Body, Hand & Foot" + "Hair & Scalp"), so the
       matcher found nothing and the cards fell back to a drawn monogram
       (T-20261201-059). Pointing them at one real product photo each fixes
       the fallback without touching the shared matching logic. */
    lineShots: {
      'TENZERO — Очищение': '/img/suppliers/artface/products/gold-snail-perfect-whip-foam-cleanser.jpg',
      'TENZERO — Маски, патчи и точечный уход': '/img/suppliers/artface/products/rose-peptide-collagen-mask-pack.jpg',
      'TENZERO — Тело, руки и волосы': '/img/suppliers/artface/products/premium-shampoo.jpg',
    },
    i18n: {
      ru: mk(artfaceRu),
      en: mk(artfaceEn),
      ko: mk(artfaceKo),
      zh: mk(artfaceZh),
      ja: mk(artfaceJa),
      it: mk(artfaceIt),
      de: mk(artfaceDe),
      fr: mk(artfaceFr),
      tr: mk(artfaceTr),
      es: mk(artfaceEs),
      pt: mk(artfacePt), he: mk(artfaceHe), hi: mk(artfaceHi), ar: mk(artfaceAr),
    },
  },
  {
    slug: 'dongdonggurimoo',
    category: 'cosmetics',
    name: 'DONGDONGGURIMOO',
    brand: 'LEBELAGE · HEEYUL',
    status: 'visited',
    legalRole: 'owner',
    visitDate: '2026-07-30',
    visitGallery: [
      '/img/suppliers/dongdonggurimoo/visit/visit-1.jpg',
      '/img/suppliers/dongdonggurimoo/visit/visit-2.jpg',
      '/img/suppliers/dongdonggurimoo/visit/visit-3.jpg',
      '/img/suppliers/dongdonggurimoo/visit/visit-4.jpg',
      '/img/suppliers/dongdonggurimoo/visit/visit-5.jpg',
      '/img/suppliers/dongdonggurimoo/visit/visit-6.jpg',
      '/img/suppliers/dongdonggurimoo/visit/visit-7.jpg',
      '/img/suppliers/dongdonggurimoo/visit/visit-8.jpg',
    ],
    brandColors: { deep: '#1f5945', sky: '#4e9c7f', accent: '#d4a373', bg: '#f2f7f4' },
    voice: 'natural',
    lineShots: {
      /* LEBELAGE is the flagship skincare brand — its name is printed on the
         packs in the catalog. HEEYUL is hair and scalp care, and none of its
         products are in our photo set, so its card stays without a photo rather
         than borrowing a LEBELAGE bottle. */
      LEBELAGE: '/img/suppliers/dongdonggurimoo/products/dr-ceramide-cure-cream.jpg',
    },
    catalog: dongdonggurimooCatalog as { line: string; items: { name: string; img: string }[] }[],
    certs: ['MoCRA', 'EU CPNP', 'UK SCPN', 'NMPA'],
    termsFile: {
      ru: '/docs/dongdonggurimoo-terms-ru.pdf',
      en: '/docs/dongdonggurimoo-terms-en.pdf',
      ko: '/docs/dongdonggurimoo-terms-ko.pdf',
      zh: '/docs/dongdonggurimoo-terms-zh.pdf',
      ja: '/docs/dongdonggurimoo-terms-ja.pdf',
      it: '/docs/dongdonggurimoo-terms-it.pdf',
      de: '/docs/dongdonggurimoo-terms-de.pdf',
      fr: '/docs/dongdonggurimoo-terms-fr.pdf',
      tr: '/docs/dongdonggurimoo-terms-tr.pdf',
      es: '/docs/dongdonggurimoo-terms-es.pdf',
      pt: '/docs/dongdonggurimoo-terms-pt.pdf',
    },
    priceFile: {
      ru: '/docs/dongdonggurimoo-price-ru.pdf',
      en: '/docs/dongdonggurimoo-price-en.pdf',
      ko: '/docs/dongdonggurimoo-price-ko.pdf',
      zh: '/docs/dongdonggurimoo-price-zh.pdf',
      ja: '/docs/dongdonggurimoo-price-ja.pdf',
      it: '/docs/dongdonggurimoo-price-it.pdf',
      de: '/docs/dongdonggurimoo-price-de.pdf',
      fr: '/docs/dongdonggurimoo-price-fr.pdf',
      tr: '/docs/dongdonggurimoo-price-tr.pdf',
      es: '/docs/dongdonggurimoo-price-es.pdf',
      pt: '/docs/dongdonggurimoo-price-pt.pdf',
    },
    presFile: {
      ru: '/docs/dongdonggurimoo-presentation-ru.pdf',
      en: '/docs/dongdonggurimoo-presentation-en.pdf',
      ko: '/docs/dongdonggurimoo-presentation-ko.pdf',
      zh: '/docs/dongdonggurimoo-presentation-zh.pdf',
      ja: '/docs/dongdonggurimoo-presentation-ja.pdf',
      it: '/docs/dongdonggurimoo-presentation-it.pdf',
      de: '/docs/dongdonggurimoo-presentation-de.pdf',
      fr: '/docs/dongdonggurimoo-presentation-fr.pdf',
      tr: '/docs/dongdonggurimoo-presentation-tr.pdf',
      es: '/docs/dongdonggurimoo-presentation-es.pdf',
      pt: '/docs/dongdonggurimoo-presentation-pt.pdf',
    },
    i18n: {
      ru: dongdongguriRu,
      en: mk(dongEn as any),
      ko: mk(dongKo as any),
      zh: mk(dongZh as any),
      ja: mk(dongJa as any),
      it: mk(dongIt as any),
      de: mk(dongDe as any),
      fr: mk(dongFr as any),
      tr: mk(dongTr as any),
      es: mk(dongEs as any),
      pt: mk(dongPt as any), he: mk(dongHe as any), hi: mk(dongHi as any), ar: mk(dongAr as any),
    },
  },
  {
    slug: 'ck-regeon',
    category: 'cosmetics',
    name: 'CK REGEON',
    brand: 'DermaRegeon',
    status: 'provided',
    legalRole: 'owner',
    brandColors: { deep: '#10353f', sky: '#2e7d8f', accent: '#4fbfae', bg: '#eff7f7' },
    voice: 'clinical',
    catalog: ckRegeonCatalog as { line: string; items: { name: string; img: string }[] }[],
    termsFile: {
      ru: '/docs/ck-regeon-terms-ru.pdf',
      en: '/docs/ck-regeon-terms-en.pdf',
      ko: '/docs/ck-regeon-terms-ko.pdf',
      zh: '/docs/ck-regeon-terms-zh.pdf',
      ja: '/docs/ck-regeon-terms-ja.pdf',
      it: '/docs/ck-regeon-terms-it.pdf',
      de: '/docs/ck-regeon-terms-de.pdf',
      fr: '/docs/ck-regeon-terms-fr.pdf',
      tr: '/docs/ck-regeon-terms-tr.pdf',
      es: '/docs/ck-regeon-terms-es.pdf',
      pt: '/docs/ck-regeon-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/ck-regeon-presentation-ru.pdf',
      en: '/docs/ck-regeon-presentation-en.pdf',
      ko: '/docs/ck-regeon-presentation-ko.pdf',
      zh: '/docs/ck-regeon-presentation-zh.pdf',
      ja: '/docs/ck-regeon-presentation-ja.pdf',
      it: '/docs/ck-regeon-presentation-it.pdf',
      de: '/docs/ck-regeon-presentation-de.pdf',
      fr: '/docs/ck-regeon-presentation-fr.pdf',
      tr: '/docs/ck-regeon-presentation-tr.pdf',
      es: '/docs/ck-regeon-presentation-es.pdf',
      pt: '/docs/ck-regeon-presentation-pt.pdf',
    },
    certs: ['MoCRA (US)', 'CPNP (EU)', 'SCPN (UK)', 'Dermatest (DE)'],
    i18n: {
      ru: ckRegeonRu,
      en: mk(ckrEn as any),
      ko: mk(ckrKo as any),
      zh: mk(ckrZh as any),
      ja: mk(ckrJa as any),
      it: mk(ckrIt as any),
      de: mk(ckrDe as any),
      fr: mk(ckrFr as any),
      tr: mk(ckrTr as any),
      es: mk(ckrEs as any),
      pt: mk(ckrPt as any), he: mk(ckrHe as any), hi: mk(ckrHi as any), ar: mk(ckrAr as any),
    },
  },
  {
    slug: 'jetsglobal',
    category: 'cosmetics',
    name: 'JETSGLOBAL',
    brand: 'TOM-TIT-TOT',
    status: 'provided',
    legalRole: 'owner',
    brandColors: { deep: '#26282f', sky: '#9aa0ad', accent: '#f2621f', bg: '#f6f4f0' },
    voice: 'minimal',
    /* The lines block names lines by positioning, the catalog by product family —
       so the pairing is stated here rather than guessed. */
    lineShots: {
      'Aesthetic Premium': '/img/suppliers/jetsglobal/products/n20-pigment-ampoule.jpg',
      'Daily Skincare': '/img/suppliers/jetsglobal/products/s7-repair-cream.jpg',
    },
    catalog: jetsglobalCatalog as { line: string; items: { name: string; img: string }[] }[],
    termsFile: {
      ru: '/docs/jetsglobal-terms-ru.pdf', en: '/docs/jetsglobal-terms-en.pdf', ko: '/docs/jetsglobal-terms-ko.pdf', zh: '/docs/jetsglobal-terms-zh.pdf', ja: '/docs/jetsglobal-terms-ja.pdf', it: '/docs/jetsglobal-terms-it.pdf', de: '/docs/jetsglobal-terms-de.pdf', fr: '/docs/jetsglobal-terms-fr.pdf', tr: '/docs/jetsglobal-terms-tr.pdf', es: '/docs/jetsglobal-terms-es.pdf', pt: '/docs/jetsglobal-terms-pt.pdf',
    },
    priceFile: {
      ru: '/docs/jetsglobal-price-ru.pdf', en: '/docs/jetsglobal-price-en.pdf', ko: '/docs/jetsglobal-price-ko.pdf', zh: '/docs/jetsglobal-price-zh.pdf', ja: '/docs/jetsglobal-price-ja.pdf', it: '/docs/jetsglobal-price-it.pdf', de: '/docs/jetsglobal-price-de.pdf', fr: '/docs/jetsglobal-price-fr.pdf', tr: '/docs/jetsglobal-price-tr.pdf', es: '/docs/jetsglobal-price-es.pdf', pt: '/docs/jetsglobal-price-pt.pdf',
    },
    presFile: {
      ru: '/docs/jetsglobal-presentation-ru.pdf',
      en: '/docs/jetsglobal-presentation-en.pdf',
      ko: '/docs/jetsglobal-presentation-ko.pdf',
      zh: '/docs/jetsglobal-presentation-zh.pdf',
      ja: '/docs/jetsglobal-presentation-ja.pdf',
      it: '/docs/jetsglobal-presentation-it.pdf',
      de: '/docs/jetsglobal-presentation-de.pdf',
      fr: '/docs/jetsglobal-presentation-fr.pdf',
      tr: '/docs/jetsglobal-presentation-tr.pdf',
      es: '/docs/jetsglobal-presentation-es.pdf',
      pt: '/docs/jetsglobal-presentation-pt.pdf',
    },
    certs: [],
    i18n: {
      ru: mk(jetsRu as any),
      en: mk(jetsEn as any),
      ko: mk(jetsKo as any),
      zh: mk(jetsZh as any),
      ja: mk(jetsJa as any),
      it: mk(jetsIt as any),
      de: mk(jetsDe as any),
      fr: mk(jetsFr as any),
      tr: mk(jetsTr as any),
      es: mk(jetsEs as any),
      pt: mk(jetsPt as any), he: mk(jetsHe as any), hi: mk(jetsHi as any), ar: mk(jetsAr as any),
    },
  },
  {
    slug: 'pineworld',
    category: 'cosmetics',
    name: 'PINE WORLD',
    brand: 'RAVIEL',
    status: 'provided',
    legalRole: 'owner',
    brandColors: { deep: '#4a3350', sky: '#b48fc4', accent: '#e08bb0', bg: '#f9f3f8' },
    voice: 'soft',
    lineShots: {
      /* "Base products" = the vitamin / panthenol basics group in the catalog. */
      'Базовые продукты': '/img/suppliers/pineworld/products/multi-vitamin-dark-spot-serum.jpg',
      'Base products': '/img/suppliers/pineworld/products/multi-vitamin-dark-spot-serum.jpg',
    },
    catalog: pineworldCatalog as { line: string; items: { name: string; img: string }[] }[],
    termsFile: {
      ru: '/docs/pineworld-terms-ru.pdf', en: '/docs/pineworld-terms-en.pdf', ko: '/docs/pineworld-terms-ko.pdf', zh: '/docs/pineworld-terms-zh.pdf', ja: '/docs/pineworld-terms-ja.pdf', it: '/docs/pineworld-terms-it.pdf', de: '/docs/pineworld-terms-de.pdf', fr: '/docs/pineworld-terms-fr.pdf', tr: '/docs/pineworld-terms-tr.pdf', es: '/docs/pineworld-terms-es.pdf', pt: '/docs/pineworld-terms-pt.pdf',
    },
    priceFile: {
      ru: '/docs/pineworld-price-ru.pdf', en: '/docs/pineworld-price-en.pdf', ko: '/docs/pineworld-price-ko.pdf', zh: '/docs/pineworld-price-zh.pdf', ja: '/docs/pineworld-price-ja.pdf', it: '/docs/pineworld-price-it.pdf', de: '/docs/pineworld-price-de.pdf', fr: '/docs/pineworld-price-fr.pdf', tr: '/docs/pineworld-price-tr.pdf', es: '/docs/pineworld-price-es.pdf', pt: '/docs/pineworld-price-pt.pdf',
    },
    presFile: {
      ru: '/docs/pineworld-presentation-ru.pdf',
      en: '/docs/pineworld-presentation-en.pdf',
      ko: '/docs/pineworld-presentation-ko.pdf',
      zh: '/docs/pineworld-presentation-zh.pdf',
      ja: '/docs/pineworld-presentation-ja.pdf',
      it: '/docs/pineworld-presentation-it.pdf',
      de: '/docs/pineworld-presentation-de.pdf',
      fr: '/docs/pineworld-presentation-fr.pdf',
      tr: '/docs/pineworld-presentation-tr.pdf',
      es: '/docs/pineworld-presentation-es.pdf',
      pt: '/docs/pineworld-presentation-pt.pdf',
    },
    certs: [],
    i18n: {
      ru: mk(pineRu as any),
      en: mk(pineEn as any),
      ko: mk(pineKo as any),
      zh: mk(pineZh as any),
      ja: mk(pineJa as any),
      it: mk(pineIt as any),
      de: mk(pineDe as any),
      fr: mk(pineFr as any),
      tr: mk(pineTr as any),
      es: mk(pineEs as any),
      pt: mk(pinePt as any), he: mk(pineHe as any), hi: mk(pineHi as any), ar: mk(pineAr as any),
    },
  },
  {
    slug: 'cayclly',
    category: 'cosmetics',
    name: 'CAYCLLY CO., LTD.',
    brand: 'CAYCLLY',
    status: 'provided',
    /* Собственная команда разрабатывает рецептуры, производство — на заводе-
       партнёре с сертификатом GMP (их же профильный текст, about[0]). */
    legalRole: 'owner',
    brandColors: { deep: '#5a2230', sky: '#c98b93', accent: '#a8394a', bg: '#faf1f1' },
    voice: 'clinical',
    catalog: cayclyCatalog as { line: string; items: { name: string; img: string }[] }[],
    termsFile: {
      ru: '/docs/cayclly-terms-ru.pdf', en: '/docs/cayclly-terms-en.pdf', ko: '/docs/cayclly-terms-ko.pdf', zh: '/docs/cayclly-terms-zh.pdf', ja: '/docs/cayclly-terms-ja.pdf', it: '/docs/cayclly-terms-it.pdf', de: '/docs/cayclly-terms-de.pdf', fr: '/docs/cayclly-terms-fr.pdf', tr: '/docs/cayclly-terms-tr.pdf', es: '/docs/cayclly-terms-es.pdf', pt: '/docs/cayclly-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/cayclly-presentation-ru.pdf', en: '/docs/cayclly-presentation-en.pdf', ko: '/docs/cayclly-presentation-ko.pdf', zh: '/docs/cayclly-presentation-zh.pdf', ja: '/docs/cayclly-presentation-ja.pdf', it: '/docs/cayclly-presentation-it.pdf', de: '/docs/cayclly-presentation-de.pdf', fr: '/docs/cayclly-presentation-fr.pdf', tr: '/docs/cayclly-presentation-tr.pdf', es: '/docs/cayclly-presentation-es.pdf', pt: '/docs/cayclly-presentation-pt.pdf',
    },
    certs: ['V-Label Vegan (skincare)', 'KIVAC Vegan (hair, body)', 'MFDS anti-hair-loss', 'MoCRA', 'CPNP'],
    i18n: {
      ru: mk(caycllyRu as any),
      en: mk(caycllyEn as any),
      ko: mk(caycllyKo as any),
      zh: mk(caycllyZh as any),
      ja: mk(caycllyJa as any),
      it: mk(caycllyIt as any),
      de: mk(caycllyDe as any),
      fr: mk(caycllyFr as any),
      tr: mk(caycllyTr as any),
      es: mk(caycllyEs as any),
      pt: mk(caycllyPt as any), he: mk(caycllyHe as any), hi: mk(caycllyHi as any), ar: mk(caycllyAr as any),
    },
  },
  {
    slug: 'kift',
    category: 'cosmetics',
    name: 'KIFT COMPANY',
    brand: 'KIFT',
    status: 'provided',
    /* Их seoDesc прямо называет KIFT владельцем бренда; производство — через
       сертифицированных партнёров (descriptor). */
    legalRole: 'owner',
    brandColors: { deep: '#2a2350', sky: '#8f86e0', accent: '#f5c518', bg: '#f4f2fd' },
    voice: 'playful',
    /* "All-in-One Cream" names two SKUs at once (Miracle Mask Cream + Air Glow
       Cream); the auto-matched shot showed only the first. KIFT sent this photo
       of both jars together on 7 Sep 2026 asking for exactly this fix.
       "All-in-One Mask" auto-matched on the word "mask" to the Miracle Mask
       Cream jar instead of the Super Bubble Mask bottle — the same word also
       appears in that cream's name. KIFT flagged this mismatch on 7 Sep 2026;
       pointing at the bottle's own product photo fixes it. */
    lineShots: {
      'All-in-One Cream': '/img/suppliers/kift/lines/all-in-one-cream.jpg',
      'All-in-One Mask': '/img/suppliers/kift/products/super-bubble-mask-all-in-one-100ml.jpg',
    },
    catalog: kiftCatalog as { line: string; items: { name: string; img: string }[] }[],
    termsFile: {
      ru: '/docs/kift-terms-ru.pdf', en: '/docs/kift-terms-en.pdf', ko: '/docs/kift-terms-ko.pdf', zh: '/docs/kift-terms-zh.pdf', ja: '/docs/kift-terms-ja.pdf', it: '/docs/kift-terms-it.pdf', de: '/docs/kift-terms-de.pdf', fr: '/docs/kift-terms-fr.pdf', tr: '/docs/kift-terms-tr.pdf', es: '/docs/kift-terms-es.pdf', pt: '/docs/kift-terms-pt.pdf',
    },
    priceFile: {
      ru: '/docs/kift-price-ru.pdf', en: '/docs/kift-price-en.pdf', ko: '/docs/kift-price-ko.pdf', zh: '/docs/kift-price-zh.pdf', ja: '/docs/kift-price-ja.pdf', it: '/docs/kift-price-it.pdf', de: '/docs/kift-price-de.pdf', fr: '/docs/kift-price-fr.pdf', tr: '/docs/kift-price-tr.pdf', es: '/docs/kift-price-es.pdf', pt: '/docs/kift-price-pt.pdf',
    },
    presFile: {
      ru: '/docs/kift-presentation-ru.pdf', en: '/docs/kift-presentation-en.pdf', ko: '/docs/kift-presentation-ko.pdf', zh: '/docs/kift-presentation-zh.pdf', ja: '/docs/kift-presentation-ja.pdf', it: '/docs/kift-presentation-it.pdf', de: '/docs/kift-presentation-de.pdf', fr: '/docs/kift-presentation-fr.pdf', tr: '/docs/kift-presentation-tr.pdf', es: '/docs/kift-presentation-es.pdf', pt: '/docs/kift-presentation-pt.pdf',
    },
    certs: [],
    i18n: {
      ru: mk(kiftRu as any),
      en: mk(kiftEn as any),
      ko: mk(kiftKo as any),
      zh: mk(kiftZh as any),
      ja: mk(kiftJa as any),
      it: mk(kiftIt as any),
      de: mk(kiftDe as any),
      fr: mk(kiftFr as any),
      tr: mk(kiftTr as any),
      es: mk(kiftEs as any),
      pt: mk(kiftPt as any), he: mk(kiftHe as any), hi: mk(kiftHi as any), ar: mk(kiftAr as any),
    },
  },
  {
    slug: 'icelmedi',
    category: 'cosmetics',
    name: 'iCELmedi Co., Ltd.',
    brand: 'cellmedics · KERASON',
    status: 'provided',
    legalRole: 'manufacturer',
    brandColors: { deep: '#0e3b4a', sky: '#3c93a8', accent: '#17788f', bg: '#eef6f9' },
    voice: 'clinical',
    catalog: icelmediCatalog as { line: string; items: { name: string; img: string }[] }[],
    termsFile: {
      ru: '/docs/icelmedi-terms-ru.pdf', en: '/docs/icelmedi-terms-en.pdf', ko: '/docs/icelmedi-terms-ko.pdf', zh: '/docs/icelmedi-terms-zh.pdf', ja: '/docs/icelmedi-terms-ja.pdf', it: '/docs/icelmedi-terms-it.pdf', de: '/docs/icelmedi-terms-de.pdf', fr: '/docs/icelmedi-terms-fr.pdf', tr: '/docs/icelmedi-terms-tr.pdf', es: '/docs/icelmedi-terms-es.pdf', pt: '/docs/icelmedi-terms-pt.pdf',
    },
    priceFile: {
      ru: '/docs/icelmedi-price-ru.pdf', en: '/docs/icelmedi-price-en.pdf', ko: '/docs/icelmedi-price-ko.pdf', zh: '/docs/icelmedi-price-zh.pdf', ja: '/docs/icelmedi-price-ja.pdf', it: '/docs/icelmedi-price-it.pdf', de: '/docs/icelmedi-price-de.pdf', fr: '/docs/icelmedi-price-fr.pdf', tr: '/docs/icelmedi-price-tr.pdf', es: '/docs/icelmedi-price-es.pdf', pt: '/docs/icelmedi-price-pt.pdf',
    },
    presFile: {
      ru: '/docs/icelmedi-presentation-ru.pdf', en: '/docs/icelmedi-presentation-en.pdf', ko: '/docs/icelmedi-presentation-ko.pdf', zh: '/docs/icelmedi-presentation-zh.pdf', ja: '/docs/icelmedi-presentation-ja.pdf', it: '/docs/icelmedi-presentation-it.pdf', de: '/docs/icelmedi-presentation-de.pdf', fr: '/docs/icelmedi-presentation-fr.pdf', tr: '/docs/icelmedi-presentation-tr.pdf', es: '/docs/icelmedi-presentation-es.pdf', pt: '/docs/icelmedi-presentation-pt.pdf',
    },
    certs: [],
    i18n: {
      ru: mk(icelmediRu as any),
      en: mk(icelmediEn as any),
      ko: mk(icelmediKo as any),
      zh: mk(icelmediZh as any),
      ja: mk(icelmediJa as any),
      it: mk(icelmediIt as any),
      de: mk(icelmediDe as any),
      fr: mk(icelmediFr as any),
      tr: mk(icelmediTr as any),
      es: mk(icelmediEs as any),
      pt: mk(icelmediPt as any), he: mk(icelmediHe as any), hi: mk(icelmediHi as any), ar: mk(icelmediAr as any),
    },
  },
  {
    slug: 'three-days-love',
    category: 'cosmetics',
    name: 'THREE DAYS LOVE CO., LTD.',
    brand: 'ThreeDaysLove · RETURN 10 · TIME 72 · EXOMERE',
    status: 'provided',
    legalRole: 'manufacturer',
    brandColors: { deep: '#7a2415', sky: '#f0a184', accent: '#e0562e', bg: '#fdf0ea' },
    voice: 'premium',
    /* Карточку линии RETURN 10 поставщик 20.08.2026 попросил показывать
       снимком Return 10 Peptide 3 Types MTS Set — файл взят с их же магазина
       по ссылке, которую они прислали. Ключи на все языки: имя линии в блоке
       lines у каждого языка своё, а lineShot ищет по нему. */
    lineShots: {
      'RETURN 10 — Home-MTS und Peptidpflege': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
      'RETURN 10 — MTS domiciliare e cura con peptidi': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
      'RETURN 10 — MTS domiciliario y cuidado con péptidos': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
      'RETURN 10 — MTS doméstico e cuidado com péptidos': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
      'RETURN 10 — MTS à domicile et soins peptidiques': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
      'RETURN 10 — evde MTS ve peptit bakımı': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
      'RETURN 10 — home MTS and peptide care': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
      'RETURN 10 — домашний MTS и пептидный уход': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
      'RETURN 10 — ホームMTSおよびペプチドケア': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
      'RETURN 10 — 홈 MTS 및 펩타이드 케어': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
      'RETURN 10 — عناية منزلية بالـMTS والببتيد': '/img/suppliers/three-days-love/products/return10-peptide-3type-mts-set.jpg',
    },
    catalog: tdlCatalog as { line: string; items: { name: string; img: string }[] }[],
    termsFile: {
      ru: '/docs/three-days-love-terms-ru.pdf', en: '/docs/three-days-love-terms-en.pdf', ko: '/docs/three-days-love-terms-ko.pdf', zh: '/docs/three-days-love-terms-zh.pdf', ja: '/docs/three-days-love-terms-ja.pdf', it: '/docs/three-days-love-terms-it.pdf', de: '/docs/three-days-love-terms-de.pdf', fr: '/docs/three-days-love-terms-fr.pdf', tr: '/docs/three-days-love-terms-tr.pdf', es: '/docs/three-days-love-terms-es.pdf', pt: '/docs/three-days-love-terms-pt.pdf',
    },
    priceFile: {
      ru: '/docs/three-days-love-price-ru.pdf', en: '/docs/three-days-love-price-en.pdf', ko: '/docs/three-days-love-price-ko.pdf', zh: '/docs/three-days-love-price-zh.pdf', ja: '/docs/three-days-love-price-ja.pdf', it: '/docs/three-days-love-price-it.pdf', de: '/docs/three-days-love-price-de.pdf', fr: '/docs/three-days-love-price-fr.pdf', tr: '/docs/three-days-love-price-tr.pdf', es: '/docs/three-days-love-price-es.pdf', pt: '/docs/three-days-love-price-pt.pdf',
    },
    presFile: {
      ru: '/docs/three-days-love-presentation-ru.pdf', en: '/docs/three-days-love-presentation-en.pdf', ko: '/docs/three-days-love-presentation-ko.pdf', zh: '/docs/three-days-love-presentation-zh.pdf', ja: '/docs/three-days-love-presentation-ja.pdf', it: '/docs/three-days-love-presentation-it.pdf', de: '/docs/three-days-love-presentation-de.pdf', fr: '/docs/three-days-love-presentation-fr.pdf', tr: '/docs/three-days-love-presentation-tr.pdf', es: '/docs/three-days-love-presentation-es.pdf', pt: '/docs/three-days-love-presentation-pt.pdf',
    },
    certs: [],
    i18n: {
      ru: mk(tdlRu as any),
      en: mk(tdlEn as any),
      ko: mk(tdlKo as any),
      zh: mk(tdlZh as any),
      ja: mk(tdlJa as any),
      it: mk(tdlIt as any),
      de: mk(tdlDe as any),
      fr: mk(tdlFr as any),
      tr: mk(tdlTr as any),
      es: mk(tdlEs as any),
      pt: mk(tdlPt as any), he: mk(tdlHe as any), hi: mk(tdlHi as any), ar: mk(tdlAr as any),
    },
  },
  {
    slug: 'licorne',
    category: 'cosmetics',
    name: 'Limetree Co., Ltd.',
    brand: 'LICORNE Cosmetics',
    status: 'provided',
    legalRole: 'owner',
    brandColors: { deep: '#2f5d3a', sky: '#a9d4b5', accent: '#4e9c6b', bg: '#eef7f0' },
    voice: 'natural',
    lineShots: {
      /* "Targeted & premium care" — the Vitafill ampoule stands for it. */
      'Таргетированный и премиум-уход': '/img/suppliers/licorne/products/vitafill-ampoule.jpg',
      'Targeted & premium care': '/img/suppliers/licorne/products/vitafill-ampoule.jpg',
    },
    catalog: licorneCatalog as { line: string; items: { name: string; img: string }[] }[],
    termsFile: {
      ru: '/docs/licorne-terms-ru.pdf', en: '/docs/licorne-terms-en.pdf', ko: '/docs/licorne-terms-ko.pdf', zh: '/docs/licorne-terms-zh.pdf', ja: '/docs/licorne-terms-ja.pdf', it: '/docs/licorne-terms-it.pdf', de: '/docs/licorne-terms-de.pdf', fr: '/docs/licorne-terms-fr.pdf', tr: '/docs/licorne-terms-tr.pdf', es: '/docs/licorne-terms-es.pdf', pt: '/docs/licorne-terms-pt.pdf', he: '/docs/licorne-terms-he.pdf', hi: '/docs/licorne-terms-hi.pdf', ar: '/docs/licorne-terms-ar.pdf',
    },
    /* Прайс снят с публикации: 01.09.2026 Oh MiHyeon (Limetree Co., Ltd.)
       письменно попросила убрать прайс-лист из открытого доступа и выдавать
       цены только по запросу покупателя. */
    presFile: {
      ru: '/docs/licorne-presentation-ru.pdf', en: '/docs/licorne-presentation-en.pdf', ko: '/docs/licorne-presentation-ko.pdf', zh: '/docs/licorne-presentation-zh.pdf', ja: '/docs/licorne-presentation-ja.pdf', it: '/docs/licorne-presentation-it.pdf', de: '/docs/licorne-presentation-de.pdf', fr: '/docs/licorne-presentation-fr.pdf', tr: '/docs/licorne-presentation-tr.pdf', es: '/docs/licorne-presentation-es.pdf', pt: '/docs/licorne-presentation-pt.pdf', he: '/docs/licorne-presentation-he.pdf', hi: '/docs/licorne-presentation-hi.pdf', ar: '/docs/licorne-presentation-ar.pdf',
    },
    /* Markets where copies of the registration documents are on file with us
       (handed over by Limetree in August 2026), newest archive first. */
    certs: ['EU CPNP', 'EU CPSR', 'MoCRA', 'PMDA', 'NMPA', 'HSA', 'NPRA', 'TFDA', 'EAC'],
    i18n: {
      ru: mk(licorneRu as any),
      en: mk(licorneEn as any),
      ko: mk(licorneKo as any),
      zh: mk(licorneZh as any),
      ja: mk(licorneJa as any),
      it: mk(licorneIt as any),
      de: mk(licorneDe as any),
      fr: mk(licorneFr as any),
      tr: mk(licorneTr as any),
      es: mk(licorneEs as any),
      pt: mk(licornePt as any), he: mk(licorneHe as any), hi: mk(licorneHi as any), ar: mk(licorneAr as any),
    },
  },
  {
    slug: 'dr-mossea',
    category: 'cosmetics',
    country: 'kr',
    name: 'NOVAGELAB Co., Ltd.',
    brand: 'DR. MOSSEA',
    status: 'provided',
    /* Кто производит, марка не сообщила: NOVAGELAB указана на её сайте как компания
       марки, поэтому здесь владелец, а не производитель (T-20261227-086). */
    legalRole: 'owner',
    /* Цвета упаковки марки: тёмно-синяя полоса, голубой студийный фон. Красный
       крест живёт точечно в стилях: в градиентах обложек он даёт фиолетовый. */
    brandColors: { deep: '#1b1f52', sky: '#a9c3e6', accent: '#4a6ea9', bg: '#eff4fb' },
    voice: 'clinical',
    logoUrl: '/img/suppliers/dr-mossea/logo.png',
    lineShots: {
      'Jinjung Foaming Cleanser': '/img/suppliers/dr-mossea/cutout/jinjung-foaming-cleanser.webp',
      'Jinjung Balance Toner': '/img/suppliers/dr-mossea/cutout/jinjung-balance-toner.webp',
      'Jinjung Balance Cream': '/img/suppliers/dr-mossea/cutout/jinjung-balance-cream.webp',
    },
    catalog: drMosseaCatalog as SupplierProfile['catalog'],
    gallery: [
      '/img/suppliers/dr-mossea/gallery/foaming-cleanser-close.jpg',
      '/img/suppliers/dr-mossea/gallery/balance-toner-glass.jpg',
      '/img/suppliers/dr-mossea/gallery/balance-cream-drops.jpg',
      '/img/suppliers/dr-mossea/gallery/foam-texture.jpg',
    ],
    presFile: {
      ru: '/docs/dr-mossea-presentation-ru.pdf',
      en: '/docs/dr-mossea-presentation-en.pdf',
      ko: '/docs/dr-mossea-presentation-ko.pdf',
      zh: '/docs/dr-mossea-presentation-zh.pdf',
      ja: '/docs/dr-mossea-presentation-ja.pdf',
      it: '/docs/dr-mossea-presentation-it.pdf',
      de: '/docs/dr-mossea-presentation-de.pdf',
      fr: '/docs/dr-mossea-presentation-fr.pdf',
      tr: '/docs/dr-mossea-presentation-tr.pdf',
      es: '/docs/dr-mossea-presentation-es.pdf',
      pt: '/docs/dr-mossea-presentation-pt.pdf',
      he: '/docs/dr-mossea-presentation-he.pdf',
      hi: '/docs/dr-mossea-presentation-hi.pdf',
      ar: '/docs/dr-mossea-presentation-ar.pdf',
    },
    i18n: {
      ru: mk(drMosseaRu as any),
      en: mk(drMosseaEn as any),
      ko: mk(drMosseaKo as any),
      zh: mk(drMosseaZh as any),
      ja: mk(drMosseaJa as any),
      it: mk(drMosseaIt as any),
      de: mk(drMosseaDe as any),
      fr: mk(drMosseaFr as any),
      tr: mk(drMosseaTr as any),
      es: mk(drMosseaEs as any),
      pt: mk(drMosseaPt as any), he: mk(drMosseaHe as any), hi: mk(drMosseaHi as any), ar: mk(drMosseaAr as any),
    },
  },
  {
    slug: 'cubecap',
    category: 'cosmetics',
    country: 'kr',
    name: 'CUBE CAP CO., LTD.',
    brand: 'COCAPS',
    status: 'provided',
    legalRole: 'manufacturer',
    /* Фиолетовый — с их собственной упаковки COCAPS; синий — из логотипа. */
    brandColors: { deep: '#3b2a63', sky: '#8b7ac0', accent: '#1f7ec4', bg: '#f3f0f9' },
    voice: 'clinical',
    catalog: cubecapCatalog as { line: string; items: { name: string; img: string }[] }[],
    certs: [],
    /* Прайс не публикуется: цены COCAPS на витрину не передавались, по запросу. */
    termsFile: {
      ru: '/docs/cubecap-terms-ru.pdf', en: '/docs/cubecap-terms-en.pdf', ko: '/docs/cubecap-terms-ko.pdf', zh: '/docs/cubecap-terms-zh.pdf', ja: '/docs/cubecap-terms-ja.pdf', it: '/docs/cubecap-terms-it.pdf', de: '/docs/cubecap-terms-de.pdf', fr: '/docs/cubecap-terms-fr.pdf', tr: '/docs/cubecap-terms-tr.pdf', es: '/docs/cubecap-terms-es.pdf', pt: '/docs/cubecap-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/cubecap-presentation-ru.pdf', en: '/docs/cubecap-presentation-en.pdf', ko: '/docs/cubecap-presentation-ko.pdf', zh: '/docs/cubecap-presentation-zh.pdf', ja: '/docs/cubecap-presentation-ja.pdf', it: '/docs/cubecap-presentation-it.pdf', de: '/docs/cubecap-presentation-de.pdf', fr: '/docs/cubecap-presentation-fr.pdf', tr: '/docs/cubecap-presentation-tr.pdf', es: '/docs/cubecap-presentation-es.pdf', pt: '/docs/cubecap-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(cubecapRu as any),
      en: mk(cubecapEn as any),
      ko: mk(cubecapKo as any),
      zh: mk(cubecapZh as any),
      ja: mk(cubecapJa as any),
      it: mk(cubecapIt as any),
      de: mk(cubecapDe as any),
      fr: mk(cubecapFr as any),
      tr: mk(cubecapTr as any),
      es: mk(cubecapEs as any),
      pt: mk(cubecapPt as any), he: mk(cubecapHe as any), hi: mk(cubecapHi as any), ar: mk(cubecapAr as any),
    },
  },
  {
    slug: 'doobom',
    category: 'cosmetics',
    country: 'kr',
    name: 'DOOBOM Co., Ltd.',
    brand: 'DOOBOM',
    status: 'provided',
    /* Себя компания определяет как R&D-компанию (about[0]); производство не
       заявлено как собственное. */
    legalRole: 'owner',
    /* Мятно-бирюзовый — с их презентации бренда. */
    brandColors: { deep: '#14504a', sky: '#5cc2b1', accent: '#2f9c8a', bg: '#eef7f5' },
    voice: 'clinical',
    certs: ['FDA', 'EU CPNP', 'MoCRA'],
    catalog: doobomCatalog as { line: string; items: { name: string; img: string }[] }[],
    /* Прайс не публикуется: экспортный прайс DOOBOM не передавала, цены — по запросу. */
    termsFile: {
      ru: '/docs/doobom-terms-ru.pdf', en: '/docs/doobom-terms-en.pdf', ko: '/docs/doobom-terms-ko.pdf', zh: '/docs/doobom-terms-zh.pdf', ja: '/docs/doobom-terms-ja.pdf', it: '/docs/doobom-terms-it.pdf', de: '/docs/doobom-terms-de.pdf', fr: '/docs/doobom-terms-fr.pdf', tr: '/docs/doobom-terms-tr.pdf', es: '/docs/doobom-terms-es.pdf', pt: '/docs/doobom-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/doobom-presentation-ru.pdf', en: '/docs/doobom-presentation-en.pdf', ko: '/docs/doobom-presentation-ko.pdf', zh: '/docs/doobom-presentation-zh.pdf', ja: '/docs/doobom-presentation-ja.pdf', it: '/docs/doobom-presentation-it.pdf', de: '/docs/doobom-presentation-de.pdf', fr: '/docs/doobom-presentation-fr.pdf', tr: '/docs/doobom-presentation-tr.pdf', es: '/docs/doobom-presentation-es.pdf', pt: '/docs/doobom-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(doobomRu as any),
      en: mk(doobomEn as any),
      ko: mk(doobomKo as any),
      zh: mk(doobomZh as any),
      ja: mk(doobomJa as any),
      it: mk(doobomIt as any),
      de: mk(doobomDe as any),
      fr: mk(doobomFr as any),
      tr: mk(doobomTr as any),
      es: mk(doobomEs as any),
      pt: mk(doobomPt as any),
      he: mk(doobomHe as any), ar: mk(doobomAr as any),
      hi: mk(doobomHi as any),
    },
  },
  {
    slug: 'cocospack',
    category: 'adjacent',
    country: 'kr',
    name: 'COCOSPACK Co., Ltd.',
    brand: 'COCOSPACK',
    status: 'provided',
    legalRole: 'manufacturer',
    /* Индиго — точный цвет их логотипа. */
    brandColors: { deep: '#0c0060', sky: '#5b5bd6', accent: '#2d2da8', bg: '#eeeefc' },
    voice: 'clinical',
    certs: ['ISO 9001', 'ISO 14001', 'ISO 22716', 'ISO 15378'],
    /* Каталог собран по их «Product Catalogue 2021»: серия = карточка, объёмы из таблиц. */
    catalog: cocoCatalog as { line: string; items: { name: string; img: string; volume?: string }[] }[],
    /* Прайс не публикуется: упаковка считается по проекту, цены — по запросу. */
    termsFile: {
      ru: '/docs/cocospack-terms-ru.pdf', en: '/docs/cocospack-terms-en.pdf', ko: '/docs/cocospack-terms-ko.pdf', zh: '/docs/cocospack-terms-zh.pdf', ja: '/docs/cocospack-terms-ja.pdf', it: '/docs/cocospack-terms-it.pdf', de: '/docs/cocospack-terms-de.pdf', fr: '/docs/cocospack-terms-fr.pdf', tr: '/docs/cocospack-terms-tr.pdf', es: '/docs/cocospack-terms-es.pdf', pt: '/docs/cocospack-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/cocospack-presentation-ru.pdf', en: '/docs/cocospack-presentation-en.pdf', ko: '/docs/cocospack-presentation-ko.pdf', zh: '/docs/cocospack-presentation-zh.pdf', ja: '/docs/cocospack-presentation-ja.pdf', it: '/docs/cocospack-presentation-it.pdf', de: '/docs/cocospack-presentation-de.pdf', fr: '/docs/cocospack-presentation-fr.pdf', tr: '/docs/cocospack-presentation-tr.pdf', es: '/docs/cocospack-presentation-es.pdf', pt: '/docs/cocospack-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(cocoRu as any),
      en: mk(cocoEn as any),
      ko: mk(cocoKo as any),
      zh: mk(cocoZh as any),
      ja: mk(cocoJa as any),
      it: mk(cocoIt as any),
      de: mk(cocoDe as any),
      fr: mk(cocoFr as any),
      tr: mk(cocoTr as any),
      es: mk(cocoEs as any),
      pt: mk(cocoPt as any),
      he: mk(cocoHe as any), ar: mk(cocoAr as any),
      hi: mk(cocoHi as any),
    },
  },
  {
    slug: 'multifit',
    category: 'industrial',
    country: 'cn',
    name: 'BeiJing Multifit Electrical Technology Co., Ltd.',
    brand: 'MULTIFIT',
    status: 'provided',
    /* Синий и жёлтый — с их каталогов: солнце и панель. */
    brandColors: { deep: '#123a63', sky: '#4f8fce', accent: '#f2b21c', bg: '#eef4fa' },
    voice: 'clinical',
    certs: ['ISO 9001', 'ISO 14001', 'ISO 45001', 'CE'],
    /* Каталог и прайс собраны из их материалов 12.06.2026: два каталога 2026 года
       и полные квотации XLS по всем моделям (EXW Shantou, ярус от 10 шт). */
    catalog: multifitCatalog as { line: string; items: { name: string; img: string; volume?: string }[] }[],
    termsFile: {
      ru: '/docs/multifit-terms-ru.pdf', en: '/docs/multifit-terms-en.pdf', ko: '/docs/multifit-terms-ko.pdf', zh: '/docs/multifit-terms-zh.pdf', ja: '/docs/multifit-terms-ja.pdf', it: '/docs/multifit-terms-it.pdf', de: '/docs/multifit-terms-de.pdf', fr: '/docs/multifit-terms-fr.pdf', tr: '/docs/multifit-terms-tr.pdf', es: '/docs/multifit-terms-es.pdf', pt: '/docs/multifit-terms-pt.pdf',
    },
    priceFile: {
      ru: '/docs/multifit-price-ru.pdf', en: '/docs/multifit-price-en.pdf', ko: '/docs/multifit-price-ko.pdf', zh: '/docs/multifit-price-zh.pdf', ja: '/docs/multifit-price-ja.pdf', it: '/docs/multifit-price-it.pdf', de: '/docs/multifit-price-de.pdf', fr: '/docs/multifit-price-fr.pdf', tr: '/docs/multifit-price-tr.pdf', es: '/docs/multifit-price-es.pdf', pt: '/docs/multifit-price-pt.pdf',
    },
    presFile: {
      ru: '/docs/multifit-presentation-ru.pdf', en: '/docs/multifit-presentation-en.pdf', ko: '/docs/multifit-presentation-ko.pdf', zh: '/docs/multifit-presentation-zh.pdf', ja: '/docs/multifit-presentation-ja.pdf', it: '/docs/multifit-presentation-it.pdf', de: '/docs/multifit-presentation-de.pdf', fr: '/docs/multifit-presentation-fr.pdf', tr: '/docs/multifit-presentation-tr.pdf', es: '/docs/multifit-presentation-es.pdf', pt: '/docs/multifit-presentation-pt.pdf',
    },
    gallery: [
      /* Первые четыре — кадры из проектных роликов, присланных 28.08.2026.
         Это единственные снимки с названных объектов, и единственные, где
         виден масштаб рядом с человеком и управление с телефона. Стоят первыми
         намеренно: их видит покупатель, который дальше первой строки не идёт. */
      '/img/suppliers/multifit/gallery/case-malaysia-operator.jpg',
      '/img/suppliers/multifit/gallery/case-pakistan-app-control.jpg',
      '/img/suppliers/multifit/gallery/case-lebanon-tripoli.jpg',
      '/img/suppliers/multifit/gallery/case-usa-ground-array.jpg',
      '/img/suppliers/multifit/gallery/robot-rooftop-array.jpg',
      '/img/suppliers/multifit/gallery/robot-industrial-roof.jpg',
      '/img/suppliers/multifit/gallery/g2-rooftop-fleet.jpg',
      '/img/suppliers/multifit/gallery/g2-ground-array.jpg',
      '/img/suppliers/multifit/gallery/g2-desert-array.jpg',
      '/img/suppliers/multifit/gallery/t1-rooftop.jpg',
      '/img/suppliers/multifit/gallery/t1-long-rows.jpg',
      '/img/suppliers/multifit/gallery/brush-c-rooftop.jpg',
      '/img/suppliers/multifit/gallery/brush-d-operator.jpg',
      '/img/suppliers/multifit/gallery/brush-e-panel.jpg',
    ],
    videos: [
      { src: '/video/multifit/mulr-d-pro.mp4', poster: '/video/multifit/mulr-d-pro.jpg', name: 'MULR-D Pro' },
      { src: '/video/multifit/mulr-e.mp4', poster: '/video/multifit/mulr-e.jpg', name: 'MULR-E' },
      { src: '/video/multifit/mr-t1.mp4', poster: '/video/multifit/mr-t1.jpg', name: 'MR-T1' },
      { src: '/video/multifit/mr-g3.mp4', poster: '/video/multifit/mr-g3.jpg', name: 'MR-G3' },
      /* Проектные кейсы, присланные MULTIFIT 28.08.2026 после нашей просьбы о
         материалах приличного качества. Названия — страны объектов, они
         одинаково читаются во всех одиннадцати языках. Ливанский ролик несёт
         в кадре собственную подпись объекта: 300 kW, Триполи, модель MR-G2.
         Ролики из США и Ливана сняты вертикально; чтобы сетка не ломалась,
         они вписаны в кадр 1280×720 с размытой подложкой, без обрезки. */
      { src: '/video/multifit/case-lebanon.mp4', poster: '/video/multifit/case-lebanon.jpg', name: 'Lebanon · MR-G2' },
      { src: '/video/multifit/case-malta.mp4', poster: '/video/multifit/case-malta.jpg', name: 'Malta' },
      { src: '/video/multifit/case-malaysia.mp4', poster: '/video/multifit/case-malaysia.jpg', name: 'Malaysia' },
      { src: '/video/multifit/case-pakistan.mp4', poster: '/video/multifit/case-pakistan.jpg', name: 'Pakistan' },
      { src: '/video/multifit/case-usa.mp4', poster: '/video/multifit/case-usa.jpg', name: 'USA' },
    ],
    i18n: {
      ru: mk(multifitRu as any),
      en: mk(multifitEn as any),
      ko: mk(multifitKo as any),
      zh: mk(multifitZh as any),
      ja: mk(multifitJa as any),
      it: mk(multifitIt as any),
      de: mk(multifitDe as any),
      fr: mk(multifitFr as any),
      tr: mk(multifitTr as any),
      es: mk(multifitEs as any),
      pt: mk(multifitPt as any), he: mk(multifitHe as any), hi: mk(multifitHi as any), ar: mk(multifitAr as any),
    },
  },
{
    slug: 'hanscos',
    category: 'cosmetics',
    country: 'kr',
    name: 'HANSCOS CO., LTD',
    brand: 'HANSCOS',
    status: 'visited',
    /* Их же descriptor: "корейский OEM/ODM-производитель... собственное
       производство упаковки"; about[0] — "производитель косметики полного цикла". */
    legalRole: 'manufacturer',
    visitDate: '2026-08-27',
    /* Визит на площадку в Инчхоне 27.08.2026. Своих снимков мы там не делали:
       фотографии завода и цехов компания передала нам после встречи, вместе с
       портфолио. Публикуются с её согласия — см. consentNote. */
    visitGallery: [
      '/img/suppliers/hanscos/visit/factory-incheon.jpg',
      '/img/suppliers/hanscos/visit/cleanroom-filling.jpg',
      '/img/suppliers/hanscos/visit/mask-sachet-line.jpg',
      '/img/suppliers/hanscos/visit/packing-line.jpg',
    ],
    /* Мягкий сине-серый с обложки их же портфолио. */
    brandColors: { deep: '#16394a', sky: '#4e8299', accent: '#8fbfcd', bg: '#eef4f6' },
    voice: 'clinical',
    /* Каталог прочитан со сканов их каталога на 56 страниц: текстового слоя нет,
       названия сняты с шапок страниц. Объёмы почти нигде не указаны намеренно —
       в макете они стоят мелким шрифтом внутри картинки и надёжно не читаются;
       выдумывать их нельзя, список объёмов запрошен у компании. Показаны две
       собственные марки, HANS LABELLE и FOASU. Клиентов их OEM-подряда
       (EVESVOLUME, REGET, GODESAN и другие из портфеля) не публикуем: портфель
       прислан нам как документ, а не опубликован компанией, и права называть
       её заказчиков у нас нет. */
    catalog: hanscosCatalog,
    /* Со страницы сертификатов их портфолио: ISO 22716 подтверждён двумя
       органами, Bureau Veritas и EuroCert. CGMP компания заявляет сама,
       отдельного сертификата в материалах нет, поэтому знака ему не даём. */
    certs: ['ISO 22716', 'Bureau Veritas', 'EuroCert', 'The Vegan Society'],
    /* Прайса нет и не будет: 27.08.2026 на встрече в Инчхоне компания дала
       согласие на профиль без публикации оптовых цен. */
    gallery: [
      '/img/suppliers/hanscos/gallery/production-line.jpg',
      '/img/suppliers/hanscos/gallery/box-production-1.jpg',
      '/img/suppliers/hanscos/gallery/box-production-2.jpg',
      '/img/suppliers/hanscos/gallery/gift-sets.jpg',
      '/img/suppliers/hanscos/gallery/hans-labelle-store.jpg',
      '/img/suppliers/hanscos/gallery/mask-pack-range.jpg',
      '/img/suppliers/hanscos/gallery/skincare-still.jpg',
    ],
    termsFile: {
      ru: '/docs/hanscos-terms-ru.pdf', en: '/docs/hanscos-terms-en.pdf', ko: '/docs/hanscos-terms-ko.pdf', zh: '/docs/hanscos-terms-zh.pdf', ja: '/docs/hanscos-terms-ja.pdf', it: '/docs/hanscos-terms-it.pdf', de: '/docs/hanscos-terms-de.pdf', fr: '/docs/hanscos-terms-fr.pdf', tr: '/docs/hanscos-terms-tr.pdf', es: '/docs/hanscos-terms-es.pdf', pt: '/docs/hanscos-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/hanscos-presentation-ru.pdf', en: '/docs/hanscos-presentation-en.pdf', ko: '/docs/hanscos-presentation-ko.pdf', zh: '/docs/hanscos-presentation-zh.pdf', ja: '/docs/hanscos-presentation-ja.pdf', it: '/docs/hanscos-presentation-it.pdf', de: '/docs/hanscos-presentation-de.pdf', fr: '/docs/hanscos-presentation-fr.pdf', tr: '/docs/hanscos-presentation-tr.pdf', es: '/docs/hanscos-presentation-es.pdf', pt: '/docs/hanscos-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(hanscosRu as any),
      en: mk(hanscosEn as any),
      ko: mk(hanscosKo as any),
      zh: mk(hanscosZh as any),
      ja: mk(hanscosJa as any),
      it: mk(hanscosIt as any),
      de: mk(hanscosDe as any),
      fr: mk(hanscosFr as any),
      tr: mk(hanscosTr as any),
      es: mk(hanscosEs as any),
      pt: mk(hanscosPt as any), he: mk(hanscosHe as any), hi: mk(hanscosHi as any), ar: mk(hanscosAr as any),
    },
  },
{
    slug: 'maoom',
    category: 'cosmetics',
    country: 'kr',
    /* Заголовком идёт бренд: покупатель ищет MAOOM, а не юрлицо. Юрлицо —
       SkinRoom Co., Ltd.; R-087 (01.12.2026) называет его один раз, в
       автосноске, а не в тексте профиля (старая версия этого комментария
       предполагала обратное — устарела с приходом правила). */
    name: 'SkinRoom Co., Ltd.',
    brand: 'MAOOM by SkinRoom',
    status: 'provided',
    /* Гамма взята с их же пакшотов: серебристый тюбик, алый логотип, почти белый
       фон. Свою сине-бирюзовую версию убрал после того, как увидел упаковку. */
    brandColors: { deep: '#1a1a1c', sky: '#6e7176', accent: '#e2231a', bg: '#f4f4f4' },
    voice: 'clinical',
    /* Знаков не ставим. Нотификации CPNP у нас на руках, но это уведомление, а не
       сертификат; клинические испытания по glAHAssy идут текстом со ссылкой на компанию.
       Всё идёт текстом с указанием источника. */
    certs: [],
    /* Прайса нет: компания прямо попросила не публиковать оптовые цены (31.08.2026). */
    /* Каталог собран из материалов компании от 26.08.2026: наименования — как на
       упаковке и в нотификациях CPNP, объёмы — из тех же материалов. Галерея
       снята: она состояла из этих же семи пакшотов и теперь дублировала бы
       каталог. */
    catalog: maoomCatalog,
    termsFile: {
      ru: '/docs/maoom-terms-ru.pdf', en: '/docs/maoom-terms-en.pdf', ko: '/docs/maoom-terms-ko.pdf', zh: '/docs/maoom-terms-zh.pdf', ja: '/docs/maoom-terms-ja.pdf', it: '/docs/maoom-terms-it.pdf', de: '/docs/maoom-terms-de.pdf', fr: '/docs/maoom-terms-fr.pdf', tr: '/docs/maoom-terms-tr.pdf', es: '/docs/maoom-terms-es.pdf', pt: '/docs/maoom-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/maoom-presentation-ru.pdf', en: '/docs/maoom-presentation-en.pdf', ko: '/docs/maoom-presentation-ko.pdf', zh: '/docs/maoom-presentation-zh.pdf', ja: '/docs/maoom-presentation-ja.pdf', it: '/docs/maoom-presentation-it.pdf', de: '/docs/maoom-presentation-de.pdf', fr: '/docs/maoom-presentation-fr.pdf', tr: '/docs/maoom-presentation-tr.pdf', es: '/docs/maoom-presentation-es.pdf', pt: '/docs/maoom-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(maoomRu as any),
      en: mk(maoomEn as any),
      ko: mk(maoomKo as any),
      zh: mk(maoomZh as any),
      ja: mk(maoomJa as any),
      it: mk(maoomIt as any),
      de: mk(maoomDe as any),
      fr: mk(maoomFr as any),
      tr: mk(maoomTr as any),
      es: mk(maoomEs as any),
      pt: mk(maoomPt as any), he: mk(maoomHe as any), hi: mk(maoomHi as any), ar: mk(maoomAr as any),
    },
  },
{
    slug: 'skinroom',
    category: 'cosmetics',
    country: 'kr',
    name: 'SkinRoom Co., Ltd.',
    /* Service copy belongs to the localized descriptor, not Brand/alternateName. */
    brand: 'SkinRoom',
    status: 'provided',
    /* descriptor: "придумывает марку, разрабатывает формулу, производит и
       оформляет экспорт" — производство заявлено прямо. */
    legalRole: 'manufacturer',
    /* Тёплый графит и латунь: студия, а не лаборатория. Отстраиваем от страницы
       MAOOM, чтобы два профиля одной компании не читались как одна страница. */
    brandColors: { deep: '#231f1c', sky: '#6b5a48', accent: '#c9a227', bg: '#f7f4ef' },
    voice: 'premium',
    /* Каталог SkinRoom — не банки, а построенные марки: у OBM-студии товар
       именно такой. Двенадцать позиций взяты из раздела PORTFOLIO на сайте
       компании, где она публикует их сама. Фотографий нет: изображения марок
       принадлежат их владельцам, и права на показ у нас не запрошены. */
    catalog: skinroomCatalog,
    certs: [],
    /* Прайс-листа у этого направления нет по природе услуги: расчёт под проект. */
    gallery: [],
    termsFile: {
      ru: '/docs/skinroom-terms-ru.pdf', en: '/docs/skinroom-terms-en.pdf', ko: '/docs/skinroom-terms-ko.pdf', zh: '/docs/skinroom-terms-zh.pdf', ja: '/docs/skinroom-terms-ja.pdf', it: '/docs/skinroom-terms-it.pdf', de: '/docs/skinroom-terms-de.pdf', fr: '/docs/skinroom-terms-fr.pdf', tr: '/docs/skinroom-terms-tr.pdf', es: '/docs/skinroom-terms-es.pdf', pt: '/docs/skinroom-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/skinroom-presentation-ru.pdf', en: '/docs/skinroom-presentation-en.pdf', ko: '/docs/skinroom-presentation-ko.pdf', zh: '/docs/skinroom-presentation-zh.pdf', ja: '/docs/skinroom-presentation-ja.pdf', it: '/docs/skinroom-presentation-it.pdf', de: '/docs/skinroom-presentation-de.pdf', fr: '/docs/skinroom-presentation-fr.pdf', tr: '/docs/skinroom-presentation-tr.pdf', es: '/docs/skinroom-presentation-es.pdf', pt: '/docs/skinroom-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(skinroomRu as any),
      en: mk(skinroomEn as any),
      ko: mk(skinroomKo as any),
      zh: mk(skinroomZh as any),
      ja: mk(skinroomJa as any),
      it: mk(skinroomIt as any),
      de: mk(skinroomDe as any),
      fr: mk(skinroomFr as any),
      tr: mk(skinroomTr as any),
      es: mk(skinroomEs as any),
      pt: mk(skinroomPt as any), he: mk(skinroomHe as any), hi: mk(skinroomHi as any), ar: mk(skinroomAr as any),
    },
  },
{
    slug: 'joycos',
    category: 'cosmetics',
    country: 'kr',
    name: 'Joycos Ltd.',
    brand: 'HUKSAMSOO · TRUE ISLAND · HOPE GIRL',
    status: 'provided',
    legalRole: 'owner',
    /* Тёплое золото мёда и чёрного женьшеня — гамма их же каталогов. */
    brandColors: { deep: '#4a3524', sky: '#a9793a', accent: '#e0b15f', bg: '#faf4ea' },
    voice: 'natural',
    /* Каталог прочитан со сканов четырёх брошюр компании: текстового слоя в них
       нет, названия и объёмы сняты со сводных страниц линеек. Объёмы 3D Powder
       Blusher (5 г) и Alaska Aqua Hyaluron Serum (40 мл) подтверждены компанией
       07.09.2026 — прежнее расхождение со сводными страницами снято.
       Фотографии есть только у шести позиций: снимки в PDF слиты со страницей и
       отдельными файлами не извлекаются, пакшоты запрошены. */
    lineShots: {
      'HUKSAMSOO Black Ginseng EX PDRN Shot 120':
        '/img/suppliers/joycos/gallery/huksamsoo-pdrn-shot.jpg',
    },
    catalog: joycosCatalog,
    /* Компанейского знака не ставим: письмо Lauren от 15.09.2026 называет CPNP
       для десяти конкретных позиций Honey Bee — маркировка перенесена в
       joycos.catalog.json (certs у каждой из десяти карточек), функциональная
       маркировка KFDA
       и веганская пометка Magic Lash заявлены компанией и видны в её каталогах.
       Всё это идёт текстом с указанием источника. */
    certs: [],
    /* Прайс на витрине не публикуем: условия покупатель получает на стадии сделки. */
    gallery: [
      '/img/suppliers/joycos/gallery/huksamsoo-pdrn-shot.jpg',
      '/img/suppliers/joycos/gallery/huksamsoo-serum.jpg',
      '/img/suppliers/joycos/gallery/huksamsoo-line.jpg',
      '/img/suppliers/joycos/gallery/honey-bee-shelf.jpg',
      '/img/suppliers/joycos/gallery/alaska-glacier.jpg',
      '/img/suppliers/joycos/gallery/alaska-sun-cream.jpg',
      '/img/suppliers/joycos/gallery/hope-tone-up-sun.jpg',
      '/img/suppliers/joycos/gallery/hope-powder-pact.jpg',
      '/img/suppliers/joycos/gallery/hope-blusher.jpg',
      '/img/suppliers/joycos/gallery/hope-lash-serum.jpg',
    ],
    termsFile: {
      ru: '/docs/joycos-terms-ru.pdf', en: '/docs/joycos-terms-en.pdf', ko: '/docs/joycos-terms-ko.pdf', zh: '/docs/joycos-terms-zh.pdf', ja: '/docs/joycos-terms-ja.pdf', it: '/docs/joycos-terms-it.pdf', de: '/docs/joycos-terms-de.pdf', fr: '/docs/joycos-terms-fr.pdf', tr: '/docs/joycos-terms-tr.pdf', es: '/docs/joycos-terms-es.pdf', pt: '/docs/joycos-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/joycos-presentation-ru.pdf', en: '/docs/joycos-presentation-en.pdf', ko: '/docs/joycos-presentation-ko.pdf', zh: '/docs/joycos-presentation-zh.pdf', ja: '/docs/joycos-presentation-ja.pdf', it: '/docs/joycos-presentation-it.pdf', de: '/docs/joycos-presentation-de.pdf', fr: '/docs/joycos-presentation-fr.pdf', tr: '/docs/joycos-presentation-tr.pdf', es: '/docs/joycos-presentation-es.pdf', pt: '/docs/joycos-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(joycosRu as any),
      en: mk(joycosEn as any),
      ko: mk(joycosKo as any),
      zh: mk(joycosZh as any),
      ja: mk(joycosJa as any),
      it: mk(joycosIt as any),
      de: mk(joycosDe as any),
      fr: mk(joycosFr as any),
      tr: mk(joycosTr as any),
      es: mk(joycosEs as any),
      pt: mk(joycosPt as any), he: mk(joycosHe as any), hi: mk(joycosHi as any), ar: mk(joycosAr as any),
    },
  },
{
    slug: 'sunpure',
    category: 'chemical',
    country: 'in',
    name: 'Sunpure Extracts Pvt. Ltd.',
    brand: 'Sunpure',
    status: 'provided',
    /* about[0]: "индийский производитель натуральных косметических
       ингредиентов" — прямое заявление. */
    legalRole: 'manufacturer',
    /* Зелень листа и тёплое золото куркумы — гамма их собственной брошюры. */
    brandColors: { deep: '#1d4a2b', sky: '#4e9a5f', accent: '#d9a441', bg: '#eef5ee' },
    voice: 'natural',
    /* Каталог собран по брошюре компании от 10.08.2026: наименования, степени
       очистки и номера USDMF взяты оттуда дословно. Фотографий позиций нет —
       изображения в брошюре постановочные портреты, а не снимки сырья, и по
       правилу IMAGERY на страницу поставщика они не идут. Карточки показывают
       монограмму до тех пор, пока компания не пришлёт снимки материала. */
    catalog: sunpureCatalog,
    /* Перечень со страницы сертификатов их брошюры; статус Star Export House
       присвоен правительством Индии. Копии — на стадии сделки. */
    certs: ['ISO 9001:2015', 'GMP', 'HALAL', 'FSSAI', 'Star Export House', 'DUNS', 'FIEO', 'Spices Board India', 'AYUSHEXCIL'],
    /* Прайса нет: компания обещала индикативные цены и MOQ — придут, добавим priceFile. */
    termsFile: {
      ru: '/docs/sunpure-terms-ru.pdf', en: '/docs/sunpure-terms-en.pdf', ko: '/docs/sunpure-terms-ko.pdf', zh: '/docs/sunpure-terms-zh.pdf', ja: '/docs/sunpure-terms-ja.pdf', it: '/docs/sunpure-terms-it.pdf', de: '/docs/sunpure-terms-de.pdf', fr: '/docs/sunpure-terms-fr.pdf', tr: '/docs/sunpure-terms-tr.pdf', es: '/docs/sunpure-terms-es.pdf', pt: '/docs/sunpure-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/sunpure-presentation-ru.pdf', en: '/docs/sunpure-presentation-en.pdf', ko: '/docs/sunpure-presentation-ko.pdf', zh: '/docs/sunpure-presentation-zh.pdf', ja: '/docs/sunpure-presentation-ja.pdf', it: '/docs/sunpure-presentation-it.pdf', de: '/docs/sunpure-presentation-de.pdf', fr: '/docs/sunpure-presentation-fr.pdf', tr: '/docs/sunpure-presentation-tr.pdf', es: '/docs/sunpure-presentation-es.pdf', pt: '/docs/sunpure-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(sunpureRu as any),
      en: mk(sunpureEn as any),
      ko: mk(sunpureKo as any),
      zh: mk(sunpureZh as any),
      ja: mk(sunpureJa as any),
      it: mk(sunpureIt as any),
      de: mk(sunpureDe as any),
      fr: mk(sunpureFr as any),
      tr: mk(sunpureTr as any),
      es: mk(sunpureEs as any),
      pt: mk(sunpurePt as any), he: mk(sunpureHe as any), hi: mk(sunpureHi as any), ar: mk(sunpureAr as any),
    },
  },
  {
    slug: 'biopt',
    category: 'cosmetics',
    name: 'BIOPT Co., Ltd.',
    brand: 'VENDERMA',
    status: 'visited',
    legalRole: 'manufacturer',
    visitDate: '2026-08-13',
    visitGallery: [
      '/img/suppliers/biopt/visit/visit-1.jpg',
      '/img/suppliers/biopt/visit/visit-2.jpg',
      '/img/suppliers/biopt/visit/visit-3.jpg',
      '/img/suppliers/biopt/visit/visit-4.jpg',
      '/img/suppliers/biopt/visit/visit-5.jpg',
      '/img/suppliers/biopt/visit/visit-6.jpg',
      '/img/suppliers/biopt/visit/visit-7.jpg',
    ],
    /* Красный акцент Red Calming и тёплое золото EXO REJUVA — обе гаммы взяты
       из их собственной презентации и упаковки. */
    brandColors: { deep: '#2b2b2f', sky: '#e8b7b0', accent: '#c0392b', bg: '#f7f1ee' },
    voice: 'clinical',
    /* Групповые кадры линии (не отдельные пакшоты) — держим как явную привязку
       для карточек линий, чтобы автоподбор не перетасовал их между собой. */
    lineShots: {
      'Red Calming Cica Exosome': '/img/suppliers/biopt/lines/red-calming.jpg',
      'EXO REJUVA Ultra Lifting': '/img/suppliers/biopt/lines/exo-rejuva.jpg',
      'EXO REJUVA Mela-C': '/img/suppliers/biopt/lines/mela-c.jpg',
      'ERI-Pro': '/img/suppliers/biopt/lines/eri-pro.jpg',
    },
    /* Прайс не публикуется: условие письменного согласия BIOPT от 18.08.2026 —
       экспортные цены в открытом доступе не размещаются. Отсюда нет priceFile. */
    certs: ['ISO 9001'],
    termsFile: {
      ru: '/docs/biopt-terms-ru.pdf', en: '/docs/biopt-terms-en.pdf', ko: '/docs/biopt-terms-ko.pdf', zh: '/docs/biopt-terms-zh.pdf', ja: '/docs/biopt-terms-ja.pdf', it: '/docs/biopt-terms-it.pdf', de: '/docs/biopt-terms-de.pdf', fr: '/docs/biopt-terms-fr.pdf', tr: '/docs/biopt-terms-tr.pdf', es: '/docs/biopt-terms-es.pdf', pt: '/docs/biopt-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/biopt-presentation-ru.pdf', en: '/docs/biopt-presentation-en.pdf', ko: '/docs/biopt-presentation-ko.pdf', zh: '/docs/biopt-presentation-zh.pdf', ja: '/docs/biopt-presentation-ja.pdf', it: '/docs/biopt-presentation-it.pdf', de: '/docs/biopt-presentation-de.pdf', fr: '/docs/biopt-presentation-fr.pdf', tr: '/docs/biopt-presentation-tr.pdf', es: '/docs/biopt-presentation-es.pdf', pt: '/docs/biopt-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(bioptRu as any),
      en: mk(bioptEn as any),
      ko: mk(bioptKo as any),
      zh: mk(bioptZh as any),
      ja: mk(bioptJa as any),
      it: mk(bioptIt as any),
      de: mk(bioptDe as any),
      fr: mk(bioptFr as any),
      tr: mk(bioptTr as any),
      es: mk(bioptEs as any),
      pt: mk(bioptPt as any), he: mk(bioptHe as any), hi: mk(bioptHi as any), ar: mk(bioptAr as any),
    },
    catalog: bioptCatalog as { line: string; items: { name: string; img: string; volume?: string; certs?: string[] }[] }[],
  },
  {
    slug: 'loobee',
    category: 'cosmetics',
    name: 'SEUNGGUN COSMETICS CO., LTD.',
    brand: 'LOOBEE',
    status: 'provided',
    legalRole: 'manufacturer',
    /* Мягкая зелень с их собственного каталога: бренд подан как clean beauty. */
    brandColors: { deep: '#1f5f45', sky: '#8fc7ac', accent: '#3e9b72', bg: '#edf6f1' },
    voice: 'natural',
    catalog: loobeeCatalog as { line: string; items: { name: string; img: string; volume?: string; certs?: string[] }[] }[],
    /* Отчёт Dermatest есть только по Red Mask, поэтому знак назван вместе с
       ней. Веганский знак марка (07.09.2026) просит показывать лишь у четырёх
       сертифицированных позиций — он стоит на их карточках в каталоге. */
    certs: ['Dermatest® EXCELLENT · Signal Light Red Mask'],
    /* priceFile нет и не будет: пункт 5 письменного согласия — экспортный
       прайс EXW конфиденциален и не публикуется ни на площадке, ни в любом
       другом открытом канале. */
    termsFile: {
      ru: '/docs/loobee-terms-ru.pdf', en: '/docs/loobee-terms-en.pdf', ko: '/docs/loobee-terms-ko.pdf', zh: '/docs/loobee-terms-zh.pdf', ja: '/docs/loobee-terms-ja.pdf', it: '/docs/loobee-terms-it.pdf', de: '/docs/loobee-terms-de.pdf', fr: '/docs/loobee-terms-fr.pdf', tr: '/docs/loobee-terms-tr.pdf', es: '/docs/loobee-terms-es.pdf', pt: '/docs/loobee-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/loobee-presentation-ru.pdf', en: '/docs/loobee-presentation-en.pdf', ko: '/docs/loobee-presentation-ko.pdf', zh: '/docs/loobee-presentation-zh.pdf', ja: '/docs/loobee-presentation-ja.pdf', it: '/docs/loobee-presentation-it.pdf', de: '/docs/loobee-presentation-de.pdf', fr: '/docs/loobee-presentation-fr.pdf', tr: '/docs/loobee-presentation-tr.pdf', es: '/docs/loobee-presentation-es.pdf', pt: '/docs/loobee-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(loobeeRu as any),
      en: mk(loobeeEn as any),
      ko: mk(loobeeKo as any),
      zh: mk(loobeeZh as any),
      ja: mk(loobeeJa as any),
      it: mk(loobeeIt as any),
      de: mk(loobeeDe as any),
      fr: mk(loobeeFr as any),
      tr: mk(loobeeTr as any),
      es: mk(loobeeEs as any),
      pt: mk(loobeePt as any), he: mk(loobeeHe as any), hi: mk(loobeeHi as any), ar: mk(loobeeAr as any),
    },
  },
  {
    slug: 'slow-lounge',
    category: 'cosmetics',
    name: 'TeamPass',
    brand: 'SLOW LOUNGE',
    status: 'provided',
    legalRole: 'manufacturer',
    /* Тёплый гриж с их бренд-буклета, тёмно-коричневый с этикетки Stressfree и
       охра, которой у них набраны подзаголовки. */
    brandColors: { deep: '#3E3128', sky: '#CBBBA6', accent: '#B8823C', bg: '#EFEFE9' },
    /* Серифная подача, много воздуха, монограмма — их буклет построен ровно так. */
    voice: 'minimal',
    catalog: slCatalog as { line: string; items: { name: string; img: string; volume?: string; certs?: string[] }[] }[],
    /* Предметные раскладки из их же бренд-буклета: страница «#What's in my bag».
       Кадры с лицами людей со страницы «#OOTD» не берём — прав на изображения
       этих людей у нас нет, запрошены письмом. */
    gallery: [
      '/img/suppliers/slow-lounge/lifestyle/keyring-on-bag.jpg',
      '/img/suppliers/slow-lounge/lifestyle/airpods-flatlay.jpg',
      '/img/suppliers/slow-lounge/lifestyle/glasses-flatlay.jpg',
      '/img/suppliers/slow-lounge/lifestyle/desk-flatlay.jpg',
      '/img/suppliers/slow-lounge/lifestyle/bag-charm.jpg',
      '/img/suppliers/slow-lounge/lifestyle/waterdrop-robe.jpg',
    ],
    /* Знаки с их бренд-буклета. Копии документов приходят на стадии сделки, поэтому в
       тексте они везде идут как заявленные компанией. */
    certs: ['Vegan', 'EWG Green', 'Dermatologist Tested'],
    /* priceFile нет. Пометки «конфиденциально» на их прайсе не стоит, но в нём
       отпускные цены в 25–30 % от розницы: публикация такой цифры уничтожает
       розницу бренда во всех странах сразу. На витрине «цена по запросу». */
    termsFile: {
      ru: '/docs/slow-lounge-terms-ru.pdf', en: '/docs/slow-lounge-terms-en.pdf', ko: '/docs/slow-lounge-terms-ko.pdf', zh: '/docs/slow-lounge-terms-zh.pdf', ja: '/docs/slow-lounge-terms-ja.pdf', it: '/docs/slow-lounge-terms-it.pdf', de: '/docs/slow-lounge-terms-de.pdf', fr: '/docs/slow-lounge-terms-fr.pdf', tr: '/docs/slow-lounge-terms-tr.pdf', es: '/docs/slow-lounge-terms-es.pdf', pt: '/docs/slow-lounge-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/slow-lounge-presentation-ru.pdf', en: '/docs/slow-lounge-presentation-en.pdf', ko: '/docs/slow-lounge-presentation-ko.pdf', zh: '/docs/slow-lounge-presentation-zh.pdf', ja: '/docs/slow-lounge-presentation-ja.pdf', it: '/docs/slow-lounge-presentation-it.pdf', de: '/docs/slow-lounge-presentation-de.pdf', fr: '/docs/slow-lounge-presentation-fr.pdf', tr: '/docs/slow-lounge-presentation-tr.pdf', es: '/docs/slow-lounge-presentation-es.pdf', pt: '/docs/slow-lounge-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(slRu as any),
      en: mk(slEn as any),
      ko: mk(slKo as any),
      zh: mk(slZh as any),
      ja: mk(slJa as any),
      it: mk(slIt as any),
      de: mk(slDe as any),
      fr: mk(slFr as any),
      tr: mk(slTr as any),
      es: mk(slEs as any),
      pt: mk(slPt as any), he: mk(slHe as any), hi: mk(slHi as any), ar: mk(slAr as any),
    },
  },
  {
    slug: 'aberede',
    category: 'cosmetics',
    name: 'Lubedecacorn Global Co., Ltd.',
    brand: 'ABEREDE',
    status: 'provided',
    legalRole: 'manufacturer',
    /* Красный знак с их логотипа и упаковки, тёплый белый фон бренд-буклета. */
    brandColors: { deep: '#A8272C', sky: '#E3B7B4', accent: '#CE3A32', bg: '#FBF6F4' },
    /* Дерма-косметика с патентами и протоколами испытаний — подача лабораторная. */
    voice: 'clinical',
    catalog: abCatalog as { line: string; items: { name: string; img: string; volume?: string; certs?: string[] }[] }[],
    /* Студийные кадры и часть кампейн-съёмки на Чеджу из их же папки материалов.
       Портретные кадры, где лицо модели — главный объект, не берём: права на
       изображения людей письмом пока не подтверждены. */
    gallery: [
      '/img/suppliers/aberede/gallery/jeju-serum-coast.jpg',
      '/img/suppliers/aberede/gallery/cicapine-in-hand.jpg',
      '/img/suppliers/aberede/gallery/dark-spot-gel-still.jpg',
      '/img/suppliers/aberede/gallery/eye-cream-still.jpg',
      '/img/suppliers/aberede/gallery/lip-mask-texture.jpg',
      '/img/suppliers/aberede/gallery/principle-cream-texture.jpg',
      '/img/suppliers/aberede/gallery/pine-ampoule-drop.jpg',
      '/img/suppliers/aberede/gallery/sun-care-outdoors.jpg',
      '/img/suppliers/aberede/gallery/cicapine-serum-still.jpg',
      '/img/suppliers/aberede/gallery/jeju-cream-hands.jpg',
    ],
    /* 0,00 — индекс раздражения из подписанных протоколов лаборатории на три
       продукта линии PRINCIPLE, копии у нас. Остальное заявлено компанией. */
    /* Cruelty-free снят из блока знаков: знак рядом с 0,00 обещает документ,
       а копии подтверждения у компании ещё не запрошены и не получены.
       В тексте статус остаётся как заявление компании, с атрибуцией. */
    certs: ['Vegan', '0,00'],
    /* priceFile нет: прайс компании с минимальными партиями у нас есть, но в
       открытый доступ он не идёт. */
    termsFile: {
      ru: '/docs/aberede-terms-ru.pdf', en: '/docs/aberede-terms-en.pdf', ko: '/docs/aberede-terms-ko.pdf', zh: '/docs/aberede-terms-zh.pdf', ja: '/docs/aberede-terms-ja.pdf', it: '/docs/aberede-terms-it.pdf', de: '/docs/aberede-terms-de.pdf', fr: '/docs/aberede-terms-fr.pdf', tr: '/docs/aberede-terms-tr.pdf', es: '/docs/aberede-terms-es.pdf', pt: '/docs/aberede-terms-pt.pdf',
    },
    presFile: {
      ru: '/docs/aberede-presentation-ru.pdf', en: '/docs/aberede-presentation-en.pdf', ko: '/docs/aberede-presentation-ko.pdf', zh: '/docs/aberede-presentation-zh.pdf', ja: '/docs/aberede-presentation-ja.pdf', it: '/docs/aberede-presentation-it.pdf', de: '/docs/aberede-presentation-de.pdf', fr: '/docs/aberede-presentation-fr.pdf', tr: '/docs/aberede-presentation-tr.pdf', es: '/docs/aberede-presentation-es.pdf', pt: '/docs/aberede-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(abRu as any), en: mk(abEn as any), ko: mk(abKo as any), zh: mk(abZh as any),
      ja: mk(abJa as any), it: mk(abIt as any), de: mk(abDe as any), fr: mk(abFr as any),
      tr: mk(abTr as any), es: mk(abEs as any), pt: mk(abPt as any), he: mk(abHe as any), hi: mk(abHi as any), ar: mk(abAr as any),
    },
  },
  {
    slug: 'aoi',
    category: 'cosmetics',
    name: 'Red Purple Blue Co., Ltd',
    brand: 'aoi',
    status: 'provided',
    legalRole: 'manufacturer',
    logoUrl: '/img/suppliers/aoi/logo.svg',
    logoAlt: 'aoi',
    /* Пудровый розовый бренд-бука и тёмная слива подписей на их же макетах. */
    brandColors: { deep: '#6E4256', sky: '#F2C6D6', accent: '#D96A93', bg: '#FDF5F8' },
    /* Бренд объясняется процентами активов и протоколами испытаний — подача лабораторная. */
    voice: 'clinical',
    catalog: aoiCatalog as { line: string; items: { name: string; img: string; volume?: string; certs?: string[] }[] }[],
    /* Кадры продукции из бренд-бука компании. Съёмку со стенда Сеульской недели
       красоты и портретные кадры не берём: права на изображения людей письмом
       не подтверждены — тот же подход, что и у ABEREDE. */
    gallery: [
      '/img/suppliers/aoi/gallery/drop-series-three.jpg',
      '/img/suppliers/aoi/gallery/lumi-drop-rice.jpg',
      '/img/suppliers/aoi/gallery/regen-drop-ginseng.jpg',
      '/img/suppliers/aoi/gallery/hydra-drop-green-tea.jpg',
      '/img/suppliers/aoi/gallery/drop-series-stack.jpg',
    ],
    /* 0,00 — индекс раздражения по трём продуктам серии Drop из бренд-бука
       компании: Корейский институт дерматологических наук, закрытый патч-тест
       24 часа, ноябрь 2025. Копии протоколов у нас пока нет, поэтому подпись
       под знаком говорит «по результатам испытаний», а не «копии у нас».
       HQ-замечание 27.12.2026: голый «0,00» без подписи непонятен — certsI18n
       даёт читаемую подпись на каждом языке вместо технического числа. */
    certs: ['Skin irritation index 0.00'],
    certsI18n: {
      ru: ['Индекс раздражения 0,00'], en: ['Skin irritation index 0.00'], ko: ['피부 자극지수 0.00'], zh: ['皮肤刺激指数 0.00'], ja: ['皮膚刺激指数0.00'],
      it: ['Indice di irritazione cutanea 0,00'], de: ['Hautirritationsindex 0,00'], fr: ["Indice d'irritation cutanée 0,00"], tr: ['Cilt irritasyon indeksi 0,00'],
      es: ['Índice de irritación cutánea 0,00'], pt: ['Índice de irritação cutânea 0,00'], he: ['מדד גירוי עור 0.00'], hi: ['त्वचा जलन सूचकांक 0.00'], ar: ['مؤشر تهيّج الجلد 0.00'],
    },
    /* priceFile нет: розничные цены из бренд-бука внутрикорейские, а вопрос о
       публикации экспортного прайса задан компании 05.09.2026 по R-022. */
    termsFile: {
      ru: '/docs/aoi-terms-ru.pdf', en: '/docs/aoi-terms-en.pdf', ko: '/docs/aoi-terms-ko.pdf', zh: '/docs/aoi-terms-zh.pdf', ja: '/docs/aoi-terms-ja.pdf', it: '/docs/aoi-terms-it.pdf', de: '/docs/aoi-terms-de.pdf', fr: '/docs/aoi-terms-fr.pdf', tr: '/docs/aoi-terms-tr.pdf', es: '/docs/aoi-terms-es.pdf', pt: '/docs/aoi-terms-pt.pdf', he: '/docs/aoi-terms-he.pdf', hi: '/docs/aoi-terms-hi.pdf', ar: '/docs/aoi-terms-ar.pdf',
    },
    presFile: {
      ru: '/docs/aoi-presentation-ru.pdf', en: '/docs/aoi-presentation-en.pdf', ko: '/docs/aoi-presentation-ko.pdf', zh: '/docs/aoi-presentation-zh.pdf', ja: '/docs/aoi-presentation-ja.pdf', it: '/docs/aoi-presentation-it.pdf', de: '/docs/aoi-presentation-de.pdf', fr: '/docs/aoi-presentation-fr.pdf', tr: '/docs/aoi-presentation-tr.pdf', es: '/docs/aoi-presentation-es.pdf', pt: '/docs/aoi-presentation-pt.pdf', he: '/docs/aoi-presentation-he.pdf', hi: '/docs/aoi-presentation-hi.pdf', ar: '/docs/aoi-presentation-ar.pdf',
    },
    i18n: {
      ru: mk(aoiRu as any), en: mk(aoiEn as any), ko: mk(aoiKo as any), zh: mk(aoiZh as any),
      ja: mk(aoiJa as any), it: mk(aoiIt as any), de: mk(aoiDe as any), fr: mk(aoiFr as any),
      tr: mk(aoiTr as any), es: mk(aoiEs as any), pt: mk(aoiPt as any), he: mk(aoiHe as any), hi: mk(aoiHi as any), ar: mk(aoiAr as any),
    },
  },
  {
    slug: 'agerin',
    category: 'cosmetics',
    country: 'kr',
    name: 'AGERA BioTech, Inc.',
    brand: 'AGERIN',
    status: 'provided',
    legalRole: 'manufacturer',
    /* Глубокий зелёный снят с крышки тюбика, светлый фон — с их собственных
       пакшотов. Вся съёмка бренда выдержана в ботанически-лабораторной гамме. */
    brandColors: { deep: '#173A32', sky: '#7FA88C', accent: '#2E7D5B', bg: '#F3F6EF' },
    voice: 'clinical',
    /* Каталог собран по презентации бренда 2026 года и прайсу, переданным
       компанией 12.09.2026 вместе с письменным согласием на подготовку профиля.
       Восемь позиций — это вся линия целиком, суб-линеек у бренда нет.
       Вторые ракурсы тех же восьми съёмок вынесены в галерею. */
    catalog: agerinCatalog,
    gallery: [
      '/img/suppliers/agerin/gallery/skin-barrier-itch-cream-lab.jpg',
      '/img/suppliers/agerin/gallery/spot-barrier-cream-lab.jpg',
      '/img/suppliers/agerin/gallery/essence-toner-lab.jpg',
      '/img/suppliers/agerin/gallery/lift-recharging-mask-lab.jpg',
      '/img/suppliers/agerin/gallery/hydrate-uv-defense-lab.jpg',
      '/img/suppliers/agerin/gallery/facial-cleansing-pads-lab.jpg',
      '/img/suppliers/agerin/gallery/hydrating-barrier-exfoliating-gel-lab.jpg',
      '/img/suppliers/agerin/gallery/hydrating-cream-to-foam-cleanser-lab.jpg',
    ],
    termsFile: { ru: '/docs/agerin-terms-ru.pdf', en: '/docs/agerin-terms-en.pdf', ko: '/docs/agerin-terms-ko.pdf', zh: '/docs/agerin-terms-zh.pdf', ja: '/docs/agerin-terms-ja.pdf', it: '/docs/agerin-terms-it.pdf', de: '/docs/agerin-terms-de.pdf', fr: '/docs/agerin-terms-fr.pdf', tr: '/docs/agerin-terms-tr.pdf', es: '/docs/agerin-terms-es.pdf', pt: '/docs/agerin-terms-pt.pdf' },
    presFile: { ru: '/docs/agerin-presentation-ru.pdf', en: '/docs/agerin-presentation-en.pdf', ko: '/docs/agerin-presentation-ko.pdf', zh: '/docs/agerin-presentation-zh.pdf', ja: '/docs/agerin-presentation-ja.pdf', it: '/docs/agerin-presentation-it.pdf', de: '/docs/agerin-presentation-de.pdf', fr: '/docs/agerin-presentation-fr.pdf', tr: '/docs/agerin-presentation-tr.pdf', es: '/docs/agerin-presentation-es.pdf', pt: '/docs/agerin-presentation-pt.pdf' },
    certs: ['CPNP', 'MoCRA', 'VEGAN', 'Cruelty-free'],
    /* priceFile нет намеренно: компания передала экспортный прайс и минимальные
       партии с пометкой CONFIDENTIAL и письмом от 12.09.2026 прямо запретила
       публиковать их на платформе. */
    i18n: {
      ru: mk(agerinRu as any),
      en: mk(agerinEn as any),
      ko: mk(agerinKo as any), zh: mk(agerinZh as any), ja: mk(agerinJa as any),
      it: mk(agerinIt as any), de: mk(agerinDe as any), fr: mk(agerinFr as any),
      tr: mk(agerinTr as any), es: mk(agerinEs as any), pt: mk(agerinPt as any), he: mk(agerinHe as any), hi: mk(agerinHi as any), ar: mk(agerinAr as any),
    },
  },
  {
    slug: 'fau',
    category: 'cosmetics',
    country: 'kr',
    name: 'FAU CO., LTD.',
    brand: 'FAU',
    status: 'provided',
    /* Нет заявления о собственном производстве в их материалах — только о
       соответствии стандартам cGMP/ISO 22716 (about[1]); консервативно owner. */
    legalRole: 'owner',
    /* Чёрный и тыквенно-оранжевый — гамма их собственного каталога 2026. */
    brandColors: { deep: '#231F20', sky: '#F7A072', accent: '#EE6C1F', bg: '#FDF7F2' },
    voice: 'clinical',
    /* Профессиональная сторона бренда. Потребительская линия Glow Pumpkin и база
       под макияж вынесены отдельным профилем glow-pumpkin: по прямому согласию
       компании от 04.09.2026 подавать их раздельно. Каталог собран по их
       каталогу 2026 и описанию продуктов; пакшоты вынуты оттуда же. */
    catalog: fauCatalog,
    termsFile: { ru: '/docs/fau-terms-ru.pdf', en: '/docs/fau-terms-en.pdf', ko: '/docs/fau-terms-ko.pdf', zh: '/docs/fau-terms-zh.pdf', ja: '/docs/fau-terms-ja.pdf', it: '/docs/fau-terms-it.pdf', de: '/docs/fau-terms-de.pdf', fr: '/docs/fau-terms-fr.pdf', tr: '/docs/fau-terms-tr.pdf', es: '/docs/fau-terms-es.pdf', pt: '/docs/fau-terms-pt.pdf' },
    presFile: { ru: '/docs/fau-presentation-ru.pdf', en: '/docs/fau-presentation-en.pdf', ko: '/docs/fau-presentation-ko.pdf', zh: '/docs/fau-presentation-zh.pdf', ja: '/docs/fau-presentation-ja.pdf', it: '/docs/fau-presentation-it.pdf', de: '/docs/fau-presentation-de.pdf', fr: '/docs/fau-presentation-fr.pdf', tr: '/docs/fau-presentation-tr.pdf', es: '/docs/fau-presentation-es.pdf', pt: '/docs/fau-presentation-pt.pdf' },
    certs: ['cGMP', 'ISO 22716'],
    /* priceFile нет: вопрос о публикации экспортного прайса задан компании
       05.09.2026 по R-022, решение за ней. */
    i18n: {
      ru: mk(fauRu as any),
      en: mk(fauEn as any),
      ko: mk(fauKo as any), zh: mk(fauZh as any), ja: mk(fauJa as any),
      it: mk(fauIt as any), de: mk(fauDe as any), fr: mk(fauFr as any),
      tr: mk(fauTr as any), es: mk(fauEs as any), pt: mk(fauPt as any), he: mk(fauHe as any), hi: mk(fauHi as any), ar: mk(fauAr as any),
    },
  },
  {
    slug: 'glow-pumpkin',
    category: 'cosmetics',
    country: 'kr',
    name: 'FAU CO., LTD.',
    brand: 'Glow Pumpkin by FAU',
    /* "Производитель тот же — FAU CO., LTD." (about[2]): name !== brand
       string-wise even though the brand itself names FAU, so the legal-role
       line still needs to render (T-20261129-067 review finding #2). */
    legalRole: 'manufacturer',
    status: 'provided',
    /* Светлее и теплее профессиональной страницы: линия розничная. */
    brandColors: { deep: '#C2410C', sky: '#FDBA74', accent: '#F97316', bg: '#FFF7ED' },
    voice: 'pop',
    catalog: glowPumpkinCatalog,
    termsFile: { ru: '/docs/glow-pumpkin-terms-ru.pdf', en: '/docs/glow-pumpkin-terms-en.pdf', ko: '/docs/glow-pumpkin-terms-ko.pdf', zh: '/docs/glow-pumpkin-terms-zh.pdf', ja: '/docs/glow-pumpkin-terms-ja.pdf', it: '/docs/glow-pumpkin-terms-it.pdf', de: '/docs/glow-pumpkin-terms-de.pdf', fr: '/docs/glow-pumpkin-terms-fr.pdf', tr: '/docs/glow-pumpkin-terms-tr.pdf', es: '/docs/glow-pumpkin-terms-es.pdf', pt: '/docs/glow-pumpkin-terms-pt.pdf' },
    presFile: { ru: '/docs/glow-pumpkin-presentation-ru.pdf', en: '/docs/glow-pumpkin-presentation-en.pdf', ko: '/docs/glow-pumpkin-presentation-ko.pdf', zh: '/docs/glow-pumpkin-presentation-zh.pdf', ja: '/docs/glow-pumpkin-presentation-ja.pdf', it: '/docs/glow-pumpkin-presentation-it.pdf', de: '/docs/glow-pumpkin-presentation-de.pdf', fr: '/docs/glow-pumpkin-presentation-fr.pdf', tr: '/docs/glow-pumpkin-presentation-tr.pdf', es: '/docs/glow-pumpkin-presentation-es.pdf', pt: '/docs/glow-pumpkin-presentation-pt.pdf' },
    certs: [],
    i18n: {
      ru: mk(glowPumpkinRu as any),
      en: mk(glowPumpkinEn as any),
      ko: mk(glowPumpkinKo as any), zh: mk(glowPumpkinZh as any), ja: mk(glowPumpkinJa as any),
      it: mk(glowPumpkinIt as any), de: mk(glowPumpkinDe as any), fr: mk(glowPumpkinFr as any),
      tr: mk(glowPumpkinTr as any), es: mk(glowPumpkinEs as any), pt: mk(glowPumpkinPt as any), he: mk(glowPumpkinHe as any), hi: mk(glowPumpkinHi as any), ar: mk(glowPumpkinAr as any),
    },
  },
  {
    slug: 'rnh-bio',
    category: 'cosmetics',
    country: 'kr',
    name: 'RNH BIO CO., LTD.',
    brand: 'EXOLUNA',
    status: 'provided',
    legalRole: 'manufacturer',
    /* Из логотипа компании: синий «RnH» и зелёный «Bio». Глубокий сине-зелёный
       под текст, зелёный акцент, светлый фон с тем же холодным подтоном. */
    brandColors: { deep: '#0E3A43', sky: '#2E8FA0', accent: '#67BE45', bg: '#EDF6F5' },
    voice: 'clinical',
    catalog: rnhBioCatalog,
    termsFile: { ru: '/docs/rnh-bio-terms-ru.pdf', en: '/docs/rnh-bio-terms-en.pdf', ko: '/docs/rnh-bio-terms-ko.pdf', zh: '/docs/rnh-bio-terms-zh.pdf', ja: '/docs/rnh-bio-terms-ja.pdf', it: '/docs/rnh-bio-terms-it.pdf', de: '/docs/rnh-bio-terms-de.pdf', fr: '/docs/rnh-bio-terms-fr.pdf', tr: '/docs/rnh-bio-terms-tr.pdf', es: '/docs/rnh-bio-terms-es.pdf', pt: '/docs/rnh-bio-terms-pt.pdf' },
    presFile: { ru: '/docs/rnh-bio-presentation-ru.pdf', en: '/docs/rnh-bio-presentation-en.pdf', ko: '/docs/rnh-bio-presentation-ko.pdf', zh: '/docs/rnh-bio-presentation-zh.pdf', ja: '/docs/rnh-bio-presentation-ja.pdf', it: '/docs/rnh-bio-presentation-it.pdf', de: '/docs/rnh-bio-presentation-de.pdf', fr: '/docs/rnh-bio-presentation-fr.pdf', tr: '/docs/rnh-bio-presentation-tr.pdf', es: '/docs/rnh-bio-presentation-es.pdf', pt: '/docs/rnh-bio-presentation-pt.pdf' },
    certs: ['MoCRA'],
    i18n: {
      ru: mk(rnhBioRu as any), en: mk(rnhBioEn as any), ko: mk(rnhBioKo as any), zh: mk(rnhBioZh as any), ja: mk(rnhBioJa as any), it: mk(rnhBioIt as any), de: mk(rnhBioDe as any), fr: mk(rnhBioFr as any), tr: mk(rnhBioTr as any), es: mk(rnhBioEs as any), pt: mk(rnhBioPt as any), he: mk(rnhBioHe as any), hi: mk(rnhBioHi as any), ar: mk(rnhBioAr as any),
    },
  },
  {
    slug: 'sprx',
    /* Не косметика: это健康기능식품, то есть БАД и функциональное питание.
       Ставить cosmetics было бы неверно по сути, поэтому рубрика — смежные
       направления, а в витрину Beauty профиль входит через BEAUTY_EXTRA_SLUGS:
       покупает его тот же байер, что и уход. */
    category: 'adjacent',
    country: 'kr',
    name: 'SPRX KOREA CO., LTD.',
    brand: 'SPRX',
    status: 'provided',
    /* descriptor: "производит по стандартам GMP и HACCP" — прямое заявление
       о собственном производстве. */
    legalRole: 'manufacturer',
    /* Гамма их упаковки: почти чёрная типографика на белом и пыльно-розовый
       градиент со стика Watermix Zero. */
    brandColors: { deep: '#2E2A2B', sky: '#D6A9AF', accent: '#B9616D', bg: '#F8F4F3' },
    voice: 'minimal',
    /* Каталог собран по их бренд-презентации ENG2026 от 07.09.2026. Вес Three
       Out расходится с арифметикой: в брошюре и на этикетке — 500 мг × 90
       капсул (= 45 г мат.часть), но письменно, дважды (в презентации и в
       прямом ответе на прямой вопрос), CEO 윤욱 подтвердил письменно
       450 г — письмо 2026-09-14 08:30 KST, «1) 450g이 맞습니다». Расхождение
       не наше — это подтверждённое противоречие внутри материалов самой
       компании; используем 450 г как прямо подтверждённый факт, а не
       вычисленное самими число. */
    catalog: sprxCatalog as { line: string; items: { name: string; img: string; volume?: string }[] }[],
    termsFile: { ru: '/docs/sprx-terms-ru.pdf', en: '/docs/sprx-terms-en.pdf', ko: '/docs/sprx-terms-ko.pdf', zh: '/docs/sprx-terms-zh.pdf', ja: '/docs/sprx-terms-ja.pdf', it: '/docs/sprx-terms-it.pdf', de: '/docs/sprx-terms-de.pdf', fr: '/docs/sprx-terms-fr.pdf', tr: '/docs/sprx-terms-tr.pdf', es: '/docs/sprx-terms-es.pdf', pt: '/docs/sprx-terms-pt.pdf' },
    presFile: { ru: '/docs/sprx-presentation-ru.pdf', en: '/docs/sprx-presentation-en.pdf', ko: '/docs/sprx-presentation-ko.pdf', zh: '/docs/sprx-presentation-zh.pdf', ja: '/docs/sprx-presentation-ja.pdf', it: '/docs/sprx-presentation-it.pdf', de: '/docs/sprx-presentation-de.pdf', fr: '/docs/sprx-presentation-fr.pdf', tr: '/docs/sprx-presentation-tr.pdf', es: '/docs/sprx-presentation-es.pdf', pt: '/docs/sprx-presentation-pt.pdf' },
    certs: ['GMP', 'HACCP', 'MFDS'],
    /* priceFile нет: вопрос об экспортном прайсе задан 04.09.2026, ответ
       получен 2026-09-14 — компания раскрывает цену только заинтересованным
       покупателям по запросу через Teranova, на странице остаётся «цена по
       запросу». Активность альфа-амилазы/протеазы Westick Enzyme запрошена
       повторно 2026-09-14 (плохо читалась на фото упаковки) — ответа пока
       нет, на странице оставлена честная формулировка «неподтверждено». */
    i18n: {
      ru: mk(sprxRu as any), en: mk(sprxEn as any), ko: mk(sprxKo as any), zh: mk(sprxZh as any), ja: mk(sprxJa as any), it: mk(sprxIt as any), de: mk(sprxDe as any), fr: mk(sprxFr as any), tr: mk(sprxTr as any), es: mk(sprxEs as any), pt: mk(sprxPt as any), he: mk(sprxHe as any), hi: mk(sprxHi as any), ar: mk(sprxAr as any),
    },
  },
  {
    slug: 'btf',
    category: 'cosmetics',
    name: 'BTF',
    brand: 'BTF · Ultrasonic Duo',
    status: 'provided',
    /* about[1]: "ведёт полный цикл разработки... производство и финальная
       сборка — как для своих устройств, так и для партнёров по OEM/ODM". */
    legalRole: 'manufacturer',
    /* Тёплый оранжевый и тёмно-графитовый — с их собственных фото устройства
       (Product Description PDF, стр. 1) и логотипа на корпусе. */
    brandColors: { deep: '#1B1F27', sky: '#D98A4A', accent: '#E2691F', bg: '#FBF2E8' },
    voice: 'premium',
    /* Каталог — два цветовых варианта Ultrasonic Duo из официальных PDF BTF
       (переданы 07.07.2026, письменное согласие на публикацию — 14.09.2026).
       Hair Iron и SDM-only фото не публикуем: официальные фото выпрямителя и
       спецификации SDM ещё не присланы (T-20260916-005). */
    catalog: btfCatalog as { line: string; items: { name: string; img: string; certs?: string[] }[] }[],
    termsFile: { ru: '/docs/btf-terms-ru.pdf', en: '/docs/btf-terms-en.pdf', ko: '/docs/btf-terms-ko.pdf', zh: '/docs/btf-terms-zh.pdf', ja: '/docs/btf-terms-ja.pdf', it: '/docs/btf-terms-it.pdf', de: '/docs/btf-terms-de.pdf', fr: '/docs/btf-terms-fr.pdf', tr: '/docs/btf-terms-tr.pdf', es: '/docs/btf-terms-es.pdf', pt: '/docs/btf-terms-pt.pdf' },
    presFile: { ru: '/docs/btf-presentation-ru.pdf', en: '/docs/btf-presentation-en.pdf', ko: '/docs/btf-presentation-ko.pdf', zh: '/docs/btf-presentation-zh.pdf', ja: '/docs/btf-presentation-ja.pdf', it: '/docs/btf-presentation-it.pdf', de: '/docs/btf-presentation-de.pdf', fr: '/docs/btf-presentation-fr.pdf', tr: '/docs/btf-presentation-tr.pdf', es: '/docs/btf-presentation-es.pdf', pt: '/docs/btf-presentation-pt.pdf' },
    /* KC/CE указаны только за Ultrasonic Duo (письмо BTF 03.09.2026); у Hair
       Iron сертификация ожидается в октябре 2026 — бейджа на неё нет. priceFile
       нет: письмо Teranova 03.09.2026 согласовало «price on request». */
    certs: ['KC · Ultrasonic Duo', 'CE · Ultrasonic Duo'],
    i18n: {
      ru: mk(btfRu as any), en: mk(btfEn as any), ko: mk(btfKo as any), zh: mk(btfZh as any), ja: mk(btfJa as any), it: mk(btfIt as any), de: mk(btfDe as any), fr: mk(btfFr as any), tr: mk(btfTr as any), es: mk(btfEs as any), pt: mk(btfPt as any), he: mk(btfHe as any), hi: mk(btfHi as any), ar: mk(btfAr as any),
    },
  },
  {
    slug: 'desert-free',
    category: 'cosmetics',
    // Supplier restriction: omit country labels and the default JSON-LD address.
    countryUnconfirmed: true,
    name: 'BEAUTYBLVD',
    brand: 'DESERT FREE',
    status: 'provided',
    legalRole: 'owner',
    /* Цвета взяты с официальных packshot DESERT FREE: графитовая типографика,
       песочный фон, коралловый акцент и светлая зелень Cactide. */
    brandColors: { deep: '#24201E', sky: '#D6C7A5', accent: '#F05B4F', bg: '#FAF7EF' },
    voice: 'natural',
    /* Письменное разрешение BEAUTYBLVD от 17.09.2026 охватывает профиль,
       официальный логотип и предоставленный медиапакет. Закрытый XLSX-прайс,
       прямые контакты и коммерческие условия в публичные данные не входят. */
    catalog: desertFreeCatalog as { line: string; items: { name: string; img: string; volume?: string; certs?: string[] }[] }[],
    termsFile: { ru: '/docs/desert-free-terms-ru.pdf', en: '/docs/desert-free-terms-en.pdf', ko: '/docs/desert-free-terms-ko.pdf', zh: '/docs/desert-free-terms-zh.pdf', ja: '/docs/desert-free-terms-ja.pdf', it: '/docs/desert-free-terms-it.pdf', de: '/docs/desert-free-terms-de.pdf', fr: '/docs/desert-free-terms-fr.pdf', tr: '/docs/desert-free-terms-tr.pdf', es: '/docs/desert-free-terms-es.pdf', pt: '/docs/desert-free-terms-pt.pdf', he: '/docs/desert-free-terms-he.pdf', hi: '/docs/desert-free-terms-hi.pdf' },
    presFile: { ru: '/docs/desert-free-presentation-ru.pdf', en: '/docs/desert-free-presentation-en.pdf', ko: '/docs/desert-free-presentation-ko.pdf', zh: '/docs/desert-free-presentation-zh.pdf', ja: '/docs/desert-free-presentation-ja.pdf', it: '/docs/desert-free-presentation-it.pdf', de: '/docs/desert-free-presentation-de.pdf', fr: '/docs/desert-free-presentation-fr.pdf', tr: '/docs/desert-free-presentation-tr.pdf', es: '/docs/desert-free-presentation-es.pdf', pt: '/docs/desert-free-presentation-pt.pdf', he: '/docs/desert-free-presentation-he.pdf', hi: '/docs/desert-free-presentation-hi.pdf' },
    i18n: {
      ru: mk(desertFreeRu as any), en: mk(desertFreeEn as any), ko: mk(desertFreeKo as any), zh: mk(desertFreeZh as any), ja: mk(desertFreeJa as any), it: mk(desertFreeIt as any), de: mk(desertFreeDe as any), fr: mk(desertFreeFr as any), tr: mk(desertFreeTr as any), es: mk(desertFreeEs as any), pt: mk(desertFreePt as any), he: mk(desertFreeHe as any), hi: mk(desertFreeHi as any), ar: mk(desertFreeAr as any),
    },
  },
  {
    slug: 'dr-pelo',
    category: 'cosmetics',
    country: 'kr',
    /* H1 и карточка каталога — Dr.Pelo; JRM Holdings — владелец (в дескрипторе). */
    name: 'Dr.Pelo',
    brand: 'Dr.Pelo',
    status: 'provided',
    /* Перламутрово-золотой флакон и сливово-пурпурная полоса логотипа — с
       официальных пакшотов Dr.Pelo (папка Judy Kim, 30.09.2026). */
    brandColors: { deep: '#2E2433', sky: '#E7D3C3', accent: '#7A2E6E', bg: '#FBF6F2' },
    voice: 'clinical',
    /* Dr.Pelo — главный бренд, JRM Holdings — владелец (письма Judy Kim
       16.09 и 22.09.2026). Связь с Enveco на странице не показываем — просьба
       Judy 22.09.2026. Статус функциональной косметики MFDS подтверждён
       документами, присланными 30.09.2026 (provenance:
       AI_COORDINATION/Claude/evidence/judy-2026-11-14/). Цены и MOQ —
       по запросу (рекомендация Teranova 01.11.2026, R-047). */
    gallery: [
      '/img/suppliers/dr-pelo/gallery/shampoo-box.jpg',
      '/img/suppliers/dr-pelo/gallery/tonic-leaves.jpg',
      '/img/suppliers/dr-pelo/gallery/foam.jpg',
      '/img/suppliers/dr-pelo/gallery/shampoo-pair.jpg',
      '/img/suppliers/dr-pelo/gallery/tonic-box.jpg',
      '/img/suppliers/dr-pelo/gallery/comb.jpg',
      '/img/suppliers/dr-pelo/gallery/shampoo-linen.jpg',
      '/img/suppliers/dr-pelo/gallery/tonic-studio.jpg',
      '/img/suppliers/dr-pelo/gallery/shampoo-mint.jpg',
      '/img/suppliers/dr-pelo/gallery/wipes-pack.jpg',
    ],
    videos: [
      { src: '/video/dr-pelo/scalp-care-routine.mp4', poster: '/video/dr-pelo/scalp-care-routine.jpg', name: 'Dr.Pelo' },
    ],
    /* Русские названия линеек не совпадают с английскими группами каталога —
       фото линейки задаём явно. */
    lineShots: {
      'Уход за кожей головы и волосами': '/img/suppliers/dr-pelo/gallery/brand-set.jpg',
    },
    catalog: drPeloCatalog as { line: string; items: { name: string; img: string }[] }[],
    certs: ['MFDS functional cosmetic · Scalp Shampoo', 'MFDS functional cosmetic · Scalp Tonic', 'Clinical study · Korea University Ansan Hospital'],
    termsFile: { ru: '/docs/dr-pelo-terms-ru.pdf', en: '/docs/dr-pelo-terms-en.pdf', ko: '/docs/dr-pelo-terms-ko.pdf', zh: '/docs/dr-pelo-terms-zh.pdf', ja: '/docs/dr-pelo-terms-ja.pdf', it: '/docs/dr-pelo-terms-it.pdf', de: '/docs/dr-pelo-terms-de.pdf', fr: '/docs/dr-pelo-terms-fr.pdf', tr: '/docs/dr-pelo-terms-tr.pdf', es: '/docs/dr-pelo-terms-es.pdf', pt: '/docs/dr-pelo-terms-pt.pdf', he: '/docs/dr-pelo-terms-he.pdf', hi: '/docs/dr-pelo-terms-hi.pdf' },
    priceFile: { ru: '/docs/dr-pelo-catalog-ru.pdf', en: '/docs/dr-pelo-catalog-en.pdf', ko: '/docs/dr-pelo-catalog-ko.pdf', zh: '/docs/dr-pelo-catalog-zh.pdf', ja: '/docs/dr-pelo-catalog-ja.pdf', it: '/docs/dr-pelo-catalog-it.pdf', de: '/docs/dr-pelo-catalog-de.pdf', fr: '/docs/dr-pelo-catalog-fr.pdf', tr: '/docs/dr-pelo-catalog-tr.pdf', es: '/docs/dr-pelo-catalog-es.pdf', pt: '/docs/dr-pelo-catalog-pt.pdf', he: '/docs/dr-pelo-catalog-he.pdf', hi: '/docs/dr-pelo-catalog-hi.pdf' },
    presFile: { ru: '/docs/dr-pelo-presentation-ru.pdf', en: '/docs/dr-pelo-presentation-en.pdf', ko: '/docs/dr-pelo-presentation-ko.pdf', zh: '/docs/dr-pelo-presentation-zh.pdf', ja: '/docs/dr-pelo-presentation-ja.pdf', it: '/docs/dr-pelo-presentation-it.pdf', de: '/docs/dr-pelo-presentation-de.pdf', fr: '/docs/dr-pelo-presentation-fr.pdf', tr: '/docs/dr-pelo-presentation-tr.pdf', es: '/docs/dr-pelo-presentation-es.pdf', pt: '/docs/dr-pelo-presentation-pt.pdf', he: '/docs/dr-pelo-presentation-he.pdf', hi: '/docs/dr-pelo-presentation-hi.pdf' },
    i18n: {
      ru: mk(drPeloRu as any), en: mk(drPeloEn as any), ko: mk(drPeloKo as any), zh: mk(drPeloZh as any), ja: mk(drPeloJa as any), it: mk(drPeloIt as any), de: mk(drPeloDe as any), fr: mk(drPeloFr as any), tr: mk(drPeloTr as any), es: mk(drPeloEs as any), pt: mk(drPeloPt as any), he: mk(drPeloHe as any), hi: mk(drPeloHi as any), ar: mk(drPeloAr as any),
    },
  },
  {
    slug: 'arming',
    category: 'cosmetics',
    country: 'kr',
    name: 'Enveco Cosmetic Co., Ltd.',
    brand: 'ARMING',
    status: 'provided',
    legalRole: 'manufacturer',
    brandColors: { deep: '#1F3350', sky: '#B9C8DD', accent: '#2F4F8A', bg: '#F4F7FB' },
    voice: 'clinical',
    /* Письменное согласие 14.09.2026 на отдельный профиль Enveco Cosmetic /
       ARMING. Правки Judy Kim 30.09.2026: новые изображения уходовой линии,
       функциональные свойства по отчётам MFDS, ясные описания. Цены, MOQ и
       прямые контакты не публикуются (provenance:
       AI_COORDINATION/Claude/evidence/judy-2026-11-14/arming-facts.md). */
    gallery: [
      '/img/suppliers/arming/gallery/skincare-essentials.jpg',
      '/img/suppliers/arming/gallery/white-cream.jpg',
      '/img/suppliers/arming/gallery/eye-cream.jpg',
      '/img/suppliers/arming/gallery/watery-cream.jpg',
      '/img/suppliers/arming/gallery/suncream.jpg',
      '/img/suppliers/arming/gallery/ampoule-front-back.jpg',
    ],
    lineShots: {
      'Уход за кожей': '/img/suppliers/arming/gallery/skincare-essentials.jpg',
      'Уход за волосами': '/img/suppliers/arming/products/cashmere-natural-clinic-shampoo.png',
      'OEM / ODM': '/img/suppliers/arming/blog/haircare.jpg',
    },
    catalog: armingCatalog as { line: string; items: { name: string; img: string }[] }[],
    certs: ['MFDS functional cosmetics · 7 skincare and 4 hair care products', 'SPF50+ PA++++ · MFDS'],
    termsFile: { ru: '/docs/arming-terms-ru.pdf', en: '/docs/arming-terms-en.pdf', ko: '/docs/arming-terms-ko.pdf', zh: '/docs/arming-terms-zh.pdf', ja: '/docs/arming-terms-ja.pdf', it: '/docs/arming-terms-it.pdf', de: '/docs/arming-terms-de.pdf', fr: '/docs/arming-terms-fr.pdf', tr: '/docs/arming-terms-tr.pdf', es: '/docs/arming-terms-es.pdf', pt: '/docs/arming-terms-pt.pdf', he: '/docs/arming-terms-he.pdf', hi: '/docs/arming-terms-hi.pdf' },
    priceFile: { ru: '/docs/arming-catalog-ru.pdf', en: '/docs/arming-catalog-en.pdf', ko: '/docs/arming-catalog-ko.pdf', zh: '/docs/arming-catalog-zh.pdf', ja: '/docs/arming-catalog-ja.pdf', it: '/docs/arming-catalog-it.pdf', de: '/docs/arming-catalog-de.pdf', fr: '/docs/arming-catalog-fr.pdf', tr: '/docs/arming-catalog-tr.pdf', es: '/docs/arming-catalog-es.pdf', pt: '/docs/arming-catalog-pt.pdf', he: '/docs/arming-catalog-he.pdf', hi: '/docs/arming-catalog-hi.pdf' },
    presFile: { ru: '/docs/arming-presentation-ru.pdf', en: '/docs/arming-presentation-en.pdf', ko: '/docs/arming-presentation-ko.pdf', zh: '/docs/arming-presentation-zh.pdf', ja: '/docs/arming-presentation-ja.pdf', it: '/docs/arming-presentation-it.pdf', de: '/docs/arming-presentation-de.pdf', fr: '/docs/arming-presentation-fr.pdf', tr: '/docs/arming-presentation-tr.pdf', es: '/docs/arming-presentation-es.pdf', pt: '/docs/arming-presentation-pt.pdf', he: '/docs/arming-presentation-he.pdf', hi: '/docs/arming-presentation-hi.pdf' },
    i18n: {
      ru: mk(armingRu as any), en: mk(armingEn as any), ko: mk(armingKo as any), zh: mk(armingZh as any), ja: mk(armingJa as any), it: mk(armingIt as any), de: mk(armingDe as any), fr: mk(armingFr as any), tr: mk(armingTr as any), es: mk(armingEs as any), pt: mk(armingPt as any), he: mk(armingHe as any), hi: mk(armingHi as any), ar: mk(armingAr as any),
    },
  },
  {
    slug: 'whamisa',
    category: 'cosmetics',
    country: 'kr',
    name: 'ENS Korea Co., Ltd.',
    brand: 'WHAMISA',
    status: 'provided',
    legalRole: 'manufacturer',
    brandColors: { deep: '#2E3A22', sky: '#AFC29B', accent: '#5E7C3D', bg: '#F4F7EE' },
    voice: 'natural',
    /* Подписанное согласие ENS Korea от 21.09.2026 на профиль ENS Korea / WHAMISA
       и товарные страницы. Официальные материалы — источник названий и изображений;
       цены, MOQ, прямые контакты и сертификаты как независимо проверённые публично
       не размещаются. ENS Korea может в любой момент попросить снять публикацию. */
    catalog: whamisaCatalog as { line: string; items: { name: string; img: string }[] }[],
    termsFile: { ru: '/docs/whamisa-terms-ru.pdf', en: '/docs/whamisa-terms-en.pdf', ko: '/docs/whamisa-terms-ko.pdf', zh: '/docs/whamisa-terms-zh.pdf', ja: '/docs/whamisa-terms-ja.pdf', it: '/docs/whamisa-terms-it.pdf', de: '/docs/whamisa-terms-de.pdf', fr: '/docs/whamisa-terms-fr.pdf', tr: '/docs/whamisa-terms-tr.pdf', es: '/docs/whamisa-terms-es.pdf', pt: '/docs/whamisa-terms-pt.pdf' },
    presFile: { ru: '/docs/whamisa-presentation-ru.pdf', en: '/docs/whamisa-presentation-en.pdf', ko: '/docs/whamisa-presentation-ko.pdf', zh: '/docs/whamisa-presentation-zh.pdf', ja: '/docs/whamisa-presentation-ja.pdf', it: '/docs/whamisa-presentation-it.pdf', de: '/docs/whamisa-presentation-de.pdf', fr: '/docs/whamisa-presentation-fr.pdf', tr: '/docs/whamisa-presentation-tr.pdf', es: '/docs/whamisa-presentation-es.pdf', pt: '/docs/whamisa-presentation-pt.pdf' },
    i18n: {
      ru: mk(whamisaRu as any), en: mk(whamisaEn as any), ko: mk(whamisaKo as any), zh: mk(whamisaZh as any), ja: mk(whamisaJa as any), it: mk(whamisaIt as any), de: mk(whamisaDe as any), fr: mk(whamisaFr as any), tr: mk(whamisaTr as any), es: mk(whamisaEs as any), pt: mk(whamisaPt as any), he: mk(whamisaHe as any), hi: mk(whamisaHi as any), ar: mk(whamisaAr as any),
    },
  },
  {
    slug: 'veo-biotech',
    category: 'chemical',
    country: 'cn',
    /* С 08.11.2026 публичное имя было Weiyi Biotech (为邑生物), без города, по
       письму компании (T-20261108-105). 14.11.2026 компания поправила
       английское название на VEO Biotech (为邑生物) — это не ребрендинг, а
       исправление более раннего перевода (sales@helio-bio.com, 07:14 UTC);
       адрес /catalog/veo-biotech и слаг сохранены, юридические названия
       остаются только в facts/внутреннем учёте.
       С 14.11.2026 (письмо sales@helio-bio.com от 09.11.2026) все разделы и PDF
       выровнены по согласованной компанией сводке: юрназвания и города убраны из
       публичного текста, нет HPLC-метки, скин-бустеров/мезотерапии, именных
       сертификатов и рекомбинантного источника; сравнение цены и эндотоксина —
       только как слова компании. 15.11.2026 компания уточнила чистоту до
       99,9% (без above/or higher/≥/HPLC) и добавила английский гид
       pdrn-ingredient-guide; 14.11.2026 передала китайскую техзаметку о
       распределении фрагментов PDRN — опубликована статьёй блога
       veo-pdrn-fragment-distribution с атрибуцией и пометкой «технический
       подход, не результаты испытаний» (T-20261116-002). */
    name: 'VEO Biotech (为邑生物)',
    brand: 'Helio PDRN',
    status: 'provided',
    /* Точные цвета сняты пипеткой с логотипа поставщика
       (_MAIL_CRM/contacts/helio-bio-com/files/image.png): навy «VEO»/«BIOTECH»
       ≈ rgb(5,51,101), бирюзовый треугольник в «V» ≈ rgb(5,165,164).
       sky/bg — светлые разбавления того же бирюзового, не своя гамма
       (T-20261116-012). */
    brandColors: { deep: '#053365', sky: '#76CECD', accent: '#05A5A4', bg: '#EEF9F9' },
    logoUrl: '/img/suppliers/veo-biotech/logo.png',
    logoAlt: 'VEO Biotech',
    voice: 'clinical',
    /* Письменное согласие VEO Biotech от 22.09.2026 на профиль компании и сырья
       Helio PDRN / Sodium DNA. Полный COA публично не размещается — только сводка
       спецификации; цены, способы оплаты и функции как независимо проверённые не
       публикуются. С 16.11.2026 шапка и линейки показывают реальные веб-версии
       фото с официального сайта поставщика (helio-bio.com, снято 16.11.2026,
       надписи с городом/промыслом обрезаны HQ) вместо иллюстрации
       (T-20261116-044); gen-veo-illustration.mjs больше не используется для
       шапки. */
    gallery: [
      '/img/suppliers/veo-biotech/gallery/factory-facade.webp',
      '/img/suppliers/veo-biotech/gallery/salmon-river.webp',
      '/img/suppliers/veo-biotech/gallery/fishery-aerial.webp',
    ],
    catalog: veoBiotechCatalog as { line: string; lineI18n?: Partial<Record<Lang, string>>; items: { name: string; nameI18n?: Partial<Record<Lang, string>>; img?: string; volume?: string; volumeI18n?: Partial<Record<Lang, string>> }[] }[],
    termsFile: { ru: '/docs/veo-biotech-terms-ru.pdf', en: '/docs/veo-biotech-terms-en.pdf', ko: '/docs/veo-biotech-terms-ko.pdf', zh: '/docs/veo-biotech-terms-zh.pdf', ja: '/docs/veo-biotech-terms-ja.pdf', it: '/docs/veo-biotech-terms-it.pdf', de: '/docs/veo-biotech-terms-de.pdf', fr: '/docs/veo-biotech-terms-fr.pdf', tr: '/docs/veo-biotech-terms-tr.pdf', es: '/docs/veo-biotech-terms-es.pdf', pt: '/docs/veo-biotech-terms-pt.pdf', he: '/docs/veo-biotech-terms-he.pdf', hi: '/docs/veo-biotech-terms-hi.pdf' },
    presFile: { ru: '/docs/veo-biotech-presentation-ru.pdf', en: '/docs/veo-biotech-presentation-en.pdf', ko: '/docs/veo-biotech-presentation-ko.pdf', zh: '/docs/veo-biotech-presentation-zh.pdf', ja: '/docs/veo-biotech-presentation-ja.pdf', it: '/docs/veo-biotech-presentation-it.pdf', de: '/docs/veo-biotech-presentation-de.pdf', fr: '/docs/veo-biotech-presentation-fr.pdf', tr: '/docs/veo-biotech-presentation-tr.pdf', es: '/docs/veo-biotech-presentation-es.pdf', pt: '/docs/veo-biotech-presentation-pt.pdf', he: '/docs/veo-biotech-presentation-he.pdf', hi: '/docs/veo-biotech-presentation-hi.pdf' },
    i18n: {
      ru: mk(veoBiotechRu as any), en: mk(veoBiotechEn as any), ko: mk(veoBiotechKo as any), zh: mk(veoBiotechZh as any), ja: mk(veoBiotechJa as any), it: mk(veoBiotechIt as any), de: mk(veoBiotechDe as any), fr: mk(veoBiotechFr as any), tr: mk(veoBiotechTr as any), es: mk(veoBiotechEs as any), pt: mk(veoBiotechPt as any), he: mk(veoBiotechHe as any), hi: mk(veoBiotechHi as any), ar: mk(veoBiotechAr as any),
    },
  },
  {
    slug: 'themaqueen',
    category: 'cosmetics',
    country: 'kr',
    name: 'THEMAQUEEN',
    brand: 'THEMAQUEEN',
    status: 'provided',
    brandColors: { deep: '#20262A', sky: '#CBD5D9', accent: '#7A919B', bg: '#F5F7F7' },
    voice: 'minimal',
    /* Письменное согласие от 16.09.2026 охватывает только корпоративный
       профиль. Поэтому нет product catalog и product-detail routes. Данные о
       собственных формах, корейском производстве и патентах атрибутированы
       официальным сайтам и подлежат проверке под конкретный B2B-проект. */
    termsFile: { ru: '/docs/themaqueen-terms-ru.pdf', en: '/docs/themaqueen-terms-en.pdf', ko: '/docs/themaqueen-terms-ko.pdf', zh: '/docs/themaqueen-terms-zh.pdf', ja: '/docs/themaqueen-terms-ja.pdf', it: '/docs/themaqueen-terms-it.pdf', de: '/docs/themaqueen-terms-de.pdf', fr: '/docs/themaqueen-terms-fr.pdf', tr: '/docs/themaqueen-terms-tr.pdf', es: '/docs/themaqueen-terms-es.pdf', pt: '/docs/themaqueen-terms-pt.pdf' },
    presFile: { ru: '/docs/themaqueen-presentation-ru.pdf', en: '/docs/themaqueen-presentation-en.pdf', ko: '/docs/themaqueen-presentation-ko.pdf', zh: '/docs/themaqueen-presentation-zh.pdf', ja: '/docs/themaqueen-presentation-ja.pdf', it: '/docs/themaqueen-presentation-it.pdf', de: '/docs/themaqueen-presentation-de.pdf', fr: '/docs/themaqueen-presentation-fr.pdf', tr: '/docs/themaqueen-presentation-tr.pdf', es: '/docs/themaqueen-presentation-es.pdf', pt: '/docs/themaqueen-presentation-pt.pdf' },
    i18n: {
      ru: mk(themaqueenRu as any), en: mk(themaqueenEn as any), ko: mk(themaqueenKo as any), zh: mk(themaqueenZh as any), ja: mk(themaqueenJa as any), it: mk(themaqueenIt as any), de: mk(themaqueenDe as any), fr: mk(themaqueenFr as any), tr: mk(themaqueenTr as any), es: mk(themaqueenEs as any), pt: mk(themaqueenPt as any), he: mk(themaqueenHe as any), hi: mk(themaqueenHi as any), ar: mk(themaqueenAr as any),
    },
  },
  {
    slug: 'vegan-nature',
    category: 'cosmetics',
    country: 'kr',
    name: 'Vegan Nature',
    brand: 'Vegan Nature',
    status: 'provided',
    brandColors: { deep: '#33483D', sky: '#7AC7A6', accent: '#E7B84D', bg: '#F3F8F4' },
    voice: 'organic',
    /* Written permission dated 15.09.2026 covers a company profile and product
       pages based on official/company-approved materials. US prices and terms,
       direct contacts, unverified certificates, manufacturing claims and
       anti-hair-loss/growth claims are intentionally excluded. */
    catalog: veganNatureCatalog as { line: string; items: { name: string; img: string }[] }[],
    termsFile: { ru: '/docs/vegan-nature-terms-ru.pdf', en: '/docs/vegan-nature-terms-en.pdf', ko: '/docs/vegan-nature-terms-ko.pdf', zh: '/docs/vegan-nature-terms-zh.pdf', ja: '/docs/vegan-nature-terms-ja.pdf', it: '/docs/vegan-nature-terms-it.pdf', de: '/docs/vegan-nature-terms-de.pdf', fr: '/docs/vegan-nature-terms-fr.pdf', tr: '/docs/vegan-nature-terms-tr.pdf', es: '/docs/vegan-nature-terms-es.pdf', pt: '/docs/vegan-nature-terms-pt.pdf' },
    presFile: { ru: '/docs/vegan-nature-presentation-ru.pdf', en: '/docs/vegan-nature-presentation-en.pdf', ko: '/docs/vegan-nature-presentation-ko.pdf', zh: '/docs/vegan-nature-presentation-zh.pdf', ja: '/docs/vegan-nature-presentation-ja.pdf', it: '/docs/vegan-nature-presentation-it.pdf', de: '/docs/vegan-nature-presentation-de.pdf', fr: '/docs/vegan-nature-presentation-fr.pdf', tr: '/docs/vegan-nature-presentation-tr.pdf', es: '/docs/vegan-nature-presentation-es.pdf', pt: '/docs/vegan-nature-presentation-pt.pdf' },
    i18n: {
      ru: mk(veganNatureRu as any), en: mk(veganNatureEn as any), ko: mk(veganNatureKo as any), zh: mk(veganNatureZh as any), ja: mk(veganNatureJa as any), it: mk(veganNatureIt as any), de: mk(veganNatureDe as any), fr: mk(veganNatureFr as any), tr: mk(veganNatureTr as any), es: mk(veganNatureEs as any), pt: mk(veganNaturePt as any), he: mk(veganNatureHe as any), hi: mk(veganNatureHi as any), ar: mk(veganNatureAr as any),
    },
  },
  {
    slug: 'chaewun',
    category: 'cosmetics',
    country: 'kr',
    name: 'Twelve Global Inc.',
    brand: 'CHAEWUN',
    status: 'provided',
    legalRole: 'owner',
    brandColors: { deep: '#281A18', sky: '#E9B6C7', accent: '#CE6F93', bg: '#FBF5F1' },
    voice: 'soft',
    /* Twelve Global Inc. gave written permission on 16.09.2026 for a company
       and brand profile and product pages based on its official website and
       materials. Retail prices, direct contacts, confidential terms and
       unverified formula/certification/manufacturing claims are excluded. */
    catalog: chaewunCatalog as { line: string; items: { name: string; img: string }[] }[],
    lineShots: {
      'Collagen PDRN Pudding Mist Ampoule': '/img/suppliers/chaewun/products/collagen-pdrn-pudding-mist-ampoule.jpg',
      'Cica Cabbage Pudding Mist Ampoule': '/img/suppliers/chaewun/products/cica-cabbage-pudding-mist-ampoule.jpg',
      'Vitamin Pudding Mist Ampoule': '/img/suppliers/chaewun/products/vitamin-pudding-mist-ampoule.jpg',
      'Hyaluron Pudding Mist Ampoule': '/img/suppliers/chaewun/products/hyaluron-pudding-mist-ampoule.jpg',
    },
    termsFile: { ru: '/docs/chaewun-terms-ru.pdf', en: '/docs/chaewun-terms-en.pdf', ko: '/docs/chaewun-terms-ko.pdf', zh: '/docs/chaewun-terms-zh.pdf', ja: '/docs/chaewun-terms-ja.pdf', it: '/docs/chaewun-terms-it.pdf', de: '/docs/chaewun-terms-de.pdf', fr: '/docs/chaewun-terms-fr.pdf', tr: '/docs/chaewun-terms-tr.pdf', es: '/docs/chaewun-terms-es.pdf', pt: '/docs/chaewun-terms-pt.pdf' },
    presFile: { ru: '/docs/chaewun-presentation-ru.pdf', en: '/docs/chaewun-presentation-en.pdf', ko: '/docs/chaewun-presentation-ko.pdf', zh: '/docs/chaewun-presentation-zh.pdf', ja: '/docs/chaewun-presentation-ja.pdf', it: '/docs/chaewun-presentation-it.pdf', de: '/docs/chaewun-presentation-de.pdf', fr: '/docs/chaewun-presentation-fr.pdf', tr: '/docs/chaewun-presentation-tr.pdf', es: '/docs/chaewun-presentation-es.pdf', pt: '/docs/chaewun-presentation-pt.pdf' },
    i18n: {
      ru: mk(chaewunRu as any), en: mk(chaewunEn as any), ko: mk(chaewunKo as any), zh: mk(chaewunZh as any), ja: mk(chaewunJa as any), it: mk(chaewunIt as any), de: mk(chaewunDe as any), fr: mk(chaewunFr as any), tr: mk(chaewunTr as any), es: mk(chaewunEs as any), pt: mk(chaewunPt as any), he: mk(chaewunHe as any), hi: mk(chaewunHi as any), ar: mk(chaewunAr as any),
    },
  },
  {
    slug: 'acfit',
    category: 'cosmetics',
    country: 'kr',
    name: 'ACFIT',
    brand: 'ACFIT · V-SANG BETA-G',
    status: 'provided',
    /* Нет заявления о собственном производстве в материалах компании —
       консервативно owner. */
    legalRole: 'owner',
    brandColors: { deep: '#1C3F60', sky: '#8FB7D6', accent: '#275F92', bg: '#F1F6FA' },
    voice: 'clinical',
    /* T-20261026-041, Human-gate Антона в чате HQ 26.10.2026 («Сделай сам без
       меня. Я разрешаю») снял ограничения T-20261021-029 и разрешил полную
       сборку и выкат на боевой. Источники: REPORT_01_acfit.md (25.10.2026),
       письмо 1a0cc4403cb447c8 (23.09.2026, вложения — лого AI/PDF и
       "2.AC FIT Signature Collection.xlsx", 14 SKU с объёмами, Signature Code,
       статусом CPNP/SCPN/MoCRA и корейским РРЦ), письмо 1a0cc4bf... (19 PNG
       товаров) и презентация "(salon) ACFIT introduction ENG.pdf" (территории
       — стр. 21). Письменное согласие на профиль компании/бренда и товарные
       страницы — 14.09.2026 (мейл 1a09ee3e09d62262).
       31.10.2026: фото Lacto Care Cream 150 мл нашлось — это был неоткрытый
       файл `KakaoTalk_20260507_181909908.png` на диске Антона (белый, а не
       nukki-фон; вырезан и обработан под стиль остальных). Теперь включено:
       лого, фото 14 из 14 SKU, каталог, статус сертификации CPNP/SCPN/MoCRA
       (у Lacto Sun Cream — в процессе), эксклюзивные рынки и дистрибьюторы.
       По-прежнему не публикуется (R-022 и факт отсутствия данных, не запрет
       поставщика): экспортная цена FOB — только «по запросу», получен лишь
       внутрикорейский РРЦ в вонах из xlsx с пометкой «ограничено для внешнего
       распространения» — публикуем сам факт и описания товаров, но не цену
       как экспортную и не прикладываем сам файл; MOQ, сроки производства,
       условия оплаты, полный INCI, юрлицо и год основания бренда не получены;
       подтверждения формулировки «для чувствительной кожи» от компании не
       было (запрашивали дважды, повторно не спрашиваем). Прайс с цифрами не
       собираем; вместо него — price-free каталог (как у KOY/Cheon365): 3 PDF
       на 11 языков — презентация, безценовой каталог, условия (T-20261031-018). */
    certs: ['CPNP', 'SCPN', 'MoCRA'],
    /* The ru line names are the lookup key (lineShot() always reads the Russian
       source array by index), the catalog group names are English — they never
       match on text, so each line needs an explicit photo. */
    lineShots: {
      'Очищение и тонизирование': '/img/suppliers/acfit/cutout/acfit-v-sang-beta-g-secure-cleansing-200ml.webp',
      'Гели и кремы': '/img/suppliers/acfit/cutout/acfit-v-sang-cream.webp',
      'Бустер, ампула и масло': '/img/suppliers/acfit/cutout/acfit-v-sang-beta-g-infusing-skin-booster-100ml.webp',
      'Маски': '/img/suppliers/acfit/cutout/acfit-v-sang-pack-10ea.webp',
      'Только для профессионалов': '/img/suppliers/acfit/cutout/acfit-v-sang-beta-g-secure-solution-5ml-x5.webp',
      'Защита от солнца': '/img/suppliers/acfit/cutout/acfit-beta-g-lacto-sun-cream-50ml.webp',
    },
    /* Six supplied product photographs, selected from the 19 ACFIT PNG files.
       This is intentionally a quiet evidence gallery: real product shots, no
       decorative stock imagery and no claims beyond the supplied materials. */
    gallery: [
      '/img/suppliers/acfit/products/acfit-v-sang-beta-g-secure-toner.png',
      '/img/suppliers/acfit/products/acfit-v-sang-gel.png',
      '/img/suppliers/acfit/products/acfit-v-sang-cream.png',
      '/img/suppliers/acfit/products/acfit-v-sang-beta-g-infusing-skin-booster-100ml.png',
      '/img/suppliers/acfit/products/acfit-v-sang-pack-10ea.png',
      '/img/suppliers/acfit/products/acfit-v-sang-clay-beta-g-immuca-180ml.png',
    ],
    catalog: acfitCatalog as { line: string; lineI18n?: Partial<Record<Lang, string>>; items: { name: string; img?: string; volume?: string; volumeI18n?: Partial<Record<Lang, string>>; certs?: string[]; actives?: string[] }[] }[],
    termsFile: {
      ru: '/docs/acfit-terms-ru.pdf', en: '/docs/acfit-terms-en.pdf', ko: '/docs/acfit-terms-ko.pdf',
      zh: '/docs/acfit-terms-zh.pdf', ja: '/docs/acfit-terms-ja.pdf', it: '/docs/acfit-terms-it.pdf',
      de: '/docs/acfit-terms-de.pdf', fr: '/docs/acfit-terms-fr.pdf', tr: '/docs/acfit-terms-tr.pdf',
      es: '/docs/acfit-terms-es.pdf', pt: '/docs/acfit-terms-pt.pdf',
    },
    /* The public catalogue is price-free: presFile already carries the brand story,
       this is the flat price-free product table (same pattern as KOY/Cheon365). */
    priceFile: {
      ru: '/docs/acfit-catalog-ru.pdf', en: '/docs/acfit-catalog-en.pdf', ko: '/docs/acfit-catalog-ko.pdf',
      zh: '/docs/acfit-catalog-zh.pdf', ja: '/docs/acfit-catalog-ja.pdf', it: '/docs/acfit-catalog-it.pdf',
      de: '/docs/acfit-catalog-de.pdf', fr: '/docs/acfit-catalog-fr.pdf', tr: '/docs/acfit-catalog-tr.pdf',
      es: '/docs/acfit-catalog-es.pdf', pt: '/docs/acfit-catalog-pt.pdf',
    },
    presFile: {
      ru: '/docs/acfit-presentation-ru.pdf', en: '/docs/acfit-presentation-en.pdf', ko: '/docs/acfit-presentation-ko.pdf',
      zh: '/docs/acfit-presentation-zh.pdf', ja: '/docs/acfit-presentation-ja.pdf', it: '/docs/acfit-presentation-it.pdf',
      de: '/docs/acfit-presentation-de.pdf', fr: '/docs/acfit-presentation-fr.pdf', tr: '/docs/acfit-presentation-tr.pdf',
      es: '/docs/acfit-presentation-es.pdf', pt: '/docs/acfit-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(acfitRu as any), en: mk(acfitEn as any), ko: mk(acfitKo as any), zh: mk(acfitZh as any), ja: mk(acfitJa as any), it: mk(acfitIt as any), de: mk(acfitDe as any), fr: mk(acfitFr as any), tr: mk(acfitTr as any), es: mk(acfitEs as any), pt: mk(acfitPt as any), he: mk(acfitHe as any), hi: mk(acfitHi as any), ar: mk(acfitAr as any),
    },
  },
  {
    slug: 'du-cosmetic',
    category: 'cosmetics',
    country: 'kr',
    name: 'DU Cosmetic Co., Ltd.',
    brand: 'DU Cosmetic',
    status: 'provided',
    /* descriptor/about[0]: "корейский производитель декоративной косметики
       для массового рынка" — прямое заявление. */
    legalRole: 'manufacturer',
    brandColors: { deep: '#2A1E1F', sky: '#E2B5AE', accent: '#B5605A', bg: '#FAF4F2' },
    voice: 'playful',
    /* DU Cosmetic gave written permission on 07.10.2026 for a company/brand
       profile and product pages based on the official materials it provided.
       Source-to-claim: AI_COORDINATION/Claude/evidence/T-20261015-015/06_DU_COSMETIC.md.
       FOB price, MOQ, retail price target, the unconfirmed "first in Korea"
       claim and certificates are intentionally excluded (09.10.2026 we promised
       in writing not to publish prices or closed terms). No product catalog:
       per-SKU specifications have not been received yet. */
    gallery: ['/img/suppliers/du-cosmetic/gallery/line.jpg'],
    i18n: {
      ru: mk(duCosmeticRu as any), en: mk(duCosmeticEn as any), ko: mk(duCosmeticKo as any), zh: mk(duCosmeticZh as any), ja: mk(duCosmeticJa as any), it: mk(duCosmeticIt as any), de: mk(duCosmeticDe as any), fr: mk(duCosmeticFr as any), tr: mk(duCosmeticTr as any), es: mk(duCosmeticEs as any), pt: mk(duCosmeticPt as any), he: mk(duCosmeticHe as any), hi: mk(duCosmeticHi as any), ar: mk(duCosmeticAr as any),
    },
  },
  {
    slug: 'ooznary',
    category: 'cosmetics',
    country: 'kr',
    name: 'DOTS CORPORATION',
    brand: 'Ooznary',
    status: 'provided',
    legalRole: 'owner',
    brandColors: { deep: '#1F2019', sky: '#DDE3B4', accent: '#7C8A3E', bg: '#F7F7EE' },
    voice: 'minimal',
    /* DOTS CORPORATION gave written, non-exclusive permission on 14.10.2026
       for a company profile and Ooznary product pages based on its official
       website and the materials it provided or approved.
       Source-to-claim: AI_COORDINATION/Claude/evidence/T-20261015-015/07_OOZNARY.md.
       Prices, MOQ, certificates, K-FDA functional claims, clinical figures and
       contacts are intentionally excluded. Japan, Vietnam and China are not
       offered as destinations (exclusive distributors); CIS only by agreement. */
    gallery: [
      '/img/suppliers/ooznary/gallery/lineup.jpg',
      '/img/suppliers/ooznary/gallery/vita3-serum.jpg',
      '/img/suppliers/ooznary/gallery/jet-blue-cream.jpg',
      '/img/suppliers/ooznary/gallery/rest-and-the-sun.jpg',
      '/img/suppliers/ooznary/gallery/micro-oil-blender.jpg',
      '/img/suppliers/ooznary/gallery/retinol-micro-oil-blender.jpg',
      '/img/suppliers/ooznary/gallery/vita3-sheet-mask.jpg',
      '/img/suppliers/ooznary/gallery/azelaic-cica-mask.jpg',
    ],
    logoUrl: '/img/suppliers/ooznary/brand/logo.png',
    /* "Тканевые маски" (Sheet masks) has no catalog group of its own — its masks
       are nested as items inside the Vita3 and Micro Oil Blender 37 groups — so
       lineShot() found no photo and the line card fell back to the "SM" drawn
       mark. VITA3 Sheet Mask is already an official DOTS/Ooznary packshot
       (sku-11.jpg, from "Ooznary Product Images.zip") used elsewhere on this
       same profile; reuse it here instead of adding a duplicate asset. Vita3
       and Micro Oil Blender 37 already resolve to real catalog photos
       (sku-1.jpg, sku-8.jpg) and need no override. */
    lineShots: { 'Тканевые маски': '/img/suppliers/ooznary/products/sku-11.jpg' },
    catalog: ooznaryCatalog as { line: string; items: { name: string; img?: string; volume?: string; actives?: string[] }[] }[],
    /* Eleven localised, price-free terms, catalog and presentation PDFs. */
    termsFile: { ru: '/docs/ooznary-terms-ru.pdf', en: '/docs/ooznary-terms-en.pdf', ko: '/docs/ooznary-terms-ko.pdf', zh: '/docs/ooznary-terms-zh.pdf', ja: '/docs/ooznary-terms-ja.pdf', it: '/docs/ooznary-terms-it.pdf', de: '/docs/ooznary-terms-de.pdf', fr: '/docs/ooznary-terms-fr.pdf', tr: '/docs/ooznary-terms-tr.pdf', es: '/docs/ooznary-terms-es.pdf', pt: '/docs/ooznary-terms-pt.pdf', he: '/docs/ooznary-terms-he.pdf', hi: '/docs/ooznary-terms-hi.pdf' },
    presFile: { ru: '/docs/ooznary-presentation-ru.pdf', en: '/docs/ooznary-presentation-en.pdf', ko: '/docs/ooznary-presentation-ko.pdf', zh: '/docs/ooznary-presentation-zh.pdf', ja: '/docs/ooznary-presentation-ja.pdf', it: '/docs/ooznary-presentation-it.pdf', de: '/docs/ooznary-presentation-de.pdf', fr: '/docs/ooznary-presentation-fr.pdf', tr: '/docs/ooznary-presentation-tr.pdf', es: '/docs/ooznary-presentation-es.pdf', pt: '/docs/ooznary-presentation-pt.pdf', he: '/docs/ooznary-presentation-he.pdf', hi: '/docs/ooznary-presentation-hi.pdf' },
    priceFile: { ru: '/docs/ooznary-catalog-ru.pdf', en: '/docs/ooznary-catalog-en.pdf', ko: '/docs/ooznary-catalog-ko.pdf', zh: '/docs/ooznary-catalog-zh.pdf', ja: '/docs/ooznary-catalog-ja.pdf', it: '/docs/ooznary-catalog-it.pdf', de: '/docs/ooznary-catalog-de.pdf', fr: '/docs/ooznary-catalog-fr.pdf', tr: '/docs/ooznary-catalog-tr.pdf', es: '/docs/ooznary-catalog-es.pdf', pt: '/docs/ooznary-catalog-pt.pdf', he: '/docs/ooznary-catalog-he.pdf', hi: '/docs/ooznary-catalog-hi.pdf' },
    i18n: {
      ru: mk(ooznaryRu as any), en: mk(ooznaryEn as any), ko: mk(ooznaryKo as any), zh: mk(ooznaryZh as any), ja: mk(ooznaryJa as any), it: mk(ooznaryIt as any), de: mk(ooznaryDe as any), fr: mk(ooznaryFr as any), tr: mk(ooznaryTr as any), es: mk(ooznaryEs as any), pt: mk(ooznaryPt as any), he: mk(ooznaryHe as any), hi: mk(ooznaryHi as any), ar: mk(ooznaryAr as any),
    },
  },
  {
    slug: 'hiyo',
    category: 'cosmetics',
    countryUnconfirmed: true,
    name: 'HIYO',
    brand: 'HIYO',
    status: 'provided',
    brandColors: { deep: '#22262B', sky: '#E3E6EA', accent: '#6B7480', bg: '#F6F7F8' },
    voice: 'minimal',
    /* Indirect consent only: on 14.09.2026 HIYO answered that it reviewed the
       profile proposal positively and asked for our question/material list.
       No materials and no permission to use, translate or publish materials
       were received, so the page carries only neutral facts from that thread:
       the brand name, the InterCHARM Korea 2026 meeting and the company's
       interest in Latin America and North America. The country is not stated
       by any local source about HIYO (the trade fair and the language of the
       thread do not prove it), so it is left unknown. Product range, category
       claims (scalp/hair care was our wording, not confirmed), images, prices,
       MOQ, certificates and contacts are intentionally absent.
       Source-to-claim: AI_COORDINATION/Claude/evidence/T-20261015-015/09_HIYO.md. */
    i18n: {
      ru: mk(hiyoRu as any), en: mk(hiyoEn as any), ko: mk(hiyoKo as any), zh: mk(hiyoZh as any), ja: mk(hiyoJa as any), it: mk(hiyoIt as any), de: mk(hiyoDe as any), fr: mk(hiyoFr as any), tr: mk(hiyoTr as any), es: mk(hiyoEs as any), pt: mk(hiyoPt as any), he: mk(hiyoHe as any), hi: mk(hiyoHi as any), ar: mk(hiyoAr as any),
    },
  },
  {
    slug: 'dachen',
    category: 'industrial',
    country: 'cn',
    name: 'Guangzhou Dachen Intelligent Equipment Co., Ltd.',
    brand: 'Dachen',
    status: 'provided',
    brandColors: { deep: '#1F2A33', sky: '#E2E7EB', accent: '#5E6F7C', bg: '#F5F7F8' },
    voice: 'minimal',
    /* Interest only: on 16.09.2026 the business director answered our profile
       proposal with "Yes, we are interested". No materials and no rights to
       materials, so the page carries only the legal name and city/province from
       the company's own e-mail signature. Line of business, product range,
       images, prices, MOQ, certificates and contacts are intentionally absent;
       category 'industrial' follows the legal name ("Intelligent Equipment").
       Source-to-claim: AI_COORDINATION/Claude/evidence/T-20261015-015/10_DACHEN.md. */
    i18n: {
      ru: mk(dachenRu as any), en: mk(dachenEn as any), ko: mk(dachenKo as any), zh: mk(dachenZh as any), ja: mk(dachenJa as any), it: mk(dachenIt as any), de: mk(dachenDe as any), fr: mk(dachenFr as any), tr: mk(dachenTr as any), es: mk(dachenEs as any), pt: mk(dachenPt as any), he: mk(dachenHe as any), hi: mk(dachenHi as any), ar: mk(dachenAr as any),
    },
  },
  {
    slug: 'toptrend',
    category: 'adjacent',
    countryUnconfirmed: true,
    name: 'Toptrend Packaging',
    brand: 'Toptrend',
    status: 'provided',
    brandColors: { deep: '#1F2A33', sky: '#E2E7EB', accent: '#5E6F7C', bg: '#F5F7F8' },
    voice: 'minimal',
    /* Interest only: on 21.09.2026 the VP of Global Sales answered our profile
       proposal with "we are interesting for your platform" and asked which
       materials are needed. No materials and no rights to materials, so the page
       carries only the name (company domain toptrend-pac.com). The country is
       not stated: the only hint is the +86 code in the signature, and a phone
       code does not establish where the company is (review T-20261021-047).
       Foam pumps, capacity, ISO/FDA/REACH/BRCS/SMETA and the Zhongshan legal
       name come from our own letter / the fair catalogue, not from the company,
       and are intentionally absent; so are images, prices, MOQ and contacts.
       Source-to-claim: AI_COORDINATION/Claude/evidence/T-20261015-015/11_TOPTREND.md. */
    i18n: {
      ru: mk(toptrendRu as any), en: mk(toptrendEn as any), ko: mk(toptrendKo as any), zh: mk(toptrendZh as any), ja: mk(toptrendJa as any), it: mk(toptrendIt as any), de: mk(toptrendDe as any), fr: mk(toptrendFr as any), tr: mk(toptrendTr as any), es: mk(toptrendEs as any), pt: mk(toptrendPt as any), he: mk(toptrendHe as any), hi: mk(toptrendHi as any), ar: mk(toptrendAr as any),
    },
  },
  {
    slug: 'moz-science',
    category: 'medical',
    country: 'kr',
    name: 'Moz Science Co., Ltd.',
    brand: 'Moz Science (모즈사이언스)',
    status: 'provided',
    brandColors: { deep: '#1C2B3A', sky: '#4F6E8C', accent: '#4F6E8C', bg: '#F4F7FA' },
    voice: 'minimal',
    logoUrl: '/img/suppliers/moz-science/logo.png',
    logoAlt: 'Moz Science',
    /* Consent and supplier presentation: 24.11.2026, messages
       1a20b54a6306d5be / 1a20badf8f54b4d6 in the local mail archive.
       Labconco authorised distributor status remains explicitly attributed.
       Only company information, broad equipment categories, domestic services
       and the supplier logo are used. No Aleris/Logic product materials,
       product pages, prices, MOQ, lead times or personal contacts. */
    i18n: {
      ru: mk(mozScienceRu as any), en: mk(mozScienceEn as any), ko: mk(mozScienceKo as any), zh: mk(mozScienceZh as any), ja: mk(mozScienceJa as any), it: mk(mozScienceIt as any), de: mk(mozScienceDe as any), fr: mk(mozScienceFr as any), tr: mk(mozScienceTr as any), es: mk(mozScienceEs as any), pt: mk(mozSciencePt as any), he: mk(mozScienceHe as any), hi: mk(mozScienceHi as any), ar: mk(mozScienceAr as any),
    },
  },
  {
    slug: 'agingtarget',
    category: 'medical',
    country: 'kr',
    name: 'AgingTarget Inc.',
    brand: 'AgingTarget (에이징타겟)',
    status: 'provided',
    brandColors: { deep: '#173847', sky: '#8CB5C4', accent: '#C58B49', bg: '#F2F6F5' },
    voice: 'clinical',
    termsFile: { ru: '/docs/agingtarget-terms-ru.pdf', en: '/docs/agingtarget-terms-en.pdf', ko: '/docs/agingtarget-terms-ko.pdf', zh: '/docs/agingtarget-terms-zh.pdf', ja: '/docs/agingtarget-terms-ja.pdf', it: '/docs/agingtarget-terms-it.pdf', de: '/docs/agingtarget-terms-de.pdf', fr: '/docs/agingtarget-terms-fr.pdf', tr: '/docs/agingtarget-terms-tr.pdf', es: '/docs/agingtarget-terms-es.pdf', pt: '/docs/agingtarget-terms-pt.pdf' },
    /* Program catalogue: the established priceFile UI renders this price-free PDF. */
    priceFile: { ru: '/docs/agingtarget-catalog-ru.pdf', en: '/docs/agingtarget-catalog-en.pdf', ko: '/docs/agingtarget-catalog-ko.pdf', zh: '/docs/agingtarget-catalog-zh.pdf', ja: '/docs/agingtarget-catalog-ja.pdf', it: '/docs/agingtarget-catalog-it.pdf', de: '/docs/agingtarget-catalog-de.pdf', fr: '/docs/agingtarget-catalog-fr.pdf', tr: '/docs/agingtarget-catalog-tr.pdf', es: '/docs/agingtarget-catalog-es.pdf', pt: '/docs/agingtarget-catalog-pt.pdf' },
    presFile: { ru: '/docs/agingtarget-presentation-ru.pdf', en: '/docs/agingtarget-presentation-en.pdf', ko: '/docs/agingtarget-presentation-ko.pdf', zh: '/docs/agingtarget-presentation-zh.pdf', ja: '/docs/agingtarget-presentation-ja.pdf', it: '/docs/agingtarget-presentation-it.pdf', de: '/docs/agingtarget-presentation-de.pdf', fr: '/docs/agingtarget-presentation-fr.pdf', tr: '/docs/agingtarget-presentation-tr.pdf', es: '/docs/agingtarget-presentation-es.pdf', pt: '/docs/agingtarget-presentation-pt.pdf' },
    logoUrl: '/img/suppliers/agingtarget/logo.jpg',
    /* Deck pages 20, 21 and 24 are deliberately absent: they are excluded by
       the supplier's reduced-material approval. All remaining images below
       are direct, web-optimised renders of approved IR-deck pages. */
    gallery: [
      '/img/suppliers/agingtarget/gallery/ir-2.jpg',
      '/img/suppliers/agingtarget/gallery/ir-3.jpg',
      '/img/suppliers/agingtarget/gallery/ir-4.jpg',
      '/img/suppliers/agingtarget/gallery/ir-5.jpg',
      '/img/suppliers/agingtarget/gallery/ir-10.jpg',
      '/img/suppliers/agingtarget/gallery/ir-11.jpg',
      '/img/suppliers/agingtarget/gallery/ir-12.jpg',
      '/img/suppliers/agingtarget/gallery/ir-17.jpg',
    ],
    /* T-20261016-084 (30.10.2026): the 11 machine locales below now carry their
       own faithful translation of the ru/en text — same facts, same hedges
       ("according to the company", no efficacy claims, no drug-name
       chemistry), no invented medical claims. Independent review by the
       card's reviewer agent covers medical-term accuracy per the concern
       this comment used to flag. */
    i18n: {
      ru: agingTargetRu,
      en: agingTargetEn,
      ko: mk(agingTargetKo as any), zh: mk(agingTargetZh as any), ja: mk(agingTargetJa as any), it: mk(agingTargetIt as any),
      de: mk(agingTargetDe as any), fr: mk(agingTargetFr as any), tr: mk(agingTargetTr as any), es: mk(agingTargetEs as any),
      pt: mk(agingTargetPt as any), he: mk(agingTargetHe as any), hi: mk(agingTargetHi as any), ar: mk(agingTargetAr as any),
    },
  },
  {
    slug: 'plk-lift',
    category: 'industrial',
    country: 'cn',
    name: 'Jinan PLK Machinery Co., Ltd.',
    brand: 'PLK Lift',
    status: 'provided',
    /* Зелёный — по оформлению их сайта plklift.com. */
    brandColors: { deep: '#1F3B2C', sky: '#7FB58F', accent: '#2E8B57', bg: '#F1F6F2' },
    voice: 'clinical',
    /* Письменное разрешение от 17.09.2026 (письмо 1a0ad7fa1c5d808c) — использовать,
       переводить и публиковать материалы компании и продукции с официального сайта
       plklift.com. Текст профиля — только по снимку сайта от 21.10.2026 (T-20261021-031).
       Каталог и паспорт GTBZ-22J получены 28.10.2026: использованы только
       подтверждённые ими позиции, фотографии и сертификаты. Цены и MOQ не публикуются. */
    gallery: [
      '/img/suppliers/plk-lift/catalog/hero.jpg',
      '/img/suppliers/plk-lift/catalog/lift-table.jpg',
      '/img/suppliers/plk-lift/catalog/crawler-crane.jpg',
      '/img/suppliers/plk-lift/catalog/towable-boom.jpg',
      '/img/suppliers/plk-lift/catalog/scissor-lift.jpg',
      '/img/suppliers/plk-lift/catalog/vacuum-lifter.jpg',
      '/img/suppliers/plk-lift/catalog/suction-cups.jpg',
      '/img/suppliers/plk-lift/catalog/suction-cups-mobile.jpg',
    ],
    /* The five editorial lines combine catalog groups under customer-facing
       names, so map each one to an already verified product crop explicitly. */
    lineShots: {
      'Паучьи краны': '/img/suppliers/plk-lift/catalog/crawler-crane.jpg',
      'Коленчатые и телескопические подъёмники': '/img/suppliers/plk-lift/catalog/hero.jpg',
      'Ножничные платформы': '/img/suppliers/plk-lift/catalog/scissor-lift.jpg',
      'Вакуумные захваты': '/img/suppliers/plk-lift/catalog/vacuum-lifter.jpg',
      'Другое подъёмное и погрузочное оборудование': '/img/suppliers/plk-lift/catalog/lift-table.jpg',
    },
    catalog: plkLiftCatalog as { line: string; lineI18n?: Partial<Record<Lang, string>>; items: { name: string; img?: string; volume?: string; volumeI18n?: Partial<Record<Lang, string>>; certs?: string[]; actives?: string[] }[] }[],
    certs: ['CE PD/0553/2024 (EN 1570-2)', 'ISO 9001:2015 No. 99225Q00497R0S (equipment sales)'],
    /* All three documents are price-free: terms, catalog and presentation. */
    termsFile: { ru: '/docs/plk-lift-terms-ru.pdf', en: '/docs/plk-lift-terms-en.pdf', ko: '/docs/plk-lift-terms-ko.pdf', zh: '/docs/plk-lift-terms-zh.pdf', ja: '/docs/plk-lift-terms-ja.pdf', it: '/docs/plk-lift-terms-it.pdf', de: '/docs/plk-lift-terms-de.pdf', fr: '/docs/plk-lift-terms-fr.pdf', tr: '/docs/plk-lift-terms-tr.pdf', es: '/docs/plk-lift-terms-es.pdf', pt: '/docs/plk-lift-terms-pt.pdf' },
    /* The established priceFile slot renders a catalogue here; no prices or MOQ. */
    priceFile: { ru: '/docs/plk-lift-catalog-ru.pdf', en: '/docs/plk-lift-catalog-en.pdf', ko: '/docs/plk-lift-catalog-ko.pdf', zh: '/docs/plk-lift-catalog-zh.pdf', ja: '/docs/plk-lift-catalog-ja.pdf', it: '/docs/plk-lift-catalog-it.pdf', de: '/docs/plk-lift-catalog-de.pdf', fr: '/docs/plk-lift-catalog-fr.pdf', tr: '/docs/plk-lift-catalog-tr.pdf', es: '/docs/plk-lift-catalog-es.pdf', pt: '/docs/plk-lift-catalog-pt.pdf' },
    presFile: { ru: '/docs/plk-lift-presentation-ru.pdf', en: '/docs/plk-lift-presentation-en.pdf', ko: '/docs/plk-lift-presentation-ko.pdf', zh: '/docs/plk-lift-presentation-zh.pdf', ja: '/docs/plk-lift-presentation-ja.pdf', it: '/docs/plk-lift-presentation-it.pdf', de: '/docs/plk-lift-presentation-de.pdf', fr: '/docs/plk-lift-presentation-fr.pdf', tr: '/docs/plk-lift-presentation-tr.pdf', es: '/docs/plk-lift-presentation-es.pdf', pt: '/docs/plk-lift-presentation-pt.pdf' },
    i18n: {
      ru: confirmedPlk(plkLiftRu as any), en: confirmedPlk(plkLiftEn as any), ko: confirmedPlk(plkLiftKo as any), zh: confirmedPlk(plkLiftZh as any), ja: confirmedPlk(plkLiftJa as any), it: confirmedPlk(plkLiftIt as any), de: confirmedPlk(plkLiftDe as any), fr: confirmedPlk(plkLiftFr as any), tr: confirmedPlk(plkLiftTr as any), es: confirmedPlk(plkLiftEs as any), pt: confirmedPlk(plkLiftPt as any), he: confirmedPlk(plkLiftHe as any), hi: confirmedPlk(plkLiftHi as any), ar: confirmedPlk(plkLiftAr as any),
    },
  },
  {
    slug: 'oavo',
    category: 'cosmetics',
    country: 'kr',
    name: 'Channel Swan Co., Ltd.',
    brand: 'OAVO',
    status: 'provided',
    legalRole: 'owner',
    /* Тёплый беж и графит — по оформлению их сайта oavo.global. */
    brandColors: { deep: '#2A2723', sky: '#D9D2C3', accent: '#9C7A4E', bg: '#F5F3EE' },
    voice: 'minimal',
    /* Письменное согласие от 18.09.2026 (письмо 1a0b2a6b2a2dc7eb, Channel Swan Co., Ltd.)
       на профиль компании и бренда по официальному сайту и официальным материалам.
       Материалов компания пока не прислала: текст — только по снимку oavo.global
       от 22.10.2026 (T-20261021-033). Компания просила показать черновик; страница
       не называется согласованной с компанией. Число стран экспорта, «первое
       применение» экстракта, имя основательницы, цены, объёмы, сертификаты,
       контакты и фото не публикуются; карточка показывает монограмму. */
    i18n: {
      ru: mk(oavoRu as any), en: mk(oavoEn as any), ko: mk(oavoKo as any), zh: mk(oavoZh as any), ja: mk(oavoJa as any), it: mk(oavoIt as any), de: mk(oavoDe as any), fr: mk(oavoFr as any), tr: mk(oavoTr as any), es: mk(oavoEs as any), pt: mk(oavoPt as any), he: mk(oavoHe as any), hi: mk(oavoHi as any), ar: mk(oavoAr as any),
    },
  },
  {
    slug: 'aromaflavum',
    category: 'cosmetics',
    country: 'kr',
    name: 'A’ROMAFLAVUM Co., Ltd.',
    brand: 'A’ROMAFLAVUM',
    status: 'provided',
    /* about[0]: "работает как OEM/ODM-производитель на базе собственного
       производства отдушек" — прямое заявление. */
    legalRole: 'manufacturer',
    /* Тёмно-синий и бирюзово-синий — по оформлению их сайта aromaflavum.com. */
    brandColors: { deep: '#0A255B', sky: '#BFD6E6', accent: '#076AA3', bg: '#F2F6FA' },
    voice: 'minimal',
    /* Письменное согласие от 21.09.2026 (письмо 1a0c148cf0a3343c, A’ROMAFLAVUM Co., Ltd.)
       на профиль компании и страницы сырья по официальному сайту и официальным
       материалам, без платы для компании. Материалов компания пока не прислала:
       текст — только по снимку aromaflavum.com от 22.10.2026 (T-20261021-035).
       Страница не называется согласованной с компанией. «No.1» и превосходные
       степени, ISO и прочие сертификаты, патенты, тоннаж выпуска, объём
       резервуаров, «лучшая цена», имя руководителя, контакты, адреса и фото
       не публикуются; карточка показывает монограмму. */
    i18n: {
      ru: mk(aromaflavumRu as any), en: mk(aromaflavumEn as any), ko: mk(aromaflavumKo as any), zh: mk(aromaflavumZh as any), ja: mk(aromaflavumJa as any), it: mk(aromaflavumIt as any), de: mk(aromaflavumDe as any), fr: mk(aromaflavumFr as any), tr: mk(aromaflavumTr as any), es: mk(aromaflavumEs as any), pt: mk(aromaflavumPt as any), he: mk(aromaflavumHe as any), hi: mk(aromaflavumHi as any), ar: mk(aromaflavumAr as any),
    },
  },
  {
    slug: 'koy',
    category: 'cosmetics',
    country: 'kr',
    name: 'Brandholder Inc.',
    brand: 'KOY',
    status: 'provided',
    legalRole: 'owner',
    /* Тёплый серо-коричневый — по оформлению их сайта koybeauty.kr. */
    brandColors: { deep: '#3B3330', sky: '#E4DCD6', accent: '#8D7D75', bg: '#F7F4F1' },
    voice: 'minimal',
    /* Письменное согласие Brandholder от 06.10.2026 (письмо irina-1a10f3abffe7a71f)
       на использование, перевод и публикацию сведений о компании и бренде из
       официальных каналов для профиля бренда и страниц продуктов. Текст — по
       снимку koybeauty.kr / koybeauty.com от 22.10.2026 и каталогу бренда 2026
       (T-20261021-037). Мы обещали компании черновик до публикации (09.10):
       страница не называется согласованной с компанией. Цены, MOQ, прайс-лист,
       показатели продаж, клинические и дерматологические испытания, патенты,
       проценты ингредиентов, рейтинги «No.1», имена людей, контакты и адреса
       не публикуются. Публикация 49 packshot-ов и каталога разрешена Антоном
       31.10.2026; цены и MOQ по-прежнему не публикуются. */
    logoUrl: '/img/suppliers/koy/brand/logo.png',
    /* A compact cross-section of the supplied packshots.  The full 49-SKU
       catalogue remains below; this gallery gives the profile a visual read
       before the visitor reaches the product grid. */
    gallery: [
      '/img/suppliers/koy/products/solid-volume-ampoule-mask.png',
      '/img/suppliers/koy/products/jewel-massage-ball.png',
      '/img/suppliers/koy/products/flow-lifting-eye-serum.png',
      '/img/suppliers/koy/products/flow-cell-code-cryo-cream.png',
      '/img/suppliers/koy/products/flow-soft-cotton-peel-pad.png',
      '/img/suppliers/koy/products/flow-intensive-rich-ampoule.png',
      '/img/suppliers/koy/products/bloom-glow-radiance-cream.png',
      '/img/suppliers/koy/products/solid-platinum-nmn-youth-renewal-cream.png',
    ],
    catalog: koyCatalog,
    termsFile: { ru: '/docs/koy-terms-ru.pdf', en: '/docs/koy-terms-en.pdf', ko: '/docs/koy-terms-ko.pdf', zh: '/docs/koy-terms-zh.pdf', ja: '/docs/koy-terms-ja.pdf', it: '/docs/koy-terms-it.pdf', de: '/docs/koy-terms-de.pdf', fr: '/docs/koy-terms-fr.pdf', tr: '/docs/koy-terms-tr.pdf', es: '/docs/koy-terms-es.pdf', pt: '/docs/koy-terms-pt.pdf' },
    /* The public catalogue is price-free by the exact 31.10 Human-gate. */
    priceFile: { ru: '/docs/koy-catalog-ru.pdf', en: '/docs/koy-catalog-en.pdf', ko: '/docs/koy-catalog-ko.pdf', zh: '/docs/koy-catalog-zh.pdf', ja: '/docs/koy-catalog-ja.pdf', it: '/docs/koy-catalog-it.pdf', de: '/docs/koy-catalog-de.pdf', fr: '/docs/koy-catalog-fr.pdf', tr: '/docs/koy-catalog-tr.pdf', es: '/docs/koy-catalog-es.pdf', pt: '/docs/koy-catalog-pt.pdf' },
    presFile: { ru: '/docs/koy-presentation-ru.pdf', en: '/docs/koy-presentation-en.pdf', ko: '/docs/koy-presentation-ko.pdf', zh: '/docs/koy-presentation-zh.pdf', ja: '/docs/koy-presentation-ja.pdf', it: '/docs/koy-presentation-it.pdf', de: '/docs/koy-presentation-de.pdf', fr: '/docs/koy-presentation-fr.pdf', tr: '/docs/koy-presentation-tr.pdf', es: '/docs/koy-presentation-es.pdf', pt: '/docs/koy-presentation-pt.pdf' },
    i18n: {
      ru: mk(koyRu as any), en: mk(koyEn as any), ko: mk(koyKo as any), zh: mk(koyZh as any), ja: mk(koyJa as any), it: mk(koyIt as any), de: mk(koyDe as any), fr: mk(koyFr as any), tr: mk(koyTr as any), es: mk(koyEs as any), pt: mk(koyPt as any), he: mk(koyHe as any), hi: mk(koyHi as any), ar: mk(koyAr as any),
    },
  },
  {
    slug: 'doctors-secret',
    category: 'cosmetics',
    country: 'kr',
    name: 'Yuhwa Bio Cosmetic Co., Ltd.',
    brand: 'Doctor’s Secret',
    status: 'provided',
    legalRole: 'owner',
    /* OEM-производство под собственным брендом подтверждено самой компанией
       письмом 07.12.2026 ("생산 방식: OEM (위탁 생산)"). */
    /* Тёмно-синий градиент и чёрные флаконы — по обложке каталога бренда
       (Doctor's Secret Product Guide) и фото товаров; акцент — пудрово-розовый
       с этикеток флаконов. */
    brandColors: { deep: '#153650', sky: '#5fa0c9', accent: '#b98a7e', bg: '#eef5fa' },
    voice: 'clinical',
    /* Согласие отдела зарубежных продаж (주)유화바이오코스메틱 (Yuhwa Bio Cosmetic
       Co., Ltd.) на публикацию профиля и использование материалов в соцканалах
       Teranova — письмо sales@yuhwa.co.kr от 07.12.2026 14:51 ("웹사이트 프로필
       게재 및 소셜 채널 홍보 자료 활용에 동의하며..."), подтверждено повторно
       14.12.2026 09:30 с единственной оговоркой: цены в профиле не публиковать
       ("저희 프로필상의 단가는 비공개로 처리해 주시기를 부탁드립니다"). Источник —
       _MAIL_CRM/contacts/yuhwa-co-kr/КАРТОЧКА.md (TN-0403). Сверка материалов
       против эталона — T-20261216-021 (_MATERIALY_POSTAVSHCHIKOV/Yuhwa/2026-12-17/
       SVERKA_T-20261216-021.md). Цены и MOQ не публикуются ни на одном языке.
       Логотип — реальный бренд-логотип (D+S), вырезан из обложки
       YUHWA_Product_Catalog_V8.pdf и обложки YUHWA_Company_Introduction_EN.pdf
       (официальные материалы бренда), фон сделан прозрачным. Фото Hot Solution
       Cream — отдельный packshot на сером студийном фоне, прислан брендом
       (핫솔루션 뉴디자인 전체샷.png). Три варианта PGA Glitter Perm (healthy /
       damaged / helper) вырезаны из YUHWA_Company_Introduction_EN.pdf, стр.
       29–31, на чистом фоне без текста брошюры (T-20261218-004, HQ 27.12.2026).
       Галерея — фирменные фото брендовой фотосъёмки из того же каталога V8
       (обложка-лайнап, PGA Recovery Shampoo/Travel Kit/Serum Plus). */
    logoUrl: '/img/suppliers/doctors-secret/brand/logo.png',
    gallery: [
      '/img/suppliers/doctors-secret/gallery/lineup-cover.png',
      '/img/suppliers/doctors-secret/gallery/recovery-shampoo-splash.png',
      '/img/suppliers/doctors-secret/gallery/recovery-travel-kit-drop.png',
      '/img/suppliers/doctors-secret/gallery/recovery-serum-plus-drop.png',
    ],
    catalog: doctorsSecretCatalog,
    termsFile: { ru: '/docs/doctors-secret-terms-ru.pdf', en: '/docs/doctors-secret-terms-en.pdf', ko: '/docs/doctors-secret-terms-ko.pdf', zh: '/docs/doctors-secret-terms-zh.pdf', ja: '/docs/doctors-secret-terms-ja.pdf', it: '/docs/doctors-secret-terms-it.pdf', de: '/docs/doctors-secret-terms-de.pdf', fr: '/docs/doctors-secret-terms-fr.pdf', tr: '/docs/doctors-secret-terms-tr.pdf', es: '/docs/doctors-secret-terms-es.pdf', pt: '/docs/doctors-secret-terms-pt.pdf', he: '/docs/doctors-secret-terms-he.pdf', hi: '/docs/doctors-secret-terms-hi.pdf', ar: '/docs/doctors-secret-terms-ar.pdf' },
    presFile: { ru: '/docs/doctors-secret-presentation-ru.pdf', en: '/docs/doctors-secret-presentation-en.pdf', ko: '/docs/doctors-secret-presentation-ko.pdf', zh: '/docs/doctors-secret-presentation-zh.pdf', ja: '/docs/doctors-secret-presentation-ja.pdf', it: '/docs/doctors-secret-presentation-it.pdf', de: '/docs/doctors-secret-presentation-de.pdf', fr: '/docs/doctors-secret-presentation-fr.pdf', tr: '/docs/doctors-secret-presentation-tr.pdf', es: '/docs/doctors-secret-presentation-es.pdf', pt: '/docs/doctors-secret-presentation-pt.pdf', he: '/docs/doctors-secret-presentation-he.pdf', hi: '/docs/doctors-secret-presentation-hi.pdf', ar: '/docs/doctors-secret-presentation-ar.pdf' },
    certs: ['FDA (USA)', 'PIF (Taiwan)', 'BPOM (Indonesia)', 'MFDS-certified PGA ingredient (Korea)'],
    i18n: {
      ru: mk(doctorsSecretRu as any), en: mk(doctorsSecretEn as any), ko: mk(doctorsSecretKo as any), zh: mk(doctorsSecretZh as any), ja: mk(doctorsSecretJa as any), it: mk(doctorsSecretIt as any), de: mk(doctorsSecretDe as any), fr: mk(doctorsSecretFr as any), tr: mk(doctorsSecretTr as any), es: mk(doctorsSecretEs as any), pt: mk(doctorsSecretPt as any), he: mk(doctorsSecretHe as any), hi: mk(doctorsSecretHi as any), ar: mk(doctorsSecretAr as any),
    },
  },
  {
    slug: 'jellyko',
    category: 'cosmetics',
    country: 'kr',
    name: 'Jelly Ko',
    brand: 'Jelly Ko',
    status: 'provided',
    /* Персиковый с их же этикеток и логотипа (Jelly Ko Logo 1.png, Bubble Tea
       Steam Cream). Отдельные линейки держат свой оттенок (Cherry Blossom —
       розовый), но общий бренд-цвет — персиковый/кремовый. */
    brandColors: { deep: '#9c5542', sky: '#f3c9b7', accent: '#e8927a', bg: '#fdf4ef' },
    voice: 'minimal',
    /* Согласие Lauren Lee (jellyko.com.au) письмом Ирине 24.11.2026 17:39 KST
       («We'd be very happy to explore a Jelly Ko profile and product pages
       with Teranova Group. You're welcome to use and translate our official
       brand and product materials.»), ящик Ирины msg 1a20cb5b31682447, копия
       у Антона msg 1a20cb5b243161d8. Ограничение из того же письма: прайс —
       только для внутренней проверки Teranova, на сайт не выносится, как и
       MOQ (первый заказ 500$, письмо 23.11 — тоже не публикуется). Страна
       бренда — Корея, определена цитатами из собственных брошюры и
       бренд-дека (_profile_plan/country_label.md): «4 x Award Winning
       Refillable Korean Skincare», «Made in Korea», юридический адрес Сеул —
       Австралия в этих материалах названа только рынком сбыта. ТЗ:
       AI_COORDINATION/SPECS/TZ_JELLYKO_PROFIL_2026-11-24.md. По словам
       Антона — публикуем, потом ссылка Лорен (R-013, без предпоказа). */
    logoUrl: '/img/suppliers/jellyko/brand/logo.png',
    gallery: [
      '/img/suppliers/jellyko/gallery/lifestyle-bathroom.png',
      '/img/suppliers/jellyko/gallery/lifestyle-comfort-at-home.png',
      '/img/suppliers/jellyko/gallery/lifestyle-dew-not-disturb.png',
      '/img/suppliers/jellyko/gallery/dewy-glaze-toners-in-a-row.png',
      '/img/suppliers/jellyko/gallery/cinnamon-toast-ice-cream-shot.png',
      '/img/suppliers/jellyko/gallery/gelato-glaze-trio.jpg',
    ],
    catalog: jellykoCatalog as { line: string; items: { name: string; img: string; volume?: string }[] }[],
    /* Награды со слов бренда (брошюра/дек): Prevention Best of Beauty 2023
       («Best Sleep Mask») и 2025 («Best Refillable Skincare», «Best Pimple
       Patches»), членство 1% for the Planet с 2023. Сертификатов
       производства (ISO/GMP) в материалах бренда нет — значок не даём. */
    certs: ["Prevention Best of Beauty", '1% for the Planet'],
    termsFile: { ru: '/docs/jellyko-terms-ru.pdf', en: '/docs/jellyko-terms-en.pdf', ko: '/docs/jellyko-terms-ko.pdf', zh: '/docs/jellyko-terms-zh.pdf', ja: '/docs/jellyko-terms-ja.pdf', it: '/docs/jellyko-terms-it.pdf', de: '/docs/jellyko-terms-de.pdf', fr: '/docs/jellyko-terms-fr.pdf', tr: '/docs/jellyko-terms-tr.pdf', es: '/docs/jellyko-terms-es.pdf', pt: '/docs/jellyko-terms-pt.pdf', he: '/docs/jellyko-terms-he.pdf', hi: '/docs/jellyko-terms-hi.pdf' },
    /* Price-free catalog by the brand's own written constraint (price list is Teranova-internal only). */
    priceFile: { ru: '/docs/jellyko-catalog-ru.pdf', en: '/docs/jellyko-catalog-en.pdf', ko: '/docs/jellyko-catalog-ko.pdf', zh: '/docs/jellyko-catalog-zh.pdf', ja: '/docs/jellyko-catalog-ja.pdf', it: '/docs/jellyko-catalog-it.pdf', de: '/docs/jellyko-catalog-de.pdf', fr: '/docs/jellyko-catalog-fr.pdf', tr: '/docs/jellyko-catalog-tr.pdf', es: '/docs/jellyko-catalog-es.pdf', pt: '/docs/jellyko-catalog-pt.pdf', he: '/docs/jellyko-catalog-he.pdf', hi: '/docs/jellyko-catalog-hi.pdf' },
    presFile: { ru: '/docs/jellyko-presentation-ru.pdf', en: '/docs/jellyko-presentation-en.pdf', ko: '/docs/jellyko-presentation-ko.pdf', zh: '/docs/jellyko-presentation-zh.pdf', ja: '/docs/jellyko-presentation-ja.pdf', it: '/docs/jellyko-presentation-it.pdf', de: '/docs/jellyko-presentation-de.pdf', fr: '/docs/jellyko-presentation-fr.pdf', tr: '/docs/jellyko-presentation-tr.pdf', es: '/docs/jellyko-presentation-es.pdf', pt: '/docs/jellyko-presentation-pt.pdf', he: '/docs/jellyko-presentation-he.pdf', hi: '/docs/jellyko-presentation-hi.pdf' },
    i18n: {
      ru: mk(jellykoRu as any),
      en: mk(jellykoEn as any),
      ko: mk(jellykoKo as any),
      zh: mk(jellykoZh as any),
      ja: mk(jellykoJa as any),
      it: mk(jellykoIt as any),
      de: mk(jellykoDe as any),
      fr: mk(jellykoFr as any),
      tr: mk(jellykoTr as any),
      es: mk(jellykoEs as any),
      pt: mk(jellykoPt as any), he: mk(jellykoHe as any), hi: mk(jellykoHi as any), ar: mk(jellykoAr as any),
    },
  },
  {
    slug: 'cheon365',
    category: 'cosmetics',
    country: 'kr',
    name: 'Cheon365 Co., Ltd.',
    brand: 'Scott Hamish',
    status: 'provided',
    legalRole: 'owner',
    /* Сдержанная сине-серая гамма — по оформлению их сайта scotthamish.com
       (линия Blue Blended). */
    brandColors: { deep: '#1F2A44', sky: '#D7DEE8', accent: '#2B4C7E', bg: '#F4F5F7' },
    voice: 'minimal',
    logoUrl: '/img/suppliers/cheon365/scott-hamish-logo.png',
    /* Постановочные снимки (연출컷) из архива поставщика, не пэкшоты каталога —
       см. provenance docs/provenance/cheon365-20261106.md. */
    gallery: [
      '/img/suppliers/cheon365/gallery/blue-blended-toner-lifestyle.jpg',
      '/img/suppliers/cheon365/gallery/blue-blended-duo-lifestyle.jpg',
      '/img/suppliers/cheon365/gallery/blue-freedom-lifestyle.jpg',
      '/img/suppliers/cheon365/gallery/classic-golf-trio-lifestyle.jpg',
      '/img/suppliers/cheon365/gallery/classic-golf-stick-lifestyle.jpg',
      '/img/suppliers/cheon365/gallery/courage-lip-balm-lifestyle.jpg',
      '/img/suppliers/cheon365/gallery/claymore-hand-cream-lifestyle.jpg',
      '/img/suppliers/cheon365/gallery/be-brave-bb-essence-lifestyle.jpg',
    ],
    catalog: cheon365Catalog,
    certs: ['MFDS Functional Cosmetic (Korea)', 'Skin Irritation Test — Completed'],
    /* Антон разрешил собрать и опубликовать профиль по переданным материалам.
       Розничные цены из буклета и Confidential-презентация не публикуются:
       ссылки ведут только на производные PDF без цен. */
    termsFile: {
      ru: '/docs/cheon365-terms-ru.pdf', en: '/docs/cheon365-terms-en.pdf', ko: '/docs/cheon365-terms-ko.pdf', zh: '/docs/cheon365-terms-zh.pdf', ja: '/docs/cheon365-terms-ja.pdf', it: '/docs/cheon365-terms-it.pdf', de: '/docs/cheon365-terms-de.pdf', fr: '/docs/cheon365-terms-fr.pdf', tr: '/docs/cheon365-terms-tr.pdf', es: '/docs/cheon365-terms-es.pdf', pt: '/docs/cheon365-terms-pt.pdf',
    },
    priceFile: {
      ru: '/docs/cheon365-catalog-ru.pdf', en: '/docs/cheon365-catalog-en.pdf', ko: '/docs/cheon365-catalog-ko.pdf', zh: '/docs/cheon365-catalog-zh.pdf', ja: '/docs/cheon365-catalog-ja.pdf', it: '/docs/cheon365-catalog-it.pdf', de: '/docs/cheon365-catalog-de.pdf', fr: '/docs/cheon365-catalog-fr.pdf', tr: '/docs/cheon365-catalog-tr.pdf', es: '/docs/cheon365-catalog-es.pdf', pt: '/docs/cheon365-catalog-pt.pdf',
    },
    presFile: {
      ru: '/docs/cheon365-presentation-ru.pdf', en: '/docs/cheon365-presentation-en.pdf', ko: '/docs/cheon365-presentation-ko.pdf', zh: '/docs/cheon365-presentation-zh.pdf', ja: '/docs/cheon365-presentation-ja.pdf', it: '/docs/cheon365-presentation-it.pdf', de: '/docs/cheon365-presentation-de.pdf', fr: '/docs/cheon365-presentation-fr.pdf', tr: '/docs/cheon365-presentation-tr.pdf', es: '/docs/cheon365-presentation-es.pdf', pt: '/docs/cheon365-presentation-pt.pdf',
    },
    i18n: {
      ru: mk(cheon365Ru as any), en: mk(cheon365En as any), ko: mk(cheon365Ko as any), zh: mk(cheon365Zh as any), ja: mk(cheon365Ja as any), it: mk(cheon365It as any), de: mk(cheon365De as any), fr: mk(cheon365Fr as any), tr: mk(cheon365Tr as any), es: mk(cheon365Es as any), pt: mk(cheon365Pt as any), he: mk(cheon365He as any), hi: mk(cheon365Hi as any), ar: mk(cheon365Ar as any),
    },
  },
  {
    slug: 'dailycomma',
    category: 'cosmetics',
    country: 'kr',
    name: 'AD International Corp.',
    brand: 'DAILY COMMA',
    status: 'provided',
    legalRole: 'manufacturer',
    /* Мягкая розово-сливовая гамма парфюмерного бренда (voice 'pop' для
       категории fragrance по комментарию типа выше); продукты сняты на белом
       фоне студийно, бренд-палитра своим сайтом не задокументирована. */
    brandColors: { deep: '#2E1A24', sky: '#F6D9DE', accent: '#D1457A', bg: '#FDF6F3' },
    voice: 'pop',
    logoUrl: '/img/suppliers/dailycomma/logo-black.png',
    gallery: [
      '/img/suppliers/dailycomma/products/apm-juicy-candy.jpg',
      '/img/suppliers/dailycomma/products/medp-woody-garden.jpg',
      '/img/suppliers/dailycomma/products/bhwl-white-velvet.jpg',
      '/img/suppliers/dailycomma/products/bsp-dear-rosie.jpg',
      '/img/suppliers/dailycomma/products/spds-fleur-mood.jpg',
      '/img/suppliers/dailycomma/products/mhp-mademuse.jpg',
      '/img/suppliers/dailycomma/products/home-room-spray.jpg',
      '/img/suppliers/dailycomma/products/aur-black-cherry.jpg',
    ],
    /* 02.12.2026 Rachel Lee прислала ISO 9001/14001 (ICR, до 13.08.2027) и
       ISO 22716 GMP (CreBIZ, до 10.10.2027) и разрешила показывать на странице
       видео с YouTube-каналов DAILY COMMA и AD International: ролики лежат у нас
       (CONTENT-RULES §7, без чужого плеера). Линейка домашних ароматов в продаже
       по её же письму; фото — вырезка из каталога 2026 без цен (стр. 48). */
    certs: ['ISO 9001:2015', 'ISO 14001:2015', 'ISO 22716:2007 (GMP)'],
    videos: [
      { src: '/video/dailycomma/solid-perfume.mp4', poster: '/video/dailycomma/solid-perfume.jpg', name: 'Bello dé Perfume Solid Perfume' },
      { src: '/video/dailycomma/company-film.mp4', poster: '/video/dailycomma/company-film.jpg', name: 'OEM & ODM' },
    ],
    lineShots: {
      'Home Fragrance Line': '/img/suppliers/dailycomma/products/home-room-spray.jpg',
      'Eau de Parfum': '/img/suppliers/dailycomma/products/edp-fresh-citrus.jpg',
    },
    catalog: dailycommaCatalog,
    termsFile: {
      ru: '/docs/dailycomma-terms-ru.pdf', en: '/docs/dailycomma-terms-en.pdf', ko: '/docs/dailycomma-terms-ko.pdf', zh: '/docs/dailycomma-terms-zh.pdf', ja: '/docs/dailycomma-terms-ja.pdf', it: '/docs/dailycomma-terms-it.pdf', de: '/docs/dailycomma-terms-de.pdf', fr: '/docs/dailycomma-terms-fr.pdf', tr: '/docs/dailycomma-terms-tr.pdf', es: '/docs/dailycomma-terms-es.pdf', pt: '/docs/dailycomma-terms-pt.pdf', he: '/docs/dailycomma-terms-he.pdf', hi: '/docs/dailycomma-terms-hi.pdf',
    },
    priceFile: {
      ru: '/docs/dailycomma-catalog-ru.pdf', en: '/docs/dailycomma-catalog-en.pdf', ko: '/docs/dailycomma-catalog-ko.pdf', zh: '/docs/dailycomma-catalog-zh.pdf', ja: '/docs/dailycomma-catalog-ja.pdf', it: '/docs/dailycomma-catalog-it.pdf', de: '/docs/dailycomma-catalog-de.pdf', fr: '/docs/dailycomma-catalog-fr.pdf', tr: '/docs/dailycomma-catalog-tr.pdf', es: '/docs/dailycomma-catalog-es.pdf', pt: '/docs/dailycomma-catalog-pt.pdf', he: '/docs/dailycomma-catalog-he.pdf', hi: '/docs/dailycomma-catalog-hi.pdf',
    },
    presFile: {
      ru: '/docs/dailycomma-presentation-ru.pdf', en: '/docs/dailycomma-presentation-en.pdf', ko: '/docs/dailycomma-presentation-ko.pdf', zh: '/docs/dailycomma-presentation-zh.pdf', ja: '/docs/dailycomma-presentation-ja.pdf', it: '/docs/dailycomma-presentation-it.pdf', de: '/docs/dailycomma-presentation-de.pdf', fr: '/docs/dailycomma-presentation-fr.pdf', tr: '/docs/dailycomma-presentation-tr.pdf', es: '/docs/dailycomma-presentation-es.pdf', pt: '/docs/dailycomma-presentation-pt.pdf', he: '/docs/dailycomma-presentation-he.pdf', hi: '/docs/dailycomma-presentation-hi.pdf',
    },
    i18n: {
      ru: mk(dailycommaRu as any), en: mk(dailycommaEn as any), ko: mk(dailycommaKo as any), zh: mk(dailycommaZh as any), ja: mk(dailycommaJa as any), it: mk(dailycommaIt as any), de: mk(dailycommaDe as any), fr: mk(dailycommaFr as any), tr: mk(dailycommaTr as any), es: mk(dailycommaEs as any), pt: mk(dailycommaPt as any), he: mk(dailycommaHe as any), hi: mk(dailycommaHi as any), ar: mk(dailycommaAr as any),
    },
  },
  {
    slug: 'abelty',
    category: 'cosmetics',
    country: 'kr',
    name: 'UNIC Cosmetic (유니씨코스메틱)',
    brand: 'ABELTY',
    status: 'provided',
    legalRole: 'owner',
    /* Кремовый фон и золотисто-охряной акцент сняты с их собственных
       пакшотов (рисовые колосья, кремовая упаковка) — фирменных цветов в
       векторе бренд не присылал. Профиль собран по поручению Антона
       06.11.2026 из присланных материалов (каталог, прайс-лист, Canva-презентация,
       сайт en.abelty.com), опубликован 06.11.2026 (ссылки отправлены контакту
       Sunny Jung). 07.11.2026 компания в ответ на наш запрос прислала логотип,
       4 продуктовых фото, 2 клинических отчёта о тестах (KBRC) и подтвердила:
       ограничений по регионам продаж и эксклюзивных дистрибьюторов нет, MOQ —
       1 картонная коробка на позицию. */
    brandColors: { deep: '#4A3826', sky: '#C9A86B', accent: '#C99A5B', bg: '#FAF4E9' },
    voice: 'natural',
    logoUrl: '/img/suppliers/abelty/logo-black.png',
    catalog: abeltyCatalog,
    /* The Russian line name ("Рисовая линейка") shares no word with the
       English catalog group ("Rice line") or its product names, so the
       automatic line-photo match in SupplierProfile.astro finds nothing and
       falls back to a drawn "RL" initials mark. Point it at a real product
       shot instead, as the K-Probiotics line already gets by name match. */
    lineShots: {
      'Рисовая линейка': '/img/suppliers/abelty/products/rice-squalane-glow-double-serum.jpg',
    },
    gallery: [
      '/img/suppliers/abelty/gallery/full-range.jpg',
      '/img/suppliers/abelty/gallery/rice-hydrating-cleansing-foam-alt.jpg',
    ],
    /* Формальных международных сертификатов (EU CPNP, FDA и т.п.) бренд не
       предоставил — badge для них не добавляется. 07.11.2026 компания
       прислала 2 отчёта независимой лаборатории (Korea Bio Research Center,
       KBRC-250117-CE25027-1/-2) с числовыми результатами по двум сывороткам;
       единственный badge ниже открывает ui.certs_note, где эти цифры
       приведены полностью (прежде — пустой certs: [] и нерендерящаяся
       секция, разбор HQ 06.11.2026, обновлено 29.11.2026). */
    certs: ['Clinical study · Korea Bio Research Center'],
    termsFile: {
      ru: '/docs/abelty-terms-ru.pdf', en: '/docs/abelty-terms-en.pdf', ko: '/docs/abelty-terms-ko.pdf', zh: '/docs/abelty-terms-zh.pdf', ja: '/docs/abelty-terms-ja.pdf', it: '/docs/abelty-terms-it.pdf', de: '/docs/abelty-terms-de.pdf', fr: '/docs/abelty-terms-fr.pdf', tr: '/docs/abelty-terms-tr.pdf', es: '/docs/abelty-terms-es.pdf', pt: '/docs/abelty-terms-pt.pdf', he: '/docs/abelty-terms-he.pdf', hi: '/docs/abelty-terms-hi.pdf',
    },
    priceFile: {
      ru: '/docs/abelty-price-ru.pdf', en: '/docs/abelty-price-en.pdf', ko: '/docs/abelty-price-ko.pdf', zh: '/docs/abelty-price-zh.pdf', ja: '/docs/abelty-price-ja.pdf', it: '/docs/abelty-price-it.pdf', de: '/docs/abelty-price-de.pdf', fr: '/docs/abelty-price-fr.pdf', tr: '/docs/abelty-price-tr.pdf', es: '/docs/abelty-price-es.pdf', pt: '/docs/abelty-price-pt.pdf', he: '/docs/abelty-price-he.pdf', hi: '/docs/abelty-price-hi.pdf',
    },
    presFile: {
      ru: '/docs/abelty-presentation-ru.pdf', en: '/docs/abelty-presentation-en.pdf', ko: '/docs/abelty-presentation-ko.pdf', zh: '/docs/abelty-presentation-zh.pdf', ja: '/docs/abelty-presentation-ja.pdf', it: '/docs/abelty-presentation-it.pdf', de: '/docs/abelty-presentation-de.pdf', fr: '/docs/abelty-presentation-fr.pdf', tr: '/docs/abelty-presentation-tr.pdf', es: '/docs/abelty-presentation-es.pdf', pt: '/docs/abelty-presentation-pt.pdf', he: '/docs/abelty-presentation-he.pdf', hi: '/docs/abelty-presentation-hi.pdf',
    },
    i18n: {
      ru: mk(abeltyRu as any), en: mk(abeltyEn as any), ko: mk(abeltyKo as any), zh: mk(abeltyZh as any), ja: mk(abeltyJa as any), it: mk(abeltyIt as any), de: mk(abeltyDe as any), fr: mk(abeltyFr as any), tr: mk(abeltyTr as any), es: mk(abeltyEs as any), pt: mk(abeltyPt as any), he: mk(abeltyHe as any), hi: mk(abeltyHi as any), ar: mk(abeltyAr as any),
    },
  },
  {
    slug: 'cellaheal',
    category: 'cosmetics',
    country: 'kr',
    name: 'ESTC INTERNATIONAL',
    brand: 'CELLAHEAL',
    status: 'provided',
    legalRole: 'owner',
    /* Красный (SPOTLESS) и оранжевый (PORELESS) — фирменные цвета линеек на
       собственных пакшотах бренда (белая упаковка, шестиугольный логотип
       CELLAHEAL в цвет линейки); отдельного брендбука поставщик не прислал.
       За основной акцент взят красный SPOTLESS — старшая линейка (6 из 9
       позиций), клинический дерматологический образ (аптечный канал продаж,
       заявки в MFDS). Согласие на публикацию — Gun Kim (CEO), письмо
       04.11.2026; профиль собран по переписке 19.10–07.11.2026. */
    brandColors: { deep: '#6B0F1E', sky: '#F6D7DB', accent: '#D11A32', bg: '#FDF7F6' },
    voice: 'clinical',
    logoUrl: '/img/suppliers/cellaheal/cellaheal-logo.svg',
    /* Логотип и постановочные снимки — с публичного сайта бренда cellaheal.com
       (не из Brand Introduction: она помечена «для внутреннего использования
       и авторизованных партнёров»). Провенанс: docs/provenance/cellaheal-20261107.md. */
    gallery: [
      '/img/suppliers/cellaheal/gallery/body-mist-water.jpg',
      '/img/suppliers/cellaheal/gallery/body-wash-pump.jpg',
      '/img/suppliers/cellaheal/gallery/toner-water.jpg',
      '/img/suppliers/cellaheal/gallery/serum-studio.jpg',
      '/img/suppliers/cellaheal/gallery/poreless-apricot.jpg',
      '/img/suppliers/cellaheal/gallery/poreless-serum-apricot.jpg',
      '/img/suppliers/cellaheal/gallery/poreless-cream.jpg',
      '/img/suppliers/cellaheal/gallery/body-mist-studio.jpg',
    ],
    catalog: cellahealCatalog,
    /* EU CPNP — вся линейка; FDA MoCRA — часть позиций (см. certs_note);
       патент на формулу боди-воша. Заявки в MFDS — поданы, не одобрены,
       поэтому в бейджи не вынесены, только текстом в certs_note. */
    certs: ['EU CPNP', 'FDA MoCRA', 'KR Patent 10-2991658'],
    termsFile: {
      ru: '/docs/cellaheal-terms-ru.pdf', en: '/docs/cellaheal-terms-en.pdf', ko: '/docs/cellaheal-terms-ko.pdf', zh: '/docs/cellaheal-terms-zh.pdf', ja: '/docs/cellaheal-terms-ja.pdf', it: '/docs/cellaheal-terms-it.pdf', de: '/docs/cellaheal-terms-de.pdf', fr: '/docs/cellaheal-terms-fr.pdf', tr: '/docs/cellaheal-terms-tr.pdf', es: '/docs/cellaheal-terms-es.pdf', pt: '/docs/cellaheal-terms-pt.pdf', he: '/docs/cellaheal-terms-he.pdf', hi: '/docs/cellaheal-terms-hi.pdf',
    },
    priceFile: {
      ru: '/docs/cellaheal-catalog-ru.pdf', en: '/docs/cellaheal-catalog-en.pdf', ko: '/docs/cellaheal-catalog-ko.pdf', zh: '/docs/cellaheal-catalog-zh.pdf', ja: '/docs/cellaheal-catalog-ja.pdf', it: '/docs/cellaheal-catalog-it.pdf', de: '/docs/cellaheal-catalog-de.pdf', fr: '/docs/cellaheal-catalog-fr.pdf', tr: '/docs/cellaheal-catalog-tr.pdf', es: '/docs/cellaheal-catalog-es.pdf', pt: '/docs/cellaheal-catalog-pt.pdf', he: '/docs/cellaheal-catalog-he.pdf', hi: '/docs/cellaheal-catalog-hi.pdf',
    },
    presFile: {
      ru: '/docs/cellaheal-presentation-ru.pdf', en: '/docs/cellaheal-presentation-en.pdf', ko: '/docs/cellaheal-presentation-ko.pdf', zh: '/docs/cellaheal-presentation-zh.pdf', ja: '/docs/cellaheal-presentation-ja.pdf', it: '/docs/cellaheal-presentation-it.pdf', de: '/docs/cellaheal-presentation-de.pdf', fr: '/docs/cellaheal-presentation-fr.pdf', tr: '/docs/cellaheal-presentation-tr.pdf', es: '/docs/cellaheal-presentation-es.pdf', pt: '/docs/cellaheal-presentation-pt.pdf', he: '/docs/cellaheal-presentation-he.pdf', hi: '/docs/cellaheal-presentation-hi.pdf',
    },
    i18n: {
      ru: mk(cellahealRu as any), en: mk(cellahealEn as any), ko: mk(cellahealKo as any), zh: mk(cellahealZh as any), ja: mk(cellahealJa as any), it: mk(cellahealIt as any), de: mk(cellahealDe as any), fr: mk(cellahealFr as any), tr: mk(cellahealTr as any), es: mk(cellahealEs as any), pt: mk(cellahealPt as any), he: mk(cellahealHe as any), hi: mk(cellahealHi as any), ar: mk(cellahealAr as any),
    },
  },
  {
    slug: 'two-tigers',
    category: 'cosmetics',
    country: 'kr',
    name: 'Two Tigers Corp',
    brand: 'Wati for Skin · Dr.Papirub',
    /* Same owner role as the two standalone brand profiles below — the hub's
       own H1/legal line (TwoTigersHub.astro) reads this too (T-20261129-067
       review finding #1). */
    legalRole: 'owner',
    status: 'provided',
    /* Met at K-Beauty Expo 2026 (subject line of their own follow-up mail);
       catalogue and brand deck sent directly by the company's sales team,
       16 Sep - 23 Nov 2026 (_MAIL_CRM/contacts/twotigers2222-naver-com).
       Placement confirmed: company's own "very interested in your platform"
       (23.11.2026) + Irina's exact placement command (T-20261123-097
       journal, 23.11.2026, R-046). Colours read off the brands' own
       packshots (T-20261123-100 whitelist): Wati for Skin coral-red on
       cream, Dr.Papirub black wordmark + amber accent on white — clinical
       dermo-cosmetic look on both. No price/MOQ/lead time/contacts are
       published anywhere on this profile (T-20261123-101 criterion #4). */
    /* T-20261127-042: the combined catalog moved into the two standalone
       profiles below (wati-for-skin, dr-papirub) so counts aren't published
       twice. This entry stays only as the brand-family hub for the old URL:
       no catalog/gallery of its own (isHiddenSupplier in site.ts keeps it
       out of catalog grids and counters), rendered by TwoTigersHub.astro
       instead of the generic SupplierProfile. */
    brandColors: { deep: '#241B19', sky: '#C8433A', accent: '#E3A62F', bg: '#FBF6F2' },
    voice: 'clinical',
    i18n: {
      ru: mk(twoTigersRu as any), en: mk(twoTigersEn as any), ko: mk(twoTigersKo as any), zh: mk(twoTigersZh as any), ja: mk(twoTigersJa as any), it: mk(twoTigersIt as any), de: mk(twoTigersDe as any), fr: mk(twoTigersFr as any), tr: mk(twoTigersTr as any), es: mk(twoTigersEs as any), pt: mk(twoTigersPt as any), he: mk(twoTigersHe as any), hi: mk(twoTigersHi as any), ar: mk(twoTigersAr as any),
    },
  },
  {
    slug: 'cetera',
    category: 'cosmetics',
    country: 'kr',
    name: 'JCOSLAB Co., Ltd. (주식회사 제이코스랩)',
    brand: 'CETERA',
    status: 'provided',
    legalRole: 'owner',
    /* Профиль собран по письму JCOSLAB от 11.11.2026 (принципиальное согласие
       на создание и публикацию профиля и товарных страниц на основе
       Company Introduction и продуктового леафлета). Цвета — с реальных
       пакшотов компании (чёрный корпус, тёплый серебристо-бежевый металлик
       крышки, кремово-золотистые флаконы); фирменной палитры компания не
       присылала. T-20261129-009.
       Финальное одобрение черновика — письмо JCOSLAB от 29.11.2026 17:38 KST
       («최종 승인 드립니다», msg 1a22674798796114, ящик Антона); тем же письмом
       отдельно даётся согласие на использование материалов профиля в
       соцсетях — YouTube, Instagram, Telegram, LinkedIn. T-20261129-053. */
    brandColors: { deep: '#1A1A1A', sky: '#B9B2A6', accent: '#C9A876', bg: '#F7F4EF' },
    voice: 'natural',
    logoUrl: '/img/suppliers/cetera/logo-black.png',
    catalog: ceteraCatalog,
    gallery: [
      '/img/suppliers/cetera/gallery/full-range.jpg',
    ],
    certs: [],
    termsFile: {
      ru: '/docs/cetera-terms-ru.pdf', en: '/docs/cetera-terms-en.pdf', ko: '/docs/cetera-terms-ko.pdf', zh: '/docs/cetera-terms-zh.pdf', ja: '/docs/cetera-terms-ja.pdf', it: '/docs/cetera-terms-it.pdf', de: '/docs/cetera-terms-de.pdf', fr: '/docs/cetera-terms-fr.pdf', tr: '/docs/cetera-terms-tr.pdf', es: '/docs/cetera-terms-es.pdf', pt: '/docs/cetera-terms-pt.pdf', he: '/docs/cetera-terms-he.pdf', hi: '/docs/cetera-terms-hi.pdf',
    },
    presFile: {
      ru: '/docs/cetera-presentation-ru.pdf', en: '/docs/cetera-presentation-en.pdf', ko: '/docs/cetera-presentation-ko.pdf', zh: '/docs/cetera-presentation-zh.pdf', ja: '/docs/cetera-presentation-ja.pdf', it: '/docs/cetera-presentation-it.pdf', de: '/docs/cetera-presentation-de.pdf', fr: '/docs/cetera-presentation-fr.pdf', tr: '/docs/cetera-presentation-tr.pdf', es: '/docs/cetera-presentation-es.pdf', pt: '/docs/cetera-presentation-pt.pdf', he: '/docs/cetera-presentation-he.pdf', hi: '/docs/cetera-presentation-hi.pdf',
    },
    i18n: {
      ru: mk(ceteraRu as any), en: mk(ceteraEn as any), ko: mk(ceteraKo as any), zh: mk(ceteraZh as any), ja: mk(ceteraJa as any), it: mk(ceteraIt as any), de: mk(ceteraDe as any), fr: mk(ceteraFr as any), tr: mk(ceteraTr as any), es: mk(ceteraEs as any), pt: mk(ceteraPt as any), he: mk(ceteraHe as any), hi: mk(ceteraHi as any), ar: mk(ceteraAr as any),
    },
  },
  {
    slug: 'naap',
    category: 'cosmetics',
    country: 'kr',
    name: 'GNE Global Co., Ltd.',
    brand: 'NAAP',
    status: 'provided',
    legalRole: 'owner',
    /* Согласие на публикацию профиля и соцсетей — письмо Инны Ким 30.11.2026
       13:30 KST (msg 1a22ab868d7869b4, ящик Антона): «да, мы согласны
       опубликовать карточку на сайте Teranova Group» + «да, согласны»
       (соцсети). Производство не указываем по прямой просьбе компании:
       «производство мы сейчас хотим поменять, поэтому если можно пока не
       указывайте эту информацию». Парагвай и Бразилия закрыты для
       предложения (там уже есть поставщики бренда). CPNP указан только у
       Reti Core 2.0 и Reju Core 4.0 (номера из прайс-листа компании,
       раздел D). Цены и MOQ не публикуются. T-20261130-082
       (из T-20261130-041).
       02.12.2026 (msg 1a23446b85488432) Инна: страницу проверили, «все
       верно»; эксклюзивные страны теперь Япония, Ближний Восток, Индия,
       Мьянма, Россия, Узбекистан, Монголия, Турция — добавлены в пункт
       «Территории» к Парагваю и Бразилии. По её просьбе добавлены три
       картинки и видео по крему Layer Shield (оригиналы:
       _MATERIALY_POSTAVSHCHIKOV/GNE_NAAP/2026-12-02_Инна_крем_видео/). */
    brandColors: { deep: '#2a2420', sky: '#E8DCC8', accent: '#B98A52', bg: '#FAF6EE' },
    logoUrl: '/img/suppliers/naap/logo.png',
    catalog: naapCatalog,
    gallery: [
      '/img/suppliers/naap/gallery/layer-shield-cream-overview.webp',
      '/img/suppliers/naap/gallery/layer-shield-cream-tests.webp',
      '/img/suppliers/naap/gallery/layer-shield-cream-before-after.webp',
    ],
    videos: [
      { src: '/video/naap/layer-shield-moisture-test.mp4', poster: '/video/naap/layer-shield-moisture-test.jpg', name: 'Layer Shield Cream' },
    ],
    certs: [],
    i18n: {
      ru: mk(naapRu as any), en: mk(naapEn as any), ko: mk(naapKo as any), zh: mk(naapZh as any), ja: mk(naapJa as any), it: mk(naapIt as any), de: mk(naapDe as any), fr: mk(naapFr as any), tr: mk(naapTr as any), es: mk(naapEs as any), pt: mk(naapPt as any), he: mk(naapHe as any), hi: mk(naapHi as any), ar: mk(naapAr as any),
    },
  },
  {
    slug: 'd-brauners',
    category: 'cosmetics',
    country: 'kr',
    name: 'RUACH COSMETIC CO., LTD.',
    brand: 'D.Brauners',
    status: 'provided',
    legalRole: 'owner',
    /* Согласие на публикацию профиля и соцсетей — письмо Kayla Jiwon Kim
       30.11.2026 15:49 KST (msg 1a22b37fcf490490, ящик Антона и Ирины):
       «мы рады согласиться на оба пункта» (публикация профиля на сайте +
       использование промоматериалов в соцсетях). Цены не публикуются
       (решение HQ при разборе): прайс-лист содержит оптовые цены, которые
       компания не называла в переписке как материал для публикации, только
       минимальный объём партии (от 100 единиц за SKU). Год основания компании
       и бренда — 2025, производство контрактное (OEM): ответ компании от
       01.12.2026 («회사 및 브랜드 설립 연도: 2025년. 제품 생산 방식: 위탁 생산
       (OEM)»). Регистрация FDA MoCRA подтверждена для всех трёх товаров и
       экспорт в Тайвань — из письма компании от 21.10.2026 и 30.11.2026.
       T-20261130-083 (из T-20261130-041). */
    brandColors: { deep: '#1A1816', sky: '#EDEAE3', accent: '#9A8F7D', bg: '#FAF8F5' },
    voice: 'clinical',
    logoUrl: '/img/suppliers/d-brauners/logo.png',
    catalog: dBraunersCatalog,
    certs: ['MoCRA'],
    i18n: {
      ru: mk(dBraunersRu as any), en: mk(dBraunersEn as any), ko: mk(dBraunersKo as any), zh: mk(dBraunersZh as any), ja: mk(dBraunersJa as any), it: mk(dBraunersIt as any), de: mk(dBraunersDe as any), fr: mk(dBraunersFr as any), tr: mk(dBraunersTr as any), es: mk(dBraunersEs as any), pt: mk(dBraunersPt as any), he: mk(dBraunersHe as any), hi: mk(dBraunersHi as any), ar: mk(dBraunersAr as any),
    },
  },
  {
    slug: 'biomebiolabs',
    category: 'cosmetics',
    country: 'kr',
    name: 'BiomeBioLabs Inc.',
    brand: 'BiomeBioLabs',
    status: 'provided',
    legalRole: 'manufacturer',
    /* Профиль собран по согласию директора BiomeBioLabs (письмо 29.11.2026
       19:05 KST, msg 1a226c63c967fce0, ящик Ирины): «귀사의 프로필에 게재함을
       허락하고 소셜채널에 게재하는 것도 괜찮을듯합니다» — согласие на профиль
       и на соцсети. Материалы — собственные каталоги Lactocell/Dr.Lactocell
       и Company Introduction, присланные 29–30.11.2026. Регистрации — письмо
       компании от 22.10.2026: «미국 FDA 인증 / 일본 후생성 인증 / 유럽 CPNP
       인증들을 보유하고 있습니다»; номеров нет, «одобрено» не пишем. Адрес
       собственного интернет-магазина марки не публикуется (обращения идут
       через Teranova). Цены и MOQ не публикуются.
       T-20261130-041 (из T-20261129-060). */
    brandColors: { deep: '#15120d', sky: '#CBB68C', accent: '#AE8A4C', bg: '#F7F4ED' },
    voice: 'clinical',
    logoUrl: '/img/suppliers/biomebiolabs/logo.png',
    catalog: biomebiolabsCatalog,
    certs: ['US FDA', 'Japan MHLW', 'EU CPNP'],
    i18n: {
      ru: mk(biomebiolabsRu as any), en: mk(biomebiolabsEn as any), ko: mk(biomebiolabsKo as any), zh: mk(biomebiolabsZh as any), ja: mk(biomebiolabsJa as any), it: mk(biomebiolabsIt as any), de: mk(biomebiolabsDe as any), fr: mk(biomebiolabsFr as any), tr: mk(biomebiolabsTr as any), es: mk(biomebiolabsEs as any), pt: mk(biomebiolabsPt as any), he: mk(biomebiolabsHe as any), hi: mk(biomebiolabsHi as any), ar: mk(biomebiolabsAr as any),
    },
  },
  {
    slug: 'plu', category: 'cosmetics', country: 'kr',
    name: 'ZIVON COSMETIC CO., LTD.', brand: 'PLU',
    status: 'provided', legalRole: 'manufacturer',
    // Publication consent: message 1a229f21d421d347, 30 November 2026.
    // Official packshots and fact matrix: T-20261130-048. No commercial terms.
    brandColors: { deep: '#30372e', sky: '#8c9a7d', accent: '#647550', bg: '#f7f7f2' },
    voice: 'natural',
    catalog: pluCatalog,
    certs: ['ISO 22716:2007 · KR004479', 'CGMP · 2026-A1-0732'],
    i18n: {
      ru: mk(pluRu as any),
      en: mk(pluEn as any),
      ko: mk(pluKo as any),
      zh: mk(pluZh as any),
      ja: mk(pluJa as any),
      it: mk(pluIt as any),
      de: mk(pluDe as any),
      fr: mk(pluFr as any),
      tr: mk(pluTr as any),
      es: mk(pluEs as any),
      pt: mk(pluPt as any),
      he: mk(pluHe as any),
      hi: mk(pluHi as any),
      ar: mk(pluAr as any)
    },
  },
  {
    // Consent: company letter 01.12.2026 (msg 1a22f48db2cb4665): profile
    // publication and use of materials in social media allowed; wholesale
    // prices must not be listed. No prices, MOQ or direct contacts here.
    slug: 'sioris', category: 'cosmetics', country: 'kr',
    name: 'ZENKOSMETIKOS Co., Ltd.', brand: 'SIORIS',
    status: 'provided', legalRole: 'owner',
    brandColors: { deep: '#2b2a26', sky: '#d9d2c0', accent: '#8a7f5f', bg: '#f7f5ef' },
    voice: 'minimal',
    logoUrl: '/img/suppliers/sioris/logo.png',
    logoAlt: 'SIORIS',
    catalog: siorisCatalog as { line: string; items: { name: string; img: string }[] }[],
    certs: ['COSMOS', 'The Vegan Society', '1% For The Planet', 'CPNP', 'SCPN', 'MoCRA'],
    i18n: {
      ru: mk(siorisRu as any),
      en: mk(siorisEn as any),
      ko: mk(siorisKo as any),
      zh: mk(siorisZh as any),
      ja: mk(siorisJa as any),
      it: mk(siorisIt as any),
      de: mk(siorisDe as any),
      fr: mk(siorisFr as any),
      tr: mk(siorisTr as any),
      es: mk(siorisEs as any),
      pt: mk(siorisPt as any),
      he: mk(siorisHe as any),
      hi: mk(siorisHi as any),
      ar: mk(siorisAr as any),
    },
  },

  {
    slug: 'missmore',
    category: 'cosmetics',
    country: 'kr',
    name: 'Missmore Co., Ltd.',
    brand: 'MISSMORE · LOOX',
    status: 'provided',
    legalRole: 'owner',
    /* Согласие на публикацию профиля и соцсетей — письмо 옥민경 (Ok Min-kyung)
       01.12.2026 11:26 KST (msg 1a22f6cb5831b51f, ящик Ирины): профиль
       «트랜디프로덕트와 미스모아(LOOX 브랜드 포함)» и использование их
       материалов в соцсетях. Обе компании (Trendy Product, MISSMORE) и марка
       LOOX названы ими самими. Материалы: каталог missmore e-catalog 2025,
       Royal Shower peeling pad (26.3.4), FOOT STORY Product Proposal
       (01.06.2026). Оптовые цены не публикуются (R-082), контакты марки на
       странице не выводятся. Сертификатов и регистраций в материалах нет. */
    brandColors: { deep: '#2b2b35', sky: '#e9a9a6', accent: '#d8453f', bg: '#fbf6f5' },
    voice: 'natural',
    logoUrl: '/img/suppliers/missmore/logo.png',
    catalog: missmoreCatalog as SupplierProfile['catalog'],
    certs: [],
    i18n: {
      ru: mk(missmoreRu as any), en: mk(missmoreEn as any), ko: mk(missmoreKo as any), zh: mk(missmoreZh as any), ja: mk(missmoreJa as any), it: mk(missmoreIt as any), de: mk(missmoreDe as any), fr: mk(missmoreFr as any), tr: mk(missmoreTr as any), es: mk(missmoreEs as any), pt: mk(missmorePt as any), he: mk(missmoreHe as any), hi: mk(missmoreHi as any), ar: mk(missmoreAr as any),
    },
  },

  {
    slug: 'ugly-lab', category: 'cosmetics', country: 'kr',
    name: 'Ugly Lab', brand: 'Ugly Lab',
    status: 'provided', legalRole: 'owner',
    /* Согласие на публикацию профиля — письмо 02.12.2026 («프로필 노출에 동의»).
       Согласие на соцсети запрошено 03.12.2026, ответа нет — в соцсетях не
       использовать. Под каким названием показывать компанию, марка не ответила:
       до ответа name = бренд, сноски о владельце нет. Год основания,
       производство, сертификаты и страны продаж тоже не сообщены. Условий
       сотрудничества марка не присылала — termsFile нет. Цен и MOQ нет. */
    brandColors: { deep: '#3a2a28', sky: '#e8b9b0', accent: '#d8576a', bg: '#fdf6f3' },
    voice: 'playful',
    catalog: uglyLabCatalog as SupplierProfile['catalog'],
    gallery: [
      '/img/suppliers/ugly-lab/gallery/gat-cat-in-use.jpg',
      '/img/suppliers/ugly-lab/gallery/gat-cat-lineup.jpg',
      '/img/suppliers/ugly-lab/gallery/mela-texture.jpg',
      '/img/suppliers/ugly-lab/gallery/peach-blossom-lifestyle.jpg',
      '/img/suppliers/ugly-lab/gallery/bubble-hand-wash-lineup.jpg',
      '/img/suppliers/ugly-lab/gallery/flower-foam-five-bottles.jpg',
      '/img/suppliers/ugly-lab/gallery/flower-foam-strawberry.jpg',
      '/img/suppliers/ugly-lab/gallery/flower-foam-peach-blossom.jpg',
      '/img/suppliers/ugly-lab/gallery/flower-foam-cherry-blossom.jpg',
      '/img/suppliers/ugly-lab/gallery/refill-pouch-pour.jpg',
      '/img/suppliers/ugly-lab/gallery/peach-blossom-in-hand.jpg',
      '/img/suppliers/ugly-lab/gallery/mela-spot-cream-boxes.jpg',
    ],
    certs: [],
    presFile: {
      ru: '/docs/ugly-lab-presentation-ru.pdf',
      en: '/docs/ugly-lab-presentation-en.pdf',
      ko: '/docs/ugly-lab-presentation-ko.pdf',
      zh: '/docs/ugly-lab-presentation-zh.pdf',
      ja: '/docs/ugly-lab-presentation-ja.pdf',
      it: '/docs/ugly-lab-presentation-it.pdf',
      de: '/docs/ugly-lab-presentation-de.pdf',
      fr: '/docs/ugly-lab-presentation-fr.pdf',
      tr: '/docs/ugly-lab-presentation-tr.pdf',
      es: '/docs/ugly-lab-presentation-es.pdf',
      pt: '/docs/ugly-lab-presentation-pt.pdf',
      he: '/docs/ugly-lab-presentation-he.pdf',
      hi: '/docs/ugly-lab-presentation-hi.pdf',
      ar: '/docs/ugly-lab-presentation-ar.pdf',
    },
    i18n: {
      ru: mk(uglyLabRu as any), en: mk(uglyLabEn as any), ko: mk(uglyLabKo as any), zh: mk(uglyLabZh as any), ja: mk(uglyLabJa as any), it: mk(uglyLabIt as any), de: mk(uglyLabDe as any), fr: mk(uglyLabFr as any), tr: mk(uglyLabTr as any), es: mk(uglyLabEs as any), pt: mk(uglyLabPt as any), he: mk(uglyLabHe as any), hi: mk(uglyLabHi as any), ar: mk(uglyLabAr as any),
    },
  },

];

/* Каталог, витрины и счётчики показывают только видимые профили — скрытые
   (hiddenSupplierSlugs) остаются в `suppliers` целиком, их страницы сами
   решают, что делать с прямым URL (см. src/pages/catalog/<slug>.astro). */
export const visibleSuppliers = suppliers.filter((s) => !isHiddenSupplier(s.slug));

/* Dedicated, indexable line pages (SEO): one per important product line. */
export interface SupplierLineItem {
  name: string;
  img?: string;
  /** A second photo of the same SKU (e.g. the plain bottle, next to the hero shot). */
  img2?: string;
  /** A brand lifestyle/ingredient photo, people- and booth-free (docs/IMAGERY.md). */
  gallery?: string;
  volume?: string;
  volumeI18n?: Partial<Record<Lang, string>>;
  price?: string;
  certs?: string[];
  certsI18n?: Partial<Record<Lang, string[]>>;
}
/** A single named active with its stated concentration, e.g. {name: 'Niacinamide', value: '50,000 ppm'}. */
export interface SupplierLineActive {
  name: string;
  value: string;
}
/** Structured single-product detail content (purpose/actives/usage/INCI/specs/test/price),
 * used instead of a plain `about` wall of text on a one-item line page. Optional: a line
 * page without `detail` renders the original `about`-paragraphs layout unchanged. */
export interface SupplierLineDetail {
  purpose_h: string;
  purpose: string;
  actives_h: string;
  actives: SupplierLineActive[];
  usage_h: string;
  usage: string;
  inci_h: string;
  inci: string;
  specs_h: string;
  specs: string[];
  test_h: string;
  test: string;
  price_h: string;
  price: string;
}
export interface SupplierLineContent {
  seoTitle: string;
  seoDesc: string;
  tagline: string;
  about: string[];
  itemNotes: string[];
  detail?: SupplierLineDetail;
  /** Heading for the "other products from this supplier" cross-link block. */
  otherProductsHeading?: string;
  product?: { volume: string; skin: string; texture: string; pack: string; actives: string[]; howto: string[]; caution: string };
}
export interface SupplierLinePage {
  slug: string;
  supplierSlug: string;
  category: CategoryKey;
  /** Display name of the line, e.g. "Azulene Soother". */
  lineName?: string;
  items: SupplierLineItem[];
  /** Set when the page is about one product: rendered by SupplierProductDetail. INCI is language-neutral. */
  product?: { photo: string; cutout: string; gallery: string[]; inci: string };
  i18n: Partial<Record<Lang, SupplierLineContent>>;
  /** Opt-in: show links to this supplier's other line pages at the bottom.
   * Off by default so existing multi-item line pages render unchanged. */
  relatedLinks?: boolean;
}
export const linePageContent = (p: SupplierLinePage, lang: Lang): SupplierLineContent => localizedContent(p.i18n, lang, `catalog/${p.supplierSlug}/${p.slug}`);

export const supplierBySlug = (slug: string): SupplierProfile | undefined => suppliers.find((s) => s.slug === slug);
export const supplierSlugs = suppliers.map((s) => s.slug);

export const linePages: SupplierLinePage[] = [
  ...toneverLines,
  ...oanicLines,
  ...santeLines, ...dongdonggurimooLines, ...pineworldLines, ...dreamcosLines,
  ...(feelodyLines as SupplierLinePage[]),
  ...(biocellhealLines as SupplierLinePage[]),
  ...jetsglobalLines, ...kiftLines, ...ckRegeonLines, ...(btfLines as SupplierLinePage[]),
  ...(desertFreeLines as SupplierLinePage[]),
  ...(veganNatureLines as SupplierLinePage[]),
  ...(chaewunLines as SupplierLinePage[]),
  ...(jellykoLines as SupplierLinePage[]),
  ...(koyLines as SupplierLinePage[]),
  ...(doctorsSecretLines as SupplierLinePage[]),
  ...(aoiLines as SupplierLinePage[]),
  ...(uglyLabLines as SupplierLinePage[]),
  ...(drMosseaLines as SupplierLinePage[]),
] as SupplierLinePage[];
/** Lines of one supplier, in catalog order — used to link them from the profile. */
export const linePagesBySupplier = (slug: string): SupplierLinePage[] =>
  linePages.filter((p) => p.supplierSlug === slug);
export const linePageBySlug = (supplierSlug: string, slug: string): SupplierLinePage | undefined =>
  linePages.find((p) => p.supplierSlug === supplierSlug && p.slug === slug);
/** Localized content with ru fallback. */
export const supplierContent = (p: SupplierProfile, lang: Lang): SupplierContent => localizedContent(p.i18n, lang, `catalog/${p.slug}`);

/* Несколько настоящих снимков компании — лицо её карточки на витрине.
   Берём по одному товару с фотографией из каждой линии подряд, и только
   потом добираем остальные: так в полоске видно ассортимент, а не три
   флакона одной серии. Чужие товары сюда попасть не могут — источник
   всегда каталог самого поставщика. */
import photoShape from './photo-shape.json';

/* Годная для квадратной плашки пропорция. За этими границами кадр либо
   превращается в ниточку, либо просит обрезки: 199 снимков из 829 вырезаны
   из PDF узкими полосками, вплоть до 1:3,8. Размеры замеряет
   scripts/photo-shape.mjs, вручную файл не правится. */
const wellShaped = (src: string): boolean => {
  const r = (photoShape as Record<string, number>)[src];
  return r === undefined ? true : r >= 0.65 && r <= 1.55;
};

export const showcaseImages = (p: SupplierProfile, n = 3): string[] => {
  const groups = p.catalog ?? [];
  const out: string[] = [];
  const rest: string[] = [];
  for (const g of groups) {
    const withImg = g.items.filter((i) => i.img).map((i) => i.img as string);
    if (withImg.length) out.push(withImg[0]);
    rest.push(...withImg.slice(1));
  }
  /* Сначала кадры нормальной пропорции, узкие — только если других нет.
     Витрина не должна показывать ниточку вместо флакона. */
  const all = [...out, ...rest];
  return [...all.filter(wellShaped), ...all.filter((s) => !wellShaped(s))].slice(0, n);
};

/* Витрина Beauty шире рубрики «косметика»: упаковка и сырьё нужны покупателю
   в той же задаче, и в согласованной рамке они входят в каталог Beauty.
   Обратное не верно — на своих страницах (смежные направления, химия) эти
   компании остаются на месте, их URL не меняются.
   Отсюда же берётся число компаний в тексте: считать руками нельзя, иначе
   цифра разойдётся с витриной, как уже было с «26» при 24 карточках. */
export const BEAUTY_EXTRA_SLUGS = ['cocospack', 'sunpure', 'sprx'] as const;
export const beautySuppliers = visibleSuppliers.filter(
  (s) => s.category === 'cosmetics' || (BEAUTY_EXTRA_SLUGS as readonly string[]).includes(s.slug),
);

/* Витрина для поставщика без фотографий.
   Sunpure прислал брошюру, но не прислал снимки сырья. Рисовать за них
   «фотографии товара» нельзя: это конкретная компания, а придуманный кадр
   её продукции — не иллюстрация, а подделка (docs/IMAGERY.md, класс
   «доказательство»). Пустая карточка при этом выглядит как ошибка.

   Выход: показываем то, что у нас действительно есть, — настоящие названия
   активов из их каталога и растение-источник. Для покупателя косметики
   «Bakuchiol» и «Tetrahydrocurcumin» говорят больше, чем баночка на белом.
   Плашки красим в фирменную гамму самой компании (brandColors из её же
   брошюры), рисунок — код, не фотография. */
export type BotanyKind = 'root' | 'rhizome' | 'seed' | 'bark' | 'leaf' | 'bean';

export interface ShowcaseFact {
  name: string;
  source?: string;
  /* Что именно за сырьё: корень, корневище, семя, кора, лист. Берётся из той
     же строки INCI, что и источник, и определяет рисунок на плашке. Рисуем
     растение, а не товар компании: корень солодки — факт природы, его можно
     изобразить. Банка с их экстрактом — уже утверждение о конкретной
     компании, и рисовать её нельзя. */
  botany?: BotanyKind;
}

const BOTANY: [RegExp, BotanyKind][] = [
  [/rhizome/i, 'rhizome'],
  [/\broot\b/i, 'root'],
  [/\bseed\b/i, 'seed'],
  [/\bbark\b/i, 'bark'],
  [/\bleaf\b|\bleaves\b/i, 'leaf'],
  [/caffeine|coffee|\bbean\b/i, 'bean'],
];
export const showcaseFacts = (p: Supplier, n: number): ShowcaseFact[] => {
  const out: ShowcaseFact[] = [];
  for (const line of p.catalog ?? []) {
    for (const item of line.items ?? []) {
      if (out.length >= n) return out;
      const src = item.actives?.[0];
      out.push({
        name: item.name,
        /* «Glycyrrhiza Glabra (Licorice) Root Extract» -> «Licorice»:
           в плашку помещается только суть, а не полное INCI-имя. */
        source: src
          ? (src.match(/\(([^)]+)\)/)?.[1] ?? src.split(' ').slice(0, 2).join(' '))
          : undefined,
        botany: src ? BOTANY.find(([re]) => re.test(src))?.[1] : undefined,
      });
    }
  }
  return out;
};
